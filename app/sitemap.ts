import { pages } from "@/lib/work";
export default function sitemap() {
    return pages.filter(([,path])=>!path.includes("#")).map(([,path])=>({url:"https://www.jameshoang.com"+path}));
}
