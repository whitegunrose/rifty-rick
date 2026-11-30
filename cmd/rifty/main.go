package main

import (
	"context"
	"errors"
	"flag"
	"fmt"
	"net"
	"net/http"
	"os"
	"os/exec"
	"os/signal"
	"path/filepath"
	"runtime"
	"strings"
	"syscall"
	"time"
)

type config struct {
	port   int
	dir    string
	noOpen bool
}

func main() {
	cfg := config{}
	flag.IntVar(&cfg.port, "port", 8000, "first port to try")
	flag.StringVar(&cfg.dir, "dir", "", "folder that holds index.html (default: found from the current folder)")
	flag.BoolVar(&cfg.noOpen, "no-open", false, "do not open the browser")
	flag.Parse()

	if err := run(cfg); err != nil {
		fmt.Fprintln(os.Stderr, "rifty:", err)
		os.Exit(1)
	}
}

func run(cfg config) error {
	dir, err := siteDir(cfg.dir)
	if err != nil {
		return err
	}
	ln, err := listen(cfg.port, 20)
	if err != nil {
		return err
	}
	url := fmt.Sprintf("http://localhost:%d/", ln.Addr().(*net.TCPAddr).Port)

	srv := &http.Server{Handler: handler(dir), ReadHeaderTimeout: 5 * time.Second}
	errc := make(chan error, 1)
	go func() { errc <- srv.Serve(ln) }()

	fmt.Printf("\n  Rifty Rick is running at %s\n  Keep this window open while you play. Press Ctrl+C or close it to stop.\n\n", url)
	if !cfg.noOpen {
		if err := openBrowser(url); err != nil {
			fmt.Fprintln(os.Stderr, "rifty: could not open the browser, open", url, "yourself:", err)
		}
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM, syscall.SIGHUP)
	defer stop()
	select {
	case <-ctx.Done():
	case err := <-errc:
		if !errors.Is(err, http.ErrServerClosed) {
			return err
		}
	}
	shutdown, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	return srv.Shutdown(shutdown)
}

func siteDir(flagDir string) (string, error) {
	if flagDir != "" {
		if hasIndex(flagDir) {
			return filepath.Abs(flagDir)
		}
		return "", fmt.Errorf("no index.html in %s", flagDir)
	}
	starts := []string{}
	if wd, err := os.Getwd(); err == nil {
		starts = append(starts, wd)
	}
	if exe, err := os.Executable(); err == nil {
		starts = append(starts, filepath.Dir(exe))
	}
	for _, start := range starts {
		for d := start; ; d = filepath.Dir(d) {
			if hasIndex(d) && exists(filepath.Join(d, "js")) {
				return d, nil
			}
			if filepath.Dir(d) == d {
				break
			}
		}
	}
	return "", errors.New("could not find the Rifty Rick folder; run this from the repo or pass -dir")
}

func hasIndex(dir string) bool { return exists(filepath.Join(dir, "index.html")) }

func exists(p string) bool {
	_, err := os.Stat(p)
	return err == nil
}

func listen(first, tries int) (net.Listener, error) {
	var last error
	for p := first; p < first+tries; p++ {
		ln, err := net.Listen("tcp", fmt.Sprintf("127.0.0.1:%d", p))
		if err == nil {
			return ln, nil
		}
		last = err
	}
	return nil, fmt.Errorf("no free port from %d to %d: %w", first, first+tries-1, last)
}

func handler(dir string) http.Handler {
	files := http.FileServer(http.Dir(dir))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if blocked(r.URL.Path) {
			http.NotFound(w, r)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		files.ServeHTTP(w, r)
	})
}

func blocked(urlPath string) bool {
	clean := filepath.ToSlash(filepath.Clean("/" + urlPath))
	for _, seg := range strings.Split(clean, "/") {
		if len(seg) > 0 && seg[0] == '.' {
			return true
		}
	}
	return false
}

func openBrowser(url string) error {
	switch runtime.GOOS {
	case "darwin":
		if exists("/Applications/Dia.app") {
			return exec.Command("open", "-a", "Dia", url).Start()
		}
		return exec.Command("open", url).Start()
	case "windows":
		return exec.Command("rundll32", "url.dll,FileProtocolHandler", url).Start()
	default:
		return exec.Command("xdg-open", url).Start()
	}
}
