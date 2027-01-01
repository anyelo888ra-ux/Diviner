import { detectDivinerMode } from "./adaptive-engine.js";
import { loadCharacters } from "./data/local-database.js";
import { tips } from "./tips.js";
const status=document.querySelector("#load-status"),bar=document.querySelector("#progress-bar"),tip=document.querySelector("#tip"),profile=document.querySelector("#profile");
const stages=["Comprobando el navegador…","Seleccionando perfil de rendimiento…","Cargando catálogo local…","Preparando motor de preguntas…","¡Todo listo!"];
function progress(n,message){bar.style.width=n+"%";status.textContent=message;}
tip.textContent="Consejo: "+tips[Math.floor(Math.random()*tips.length)];
progress(12,stages[0]);await new Promise(requestAnimationFrame);
const mode=detectDivinerMode();document.body.dataset.performance=mode;profile.textContent="Perfil detectado: "+mode.toUpperCase()+" (estimación)";
progress(38,stages[1]);await new Promise(requestAnimationFrame);
try{await loadCharacters();}catch(error){console.warn(error);}
progress(68,stages[2]);await new Promise(requestAnimationFrame);
progress(88,stages[3]);await new Promise(requestAnimationFrame);
progress(100,stages[4]);document.querySelector("#mascot").src="assets/mascot/ready.svg";
setTimeout(()=>location.href="play.html",650);