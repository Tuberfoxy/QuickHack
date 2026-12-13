// ARASAKA ICEBREAKER — lógica do minigame
// Edite CODES, DIFFICULTIES, tempos e velocidades para personalizar sua mesa.

const CODES = ["4C","AD","3B","78","D4","BC","8B","6C","A6","0B","1A","8X","DD","B8","99","F1","C7","2D","E5","7A","0F","B2","5E","91","3D","AC","6F","D0","45","93","65","6A"];
const DIFFICULTIES = {
  easy:    { columns:4, rows:4, required:4, seconds:60 },
  normal:  { columns:4, rows:5, required:4, seconds:45 },
  hard:    { columns:5, rows:6, required:4, seconds:40 },
  extreme: { columns:6, rows:7, required:5, seconds:35 }
};
const $ = id => document.getElementById(id);
let config, targets=[], captured=[], errors=0, remaining=0;
let running=false, paused=false, scrollTimer=null, clockTimer=null, targetCursor=0;

function shuffled(items){return [...items].sort(()=>Math.random()-.5)}
function stopTimers(){clearInterval(scrollTimer);clearInterval(clockTimer);scrollTimer=clockTimer=null}

function newGame(){
  stopTimers(); config=DIFFICULTIES[$("difficulty").value];
  targets=shuffled(CODES).slice(0,config.required); captured=[]; errors=0;
  remaining=config.seconds; running=false; paused=false; targetCursor=0;
  $("time").textContent=remaining; $("hits").textContent=`0/${config.required}`;
  $("errors").textContent="0"; $("matrixSize").textContent=`${config.columns} × ${config.rows}`;
  $("matrix").style.gridTemplateColumns=`repeat(${config.columns},minmax(0,1fr))`;
  $("matrix").innerHTML="";
  const cells=shuffled([...targets,...Array(config.columns*config.rows-config.required).fill(null).map(()=>randomCode())]);
  cells.forEach(code=>addCell(code));
  renderTargets(); renderBuffer();
  $("startBtn").disabled=false; $("pauseBtn").disabled=true; $("pauseBtn").textContent="Ⅱ PAUSAR";
  $("status").textContent="MATRIZ GERADA. PRESSIONE INICIAR HACK.";
}
function randomCode(){return CODES[Math.floor(Math.random()*CODES.length)]}
function addCell(code){
  const button=document.createElement("button");
  button.type="button"; button.className="cell"; button.textContent=code; button.dataset.code=code;
  button.setAttribute("aria-label",`Código ${code}`);
  button.addEventListener("click",()=>selectCode(button));
  $("matrix").appendChild(button);
}
function renderTargets(){
  $("targets").innerHTML=targets.map(code=>`<div class="target-row"><b class="${captured.includes(code)?"found":""}">${code}</b><span>${captured.includes(code)?"// CAPTURADO":"// AGUARDANDO"}</span></div>`).join("");
}
function renderBuffer(){
  $("buffer").innerHTML=Array.from({length:config.required},(_,i)=>`<div class="slot ${captured[i]?"on":""}">${captured[i]||"··"}</div>`).join("");
}
function selectCode(button){
  if(!running||paused||button.disabled)return;
  const code=button.dataset.code; button.disabled=true;
  if(targets.includes(code)&&!captured.includes(code)){
    captured.push(code); button.classList.add("picked");
    $("status").innerHTML=`<span class="ok">[OK] CÓDIGO ${code} CAPTURADO.</span>`;
    renderTargets(); renderBuffer(); $("hits").textContent=`${captured.length}/${config.required}`;
    if(captured.length===config.required)finish(true);
  }else{
    errors++; button.classList.add("wrong"); $("errors").textContent=errors;
    $("status").innerHTML=`<span class="bad">[ERRO] ${code} NÃO É UM CÓDIGO NECESSÁRIO.</span>`;
  }
}
function addNewRow(){
  const matrix=$("matrix");
  // Retira a fileira superior e adiciona uma nova fileira na parte inferior.
  for(let i=0;i<config.columns;i++) if(matrix.firstElementChild) matrix.firstElementChild.remove();
  const row=Array.from({length:config.columns},randomCode);
  // Mantém os códigos ainda não encontrados reaparecendo, sem exigir ordem específica.
  const missing=targets.filter(code=>!captured.includes(code));
  if(missing.length && Math.random()<.82){
    const code=missing[targetCursor%missing.length]; targetCursor++;
    row[Math.floor(Math.random()*config.columns)]=code;
  }
  row.forEach(addCell);
}
function finish(success){
  running=false; paused=false; stopTimers();
  $("startBtn").disabled=false; $("pauseBtn").disabled=true;
  $("status").innerHTML=success
    ? '<span class="ok">/// UPLOAD CONCLUÍDO. SISTEMA COMPROMETIDO COM SUCESSO.</span>'
    : '<span class="bad">/// TEMPO ESGOTADO. ICE DETECTOU A INVASÃO. HACK FRACASSADO.</span>';
}
function startGame(){
  if(running)return;
  running=true; paused=false; $("startBtn").disabled=true; $("pauseBtn").disabled=false;
  $("status").textContent="HANDSHAKE CONCLUÍDO. MATRIZ EM MOVIMENTO.";
  scrollTimer=setInterval(addNewRow,Number($("speed").value));
  clockTimer=setInterval(()=>{if(running&&!paused){remaining--; $("time").textContent=remaining;if(remaining<=0)finish(false)}},1000);
}
$("startBtn").addEventListener("click",startGame);
$("resetBtn").addEventListener("click",newGame);
$("difficulty").addEventListener("change",newGame);
$("speed").addEventListener("change",()=>{
  if(running&&!paused){clearInterval(scrollTimer);scrollTimer=setInterval(addNewRow,Number($("speed").value))}
});
$("pauseBtn").addEventListener("click",()=>{
  if(!running)return;
  paused=!paused; $("pauseBtn").textContent=paused?"▶ RETOMAR":"Ⅱ PAUSAR";
  if(paused){clearInterval(scrollTimer);scrollTimer=null;$("status").textContent="FLUXO PAUSADO."}
  else{scrollTimer=setInterval(addNewRow,Number($("speed").value));$("status").textContent="FLUXO RETOMADO."}
});
newGame();
