package br.com.clubepuzzle.app;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Collections;

public final class MainActivity extends Activity {
    private static final String HOME = "https://appassets.androidplatform.net/index.html";
    private static final int PHOTO = 101;
    private WebView web;
    private FrameLayout root;
    private ValueCallback<Uri[]> pending;
    private View expanded;
    private WebChromeClient.CustomViewCallback onCollapse;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        root = new FrameLayout(this);
        root.setBackgroundColor(0xff264a9a);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v,insets) -> {
                android.graphics.Insets safe = insets.getInsets(
                    WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                v.setPadding(safe.left,safe.top,safe.right,safe.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        web = new WebView(this);
        root.addView(web);
        setContentView(root);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !HOME.equals(request.getUrl().toString());
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                String path = url.getPath();
                if ("https".equals(url.getScheme()) && "appassets.androidplatform.net".equals(url.getAuthority())
                        && path != null && path.matches("/[a-zA-Z0-9_/-]+[.](html|js|css|jpg|wav)")) {
                    String mime = path.endsWith(".js") ? "application/javascript" :
                        path.endsWith(".css") ? "text/css" : path.endsWith(".jpg") ? "image/jpeg" :
                        path.endsWith(".wav") ? "audio/wav" : "text/html";
                    try {
                        return new WebResourceResponse(mime, mime.startsWith("text/") || mime.equals("application/javascript") ? "UTF-8" : null,
                            200,"OK",Collections.singletonMap("Cache-Control","no-store"),
                            getAssets().open(path.substring(1)));
                    } catch (IOException ignored) {}
                }
                return new WebResourceResponse("text/plain","UTF-8",404,"Not Found",null,
                    new ByteArrayInputStream(new byte[0]));
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (pending != null) pending.onReceiveValue(null);
                pending = cb;
                try {
                    startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"),PHOTO);
                } catch (android.content.ActivityNotFoundException e) {
                    pending = null;
                    cb.onReceiveValue(null);
                }
                return true;
            }
            @Override public void onShowCustomView(View view, CustomViewCallback cb) {
                if (expanded != null) { cb.onCustomViewHidden(); return; }
                expanded = view;
                onCollapse = cb;
                root.addView(view);
            }
            @Override public void onHideCustomView() { collapse(); }
        });
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0,this::back);
        }
        web.loadUrl(HOME);
    }

    private void collapse() {
        if (expanded == null) return;
        root.removeView(expanded);
        expanded = null;
        onCollapse.onCustomViewHidden();
        onCollapse = null;
    }
    @Override protected void onActivityResult(int code, int result, Intent intent) {
        super.onActivityResult(code,result,intent);
        if (code != PHOTO || pending == null) return;
        Uri uri = result == RESULT_OK && intent != null ? intent.getData() : null;
        ValueCallback<Uri[]> callback = pending;
        pending = null;
        boolean valid = uri != null && "content".equals(uri.getScheme());
        if (valid) {
            try {
                String type = getContentResolver().getType(uri);
                valid = type != null && type.startsWith("image/");
            } catch (SecurityException e) { valid = false; }
        }
        callback.onReceiveValue(valid ? new Uri[]{uri} : null);
    }
    private void back() {
        if (expanded != null) { collapse(); return; }
        web.evaluateJavascript("(function(){var h=document.getElementById('home');" +
            "if(!h||!h.hidden)return false;" +
            "document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));return true})()",
            result -> { if (!"true".equals(result)) finish(); });
    }
    @Override public void onBackPressed() { back(); }
    @Override protected void onPause() { web.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() {
        if (pending != null) pending.onReceiveValue(null);
        collapse();
        root.removeView(web);
        web.destroy();
        super.onDestroy();
    }
}
