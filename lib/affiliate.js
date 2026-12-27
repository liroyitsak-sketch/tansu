// Only editorially reviewed, product-specific offers are displayed.
// Fill this with approved network links after the website is registered.
export const approvedOffers = [];
export function retailerOptions(candidate,department="all",config={}){
 const tag=config.tag??process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG;
 const enabled=config.amazonEnabled??process.env.NEXT_PUBLIC_AMAZON_PROPERTY_APPROVED==="true";
 const offers=config.offers??approvedOffers;
 return offers.filter(o=>o.itemId===candidate.id&&o.approved===true&&o.productVerified===true&&
  (department==="all"||o.department===department||o.department==="all"))
 .flatMap(o=>{
  if(o.provider==="amazon"){
   if(!enabled||!tag||!/^[a-z0-9-]+-20$/i.test(tag)||!/^([A-Z0-9]{10})$/.test(o.asin||""))return [];
   return [{provider:"amazon",name:"Amazon",url:"https://www.amazon.com/dp/"+o.asin+"?tag="+encodeURIComponent(tag),tracked:true,product:o.product}];
  }
  // Network-generated deep links must be enabled individually and reviewed.
  try{const u=new URL(o.url);if(u.protocol!=="https:"||!o.networkApproved||!o.product)return [];
  return [{provider:o.provider,name:o.name,url:u.href,tracked:true,product:o.product}]}catch{return []}
 });
}
export function retailerLink(candidate,department){return retailerOptions(candidate,department)[0]?.url??null;}
