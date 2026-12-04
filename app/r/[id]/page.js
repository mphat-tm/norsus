import {notFound} from 'next/navigation';import Link from 'next/link';import {Download,User,ArrowLeft,Calendar} from 'lucide-react';import {db,EDITIONS} from '@/lib/db';
export const dynamic='force-dynamic';
export default async function Detail({params}){const {data:r}=await db().from('resources').select('*').eq('id',params.id).single();if(!r)notFound();const e=EDITIONS[r.edition];
return(<div><Link href={`/${r.edition}`} className="inline-flex items-center gap-1 text-sm text-mute hover:text-ink mb-4"><ArrowLeft size={15}/>{e.name}</Link>
<div className="grid md:grid-cols-[1fr_300px] gap-8"><div>
<div className="aspect-video bg-slab rounded overflow-hidden border border-edge">{r.thumbnail&&<img src={r.thumbnail} alt={r.title} className="w-full h-full object-cover"/>}</div>
<h2 className="text-xl font-bold mt-8 mb-2">Giới thiệu</h2><p className="text-mute whitespace-pre-line leading-relaxed max-w-prose">{r.description||r.summary}</p></div>
<aside className="space-y-4"><div className="bg-slab border border-edge rounded p-5 space-y-4"><div className={`text-sm font-medium ${e.color}`}>{e.name} · {r.type}</div>
<h1 className="text-2xl font-extrabold leading-tight">{r.title}</h1>
<ul className="text-sm text-mute space-y-2"><li className="flex gap-2 items-center"><User size={15}/>Tác giả: <span className="text-ink">{r.author}</span></li>
<li className="flex gap-2 items-center"><Download size={15}/>{r.downloads.toLocaleString('vi-VN')} lượt tải</li>
<li className="flex gap-2 items-center"><Calendar size={15}/>Minecraft {r.mc_version||'mọi phiên bản'}{r.version&&`, bản ${r.version}`}</li></ul>
<a href={`/api/download/${r.id}`} className="btn w-full justify-center"><Download size={16}/>Tải xuống</a></div></aside></div></div>)}
