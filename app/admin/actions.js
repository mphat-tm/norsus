'use server';
import {redirect} from 'next/navigation';import {revalidatePath} from 'next/cache';import {db} from '@/lib/db';import {isAdmin,login,logout} from '@/lib/auth';
export async function doLogin(fd){if(!login(fd.get('pw')))redirect('/admin?err=1');redirect('/admin')}
export async function doLogout(){logout();redirect('/admin')}
export async function save(fd){if(!isAdmin())redirect('/admin');const s=db();const id=fd.get('id');
const row=Object.fromEntries(['edition','type','title','summary','description','author','version','mc_version','thumbnail','download_url'].map(k=>[k,(fd.get(k)||'').toString().trim()]));
const f=fd.get('file');if(f&&f.size>0){const name=`${Date.now()}-${f.name.replace(/[^\w.-]/g,'_')}`;const {error}=await s.storage.from('media').upload(name,f,{contentType:f.type});if(!error)row.thumbnail=s.storage.from('media').getPublicUrl(name).data.publicUrl}
if(id)await s.from('resources').update(row).eq('id',id);else await s.from('resources').insert(row);
revalidatePath('/','layout');redirect('/admin')}
export async function remove(fd){if(!isAdmin())redirect('/admin');await db().from('resources').delete().eq('id',fd.get('id'));revalidatePath('/','layout');redirect('/admin')}
