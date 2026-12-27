import {ARTICLES} from "../lib/articles";
import {TOPICS,SITE_PAGES,topicUrl,siteUrl} from "../lib/topics";
export default function sitemap(){return [...SITE_PAGES.map(([,path])=>({url:new URL(path,siteUrl).href,changeFrequency:path==="/"||path==="/journal"?"weekly":"monthly"})),...TOPICS.map(t=>({url:siteUrl+topicUrl(t),changeFrequency:"weekly"})),...ARTICLES.map(a=>({url:siteUrl+"/journal/"+a.slug,lastModified:a.published,changeFrequency:"monthly"}))]}
