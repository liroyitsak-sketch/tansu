"use client";
import {useEffect,useState} from "react";
import {ArrowRight} from "lucide-react";
import {Garment} from "./Visuals";
import {retailerOptions} from "../lib/affiliate";
import {read,event} from "../lib/storage";
import {matchesDepartment} from "../lib/profile";
export default function ArticlePicks({pieces}){
 const [department,setDepartment]=useState("all");
 useEffect(()=>setDepartment(read("department","all")||"all"),[]);
 const matching=pieces.filter(p=>matchesDepartment(p,department));
 return <section className="article-picks" aria-label="Recommended wardrobe pieces"><h2>Pieces worth checking in your closet</h2><p className="subtle">Examples, not retailer product photos. Buy only a missing piece that suits your wardrobe. Only verified product-specific affiliate offers are shown.</p><div className="article-pick-grid">{matching.map(p=><article key={p.id} className="panel article-pick"><Garment item={p}/><h3>{p.name}</h3><a href={"/app?piece="+encodeURIComponent(p.id)} className="button primary">Check my wardrobe <ArrowRight size={15}/></a><div className="article-shops">{retailerOptions(p,department).map(shop=><a href={shop.url} key={shop.provider} target="_blank" rel="sponsored noopener noreferrer" onClick={()=>event("buy_click",{source:"journal",product:p.id,provider:shop.provider})}>Shop {shop.product || shop.name} on {shop.name} ↗</a>)}{!retailerOptions(p,department).length&&<small className="subtle">Verified shopping links coming soon.</small>}</div></article>)}</div>{!matching.length&&<a href="/app" className="button outline">Find pieces in your wardrobe</a>}<p className="subtle"><a href="/affiliate-disclosure">Affiliate disclosure</a> · Prices and availability are provided by the retailer.</p></section>
}
