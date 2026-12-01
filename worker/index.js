/**
 * Tiny Worker in front of the static site.
 * Cloudflare's "auto-trailing-slash" HTML handling redirects /file.html to /file,
 * which can make Google's verification-file check fail. So the Search Console
 * verification file is answered here directly, with no redirect.
 * Every other request is served from the static export in ./out as before.
 */
const GOOGLE_VERIFICATION = {
  "/googled037413074d57aad.html": "google-site-verification: googled037413074d57aad.html",
};

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    // Accept the file with or without ".html" / a trailing slash, in case a browser trims it.
    const key = Object.keys(GOOGLE_VERIFICATION).find(
      (k) => pathname === k || pathname === k.replace(/\.html$/, "") || pathname === k.replace(/\.html$/, "/"),
    );
    if (key) {
      return new Response(GOOGLE_VERIFICATION[key], {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
