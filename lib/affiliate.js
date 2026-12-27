// Only verified exact products from approved affiliate programs can be linked.
// Commission data is optional and never affects outfit or candidate ranking.
export const approvedOffers = [];
export const CORE_RETAILERS = [{id:"amazon",name:"Amazon"},{id:"asos",name:"ASOS"}];
const retailerId = o => o.provider==="amazon"?"amazon":o.retailer==="asos"||o.name?.toLowerCase()==="asos"?"asos":o.retailer||o.provider;
const validScore = n => typeof n==="number"&&Number.isFinite(n)&&n>=0;
function compareOffers(a,b){
 // Fit/quality and price-value review precede any commercial tie-break.
 const editorial=(b.editorialScore??0)-(a.editorialScore??0);
 if(editorial)return editorial;
 const value=(b.valueScore??0)-(a.valueScore??0);
 if(value)return value;
 if([a.editorialScore,b.editorialScore,a.valueScore,b.valueScore,a.verifiedEpc,b.verifiedEpc].every(validScore)){
  const commercial=b.verifiedEpc-a.verifiedEpc;
  if(commercial)return commercial;
 }
 return a.product.localeCompare(b.product);
}
export function retailerOptions(candidate,department="all",config={}){
 const tag=config.tag??process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG;
 const enabled=config.amazonEnabled??process.env.NEXT_PUBLIC_AMAZON_PROPERTY_APPROVED==="true";
 const offers=config.offers??approvedOffers;
 return offers.filter(o=>o.itemId===candidate.id&&o.approved===true&&o.productVerified===true&&typeof o.product==="string"&&o.product.trim()&&
  (department==="all"||o.department===department||o.department==="all"))
 .flatMap(o=>{
  const retailer=retailerId(o);
  const details={retailer,product:o.product,department:o.department,fitNote:o.fitNote||null,editorialScore:validScore(o.editorialScore)?o.editorialScore:undefined,valueScore:validScore(o.valueScore)?o.valueScore:undefined,verifiedEpc:validScore(o.verifiedEpc)?o.verifiedEpc:undefined};
  if(o.provider==="amazon"){
   if(!enabled||!tag||!/^[a-z0-9-]+-20$/i.test(tag)||!/^([A-Z0-9]{10})$/.test(o.asin||""))return [];
   return [{...details,provider:"amazon",name:"Amazon",url:"https://www.amazon.com/dp/"+o.asin+"?tag="+encodeURIComponent(tag),tracked:true}];
  }
  try{
   const u=new URL(o.url),productUrl=new URL(o.productUrl);
   if(u.protocol!=="https:"||productUrl.protocol!=="https:"||!o.networkApproved||u.href===productUrl.href)return [];
   // Require exact ASOS product pages, not categories or untracked search URLs.
   if(retailer==="asos"&&(!/(^|\.)asos\.com$/i.test(productUrl.hostname)||!/\/prd\/\d+(?:\/|$)/.test(productUrl.pathname)))return [];
   // A network link must have been generated and verified against this exact destination.
   if(o.destinationVerified!==true)return [];
   return [{...details,provider:o.provider,name:retailer==="asos"?"ASOS":o.name,url:u.href,tracked:true}];
  }catch{return []}
 }).sort(compareOffers);
}
export function retailerComparison(candidate,department="all",config={}){
 const options=retailerOptions(candidate,department,config);
 const extras=[...new Set(options.map(o=>o.retailer))].filter(id=>!CORE_RETAILERS.some(r=>r.id===id)).map(id=>({id,name:options.find(o=>o.retailer===id).name}));
 return [...CORE_RETAILERS,...extras].map(r=>({...r,offer:options.find(o=>o.retailer===r.id)||null}));
}
export function retailerLink(candidate,department){return retailerOptions(candidate,department)[0]?.url??null;}
