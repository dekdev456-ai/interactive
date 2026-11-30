package com.aether.interactive;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.SystemClock;

import androidx.core.content.FileProvider;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class AppUpdater {

    public interface CheckCallback {
        void onResult(String resultJson);
    }

    public interface DownloadCallback {
        void onProgress(int percent, long downloadedBytes, long totalBytes);
        void onDownloaded(File apkFile);
        void onError(String message);
    }

    private static final int CONNECT_TIMEOUT_MS = 12000;
    private static final int READ_TIMEOUT_MS = 18000;
    private static final int MAX_REDIRECTS = 5;

    private final ExecutorService executor = Executors.newSingleThreadExecutor();

    public void checkUpdate(String urlStr, long currentVersionCode, String currentVersionName, CheckCallback callback) {
        executor.execute(() -> {
            JSONObject out = new JSONObject();
            try {
                String trimmed = urlStr != null ? urlStr.trim() : "";
                if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
                    out.put("ok", false);
                    out.put("error", "URL must start with http:// or https://");
                    callback.onResult(out.toString());
                    return;
                }

                HttpURLConnection conn = openConnectionFollowingRedirects(trimmed);
                try {
                    int status = conn.getResponseCode();
                    if (status < 200 || status >= 300) {
                        out.put("ok", false);
                        out.put("error", "HTTP error " + status);
                        callback.onResult(out.toString());
                        return;
                    }

                    String body = readUtf8(conn.getInputStream());
                    JSONObject json = new JSONObject(body);

                    long latestCode = 0L;
                    String latestName = "";
                    String apkUrl = "";
                    String releaseNotes = "";
                    boolean hasUpdate;

                    if (json.has("tag_name") && json.has("assets")) {
                        latestName = normalizeVersionTag(json.optString("tag_name", ""));
                        releaseNotes = json.optString("body", "").trim();
                        JSONArray assets = json.optJSONArray("assets");
                        if (assets != null) {
                            for (int i = 0; i < assets.length(); i++) {
                                JSONObject asset = assets.optJSONObject(i);
                                if (asset == null) continue;
                                String assetName = asset.optString("name", "").toLowerCase(Locale.US);
                                String dlUrl = asset.optString("browser_download_url", "");
                                if (assetName.endsWith(".apk") && !dlUrl.isEmpty()) {
                                    apkUrl = dlUrl;
                                    break;
                                }
                            }
                        }
                        hasUpdate = !latestName.isEmpty() && compareDottedVersions(latestName, currentVersionName) > 0;
                    } else {
                        latestCode = json.optLong("versionCode", 0L);
                        latestName = json.optString("versionName", "").trim();
                        apkUrl = json.optString("apkUrl", "");
                        releaseNotes = json.optString("releaseNotes", "");
                        hasUpdate = latestCode > 0L ? (latestCode > currentVersionCode)
                                : (!latestName.isEmpty() && compareDottedVersions(normalizeVersionTag(latestName), currentVersionName) > 0);
                    }

                    out.put("ok", true);
                    out.put("hasUpdate", hasUpdate);
                    out.put("latestVersionCode", latestCode);
                    out.put("latestVersionName", latestName.isEmpty() ? ("Build " + latestCode) : latestName);
                    out.put("apkUrl", apkUrl);
                    out.put("releaseNotes", releaseNotes);
                    callback.onResult(out.toString());
                } finally {
                    conn.disconnect();
                }
            } catch (Exception e) {
                try {
                    out.put("ok", false);
                    out.put("error", e.getMessage() != null ? e.getMessage() : "Update check failed");
                } catch (Exception ignored) {
                }
                callback.onResult(out.toString());
            }
        });
    }

    public void downloadApk(Context context, String apkUrl, DownloadCallback callback) {
        executor.execute(() -> {
            File updatesDir = new File(context.getCacheDir(), "updates");
            if (!updatesDir.exists() && !updatesDir.mkdirs()) {
                callback.onError("Cannot create updates cache directory");
                return;
            }
            File partFile = new File(updatesDir, "aether-update.apk.part");
            File finalFile = new File(updatesDir, "aether-update.apk");

            HttpURLConnection conn = null;
            try {
                conn = openConnectionFollowingRedirects(apkUrl);
                int status = conn.getResponseCode();
                if (status < 200 || status >= 300) {
                    callback.onError("Download failed (HTTP " + status + ")");
                    return;
                }
                long totalBytes = conn.getContentLengthLong();
                try (InputStream in = new BufferedInputStream(conn.getInputStream());
                     FileOutputStream out = new FileOutputStream(partFile)) {
                    byte[] buffer = new byte[8192];
                    byte[] header = new byte[4];
                    int headerBytes = 0;
                    long downloaded = 0L;
                    long lastEmitMs = 0L;
                    int read;
                    while ((read = in.read(buffer)) != -1) {
                        if (headerBytes < 4) {
                            int copyLen = Math.min(4 - headerBytes, read);
                            System.arraycopy(buffer, 0, header, headerBytes, copyLen);
                            headerBytes += copyLen;
                            if (headerBytes == 4 && !isZipApkHeader(header)) {
                                callback.onError("Downloaded file is not a valid APK");
                                return;
                            }
                        }
                        out.write(buffer, 0, read);
                        downloaded += read;
                        long now = SystemClock.elapsedRealtime();
                        if (now - lastEmitMs >= 150L) {
                            lastEmitMs = now;
                            int pct = totalBytes > 0 ? (int) Math.min(99L, (downloaded * 100L) / totalBytes) : -1;
                            callback.onProgress(pct, downloaded, totalBytes);
                        }
                    }
                    if (headerBytes < 4 || !isZipApkHeader(header)) {
                        callback.onError("Empty or invalid APK package");
                        return;
                    }
                    out.flush();
                    callback.onProgress(100, downloaded, totalBytes > 0 ? totalBytes : downloaded);
                }

                if (finalFile.exists() && !finalFile.delete()) {
                    callback.onError("Cannot overwrite cached APK");
                    return;
                }
                if (!partFile.renameTo(finalFile)) {
                    callback.onError("Failed to finalize APK");
                    return;
                }
                callback.onDownloaded(finalFile);
            } catch (Exception e) {
                if (partFile.exists()) partFile.delete();
                callback.onError(e.getMessage() != null ? e.getMessage() : "APK download failed");
            } finally {
                if (conn != null) conn.disconnect();
            }
        });
    }

    public void installApk(Context context, File apkFile) {
        Uri apkUri = FileProvider.getUriForFile(context, context.getPackageName() + ".fileprovider", apkFile);
        Intent intent = new Intent(Intent.ACTION_VIEW);
        intent.setDataAndType(apkUri, "application/vnd.android.package-archive");
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_GRANT_READ_URI_PERMISSION);
        context.startActivity(intent);
    }

    public void shutdown() {
        executor.shutdownNow();
    }

    private static HttpURLConnection openConnectionFollowingRedirects(String urlStr) throws IOException {
        String currentUrl = urlStr;
        for (int i = 0; i <= MAX_REDIRECTS; i++) {
            URL url = new URL(currentUrl);
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(CONNECT_TIMEOUT_MS);
            conn.setReadTimeout(READ_TIMEOUT_MS);
            conn.setRequestProperty("User-Agent", "AetherInteractive-Updater");
            int code = conn.getResponseCode();
            if (code == HttpURLConnection.HTTP_MOVED_PERM || code == HttpURLConnection.HTTP_MOVED_TEMP
                    || code == HttpURLConnection.HTTP_SEE_OTHER || code == 307 || code == 308) {
                String location = conn.getHeaderField("Location");
                conn.disconnect();
                if (location == null || location.isEmpty()) throw new IOException("Redirect without Location header");
                currentUrl = new URL(url, location).toString();
                continue;
            }
            return conn;
        }
        throw new IOException("Too many redirects");
    }

    private static String readUtf8(InputStream in) throws IOException {
        try (BufferedInputStream bis = new BufferedInputStream(in);
             ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            byte[] buf = new byte[4096];
            int n;
            while ((n = bis.read(buf)) != -1) baos.write(buf, 0, n);
            return baos.toString(StandardCharsets.UTF_8.name());
        }
    }

    private static boolean isZipApkHeader(byte[] header) {
        return header.length >= 4 && header[0] == 0x50 && header[1] == 0x4B && header[2] == 0x03 && header[3] == 0x04;
    }

    private static String normalizeVersionTag(String raw) {
        if (raw == null) return "";
        String s = raw.trim();
        return (s.startsWith("v") || s.startsWith("V")) ? s.substring(1).trim() : s;
    }

    private static int compareDottedVersions(String a, String b) {
        String[] pa = (a == null ? "" : a).split("[^0-9]+");
        String[] pb = (b == null ? "" : b).split("[^0-9]+");
        int max = Math.max(pa.length, pb.length);
        for (int i = 0; i < max; i++) {
            int va = (i < pa.length && !pa[i].isEmpty()) ? parseIntSafe(pa[i]) : 0;
            int vb = (i < pb.length && !pb[i].isEmpty()) ? parseIntSafe(pb[i]) : 0;
            if (va != vb) return Integer.compare(va, vb);
        }
        return (a == null ? "" : a).compareToIgnoreCase(b == null ? "" : b);
    }

    private static int parseIntSafe(String s) {
        try { return Integer.parseInt(s); } catch (NumberFormatException e) { return 0; }
    }
}
