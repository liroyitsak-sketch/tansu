// Shopping department is a clothing preference, not a claim about someone's gender.
// Age is optional profile context. Never infer either from photos or names.
export const DEPARTMENTS = [
 {id:"men",label:"Men’s clothing"},
 {id:"women",label:"Women’s clothing"},
 {id:"all",label:"All clothing"},
];
export const AGE_BANDS = [
 {id:"",label:"Prefer not to say"},
 {id:"18-24",label:"18–24"},
 {id:"25-34",label:"25–34"},
 {id:"35-44",label:"35–44"},
 {id:"45-54",label:"45–54"},
 {id:"55-64",label:"55–64"},
 {id:"65+",label:"65+"},
];
const WOMENS_CUTS = new Set(["skirt","heel"]);
const WOMENS_IDS = new Set(["cln1","e2","e9","e28","cln3","cln2","e45","e42"]);
const MENS_IDS=new Set(["tai5","c8"]);
export function garmentDepartment(item){
 if(item.department==="men"||item.department==="women"||item.department==="all")return item.department;
 if(WOMENS_CUTS.has(item.cut)||WOMENS_IDS.has(item.id))return "women";
 if(MENS_IDS.has(item.id))return "men";
 return "all";
}
export function matchesDepartment(item,department){
 const d=garmentDepartment(item);
 return !department||department==="all"||d==="all"||d===department;
}
export function departmentLabel(department){return DEPARTMENTS.find(d=>d.id===department)?.label||"Choose clothing preference";}
export function retailerSearchName(item,department){
 const d=department==="men"||department==="women"?department:garmentDepartment(item);
 return (d==="men"?"Men's ":d==="women"?"Women's ":"")+item.name;
}
