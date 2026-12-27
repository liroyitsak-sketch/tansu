"use client";
import {useState} from "react";
import {ArrowRight} from "lucide-react";
import {EditorialPhoto} from "./Visuals";
import {ARTICLES,SEASONS,seasonalArticles} from "../lib/articles";
import {TopicNav} from "./TopicNav";
export function ArticleCard({article,featured=false}){
 return <a className={"journal-card "+(featured?"journal-featured":"")} href={"/journal/"+article.slug}><EditorialPhoto id={article.image} alt={article.alt} className="journal-photo"/><div className="journal-card-copy"><span className="eyebrow">{article.season} · {article.read} min read</span><h3>{article.title}</h3><p>{article.description}</p><span className="journal-read">Read the guide <ArrowRight size={15}/></span></div></a>
}
export function JournalGallery({compact=false}){
 const [season,setSeason]=useState("All");
 const articles=seasonalArticles();
 const filtered=season==="All"?articles:articles.filter(a=>a.season===season);
 return <section className={"journal-gallery "+(compact?"compact":"")} aria-label="Style journal">
 <div className="journal-heading"><div><p className="eyebrow">The style journal</p><h2>Dress for the season. Make every piece count.</h2><p>Practical outfit ideas, seasonal essentials and smarter shopping.</p></div>{compact&&<a href="/journal" className="button outline">All guides <ArrowRight size={16}/></a>}</div>
 {!compact&&<TopicNav/>}<div className="chip-list journal-filters" aria-label="Filter style guides">{SEASONS.map(s=><button key={s} className={"chip "+(season===s?"active":"")} aria-pressed={season===s} onClick={()=>setSeason(s)}>{s}</button>)}</div>
 <div className={"journal-grid "+(compact?"journal-home":"")}>{(compact?filtered.slice(0,4):filtered).map((a,i)=><ArticleCard key={a.slug} article={a} featured={compact&&i===0&&season==="All"}/>)}</div>
 </section>
}
