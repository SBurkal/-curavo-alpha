"use client";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
export function SearchBox({large=false}:{large?:boolean}){const [q,setQ]=useState("");const router=useRouter();function submit(e:FormEvent){e.preventDefault();router.push(`/medicin?q=${encodeURIComponent(q)}`)}return <form onSubmit={submit} className={`searchbox ${large?"large":""}`}><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Søg efter medicin, aktivt stof eller tilstand…" aria-label="Søg medicin"/><button>Søg</button></form>}
