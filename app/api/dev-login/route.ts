import { NextResponse } from 'next/server';
import { createHmac } from 'node:crypto';
export async function POST(request: Request) {
 if (process.env.NODE_ENV !== 'development') return NextResponse.json({error:'Development login is disabled.'},{status:404});
 const username = process.env.DEVELOPMENT_LOGIN_USERNAME, password = process.env.DEVELOPMENT_LOGIN_PASSWORD, secret = process.env.DEVELOPMENT_AUTH_SECRET;
 if (!username || !password || !secret || secret.length < 32) return NextResponse.json({error:'Configure server-only development credentials and a 32+ character secret.'},{status:503});
 const body = await request.json().catch(()=>({}));
 if (body.username !== username || body.password !== password) return NextResponse.json({error:'بيانات الدخول غير صحيحة.'},{status:401});
 const payload = Buffer.from(JSON.stringify({sub:'local-development',exp:Date.now()+8*60*60*1000})).toString('base64url');
 const signature = createHmac('sha256',secret).update(payload).digest('base64url');
 const response = NextResponse.json({ok:true}); response.cookies.set('malik_dev_session',`${payload}.${signature}`,{httpOnly:true,secure:false,sameSite:'lax',path:'/',maxAge:8*60*60}); return response;
}
