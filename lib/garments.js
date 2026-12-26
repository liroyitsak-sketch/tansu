// 5 original transparent illustration sheets. Each exact 4×4 cell is an
// independent garment image; no real retailer images or model photographs.
const sheets=[
[
 ['tee','navy','cas1'],['tee','white','e1'],['tee','black','e38'],['tee','beige','e26'],
 ['tee','beige','cln1'],['tee','white','e2'],['button','white','tai1'],['button','lightblue','e3'],
 ['button','navy','e4'],['button','beige','e43'],['sweatshirt','grey','cas3'],['sweatshirt','black','urb1'],
 ['sweatshirt','grey','e40'],['sweater','camel','old1'],['sweater','beige','old5 e6'],['sweater','grey','e5'],
],[
 ['sweater','black','e7'],['sweater','burgundy','e8'],['sweater','brown','dka1'],['sweater','black','e9'],
 ['sweater','navy','e39'],['sweater','charcoal','c3'],['blazer','navy','tai3 old3'],['blazer','beige','cln3'],
 ['blazer','beige','e24'],['blazer','grey','e25'],['blazer','brown','e44'],['jacket','indigo','urb4'],
 ['jacket','brown','e23'],['jacket','black','e41'],['jacket','olive','e34'],['coat','camel','c2 e21'],
],[
 ['coat','charcoal','c9 e22'],['jeans','indigo','cas2'],['jeans','lightblue','e10'],['jeans','black','e30'],
 ['cargo','olive','urb2'],['cargo','black','urb5'],['shorts','olive','cas5'],['shorts','indigo','cst2'],
 ['trousers','charcoal','tai2'],['trousers','navy','c7 e11'],['trousers','khaki','old2'],['trousers','beige','e12'],
 ['trousers','brown','e13'],['trousers','brown','e35'],['trousers','white','cln2'],['trousers','olive','dka3'],
],[
 ['trousers','khaki','e27'],['trousers','white','e31'],['trousers','black','e32'],['trousers','beige','e45'],
 ['trousers','green','c5 e47'],['trousers','grey','e48'],['skirt','khaki','cst3'],['skirt','beige','e15'],
 ['skirt','black','e16'],['skirt','charcoal','dka2'],['skirt','black','e36'],['sneaker','white','cas4 cln4'],
 ['sneaker','beige','c1 e33'],['loafer','brown','tai4 old4 dka4'],['loafer','black','c6 e17'],['loafer','burgundy','e18'],
],[
 ['boot','black','e42'],['boot','black','urb3'],['sandal','camel','cst4'],['sandal','black','e46'],
 ['heel','black','e19'],['heel','camel','e20'],['loafer','brown','e28'],['sneaker','white','c10 e37'],
 ['button','white','cst1 c4'],['button','white','tai5'],['button','white','c8'],['trousers','brown','e14'],
 ['sweater','beige',''],['sweatshirt','black','e29'],['trousers','white',''],['trousers','khaki',''],
]];
export const GARMENT_CELLS=sheets.flatMap((items,sheet)=>items.map(([cut,color,ids],slot)=>({cut,color,ids:ids.split(' ').filter(Boolean),sheet,slot})));
export function garmentVisual(item) {
 // ID wins only if the garment still has the correct cut and colour after editing.
 return GARMENT_CELLS.find(c=>c.ids.includes(item.id)&&c.cut===item.cut&&c.color===item.color)
   || GARMENT_CELLS.find(c=>c.cut===item.cut&&c.color===item.color)
   || null;
}
