import {ARTICLES} from "./articles.js";
export const TOPICS=[
 {slug:"winter",season:"Winter",title:"Winter outfits",description:"Warm layers, knitwear, boots and coats that work together in a small wardrobe."},
 {slug:"spring",season:"Spring",title:"Spring outfits",description:"Light layers, fresh colour palettes and versatile staples for changing temperatures."},
 {slug:"summer",season:"Summer",title:"Summer outfits",description:"Breathable fabrics, comfortable shoes and simple combinations for heat and travel."},
 {slug:"autumn",season:"Autumn",title:"Autumn outfits",description:"Transitional layering, rich neutrals and practical outfit formulas for cooler days."},
 {slug:"holiday",season:"Holiday",title:"Holiday & Christmas outfits",description:"Christmas dinners, New Year's Eve and festive outfits you can wear again."},
 {slug:"essentials",season:"Essentials",title:"Wardrobe essentials & occasions",description:"Build a capsule wardrobe, dress for work and weddings, and buy smarter with versatile pieces."},
];
export const topicUrl=t=>"/journal/topics/"+t.slug;
export const topicBySlug=slug=>TOPICS.find(t=>t.slug===slug);
export const topicBySeason=season=>TOPICS.find(t=>t.season===season);
export const topicArticles=t=>ARTICLES.filter(a=>a.season===t.season);
export const SITE_PAGES=[["Home","/"],["Wardrobe app","/app"],["Style journal","/journal"],["About Tansu","/about"],["Contact","/contact"],["Site map","/site-map"],["Privacy policy","/privacy"],["Terms","/terms"],["Cookie notice","/cookies"],["Affiliate disclosure","/affiliate-disclosure"]];
export const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||"https://tansu-seven.vercel.app";
export function breadcrumbData(items){return {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map(([name,path],i)=>({"@type":"ListItem",position:i+1,name,item:new URL(path,siteUrl).href}))}}
