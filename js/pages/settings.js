import {getSetting,saveSetting} from "../utils/storage.js";
const theme=document.querySelector("#theme"),performance=document.querySelector("#performance"),motion=document.querySelector("#motion");
theme.value=getSetting("theme","modern");performance.value=getSetting("performance","auto");motion.checked=getSetting("reduceMotion",false);
function update(){saveSetting("theme",theme.value);saveSetting("performance",performance.value);saveSetting("reduceMotion",motion.checked);document.body.dataset.theme=theme.value;document.body.dataset.performance=performance.value==="auto"?"":performance.value;document.querySelector("#settings-status").textContent="Preferencias guardadas en este navegador.";}
[theme,performance,motion].forEach(el=>el.addEventListener("change",update));update();