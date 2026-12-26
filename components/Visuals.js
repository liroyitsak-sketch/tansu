"use client";
import {useState,useEffect} from "react";
import {TansuMark,GarmentIcon} from "./Marks";
import {referencePhoto} from "../lib/catalog";
import {SWATCH} from "../lib/engine";
export function Logo(){return <a className="brand" href="/" aria-label="Tansu home"><TansuMark size={58} stroke="#D9A867"/><span>tansu.</span></a>}
export function Garment({item,large=false}) {
 const [failed,setFailed]=useState(false);
 useEffect(()=>setFailed(false),[item.photo,item.id,item.photoId]);
 const color=SWATCH[item.color]||"#b5aa96";
 const reference=referencePhoto(item);
 const src=item.photo||(reference?"/photos/"+reference+".webp":null);
 return <div className={'garment '+(large?'large':'')} style={{background:color+'28'}}>
 {src&&!failed?<><img src={src} loading={large?"eager":"lazy"} alt={item.photo?item.name:"Illustrative "+item.name} onError={()=>setFailed(true)}/>{!item.photo&&<span className="reference-label">Example</span>}</>:<div className="garment-drawing" style={{color}}><GarmentIcon cat={item.cat} cut={item.cut} stroke={color==="#f5f3ee"?"#a29783":color} size={large?126:84}/></div>}
 </div>
}
export function EditorialPhoto({id,alt,className=""}){
 const [failed,setFailed]=useState(false),[loaded,setLoaded]=useState(false);
 return <div className={'editorial-photo '+className}><div className="photo-fallback"><TansuMark stroke="#A47551" size={100}/></div>{!failed&&<img src={'/photos/'+id+'.webp'} loading={className==='style-photo'?'lazy':'eager'} alt={alt} ref={el=>{if(el?.complete&&el.naturalWidth)setLoaded(true)}} onLoad={()=>setLoaded(true)} onError={()=>setFailed(true)} style={{opacity:loaded?1:0}}/>}</div>
}
