import { randomBytes } from "node:crypto";
import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

function supabaseOrigin(): string | null {
  try { return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").origin; } catch { return null; }
}

// Painel: renova a sessão do Supabase antes da página ler os cookies (padrão do @supabase/ssr).
async function refreshAdminSession(request: NextRequest) {
  const pending: { name: string; value: string; options?: Record<string, unknown> }[] = [];
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        pending.push(...list);
      },
    },
  });
  await supabase.auth.getUser();
  const response = withSecurityHeaders(request);
  pending.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export function proxy(request: NextRequest): NextResponse | Promise<NextResponse> {
  const admin = request.nextUrl.pathname.startsWith("/admin");
  if (admin && supabaseOrigin() && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return refreshAdminSession(request);
  return withSecurityHeaders(request);
}

function withSecurityHeaders(request: NextRequest): NextResponse {
  const nonce = randomBytes(24).toString("base64");
  const dev = process.env.NODE_ENV === "development";
  const connect = ["'self'"];
  if (dev) connect.push("ws:", "wss:");
  const supabase = supabaseOrigin();
  if (supabase) connect.push(supabase);
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
    // React/GSAP use style attributes; this relaxation applies to styles only.
    "style-src 'self' 'unsafe-inline'",
    // Fotos novas do painel ficam no Storage do Supabase.
    `img-src 'self' data: blob:${supabase ? ` ${supabase}` : ""}`,
    "font-src 'self'",
    `connect-src ${connect.join(" ")}`,
    // Mapa da loja (Store.tsx). Só este iframe; frame-ancestors segue 'none'.
    "frame-src https://www.google.com",
    "object-src 'none'", "base-uri 'self'", "frame-ancestors 'none'", "form-action 'self'",
  ].join("; ");
  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|catalog/|brand/).*)"] };
