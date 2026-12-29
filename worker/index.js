// Cloudflare Worker for erickimrealty.com: contact form, www redirect, noindex on temporary hosts.
// The form code is the same file Netlify uses. The two DDF test functions are not carried over:
// the listing sync runs in Supabase (ddf-sync).
import { handler as contact } from "../netlify/functions/contact.ts";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.erickimrealty.com") return Response.redirect("https://erickimrealty.com" + url.pathname + url.search, 301);
    if (url.pathname === "/.netlify/functions/contact" || url.pathname === "/api/contact") {
      const out = await contact({ httpMethod: request.method, body: await request.text() });
      return new Response(out.body, { status: out.statusCode, headers: out.headers });
    }
    if (/^\/(api|\.netlify)\//.test(url.pathname)) return new Response("Not found", { status: 404 });
    let res = await env.ASSETS.fetch(request);
    if (/\.(workers|designpreview)\.dev$/.test(url.hostname)) {
      res = new Response(res.body, res);
      res.headers.set("X-Robots-Tag", "noindex, nofollow");
    }
    return res;
  },
};
