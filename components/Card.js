import Link from 'next/link';import {Download,User} from 'lucide-react';import {EDITIONS} from '@/lib/db';
export default function Card({r}){const e=EDITIONS[r.edition];return(
<Link href={`/r/${r.id}`} className="group block bg-slab border border-edge rounded overflow-hidden hover:border-mute transition">
<div className={`h-1 ${e.bar}`}/>
<div className="aspect-video bg-deep overflow-hidden">{r.thumbnail&&<img src={r.thumbnail} alt={r.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-300"/>}</div>
<div className="p-4"><div className={`text-xs font-medium ${e.color}`}>{r.type} · {r.mc_version||'Mọi phiên bản'}</div>
<h3 className="font-bold text-base mt-1 line-clamp-1">{r.title}</h3>
<p className="text-sm text-mute mt-1 line-clamp-2 min-h-[2.5rem]">{r.summary}</p>
<div className="flex justify-between text-xs text-mute mt-3"><span className="flex items-center gap-1"><User size={13}/>{r.author}</span><span className="flex items-center gap-1"><Download size={13}/>{r.downloads.toLocaleString('vi-VN')}</span></div></div></Link>)}
