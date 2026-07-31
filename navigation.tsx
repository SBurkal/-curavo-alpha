"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Bot, HeartPulse, Menu, Search, X } from "lucide-react";
import { useState } from "react";
const links = [{href:"/medicin",label:"Medicin",icon:Search},{href:"/behandling",label:"Behandlingsforløb",icon:HeartPulse},{href:"/ai",label:"Curavo AI",icon:Bot}];
export function Navigation(){const path=usePathname();const [open,setOpen]=useState(false);return <header><nav><Link className="brand" href="/"><span className="logo"><Activity size={22}/></span>curavo</Link><button className="menu" aria-label="Menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><div className={`navlinks ${open?"open":""}`}>{links.map(({href,label,icon:Icon})=><Link key={href} href={href} onClick={()=>setOpen(false)} className={path.startsWith(href)?"active":""}><Icon size={17}/>{label}</Link>)}<Link className="profile" href="/">SA</Link></div></nav></header>}
