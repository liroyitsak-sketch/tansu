import test from 'node:test';
import assert from 'node:assert/strict';
import {buildOutfits,uniqueOutfits,rankGapFillCandidates,wornScore,computeStreak,starsThisMonth} from '../lib/engine.js';
const i=(id,cat,color,formality,season=['hot','mild','cold'],cut=cat)=>({id,name:id,cat,color,formality,season,cut});
const base=[i('t','top','white',4),i('b','bottom','navy',4),i('s','shoe','black',4)];
test('correct formal match and no duplicate across occasions',()=>{assert.equal(buildOutfits(base,'mild','wedding').length,1);assert.equal(uniqueOutfits(base,'mild').size,1);assert.equal(wornScore(base),.3)});
test('occasion minimum, formality gap, season and warm beach',()=>{assert.equal(buildOutfits([i('t','top','white',2),...base.slice(1)],'mild','work').length,0);assert.equal(buildOutfits(base,'mild','beach').length,0);assert.equal(buildOutfits(base,'hot','beach').length,1);assert.equal(buildOutfits([i('t','top','white',4,['cold']),...base.slice(1)],'hot','work').length,0)});
test('colour incompatibility across every garment',()=>{assert.equal(buildOutfits([i('t','top','olive',3),i('b','bottom','brown',3),i('s','shoe','white',3)],'mild','work').length,0)});
test('cold outerwear required when owned, must be seasonal',()=>{assert.equal(buildOutfits([...base,i('o','outer','camel',4,['mild'])],'cold','work').length,0);assert.equal(buildOutfits([...base,i('o','outer','camel',4,['cold'])],'cold','work')[0].outer.id,'o');assert.equal(buildOutfits(base,'cold','work').length,1)});
test('buy suggestions count new unique outfits and match weather',()=>{const r=rankGapFillCandidates(base,'hot');assert.ok(r.length);for(const x of r){assert.ok(x.unlocked>0);assert.ok(x.candidate.season.includes('hot'));const previous=uniqueOutfits(base,'hot');const next=uniqueOutfits([...base,x.candidate],'hot');assert.equal(x.unlocked,[...next.keys()].filter(k=>!previous.has(k)).length)}assert.ok(r.every((v,j)=>j===0||r[j-1].unlocked>=v.unlocked))});
test('colour feedback affects ranking deterministically',()=>{const two=[...base,i('t2','top','camel',4)];assert.equal(buildOutfits(two,'mild','work',{camel:2})[0].top.id,'t2');assert.equal(buildOutfits(two,'mild','work',{camel:-2})[0].top.id,'t')});
test('grace streak yesterday and monthly reset',()=>{const y=new Date();y.setDate(y.getDate()-1);assert.equal(computeStreak([y.toISOString()]),1);const old=new Date();old.setMonth(old.getMonth()-2);assert.equal(starsThisMonth([new Date().toISOString(),old.toISOString()]),1)});
import {STYLE_CATALOG,CANDIDATE_POOL} from '../lib/engine.js';
import {catalogItems,referencePhoto} from '../lib/catalog.js';
import {RECIPES} from '../lib/recipes.js';
import {retailerOptions} from '../lib/affiliate.js';
import {existsSync} from 'node:fs';
test('visual catalog has unique names and all reference assets exist',()=>{const c=catalogItems(STYLE_CATALOG);assert.ok(c.length>=70);assert.equal(new Set(c.map(i=>i.id)).size,c.length);assert.equal(new Set(c.map(i=>i.name.toLowerCase())).size,c.length);assert.ok(c.filter(i=>referencePhoto(i)).length>=60);for(const x of [...c,...CANDIDATE_POOL])if(referencePhoto(x))assert.ok(existsSync(new URL('../public/photos/'+referencePhoto(x)+'.webp',import.meta.url)),x.name)});
test('preference ranks classic versus trend without changing valid outfits',()=>{const wardrobe=[i('white','top','white',1,['mild'],'tee'),i('dark','bottom','indigo',2,['mild'],'jeans'),i('light','bottom','lightblue',2,['mild'],'jeans'),i('s','shoe','white',2,['mild'],'sneaker')];const classic=buildOutfits(wardrobe,'mild','casual',{}, {style:'casual',mode:'classic'});const trend=buildOutfits(wardrobe,'mild','casual',{}, {style:'casual',mode:'trend'});assert.equal(classic[0].bottom.id,'dark');assert.equal(trend[0].bottom.id,'light');assert.equal(classic[0].recipe.type,'classic');assert.equal(trend[0].recipe.type,'trend');assert.deepEqual(new Set(classic.map(x=>x.id)),new Set(trend.map(x=>x.id)));assert.ok(RECIPES.length>=40)});
test('retailer options reject general untracked searches and require verified product and approved property',()=>{const c={id:'test',name:'Black & white tee'};assert.deepEqual(retailerOptions(c),[]);const offers=[{itemId:'test',provider:'amazon',department:'men',approved:true,productVerified:true,asin:'B012345678',product:'Verified test item'}];const config={offers,tag:'example-20',amazonEnabled:true};assert.equal(retailerOptions(c,'men',config)[0].url,'https://www.amazon.com/dp/B012345678?tag=example-20');assert.equal(retailerOptions(c,'women',config).length,0);assert.equal(retailerOptions(c,'men',{...config,amazonEnabled:false}).length,0)});
test('visual references only break equally useful shopping ties',()=>{const closet=[...STYLE_CATALOG.casual.filter(x=>['cas1','cas2','cas4'].includes(x.id))];const picks=rankGapFillCandidates(closet,'mild');assert.ok(garmentVisual(picks[0].candidate));for(let j=1;j<picks.length;j++)assert.ok(picks[j-1].unlocked>=picks[j].unlocked);});
import {garmentVisual} from '../lib/garments.js';
import {matchesDepartment,retailerSearchName} from '../lib/profile.js';
test('every preset and candidate has an isolated illustration cell',()=>{for(const item of [...Object.values(STYLE_CATALOG).flat(),...catalogItems(STYLE_CATALOG),...CANDIDATE_POOL]){const v=garmentVisual(item);assert.ok(v,item.name);assert.equal(v.cut,item.cut);assert.equal(v.color,item.color);assert.ok(v.slot>=0&&v.slot<16);assert.ok(existsSync(new URL('../public/garments/atlas-'+v.sheet+'.webp',import.meta.url)),item.name)}});
test('department preference filters shopping and retailer query without excluding owned pieces',()=>{const all=catalogItems(STYLE_CATALOG);const men=all.filter(x=>matchesDepartment(x,'men'));assert.ok(men.length<all.length);assert.ok(men.every(x=>x.cut!=='skirt'&&x.cut!=='heel'));const picks=rankGapFillCandidates(base,'hot','men');assert.ok(picks.every(x=>matchesDepartment(x.candidate,'men')));assert.equal(retailerSearchName({name:'Black loafers',cut:'loafer'},'women'),"Women's Black loafers");assert.deepEqual(retailerOptions({name:'Black loafers',cut:'loafer'},'men'),[])});

