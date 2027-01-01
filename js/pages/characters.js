import { loadCharacters } from "../data/local-database.js";
const root=document.querySelector("#character-list");
try{const items=await loadCharacters();root.innerHTML=items.map(item=>'<article class="character-card"><span class="tag">'+escapeHTML(item.category)+'</span><h2>'+escapeHTML(item.name)+'</h2><p>'+escapeHTML(item.description)+'</p></article>').join("");}catch(error){root.textContent="No se pudo cargar el catálogo: "+error.message;}
function escapeHTML(value=""){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}