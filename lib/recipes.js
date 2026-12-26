// Original outfit formulas informed by capsule-wardrobe and seasonal fashion reporting.
// Formulas never bypass the deterministic colour, weather or formality rules.
const lines=[
 ['Everyday uniform','classic','casual','tee','jeans','sneaker','','white|navy|grey','indigo|lightblue'],
 ['Weekend denim','classic','casual','sweater','jeans','sneaker','','grey|beige|navy','indigo|black'],
 ['Smart denim','classic','casual tailored','button','jeans','loafer','','white|lightblue','indigo|black'],
 ['Office essentials','classic','tailored','button','trousers','loafer','','white|lightblue','charcoal|navy|black'],
 ['Modern office','classic','tailored','button','trousers','heel','blazer','white|lightblue','black|charcoal'],
 ['The tailored knit','classic','tailored oldmoney','sweater','trousers','loafer','','grey|beige|navy','charcoal|navy|khaki'],
 ['After-hours polish','classic','tailored','button','trousers','heel','','white|black','black|navy'],
 ['Dark neutrals','classic','darkacademia tailored','sweater','trousers','boot','','black|grey','black|charcoal'],
 ['Quiet luxury','classic','oldmoney','sweater','trousers','loafer','blazer','camel|beige|navy','khaki|navy|beige'],
 ['The Oxford edit','classic','oldmoney tailored','button','trousers','loafer','blazer','white|lightblue','khaki|navy'],
 ['Clean layers','classic','cleangirl','tee','trousers','sneaker','','white|beige','white|beige'],
 ['Soft monochrome','classic','cleangirl','sweater','trousers','sneaker','','beige|grey','beige|grey'],
 ['Minimal city','classic','cleangirl tailored','button','skirt','heel','','white|beige','black|beige'],
 ['Seaside uniform','classic','coastal','button','shorts','sandal','','white|lightblue','indigo|khaki'],
 ['Linen afternoon','classic','coastal','button','trousers','sandal','','white|beige','white|khaki|beige'],
 ['Beach-to-brunch','classic','coastal','tee','skirt','sandal','','white|beige','khaki|beige'],
 ['Campus classic','classic','darkacademia','sweater','skirt','loafer','','brown|grey|black','charcoal|black'],
 ['Library layers','classic','darkacademia','sweater','trousers','boot','coat','brown|black|grey','olive|charcoal|brown'],
 ['Street utility','classic','urban','sweatshirt','cargo','sneaker','','black|grey','olive|black'],
 ['Denim layers','classic','urban casual','tee','jeans','sneaker','jacket','white|black','indigo|black'],
 ['Off-duty black','classic','urban','tee','cargo','boot','','black|white','black|olive'],
 ['City trench','classic','tailored oldmoney','button','trousers','loafer','coat','white|lightblue','navy|khaki'],
 ['Relaxed tailoring','trend','tailored cleangirl','tee','trousers','loafer','blazer','white|beige','beige|grey|black'],
 ['Chocolate tones','trend','darkacademia oldmoney','sweater','trousers','loafer','','beige|camel|brown','brown'],
 ['Burgundy accent','trend','darkacademia tailored','sweater','trousers','loafer','','burgundy','charcoal|black|navy|grey'],
 ['Suede season','trend','oldmoney casual','sweater','trousers','loafer','jacket','beige|grey|camel','khaki|beige|charcoal'],
 ['Wide-leg balance','trend','cleangirl tailored','button','trousers','heel','','white|beige','white|beige|grey'],
 ['Retro trainer pairing','trend','casual urban','tee','trousers','sneaker','','white|navy','khaki|beige'],
 ['Tonal winter','trend','darkacademia oldmoney','sweater','trousers','boot','coat','burgundy|brown','charcoal|navy|black'],
 ['Modern prep','trend','oldmoney tailored','sweater','trousers','loafer','blazer','grey|beige','navy|grey|khaki'],
 ['Dark denim refresh','trend','urban casual','tee','jeans','loafer','','white|black','black|indigo'],
 ['Light denim weekend','trend','casual coastal','tee','jeans','sneaker','','white|beige','lightblue'],
 ['Burgundy and charcoal','trend','tailored darkacademia','button','trousers','loafer','','white|grey','charcoal|black','burgundy'],
 ['Utility remix','trend','urban','tee','cargo','sneaker','jacket','white|black','olive|black'],
 ['Soft tailoring','trend','cleangirl oldmoney','sweater','trousers','loafer','','beige|grey','white|beige'],
 ['City skirt','trend','cleangirl tailored','button','skirt','heel','blazer','white|beige','black|beige'],
 ['Coastal stripes','trend','coastal oldmoney','button','trousers','sneaker','','navy|lightblue','white|khaki'],
 ['Winter minimalism','trend','cleangirl tailored','sweater','trousers','boot','coat','grey|black','grey|charcoal|black'],
 ['Loafers off-duty','trend','casual tailored','sweater','jeans','loafer','','grey|beige','indigo|black'],
 ['Warm-weather polish','classic','coastal oldmoney','button','trousers','loafer','','white|lightblue','khaki|beige|navy'],
 ['Evening monochrome','classic','tailored darkacademia','button','trousers','loafer','','black|white','black'],
 ['Cream and camel','classic','oldmoney cleangirl','sweater','trousers','loafer','coat','beige|camel','beige|khaki'],
];
export const RECIPES=lines.map(([name,type,styles,top,bottom,shoe,outer,tc,bc,sc],id)=>({id,name,type,styles:styles.split(' '),top,bottom,shoe,outer,tc:tc.split('|'),bc:bc.split('|'),sc:sc?.split('|')}));
export const STYLE_MODES=[{id:'balanced',label:'Balanced'},{id:'classic',label:'Timeless'},{id:'trend',label:'Trend-led'}];
export function bestRecipe(look,preferences){
 let best=null,score=-Infinity;
 for(const r of RECIPES){
  if(look.top.cut!==r.top||look.bottom.cut!==r.bottom||look.shoe.cut!==r.shoe||(r.outer&&look.outer?.cut!==r.outer)||!r.tc.includes(look.top.color)||!r.bc.includes(look.bottom.color)||(r.sc&&!r.sc.includes(look.shoe.color)))continue;
  const value=3+(r.styles.includes(preferences.style)?4:0)+(preferences.mode===r.type?5:preferences.mode==='balanced'?2:0)+(r.outer?1:0);
  if(value>score){best=r;score=value}
 }
 return best?{recipe:best,bonus:score}:{recipe:null,bonus:0};
}
export const EDITORIAL_SOURCES=[
 {title:'Vogue — capsule wardrobe essentials',url:'https://www.vogue.com/article/capsule-wardrobe'},
 {title:'MR PORTER — The Journal',url:'https://www.mrporter.com/en-us/journal'},
 {title:'Who What Wear — Fashion',url:'https://www.whowhatwear.com/fashion'},
 {title:'GQ — Style',url:'https://www.gq.com/style'},
];
