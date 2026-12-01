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
    if (GOOGLE_VERIFICATION[pathname]) {
      return new Response(GOOGLE_VERIFICATION[pathname], {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
