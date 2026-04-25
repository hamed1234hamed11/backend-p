export const config = {
  runtime: "edge",
};

const TARGET = "https://anti2.nimaweb.ru";

export default async function handler(req) {
  const url = new URL(req.url);

  const forwardUrl = TARGET + url.pathname + url.search;

  const headers = new Headers(req.headers);
  headers.set("host", new URL(TARGET).host);

  const res = await fetch(forwardUrl, {
    method: req.method,
    headers,
    body: req.body,
  });

  return new Response(res.body, {
    status: res.status,
    headers: res.headers,
  });
}
