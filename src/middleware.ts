import { defineMiddleware } from "astro:middleware";

// Keep one canonical address per page: /about → /about/ (as the static host did).
export const onRequest = defineMiddleware((context, next) => {
  const { pathname, search } = context.url;
  if (context.request.method === "GET" && !pathname.endsWith("/") && !/\.\w+$|^\/(_|media\/)/.test(pathname)) {
    // Collapse leading slashes so "//host" can't become an off-site redirect.
    return context.redirect(pathname.replace(/^\/+/, "/") + "/" + search, 301);
  }
  return next();
});
