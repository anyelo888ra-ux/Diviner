const COMMONS_API="https://commons.wikimedia.org/w/api.php";
const WIKI_APIS=["https://es.wikipedia.org/w/api.php","https://en.wikipedia.org/w/api.php"];
const clean=value=>String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function commonsScore(title,name){const words=clean(name).split(/\s+/).filter(word=>word.length>2);const haystack=clean(title);return words.reduce((score,word)=>score+(haystack.includes(word)?2:0),0)+(haystack.includes("character")?1:0);}
export async function findCharacterImage(character){
 const name=character.name;
 const search=character.imageHint||name;
 try{
  const url=new URL(COMMONS_API);url.search=new URLSearchParams({action:"query",generator:"search",gsrsearch:search,gsrnamespace:"6",gsrlimit:"10",prop:"imageinfo",iiprop:"url|extmetadata",iiurlwidth:"720",format:"json",origin:"*"});
  const response=await fetch(url,{headers:{Accept:"application/json"}});
  if(!response.ok)throw new Error("Commons no disponible");
  const data=await response.json();
  const pages=Object.values(data.query?.pages||{}).filter(page=>page.imageinfo?.[0]?.thumburl||page.imageinfo?.[0]?.url);
  pages.sort((a,b)=>commonsScore(b.title,name)-commonsScore(a.title,name));
  const page=pages[0],info=page?.imageinfo?.[0];
  if(info){
   const meta=info.extmetadata||{};
   const plain=value=>String(value?.value||"").replace(/<[^>]*>/g,"").replace(/&amp;/g,"&").trim();
   return {src:info.thumburl||info.url,source:info.descriptionurl||"https://commons.wikimedia.org/",title:page.title.replace(/^File:/,""),license:plain(meta.LicenseShortName)||"Licencia indicada en Wikimedia Commons",artist:plain(meta.Artist)||plain(meta.Credit)||"Autor indicado en la fuente"};
  }
 }catch(error){console.warn("Búsqueda en Wikimedia Commons:",error);}
 for(const api of WIKI_APIS){
  try{
   const url=new URL(api);url.search=new URLSearchParams({action:"query",generator:"search",gsrsearch:name,gsrnamespace:"0",gsrlimit:"5",prop:"pageimages",piprop:"thumbnail",pithumbsize:"720",format:"json",origin:"*"});
   const response=await fetch(url);if(!response.ok)continue;
   const data=await response.json();const pages=Object.values(data.query?.pages||{}).filter(page=>page.thumbnail?.source);
   if(pages.length){const page=pages[0];return {src:page.thumbnail.source,source:"https://"+new URL(api).host+"/wiki/"+encodeURIComponent(page.title.replace(/ /g,"_")),title:page.title,license:"Consulta la página de origen",artist:"Wikipedia"};}
  }catch(error){console.warn("Búsqueda en Wikipedia:",error);}
 }
 return null;
}