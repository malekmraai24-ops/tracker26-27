import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
async function validDevCookie(value?: string) {
  if (!value || !process.env.DEVELOPMENT_AUTH_SECRET) return false;
  const [payload, signature] = value.split('.'); if (!payload || !signature) return false;
  try { const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(process.env.DEVELOPMENT_AUTH_SECRET), {name:'HMAC',hash:'SHA-256'}, false, ['verify']); const bytes = Uint8Array.from(atob(payload.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0)); const sig = Uint8Array.from(atob(signature.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0)); const ok = await crypto.subtle.verify('HMAC', key, sig, new TextEncoder().encode(payload)); return ok && JSON.parse(new TextDecoder().decode(bytes)).exp > Date.now(); } catch { return false; }
}
export async function middleware(request: NextRequest) {
 const response = NextResponse.next({request}); const {pathname} = request.nextUrl;
 if (pathname.startsWith('/_next') || pathname.startsWith('/api/dev-') || pathname === '/favicon.ico') return response;
 let authenticated = await validDevCookie(request.cookies.get('malik_dev_session')?.value);
 const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if (!authenticated && url && key) {
   const supabase = createServerClient(url,key,{cookies:{getAll:()=>request.cookies.getAll(),setAll:(cookies)=>cookies.forEach(({name,value,options})=>response.cookies.set(name,value,options))}});
   const {data:{user}} = await supabase.auth.getUser(); authenticated = Boolean(user);
 }
 if (pathname === '/login' && authenticated) return NextResponse.redirect(new URL('/dashboard',request.url));
 if (pathname !== '/login' && !pathname.startsWith('/api/') && !authenticated) return NextResponse.redirect(new URL('/login',request.url));
 return response;
}
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
