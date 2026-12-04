import crypto from 'crypto';import {cookies} from 'next/headers';
const sig=()=>crypto.createHmac('sha256',process.env.ADMIN_SECRET||'x').update('admin').digest('hex');
export const isAdmin=()=>cookies().get('adm')?.value===sig();
export const login=pw=>{if(pw&&pw===process.env.ADMIN_PASSWORD){cookies().set('adm',sig(),{httpOnly:true,secure:process.env.NODE_ENV==='production',path:'/',maxAge:604800});return true}return false};
export const logout=()=>cookies().delete('adm');
