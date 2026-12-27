"use client";
import {ArrowUpRight,ShoppingBag} from "lucide-react";
import {retailerComparison} from "../lib/affiliate";
import {event} from "../lib/storage";
const checks={top:"Match the colour, neckline and fit. Check fabric weight for your weather.",bottom:"Match the colour and cut. Check waist, rise, inseam and fabric.",shoe:"Match the colour and shoe type. Check sizing, comfort and sole.",outer:"Match the colour and silhouette. Check room for layers and weather suitability."};
export default function RetailerComparison({candidate,department,source="buy",unlocked,compact=false}){
 const choices=retailerComparison(candidate,department);
 return <section className={"retailer-comparison "+(compact?"retailer-compact":"")} aria-label={"Compare stores for "+candidate.name}>
 <div className="retailer-heading"><strong>Compare where to buy</strong><span>{choices.filter(x=>x.offer).length} verified</span></div>
 {!compact&&<p className="retailer-check">{checks[candidate.cat]||"Check fit, fabric, and colour before ordering."}</p>}
 <div className="retailer-grid">{choices.map(({id,name,offer})=><article key={id} className="retailer-option">
 <div className="retailer-name"><ShoppingBag size={15}/><strong>{name}</strong></div>
 {offer?<><p className="retailer-product">{offer.product}</p>{offer.fitNote&&<p className="retailer-check">{offer.fitNote}</p>}<a className="button gold retailer-cta" href={offer.url} rel="sponsored nofollow noopener noreferrer" target="_blank" onClick={()=>event("buy_click",{product:candidate.name,offer:offer.product,unlocked,provider:offer.provider,retailer:id,tracked:true,source})}>View product <ArrowUpRight size={14}/></a></>:<p className="retailer-pending">Verified offer not available yet.</p>}
 </article>)}</div>
 <p className="retailer-note">Check current price, sizing, shipping and returns at the retailer. Eligible links may earn us a commission. <a href="/affiliate-disclosure">Disclosure</a></p>
 </section>
}
