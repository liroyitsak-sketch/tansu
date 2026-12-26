import "@fontsource-variable/newsreader/wght.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "./globals.css";
import {Consent} from "../components/SiteChrome";
const site=process.env.NEXT_PUBLIC_SITE_URL||"https://tansu-seven.vercel.app";
export const metadata={metadataBase:new URL(site),title:{default:"Tansu — Stop staring at your closet.",template:"%s | Tansu"},description:"Get dressed faster with outfit ideas from your own wardrobe, matched to your plans and weather. Buy fewer, smarter pieces.",manifest:"/manifest.webmanifest",openGraph:{title:"Tansu — Stop staring at your closet.",description:"Your wardrobe, your weather, your outfit. One less decision.",type:"website",url:site},icons:{icon:"/icon.svg"}};
export default function RootLayout({children}){return <html lang="en"><body>{children}<Consent/></body></html>}
