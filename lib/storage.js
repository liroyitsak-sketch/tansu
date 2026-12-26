export function read(key,fallback){try{return JSON.parse(localStorage.getItem("tansu:"+key))??fallback}catch{return fallback}}
export function write(key,value){try{localStorage.setItem("tansu:"+key,JSON.stringify(value));return true}catch{return false}}
function db(){return new Promise((resolve,reject)=>{const req=indexedDB.open("tansu-photos",1);req.onupgradeneeded=()=>req.result.createObjectStore("photos");req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function run(mode,fn){const d=await db();return new Promise((resolve,reject)=>{const t=d.transaction("photos",mode);const r=fn(t.objectStore("photos"));t.oncomplete=()=>{d.close();resolve(r.result)};t.onerror=()=>{d.close();reject(t.error)}})}
export const getPhoto=id=>run("readonly",s=>s.get(id));
export const putPhoto=(id,data)=>run("readwrite",s=>s.put(data,id));
export const deletePhoto=id=>run("readwrite",s=>s.delete(id));
export function event(name,properties={}){if(typeof window==="undefined"||localStorage.getItem("tansu:consent")!=="analytics")return;const log=read("analytics",[]);write("analytics",[...log.slice(-199),{name,properties,time:new Date().toISOString()}]);window.dispatchEvent(new CustomEvent("tansu:analytics",{detail:{name,properties}}))}
export function dateKey(d=new Date()){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