import {ARTICLES,seasonalArticles} from '../lib/articles.js';
test('seasonal articles have real images and valid catalog references',()=>{const ids=new Set([...catalogItems(STYLE_CATALOG),...CANDIDATE_POOL].map(x=>x.id));assert.equal(new Set(ARTICLES.map(a=>a.slug)).size,ARTICLES.length);for(const a of ARTICLES){assert.ok(existsSync(new URL('../public/photos/'+a.image+'.webp',import.meta.url)),a.slug);for(const id of a.items)assert.ok(ids.has(id),a.slug+': '+id)}assert.equal(seasonalArticles(12)[0].season,'Holiday');assert.equal(seasonalArticles(4)[0].season,'Spring')});
test('switch from casual to streetwear reprioritizes owned pieces without changing eligibility',()=>{
 const items=[...STYLE_CATALOG.casual,...STYLE_CATALOG.urban];
 const casual=buildOutfits(items,'mild','casual',{}, {style:'casual',mode:'balanced'});
 const street=buildOutfits(items,'mild','casual',{}, {style:'urban',mode:'balanced'});
 assert.ok(casual.length>1);assert.notEqual(casual[0].id,street[0].id);
 assert.equal(street[0].bottom.cut,'cargo');assert.equal(street[0].top.cut,'sweatshirt');
 assert.deepEqual(new Set(casual.map(x=>x.id)),new Set(street.map(x=>x.id)));
 assert.ok(street[0].styleMatched);
});
test('limited wardrobe stays honest when changing style',()=>{
 const three=STYLE_CATALOG.casual.filter(p=>['cas1','cas2','cas4'].includes(p.id));
 const a=buildOutfits(three,'mild','casual',{}, {style:'casual',mode:'balanced'});
 const b=buildOutfits(three,'mild','casual',{}, {style:'tailored',mode:'balanced'});
 assert.equal(a.length,1);assert.equal(b.length,1);assert.equal(a[0].id,b[0].id);assert.equal(b[0].styleMatched,false);
});

