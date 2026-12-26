// Curated visual references from Pexels. No retail product imagery.
export const REFERENCE_PHOTOS = {
 cas1:20355553, cas2:4109798,cas4:40059921,cas5:28079570,tai1:28576622,tai2:5991637,tai3:2767159,tai4:27609337,tai5:28576622,
 urb2:13125260,urb3:15748158,urb4:11096066,urb5:19751093,old1:6995880,old2:16238583,old3:2767159,old4:27609337,old5:14642653,
 cln1:5700037,cln2:7505620,cln3:32427323,cln4:40059921,cst1:28576622,cst2:9580642,cst3:6203797,cst4:7682888,dka4:27609337,
 c1:30742691,c6:31129832,c7:8424396,c8:28576622,c9:1643026,c10:40059921,c2:9776455,c4:28576622,
};
const H=['hot','mild'], C=['mild','cold'], A=['hot','mild','cold'], W=['hot'], K=['cold'];
// Each entry retains cut, colour, formality and weather as separate fields.
const rows=[
 ['e1','White cotton tee','top','tee','white',1,H,11671964,'casual urban cleangirl coastal'],
 ['e2','White ribbed tank','top','tee','white',1,H,12317750,'cleangirl coastal casual'],
 ['e3','Light blue shirt','top','button','lightblue',4,A,9558723,'tailored oldmoney coastal'],
 ['e4','Blue striped shirt','top','button','navy',3,H,13339045,'coastal oldmoney tailored'],
 ['e5','Grey crewneck knit','top','sweater','grey',3,C,14416459,'casual tailored cleangirl'],
 ['e6','Beige knit sweater','top','sweater','beige',3,C,6995880,'oldmoney cleangirl darkacademia'],
 ['e7','Black turtleneck','top','sweater','black',3,C,19112533,'tailored darkacademia urban'],
 ['e8','Burgundy turtleneck','top','sweater','burgundy',3,C,20843349,'darkacademia tailored oldmoney','trend'],
 ['e9','Black cropped knit','top','sweater','black',2,C,6046230,'urban cleangirl'],
 ['e10','Light-wash straight jeans','bottom','jeans','lightblue',2,H,17515363,'casual coastal cleangirl'],
 ['e11','Navy tailored trousers','bottom','trousers','navy',4,A,8424396,'tailored oldmoney'],
 ['e12','Beige straight chinos','bottom','trousers','beige',3,A,16238583,'casual oldmoney coastal'],
 ['e13','Taupe relaxed trousers','bottom','trousers','brown',3,C,30742691,'urban darkacademia oldmoney','trend'],
 ['e14','Brown corduroy trousers (relaxed)','bottom','trousers','brown',3,C,6727414,'tailored darkacademia','trend'],
 ['e15','Beige midi skirt','bottom','skirt','beige',3,H,6203797,'cleangirl coastal tailored'],
 ['e16','Black short skirt','bottom','skirt','black',2,C,19243492,'urban darkacademia'],
 ['e17','Black leather loafers','shoe','loafer','black',4,A,31129832,'tailored oldmoney darkacademia'],
 ['e18','Burgundy loafers','shoe','loafer','burgundy',4,C,27127371,'darkacademia tailored oldmoney','trend'],
 ['e19','Black pointed heels','shoe','heel','black',4,A,33074936,'tailored cleangirl'],
 ['e20','Tan heeled sandals','shoe','heel','camel',3,W,27100514,'coastal cleangirl'],
 ['e21','Camel trench coat','outer','coat','camel',4,C,9776455,'tailored oldmoney cleangirl'],
 ['e22','Charcoal overcoat','outer','coat','charcoal',4,K,1643026,'tailored darkacademia'],
 ['e23','Brown suede jacket','outer','jacket','brown',3,C,7576450,'oldmoney darkacademia casual','trend'],
 ['e24','Beige structured blazer','outer','blazer','beige',4,C,32427323,'tailored cleangirl oldmoney'],
 ['e25','Grey tailored blazer','outer','blazer','grey',4,C,4428045,'tailored darkacademia'],
 ['e26','Cream crewneck tee','top','tee','beige',1,H,28079570,'casual coastal cleangirl'],
 ['e27','Khaki relaxed trousers','bottom','trousers','khaki',2,H,8626838,'urban casual coastal'],
 ['e28','Brown flat shoes','shoe','loafer','brown',3,H,37853534,'cleangirl oldmoney'],
 ['e29','Black classic sweatshirt','top','sweatshirt','black',1,C,null,'urban casual'],
 ['e30','Black straight jeans','bottom','jeans','black',2,C,12944553,'casual urban darkacademia'],
 ['e31','White linen trousers','bottom','trousers','white',3,H,7505620,'coastal cleangirl oldmoney'],
 ['e32','Black tailored trousers','bottom','trousers','black',4,A,28938770,'tailored darkacademia'],
 ['e33','Beige low-top sneakers','shoe','sneaker','beige',2,H,null,'casual cleangirl'],
 ['e34','Olive field jacket','outer','jacket','olive',2,C,null,'urban casual'],
 ['e35','Brown corduroy trousers','bottom','trousers','brown',3,C,10102386,'darkacademia oldmoney','trend'],
 ['e36','Black satin skirt','bottom','skirt','black',4,H,5058238,'tailored cleangirl','trend'],
 ['e37','White canvas sneakers','shoe','sneaker','white',2,H,40059921,'casual cleangirl coastal'],
 ['e38','Black cotton tee','top','tee','black',1,H,6046205,'urban casual'],
 ['e39','Navy knit sweater','top','sweater','navy',3,C,16375609,'oldmoney coastal tailored'],
 ['e40','Grey hoodie','top','sweatshirt','grey',1,C,12944553,'casual urban'],
 ['e41','Black leather jacket','outer','jacket','black',3,C,36305264,'urban darkacademia'],
 ['e42','Black ankle boots','shoe','boot','black',3,C,15748158,'tailored darkacademia urban'],
 ['e43','Beige linen shirt','top','button','beige',3,H,null,'coastal oldmoney'],
 ['e44','Chocolate brown blazer','outer','blazer','brown',4,C,8194643,'darkacademia oldmoney','trend'],
 ['e45','Cream wide-leg trousers','bottom','trousers','beige',3,H,null,'cleangirl coastal','trend'],
 ['e46','Black flat sandals','shoe','sandal','black',2,W,31129836,'coastal cleangirl'],
 ['e47','Dark green chinos','bottom','trousers','green',3,H,null,'casual oldmoney'],
 ['e48','Grey pleated trousers','bottom','trousers','grey',4,C,5991637,'tailored oldmoney','trend'],
];
export const EXTRA_CATALOG=rows.map(([id,name,cat,cut,color,formality,season,photoId,styles,trend])=>({id,name,cat,cut,color,formality,season,photoId,styles:styles.split(' '),trend:trend==='trend'}));
export function referencePhoto(item) {
 return item.photoId || REFERENCE_PHOTOS[item.id] || EXTRA_CATALOG.find(i=>i.cut===item.cut&&i.color===item.color&&i.name===item.name)?.photoId || null;
}
export function catalogItems(groups) {
 const all=[...Object.entries(groups).flatMap(([style,items])=>items.map(i=>({...i,styles:[style],photoId:REFERENCE_PHOTOS[i.id]||null}))),...EXTRA_CATALOG];
 const unique=new Map();
 for(const item of all){const key=item.name.toLowerCase();if(unique.has(key)){const old=unique.get(key);old.styles=[...new Set([...old.styles,...item.styles])]}else unique.set(key,item)}
 return [...unique.values()].sort((a,b)=>Number(!a.photoId)-Number(!b.photoId));
}
