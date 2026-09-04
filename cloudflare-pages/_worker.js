const SOURCE_ORIGIN = "https://site-creator-vinext-starter.kimimufli.workers.dev";
const PUBLIC_ORIGIN = "https://mufli-portfolio.pages.dev";

export default {
  async fetch(request) {
    const incomingUrl = new URL(request.url);
    const upstreamUrl = new URL(
      `${incomingUrl.pathname}${incomingUrl.search}`,
      SOURCE_ORIGIN,
    );

    const upstreamResponse = await fetch(new Request(upstreamUrl, request));
    const headers = new Headers(upstreamResponse.headers);

    const location = headers.get("location");
    if (location) {
      headers.set("location", location.replace(SOURCE_ORIGIN, PUBLIC_ORIGIN));
    }

    const contentType = headers.get("content-type") ?? "";
    if (contentType.includes("text/html")) {
      const html = (await upstreamResponse.text()).replaceAll(
        SOURCE_ORIGIN,
        PUBLIC_ORIGIN,
      );

      headers.delete("content-encoding");
      headers.delete("content-length");
      headers.delete("etag");
      headers.set("content-type", "text/html; charset=utf-8");

      return new Response(request.method === "HEAD" ? null : html, {
        status: upstreamResponse.status,
        statusText: upstreamResponse.statusText,
        headers,
      });
    }

    return new Response(request.method === "HEAD" ? null : upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers,
    });
  },
};
