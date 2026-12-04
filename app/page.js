import Link from 'next/link';import {db} from '@/lib/db';import Card from '@/components/Card';
export const dynamic='force-dynamic';
export default async function Home(){const {data}=await db().from('resources').select('*').order('created_at',{ascending:false}).limit(8);
return(<div className="space-y-12">
<section><h1 className="text-4xl md:text-6xl font-extrabold max-w-3xl leading-[1.05]">Tài nguyên cho thế giới khối vuông của bạn.</h1>
<p className="text-mute mt-4 max-w-xl">Resource pack, texture pack, mod và addon, chia riêng cho từng phiên bản. Tải miễn phí, có ghi rõ tác giả.</p>
<div className="grid sm:grid-cols-2 gap-4 mt-8">
<Link href="/java" className="border-l-4 border-grass bg-slab p-6 rounded hover:bg-edge transition"><div className="font-head text-2xl font-bold text-grass">Java Edition</div><div className="text-sm text-mute mt-1">Mod, shader, resource pack cho PC</div></Link>
<Link href="/bedrock" className="border-l-4 border-lapis bg-slab p-6 rounded hover:bg-edge transition"><div className="font-head text-2xl font-bold text-lapis">Bedrock Edition</div><div className="text-sm text-mute mt-1">Addon, texture pack cho mọi nền tảng</div></Link></div></section>
<section><h2 className="text-2xl font-bold mb-4">Mới đăng</h2>
{data?.length?<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{data.map(r=><Card key={r.id} r={r}/>)}</div>:<p className="text-mute">Chưa có tài nguyên nào. Vào trang quản trị để thêm bài đầu tiên.</p>}</section></div>)}
