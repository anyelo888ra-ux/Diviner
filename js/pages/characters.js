import { loadCharacters } from "../data/local-database.js";
import { findCharacterImage } from "../utils/character-image.js";
const root=document.querySelector("#character-list");
try{
 const items=await loadCharacters();root.replaceChildren();
 for(const item of items){
  const card=document.createElement("article");card.className="character-card";
  const image=document.createElement("img");image.className="catalog-image";image.alt="Imagen de "+item.name;image.loading="lazy";image.src="assets/mascot/fallback.svg";
  const tag=document.createElement("span");tag.className="tag";tag.textContent=item.category;
  const title=document.createElement("h2");title.textContent=item.name;
  const description=document.createElement("p");description.textContent=item.description;
  card.append(image,tag,title,description);root.append(card);
  findCharacterImage(item).then(result=>{if(result)image.src=result.src;}).catch(()=>{});
 }
}catch(error){root.textContent="No se pudo cargar el catálogo: "+error.message;}