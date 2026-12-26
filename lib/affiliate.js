import {retailerSearchName} from "./profile.js";
// Approved deep links for each provider may be populated from the merchant's authorised feed.
// These links are strictly separated from the outfit ranking.
export const approvedLinks = {};
const amazonTag=process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG;
export function retailerOptions(candidate,department="all") {
 const name=retailerSearchName(candidate,department);
 const q=new URLSearchParams({k:name});
 if(amazonTag)q.set("tag",amazonTag);
 const approved=approvedLinks[candidate.id]||{};
 const options=[{provider:"amazon",name:"Amazon",url:approved.amazon||"https://www.amazon.com/s?"+q,tracked:Boolean(approved.amazon||amazonTag)}];
 options.push({provider:"asos",name:"ASOS",url:approved.asos||"https://www.asos.com/search/?"+new URLSearchParams({q:name}),tracked:Boolean(approved.asos)});
 for(const [provider,name] of [["awin","Awin partner"],["rakuten","Rakuten partner"],["cj","CJ partner"]]) {
  if(approved[provider])options.push({provider,name,url:approved[provider],tracked:true});
 }
 return options;
}
export function retailerLink(candidate){return retailerOptions(candidate)[0].url;}