import {retailerComparison} from '../lib/affiliate.js';
import {TOPICS,SITE_PAGES,topicArticles,topicUrl,breadcrumbData} from '../lib/topics.js';
test('Amazon and ASOS options are separate and never link to an unapproved product',()=>{
 const c={id:'c',name:'Black blazer'},amazon={itemId:'c',provider:'amazon',department:'women',approved:true,productVerified:true,asin:'B012345678',product:'Test blazer'},asos={itemId:'c',provider:'sovrn',name:'ASOS',department:'women',approved:true,productVerified:true,networkApproved:true,destinationVerified:true,product:'Test ASOS blazer',productUrl:'https://www.asos.com/us/example/prd/12345678',url:'https://sovrn.co/test'};
 const config={offers:[amazon,asos],tag:'example-20',amazonEnabled:true};
 assert.deepEqual(retailerComparison(c,'women',config).map(r=>r.id),['amazon','asos']);
 assert.equal(retailerComparison(c,'women',config).filter(r=>r.offer).length,2);
 assert.equal(retailerComparison(c,'men',config).filter(r=>r.offer).length,0);
 assert.equal(retailerComparison(c,'women',{...config,offers:[{...asos,productUrl:'https://www.asos.com/us/women/'}]})[1].offer,null);
 assert.equal(retailerComparison(c,'women',{...config,offers:[{...asos,networkApproved:false}]})[1].offer,null);
 assert.equal(retailerComparison(c,'women',{...config,offers:[{...asos,destinationVerified:false}]})[1].offer,null);
 assert.equal(retailerComparison(c,'women',{...config,offers:[{...asos,url:asos.productUrl}]})[1].offer,null);
});
test('retailer quality and value outrank commission, even within the same store',()=>{
 const c={id:'c'},base={itemId:'c',provider:'amazon',department:'all',approved:true,productVerified:true,asin:'B012345678',product:'Better',editorialScore:9,valueScore:8,verifiedEpc:0.1},other={...base,asin:'B012345679',product:'Higher commission',editorialScore:5,valueScore:9,verifiedEpc:4};
 const config={offers:[other,base],tag:'example-20',amazonEnabled:true};
 assert.equal(retailerComparison(c,'all',config)[0].offer.product,'Better');
 assert.equal(retailerComparison(c,'all',{...config,offers:[{...other,editorialScore:9,valueScore:8},base]})[0].offer.product,'Higher commission');
});
test('every journal article belongs to one crawlable topic and sitemap covers information pages',()=>{
 assert.equal(TOPICS.length,6);assert.deepEqual(new Set(TOPICS.flatMap(t=>topicArticles(t).map(a=>a.slug))),new Set(ARTICLES.map(a=>a.slug)));
 for(const t of TOPICS){assert.ok(topicArticles(t).length);assert.ok(topicUrl(t).startsWith('/journal/topics/'))}
 for(const p of ['/about','/contact','/site-map','/journal'])assert.ok(SITE_PAGES.some(x=>x[1]===p));
 assert.equal(breadcrumbData([['Home','/'],['Winter','/journal/topics/winter']]).itemListElement[1].position,2);
});
test('taste ranking preserves the mathematically correct unlock count',()=>{
 const closet=[...STYLE_CATALOG.casual,...STYLE_CATALOG.urban]; for(const style of ['casual','urban','tailored']){
  const picks=rankGapFillCandidates(closet,'mild','all',{style,mode:'classic'});
  const ordinary=rankGapFillCandidates(closet,'mild');assert.deepEqual(new Map(picks.map(r=>[r.candidate.id,r.unlocked])),new Map(ordinary.map(r=>[r.candidate.id,r.unlocked])));
  assert.ok(picks.every((r,i)=>i===0||picks[i-1].unlocked>=r.unlocked));
 }
});
