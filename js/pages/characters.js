import { loadCharacters } from "../data/local-database.js";
import { findCharacterImage } from "../utils/character-image.js";
const root=document.querySelector("#character-list");
function loadCardImage(item,image,card){findCharacterImage(item).then(result=>{if(result)image.src=result.src;}).catch(()=>{});}
try{
 const items=await loadCharacters();root.replaceChildren();
 const observer="IntersectionObserver" in window?new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;const {item,image,card}=entry.target._imageTask;observer.unobserve(entry.target);loadCardImage(item,image,card);}}, {rootMargin:"180px"}):null;
 for(const item of items){
  const card=document.createElement("article");card.className="character-card";
  const image=document.createElement("img");image.className="catalog-image";image.alt="Imagen de "+item.name;image.loading="lazy";image.src="assets/mascot/fallback.svg";
  const tag=document.createElement("span");tag.className="tag";tag.textContent=item.category;
  const title=document.createElement("h2");title.textContent=item.name;
  const description=document.createElement("p");description.textContent=item.description;
  card.append(image,tag,title,description);root.append(card);
  if(observer){card._imageTask={item,image,card};observer.observe(card);}else loadCardImage(item,image,card);
 }
}catch(error){root.textContent="No se pudo cargar el catálogo: "+error.message;}