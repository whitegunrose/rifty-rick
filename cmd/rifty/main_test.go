package main

import (
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"testing"
)

func site(t *testing.T) string {
	t.Helper()
	dir := t.TempDir()
	must(t, os.MkdirAll(filepath.Join(dir, "js"), 0o755))
	must(t, os.MkdirAll(filepath.Join(dir, ".git"), 0o755))
	must(t, os.WriteFile(filepath.Join(dir, "index.html"), []byte("<title>Rifty Rick</title>"), 0o644))
	must(t, os.WriteFile(filepath.Join(dir, "js", "app.js"), []byte("1"), 0o644))
	must(t, os.WriteFile(filepath.Join(dir, ".git", "config"), []byte("secret"), 0o644))
	return dir
}

func must(t *testing.T, err error) {
	t.Helper()
	if err != nil {
		t.Fatal(err)
	}
}

func get(t *testing.T, h http.Handler, path string) (int, string, http.Header) {
	t.Helper()
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, path, nil))
	body, _ := io.ReadAll(rec.Body)
	return rec.Code, string(body), rec.Header()
}

func TestHandlerServesSite(t *testing.T) {
	h := handler(site(t))
	code, body, hdr := get(t, h, "/")
	if code != http.StatusOK || body != "<title>Rifty Rick</title>" {
		t.Fatalf("GET / = %d %q", code, body)
	}
	if hdr.Get("Cache-Control") != "no-store" {
		t.Fatalf("Cache-Control = %q", hdr.Get("Cache-Control"))
	}
	if code, _, _ := get(t, h, "/js/app.js"); code != http.StatusOK {
		t.Fatalf("GET /js/app.js = %d", code)
	}
}

func TestHandlerHidesDotFiles(t *testing.T) {
	h := handler(site(t))
	for _, p := range []string{"/.git/config", "/.git/", "/js/../.git/config"} {
		if code, _, _ := get(t, h, p); code != http.StatusNotFound {
			t.Errorf("GET %s = %d, want 404", p, code)
		}
	}
}

func TestSiteDirFindsRepoFromSubfolder(t *testing.T) {
	dir := site(t)
	sub := filepath.Join(dir, "js")
	wd, _ := os.Getwd()
	t.Cleanup(func() { _ = os.Chdir(wd) })
	must(t, os.Chdir(sub))
	got, err := siteDir("")
	if err != nil {
		t.Fatal(err)
	}
	want, _ := filepath.EvalSymlinks(dir)
	gotReal, _ := filepath.EvalSymlinks(got)
	if gotReal != want {
		t.Fatalf("siteDir = %s, want %s", got, want)
	}
}

func TestSiteDirRejectsFolderWithoutIndex(t *testing.T) {
	if _, err := siteDir(t.TempDir()); err == nil {
		t.Fatal("expected an error")
	}
}

func TestListenSkipsBusyPort(t *testing.T) {
	busy, err := listen(18800, 20)
	must(t, err)
	defer busy.Close()
	port := busy.Addr().(interface{ String() string }).String()
	next, err := listen(busy.Addr().(*net.TCPAddr).Port, 5)
	must(t, err)
	defer next.Close()
	if next.Addr().String() == port {
		t.Fatal("reused a busy port")
	}
}
