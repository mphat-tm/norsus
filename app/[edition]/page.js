import Link from 'next/link';import {notFound} from 'next/navigation';import {Search} from 'lucide-react';import {db,EDITIONS,TYPES} from '@/lib/db';import Card from '@/components/Card';
export const dynamic='force-dynamic';
export default async function List({params,searchParams}){const ed=params.edition;if(!EDITIONS[ed])notFound();
const {q='',type=''}=searchParams;let query=db().from('resources').select('*').eq('edition',ed).order('created_at',{ascending:false});
if(type)query=query.eq('type',type);if(q)query=query.or(`title.ilike.%${q.replace(/[,()%]/g,' ')}%,author.ilike.%${q.replace(/[,()%]/g,' ')}%`);
const {data}=await query;const href=t=>`/${ed}?${new URLSearchParams({...(q&&{q}),...(t&&{type:t})})}`;
return(<div><h1 className={`text-3xl font-extrabold ${EDITIONS[ed].color}`}>{EDITIONS[ed].name}</h1>
<form className="relative mt-5 max-w-md"><Search size={16} className="absolute left-3 top-3 text-mute"/><input name="q" defaultValue={q} placeholder="Tìm theo tên hoặc tác giả" className="inp pl-9"/>{type&&<input type="hidden" name="type" value={type}/>}</form>
<div className="flex flex-wrap gap-2 mt-4 text-sm">{['',...TYPES].map(t=><Link key={t} href={href(t)} className={`px-3 py-1 rounded border ${type===t?'bg-ink text-deep border-ink':'border-edge text-mute hover:text-ink'}`}>{t||'Tất cả'}</Link>)}</div>
<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">{data?.map(r=><Card key={r.id} r={r}/>)}</div>
{!data?.length&&<p className="text-mute mt-8">Không tìm thấy kết quả. Thử bỏ bộ lọc hoặc đổi từ khóa.</p>}</div>)}
