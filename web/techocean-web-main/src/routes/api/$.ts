import { createFileRoute } from "@tanstack/react-router";

// Relay local para o backend Spring Boot. A aplicação não depende mais de provedores externos.
const UPSTREAM = import.meta.env?.DEV ? "http://localhost:8080" : "http://localhost:8080";

async function relay({ request }: { request: Request }) {
  const url = new URL(request.url);
  const target = UPSTREAM + url.pathname.replace(/^\/api/, "") + url.search;
  const headers = new Headers();
  for (const name of ["authorization", "content-type", "accept"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const hasBody = !["GET", "HEAD"].includes(request.method);
  const res = await fetch(target, {
    method: request.method,
    headers,
    body: hasBody ? await request.arrayBuffer() : null,
  });
  const out = new Headers();
  const type = res.headers.get("content-type");
  if (type) out.set("content-type", type);
  return new Response(res.body, { status: res.status, headers: out });
}

export const Route = createFileRoute("/api/$")({
  server: {
    handlers: { GET: relay, POST: relay, PUT: relay, DELETE: relay, PATCH: relay },
  },
});
