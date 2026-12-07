'use client';
import { useEffect,useState } from 'react'; import { getSupabase,isSupabaseConfigured } from '@/lib/supabase/client'; import { AlertTriangle,Database } from 'lucide-react';
export type Row=Record<string,any>;
export function useTable(table:string){const [rows,setRows]=useState<Row[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState('');const [configured]=useState(isSupabaseConfigured());
 async function refresh(){const db=getSupabase();if(!db){setLoading(false);return;}setLoading(true);const {data,error}=await db.from(table).select('*').order('created_at',{ascending:false}).limit(100);if(error)setError(error.message);else{setError('');setRows(data||[]);}setLoading(false);}
 useEffect(()=>{void refresh();},[table]);
 async function insert(values:Row){const db=getSupabase();if(!db)throw new Error('إعداد Supabase مطلوب لحفظ البيانات.');const {error}=await db.from(table).insert(values);if(error)throw error;await refresh();}
 async function update(id:string,values:Row){const db=getSupabase();if(!db)throw new Error('إعداد Supabase مطلوب لحفظ البيانات.');const {error}=await db.from(table).update(values).eq('id',id);if(error)throw error;await refresh();}
 async function remove(id:string){const db=getSupabase();if(!db)throw new Error('إعداد Supabase مطلوب لحذف البيانات.');const {error}=await db.from(table).delete().eq('id',id);if(error)throw error;await refresh();}
 return {rows,loading,error,configured,insert,update,remove,refresh};}
export function ConfigNotice(){return <div className="glass rounded-2xl p-4 flex gap-3 text-sm text-amber-100/90"><Database size={18} className="shrink-0 text-amber-300"/><div><b>قاعدة البيانات غير مهيأة</b><p className="muted mt-1">أضف NEXT_PUBLIC_SUPABASE_URL وNEXT_PUBLIC_SUPABASE_ANON_KEY في ملف البيئة، ثم نفّذ database/schema.sql. لا تُحفظ البيانات حتى يكتمل الإعداد.</p></div></div>}
export function ErrorNotice({message}:{message:string}){return message?<p role="alert" className="text-sm text-rose-300 flex gap-2"><AlertTriangle size={16}/>{message}</p>:null}
