import './globals.css';import Link from 'next/link';import {Bricolage_Grotesque,Be_Vietnam_Pro} from 'next/font/google';import {Blocks,Shield} from 'lucide-react';
const head=Bricolage_Grotesque({subsets:['latin','latin-ext','vietnamese'],variable:'--f-head'});
const body=Be_Vietnam_Pro({subsets:['latin','latin-ext','vietnamese'],weight:['400','500','600'],variable:'--f-body'});
export const metadata={title:'BlockVault - Kho tài nguyên Minecraft',description:'Resource pack, texture pack, mod, addon cho Minecraft Java và Bedrock'};
export default function L({children}){return(<html lang="vi" className={`${head.variable} ${body.variable}`}><body>
<header className="border-b border-edge bg-slab/80 backdrop-blur sticky top-0 z-10"><div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-6">
<Link href="/" className="flex items-center gap-2 font-head font-bold text-lg"><Blocks size={22} className="text-grass"/>BlockVault</Link>
<nav className="flex gap-5 text-sm text-mute"><Link href="/java" className="hover:text-grass">Java</Link><Link href="/bedrock" className="hover:text-lapis">Bedrock</Link></nav>
<Link href="/admin" className="ml-auto text-mute hover:text-ink" aria-label="Quản trị"><Shield size={18}/></Link></div></header>
<main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
<footer className="border-t border-edge py-6 text-center text-xs text-mute">BlockVault không liên kết với Mojang hay Microsoft.</footer></body></html>)}
