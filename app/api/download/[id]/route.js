import {NextResponse} from 'next/server';import {db} from '@/lib/db';
export async function GET(req,{params}){const s=db();const {data:r}=await s.from('resources').select('download_url,downloads').eq('id',params.id).single();
if(!r)return new NextResponse('Not found',{status:404});await s.from('resources').update({downloads:r.downloads+1}).eq('id',params.id);return NextResponse.redirect(r.download_url);}
