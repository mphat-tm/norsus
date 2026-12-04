import Link from 'next/link';import {Plus,Pencil,Trash2,LogOut} from 'lucide-react';import {db} from '@/lib/db';import {isAdmin} from '@/lib/auth';import {doLogin,doLogout,remove} from './actions';
export const dynamic='force-dynamic';
export default async function Admin({searchParams}){
if(!isAdmin())return(<form action={doLogin} className="max-w-sm mx-auto bg-slab border border-edge rounded p-6 space-y-4"><h1 className="text-2xl font-bold">Đăng nhập quản trị</h1>
<input name="pw" type="password" placeholder="Mật khẩu" className="inp" required/>{searchParams.err&&<p className="text-sm text-red-400">Mật khẩu không đúng.</p>}<button className="btn w-full justify-center">Đăng nhập</button></form>);
const {data}=await db().from('resources').select('id,title,author,edition,type,downloads').order('created_at',{ascending:false});
return(<div><div className="flex items-center gap-3 mb-6"><h1 className="text-2xl font-bold">Quản lý tài nguyên</h1><Link href="/admin/edit/new" className="btn ml-auto"><Plus size={16}/>Thêm mới</Link>
<form action={doLogout}><button className="btn2"><LogOut size={16}/>Thoát</button></form></div>
<div className="border border-edge rounded overflow-x-auto"><table className="w-full text-sm"><thead className="bg-slab text-mute text-left"><tr><th className="p-3">Tên</th><th>Phiên bản</th><th>Loại</th><th>Tác giả</th><th>Tải</th><th/></tr></thead><tbody>
{data?.map(r=><tr key={r.id} className="border-t border-edge"><td className="p-3 font-medium">{r.title}</td><td className={r.edition==='java'?'text-grass':'text-lapis'}>{r.edition==='java'?'Java':'Bedrock'}</td><td>{r.type}</td><td>{r.author}</td><td>{r.downloads}</td>
<td className="p-3"><div className="flex gap-2 justify-end"><Link href={`/admin/edit/${r.id}`} className="btn2 !px-2" aria-label="Sửa"><Pencil size={15}/></Link>
<form action={remove}><input type="hidden" name="id" value={r.id}/><button className="btn2 !px-2 hover:!text-red-400" aria-label="Xóa"><Trash2 size={15}/></button></form></div></td></tr>)}</tbody></table></div></div>)}
