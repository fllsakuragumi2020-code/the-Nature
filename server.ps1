param([switch]$OpenBrowser)

$root = $PSScriptRoot
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:18765/")
$listener.Start()
Write-Output "Server listening on http://localhost:18765/"
[Console]::Out.Flush()

if ($OpenBrowser) {
  Start-Process "http://localhost:18765/"
}

while ($listener.IsListening) {
  try {
    $ctx = $listener.GetContext()
    $reqPath = $ctx.Request.Url.AbsolutePath
    if ($reqPath -eq "/") { $reqPath = "/index.html" }
    $rel = $reqPath.TrimStart("/").Replace("/", "\")
    $fullRoot = [System.IO.Path]::GetFullPath($root)
    $filePath = [System.IO.Path]::GetFullPath((Join-Path $fullRoot $rel))

    if ($filePath.StartsWith($fullRoot) -and (Test-Path $filePath) -and -not (Get-Item $filePath).PSIsContainer) {
      $ext = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
      $mime = switch ($ext) {
        ".html" { "text/html; charset=utf-8" }
        ".css"  { "text/css; charset=utf-8" }
        ".js"   { "application/javascript; charset=utf-8" }
        ".svg"  { "image/svg+xml" }
        ".png"  { "image/png" }
        default { "application/octet-stream" }
      }
      $bytes = [System.IO.File]::ReadAllBytes($filePath)
      $ctx.Response.ContentType = $mime
      $ctx.Response.ContentLength64 = $bytes.Length
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $ctx.Response.StatusCode = 404
    }
    $ctx.Response.Close()
  } catch {
    # Keep serving on transient client disconnect
  }
}
