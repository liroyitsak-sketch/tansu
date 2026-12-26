"use client";
import {useState,useEffect} from "react";
import {TansuMark,GarmentIcon} from "./Marks";
import {garmentVisual} from "../lib/garments";
import {SWATCH} from "../lib/engine";
export function Logo(){return <a className="brand" href="/" aria-label="Tansu home"><TansuMark size={58} stroke="#D9A867"/><span>tansu.</span></a>}
export function Garment({item,large=false}) {
 const [failed,setFailed]=useState(false);
 useEffect(()=>setFailed(false),[item.photo,item.id,item.cut,item.color]);
 const color=SWATCH[item.color]||"#b5aa96";
 const visual=garmentVisual(item);
 const src=item.photo;
 return <div className={'garment '+(large?'large ':'')+(!src?'isolated':'')} style={{background:color+'28'}}>
 {src&&!failed?<img src={src} alt={item.name} loading={large?"eager":"lazy"} onError={()=>setFailed(true)}/>:visual&&!failed?<><div className="atlas-cell"><img className="atlas-image" src={'/garments/atlas-'+visual.sheet+'.webp'} alt={"Illustration of "+item.name} loading={large?"eager":"lazy"} style={{left:-(visual.slot%4)*100+"%",top:-Math.floor(visual.slot/4)*100+"%"}} onError={()=>setFailed(true)}/></div><span className="reference-label">Illustration</span></>:<div className="garment-drawing" style={{color}}><GarmentIcon cat={item.cat} cut={item.cut} stroke={color==="#f5f3ee"?"#a29783":color} size={large?126:84}/></div>}
 </div>
}
export function EditorialPhoto({id,alt,className=""}){
 const [failed,setFailed]=useState(false),[loaded,setLoaded]=useState(false);
 return <div className={'editorial-photo '+className}><div className="photo-fallback"><TansuMark stroke="#A47551" size={100}/></div>{!failed&&<img src={'/photos/'+id+'.webp'} loading={className==='style-photo'?'lazy':'eager'} alt={alt} ref={el=>{if(el?.complete&&el.naturalWidth)setLoaded(true)}} onLoad={()=>setLoaded(true)} onError={()=>setFailed(true)} style={{opacity:loaded?1:0}}/>}</div>
}
