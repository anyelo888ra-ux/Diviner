import { loadCharacters,loadQuestions } from "../data/local-database.js";
import { createGame } from "../engine/engine.js";
import { findCharacterImage } from "../utils/character-image.js";
const q=document.querySelector("#question"),counter=document.querySelector("#counter"),message=document.querySelector("#game-message"),answers=document.querySelector("#answers");
let game,index=0,finished=false;
function readLocalStats(){try{return JSON.parse(localStorage.getItem("diviner:stats")||"{\"games\":0,\"wins\":0,\"collection\":[]}");}catch{return {games:0,wins:0,collection:[]};}}
function writeLocalStats(s){localStorage.setItem("diviner:stats",JSON.stringify(s));}
function recordGameStart(){const s=readLocalStats();s.games=(s.games||0)+1;writeLocalStats(s);}
function recordWin(c){const s=readLocalStats();s.wins=(s.wins||0)+1;s.collection=[...new Set([...(s.collection||[]),c.id])];s.dailyWin=new Date().toLocaleDateString("en-CA");writeLocalStats(s);}
const labels={yes:"Sí",no:"No",probably:"Probablemente",probably_not:"Probablemente no",unknown:"No lo sé"};
async function start(){const [characters,questions]=await Promise.all([loadCharacters(),loadQuestions()]);game=createGame(characters,questions);index=0;finished=false;recordGameStart();render();}
function render(){if(finished)return;const state=game.next();if(!state.question||index>=12){showResult(state.remaining);return;}counter.textContent="Pregunta "+(index+1);q.textContent=state.question.text;message.textContent="Elige la respuesta que mejor encaje.";answers.replaceChildren();for(const [key,label] of Object.entries(labels)){const button=document.createElement("button");button.type="button";button.dataset.answer=key;button.textContent=label;answers.append(button);}}
function showResult(candidates,candidateIndex=0){finished=true;const best=candidates[candidateIndex];counter.textContent="RESULTADO";answers.replaceChildren();if(!best){q.textContent="¡Todavía no puedo descubrirlo!";message.textContent="No quedan más candidatos. El catálogo puede seguir creciendo.";addAction("Jugar otra vez",start);return;}
 q.textContent="¿Estás pensando en "+best.name+"?";
 message.textContent="Mi mejor coincidencia: "+Math.round(best.confidence*100)+"%."; 
 const card=document.createElement("section");card.className="guess-result";
 const image=document.createElement("img");image.className="guess-image";image.alt="Imagen de "+best.name;image.src="assets/mascot/fallback.svg";image.loading="lazy";
 const details=document.createElement("div");details.className="guess-details";
 const title=document.createElement("h2");title.textContent=best.name;
 const description=document.createElement("p");description.textContent=best.description||"";
 const credit=document.createElement("p");credit.className="image-credit";credit.textContent="Buscando una imagen en Wikimedia Commons…";
 details.append(title,description,credit);card.append(image,details);answers.append(card);
 findCharacterImage(best).then(result=>{if(!result){credit.textContent="No se encontró una imagen reutilizable en Wikimedia Commons. Se muestra la ilustración alternativa de DIVINER.";return;}image.src=result.src;image.alt=best.name+" — "+result.title;credit.replaceChildren(document.createTextNode("Imagen: "));const link=document.createElement("a");link.href=result.source;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Wikimedia Commons";credit.append(link,document.createTextNode(" · "+result.license+" · "+result.artist));}).catch(()=>{credit.textContent="No se pudo cargar la imagen externa.";});
 const actions=document.createElement("div");actions.className="guess-actions";
 const yes=document.createElement("button");yes.textContent="¡Sí, acertaste!";yes.addEventListener("click",()=>{recordWin(best);q.textContent="¡Lo descubrí!";message.textContent="Gracias por jugar a DIVINER.";actions.replaceChildren();addAction("Jugar otra vez",start);});
 const no=document.createElement("button");no.textContent="No, intenta de nuevo";no.addEventListener("click",()=>showResult(candidates,candidateIndex+1));
 actions.append(yes,no);answers.append(actions);
}
function addAction(label,callback){const button=document.createElement("button");button.type="button";button.textContent=label;button.className="result-restart";button.addEventListener("click",callback);answers.append(button);}
answers.addEventListener("click",event=>{const button=event.target.closest("[data-answer]");if(!button||finished)return;const current=game.next().question;if(!current)return;game.answer(current.id,button.dataset.answer);index++;render();});
document.querySelector("#restart").addEventListener("click",start);
start().catch(error=>{q.textContent="No se pudo cargar el juego";message.textContent=error.message;});