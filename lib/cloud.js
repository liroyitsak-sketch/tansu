import {createClient} from "@supabase/supabase-js";
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
let client;
export const cloudEnabled=Boolean(url&&key);
export function cloudClient(){return cloudEnabled?(client??=createClient(url,key)):null}
export async function readSnapshot(s,user){
 const {data,error}=await s.from("wardrobe_snapshots").select("state,revision").eq("user_id",user.id).maybeSingle();
 if(error)throw error;return data;
}
const toDataURL=blob=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob)});
export async function restoreSnapshot(s,user,row){
 const wardrobe=await Promise.all(row.state.wardrobe.map(async item=>{
  if(!item.cloudPhoto)return item;
  if(!item.cloudPhoto.startsWith(user.id+"/"))throw Error("Invalid photo ownership.");
  const {data,error}=await s.storage.from("wardrobe-photos").download(item.cloudPhoto);
  if(error)throw error;return {...item,photo:await toDataURL(data)};
 }));
 return {...row.state,wardrobe};
}
export async function saveSnapshot(s,user,state,revision){
 const wardrobe=[];
 for(const i of state.wardrobe){
  const {photo,photoRef,cloudPhoto,...item}=i;
  if(photo){
   const blob=await (await fetch(photo)).blob();
   if(blob.type!=="image/jpeg"||blob.size>3145728)throw Error("Photo must be a JPEG under 3 MB.");
   const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",await blob.arrayBuffer()))).map(x=>x.toString(16).padStart(2,"0")).join("");
   const path=user.id+"/"+hash+".jpg";
   if(cloudPhoto!==path){const {error}=await s.storage.from("wardrobe-photos").upload(path,blob,{upsert:true,contentType:"image/jpeg"});if(error)throw error}
   item.cloudPhoto=path;
  }else if(cloudPhoto?.startsWith(user.id+"/"))item.cloudPhoto=cloudPhoto;
  wardrobe.push(item);
 }
 const payload={user_id:user.id,state:{...state,wardrobe},revision:(revision??0)+1,updated_at:new Date().toISOString()};
 const q=revision==null?s.from("wardrobe_snapshots").insert(payload):s.from("wardrobe_snapshots").update(payload).eq("user_id",user.id).eq("revision",revision);
 const {data,error}=await q.select("revision").maybeSingle();
 if(error||!data)throw Error("Backup could not be saved. Reload the account backup before trying again.");
 return data.revision;
}
