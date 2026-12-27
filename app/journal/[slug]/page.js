import {notFound} from "next/navigation";
import {ArrowRight} from "lucide-react";
import {Header,Footer} from "../../../components/SiteChrome";
import {EditorialPhoto} from "../../../components/Visuals";
import {ArticleCard} from "../../../components/JournalGallery";
import ArticlePicks from "../../../components/ArticlePicks";
import {ARTICLES,articleBySlug} from "../../../lib/articles";
import {STYLE_CATALOG,CANDIDATE_POOL} from "../../../lib/engine";
import {catalogItems} from "../../../lib/catalog";
const site=process.env.NEXT_PUBLIC_SITE_URL||"https://tansu-seven.vercel.app";
const garments=[...catalogItems(STYLE_CATALOG),...CANDIDATE_POOL];
export function generateStaticParams(){return ARTICLES.map(a=>({slug:a.slug}))}
export async function generateMetadata({params}){const {slug}=await params;const a=articleBySlug(slug);if(!a)return {};return {title:a.title,description:a.description,alternates:{canonical:"/journal/"+slug},openGraph:{type:"article",title:a.title,description:a.description,url:site+"/journal/"+slug,images:[{url:"/photos/"+a.image+".webp",alt:a.alt}],publishedTime:a.published}}}
export default async function Article({params}){const {slug}=await params;const a=articleBySlug(slug);if(!a)notFound();const pieces=a.items.map(id=>garments.find(x=>x.id===id)).filter(Boolean);const related=ARTICLES.filter(x=>x.slug!==slug).sort((x,y)=>Number(y.season===a.season)-Number(x.season===a.season)).slice(0,3);const structured={"@context":"https://schema.org","@type":"Article",headline:a.title,description:a.description,image:site+"/photos/"+a.image+".webp",datePublished:a.published,dateModified:a.published,author:{"@type":"Organization",name:"Tansu"},publisher:{"@type":"Organization",name:"Tansu",logo:{"@type":"ImageObject",url:site+"/icon-512.png"}},mainEntityOfPage:site+"/journal/"+slug};
return <><Header/><main className="wrap article-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured)}}/><nav className="article-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/journal">Style Journal</a> / {a.season}</nav><header className="article-hero"><div><span className="eyebrow">{a.season} · {a.read} min read</span><h1>{a.title}</h1><p>{a.description}</p><a href="/app" className="button primary">Style my wardrobe <ArrowRight size={17}/></a></div><EditorialPhoto id={a.image} alt={a.alt} className="article-hero-photo"/></header><div className="article-body"><p className="article-intro">{a.intro}</p>{a.sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}</div><ArticlePicks pieces={pieces}/><section className="related-guides"><h2>Keep exploring</h2><div className="journal-grid">{related.map(x=><ArticleCard key={x.slug} article={x}/>)}</div></section></main><Footer/></>}
