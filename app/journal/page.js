import {Header,Footer} from "../../components/SiteChrome";
import {JournalGallery} from "../../components/JournalGallery";
export const metadata={title:"Style Journal — Seasonal outfit ideas and capsule wardrobes",description:"Explore Christmas, winter, spring, summer and autumn outfit guides. Build a versatile capsule wardrobe with Tansu.",alternates:{canonical:"/journal"}};
export default function Journal(){return <><Header/><main className="wrap section journal-page"><h1 className="journal-title">Style Journal</h1><JournalGallery/></main><Footer/></>}
