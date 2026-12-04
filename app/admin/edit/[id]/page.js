import {redirect} from 'next/navigation';import {db,TYPES} from '@/lib/db';import {isAdmin} from '@/lib/auth';import {save} from '../../actions';
export const dynamic='force-dynamic';
const F=({l,children})=><label className="block text-sm"><span className="text-mute">{l}</span><div className="mt-1">{children}</div></label>;
export default async function Edit({params}){if(!isAdmin())redirect('/admin');
const r=params.id==='new'?{}:(await db().from('resources').select('*').eq('id',params.id).single()).data||{};
return(<form action={save} className="max-w-2xl space-y-4"><h1 className="text-2xl font-bold">{r.id?'Sửa tài nguyên':'Thêm tài nguyên'}</h1><input type="hidden" name="id" value={r.id||''}/>
<div className="grid grid-cols-2 gap-4"><F l="Phiên bản game"><select name="edition" defaultValue={r.edition||'java'} className="inp"><option value="java">Java Edition</option><option value="bedrock">Bedrock Edition</option></select></F>
<F l="Loại"><select name="type" defaultValue={r.type||TYPES[0]} className="inp">{TYPES.map(t=><option key={t}>{t}</option>)}</select></F></div>
<F l="Tên"><input name="title" defaultValue={r.title} className="inp" required/></F>
<F l="Tác giả"><input name="author" defaultValue={r.author} className="inp" required/></F>
<div className="grid grid-cols-2 gap-4"><F l="Phiên bản mod/pack"><input name="version" defaultValue={r.version} className="inp"/></F><F l="Minecraft hỗ trợ"><input name="mc_version" defaultValue={r.mc_version} placeholder="1.21.x" className="inp"/></F></div>
<F l="Mô tả ngắn"><input name="summary" defaultValue={r.summary} className="inp"/></F>
<F l="Mô tả chi tiết"><textarea name="description" defaultValue={r.description} rows={6} className="inp"/></F>
<F l="Link tải xuống (Mediafire, Drive, GitHub, ...)"><input name="download_url" type="url" defaultValue={r.download_url} className="inp" required/></F>
<F l="Ảnh bìa: dán link"><input name="thumbnail" defaultValue={r.thumbnail} className="inp"/></F>
<F l="hoặc tải ảnh lên (tối đa 4 MB)"><input name="file" type="file" accept="image/*" className="inp"/></F>
<button className="btn">Lưu</button></form>)}
