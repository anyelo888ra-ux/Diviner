import {loadCharacters} from "../data/local-database.js";
const $=s=>document.querySelector(s);
function readStats(){try{return JSON.parse(localStorage.getItem("diviner:stats")||'{"games":0,"wins":0,"collection":[]}');}catch{return {games:0,wins:0,collection:[]};}}
const stats=readStats(),characters=await loadCharacters(),unlocked=new Set(stats.collection||[]);
$("#games").textContent=stats.games||0;$("#wins").textContent=stats.wins||0;$("#accuracy").textContent=(stats.games?Math.round((stats.wins||0)/stats.games*100):0)+"%";$("#collection-count").textContent=unlocked.size;
const today=new Date().toLocaleDateString("en-CA"),dailyDone=stats.dailyWin===today;
$("#daily-status").textContent=dailyDone?"¡Completado!":"Pendiente";
$("#daily-copy").textContent=dailyDone?"¡Ya completaste una partida acertada hoy!":"Completa una partida acertada hoy para conseguir el logro diario.";
const achievements=[{name:"Primera partida",desc:"Juega tu primera partida.",icon:"🎮",ok:(stats.games||0)>=1},{name:"Primer descubrimiento",desc:"Acierta un personaje.",icon:"✨",ok:(stats.wins||0)>=1},{name:"Detective",desc:"Consigue 5 aciertos.",icon:"🔎",ok:(stats.wins||0)>=5},{name:"Coleccionista",desc:"Descubre 5 personajes diferentes.",icon:"📚",ok:unlocked.size>=5},{name:"Reto diario",desc:"Consigue un acierto hoy.",icon:"🌟",ok:dailyDone}];
$("#achievement-count").textContent=achievements.filter(a=>a.ok).length+" / "+achievements.length;
$("#achievements").innerHTML=achievements.map(a=>'<article class="achievement '+(a.ok?"":"locked")+'"><span class="symbol">'+a.icon+'</span><strong>'+a.name+'</strong><p>'+a.desc+'</p><span class="tag">'+(a.ok?"Desbloqueado":"Bloqueado")+'</span></article>').join("");
const found=characters.filter(c=>unlocked.has(c.id));
$("#collection").innerHTML=found.length?found.map(c=>'<article class="collection-item"><strong>'+c.name+'</strong><span>'+c.category+'</span></article>').join(""):'<p class="empty-state">Todavía no has descubierto personajes. ¡Juega tu primera partida!</p>';
$("#reset-progress").addEventListener("click",()=>{if(confirm("¿Borrar tus estadísticas, logros y personajes guardados en este navegador?")){localStorage.removeItem("diviner:stats");location.reload();}});
