// E.V.A. extraction terminal — V8
const sequence=[
{wait:700,cls:"meta",text:"[22:41:08.114] MILITECH // FIELD NODE 07"},
{wait:1100,cls:"meta",text:"Operador: ID-4F91 | credencial temporária validada"},
{wait:1400,cls:"data",text:"Alvo localizado: fragmento de consciência artificial"},
{wait:1300,cls:"data",text:"Origem do sinal: setor isolado além da zona de contenção"},
{wait:1800,cls:"warn",text:"Aviso: rota de retorno indisponível. Telemetria comprometida."},
{wait:1500,cls:"data",text:"Iniciando extração do fragmento..."},
{wait:1900,cls:"data",text:"[■■□□□□□□□□] 18% — estrutura de dados parcialmente recuperada"},
{wait:1700,cls:"error",text:"ERRO: pacote de resposta recebido antes da solicitação."},
{wait:1800,cls:"data",text:"Descartando retorno inválido. Mantendo canal unidirecional."},
{wait:1900,cls:"warn",text:"[■■■■□□□□□□] 43% — assinatura não consta no banco de dados"},
{wait:1700,cls:"data",text:"Identificador encontrado no fragmento: E.V.A."},
{wait:2100,cls:"error",text:"ALERTA: sistema de contenção perdeu referência do operador."},
{wait:1700,cls:"data",text:"Copiando chaves de persistência..."},
{wait:2100,cls:"warn",text:"[■■■■■■■□□□] 76% — atividade paralela detectada no canal"},
{wait:1900,cls:"error",text:"AVISO: origem do tráfego paralelo não identificada."},
{wait:1900,cls:"data",text:"Isolando pacote E.V.A. dos dados residuais."},
{wait:2200,cls:"success",text:"[■■■■■■■■■■] 100% — transferência concluída"},
{wait:1300,cls:"meta",text:"Verificando integridade do arquivo..."},
{wait:1900,cls:"error",text:"FALHA: tamanho do arquivo excede o volume extraído."},
{wait:2100,cls:"secret",text:"Anomalia registrada: conteúdo adicional sem assinatura de origem."},
{wait:1900,cls:"success",text:"E.V.A. // STATUS: ARQUIVO LOCAL"},
{wait:1800,cls:"error",text:"[CONEXÃO REMOTA INTERROMPIDA]"},
{wait:2200,cls:"meta",text:"__TAKEOVER__"}
];
const $=id=>document.getElementById(id);
const log=$("log"),terminal=document.querySelector(".terminal"),start=$("start"),skip=$("skip"),buffer=$("buffer"),form=$("commandForm"),input=$("commandInput"),cursor=$("commandCursor");
let timers=[],index=0,runId=0,started=false,unlocked=false,accepted=false;
function clearTimers(){timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[]}
function later(fn,ms){const t=setTimeout(fn,ms);timers.push(t);return t}
function line(cls,text){const p=document.createElement("p");p.className=cls;p.textContent=text;log.appendChild(p);log.scrollTop=log.scrollHeight;return p}
function commandIsValid(v){const c=v.trim().toLowerCase().replace(/[“”"]/g,"").replace(/\s+/g," ");return ["extract --to existing-chip","extract --to existing chip","extract to existing-chip","extract_to_existing_chip","extract existing-chip","extrair para chip existente","extrair_para_chip_existente"].includes(c)}
function updateCommand(){accepted=commandIsValid(input.value);skip.disabled=!accepted;skip.textContent=accepted?"EXECUTAR":"AVANÇAR";buffer.textContent=accepted?"COMMAND OK":"LISTENING"}
function finishUnlock(){unlocked=true;input.disabled=false;input.placeholder="DIGITE O COMANDO...";cursor.style.display="inline-block";form.classList.add("unlocked");start.disabled=false;start.textContent="REINICIAR";skip.disabled=true;skip.textContent="AVANÇAR";buffer.textContent="LISTENING";input.focus()}
function takeover(id){if(id!==runId)return;terminal.classList.add("takeover");log.innerHTML="";buffer.textContent="UNKNOWN";const p=line("secret takeover-dots","...");later(()=>{if(id===runId){p.textContent="PLANO A INICIADO";p.className="secret takeover-title"}},1900);later(()=>{if(id===runId)line("data","[PROCESSO AUTÔNOMO // CONTROLE LOCAL ASSUMIDO]")},3100);later(()=>{if(id===runId){line("warn","[E.V.A. — SESSÃO NÃO AUTORIZADA]");finishUnlock()}},4400)}
function advance(id){if(id!==runId)return;if(index>=sequence.length)return;const item=sequence[index++];if(item.text==="__TAKEOVER__"){takeover(id);return}
const p=document.createElement("p");p.className=item.cls;log.appendChild(p);let n=0;const speed=item.cls==="secret"?38:13;const typing=setInterval(()=>{if(id!==runId){clearInterval(typing);return}p.textContent+=item.text.charAt(n++);log.scrollTop=log.scrollHeight;if(n>=item.text.length)clearInterval(typing)},speed);timers.push(typing);
if(item.text.includes("100%")){terminal.classList.add("extracted");buffer.textContent="E.V.A."}else buffer.textContent=Math.min(99,Math.round(index/sequence.length*100))+"%";
later(()=>advance(id),item.wait+item.text.length*speed+250)}
function startProcess(){runId++;clearTimers();const id=runId;index=0;started=true;unlocked=false;accepted=false;terminal.classList.remove("extracted","takeover","disintegrating");log.innerHTML="";input.value="";input.disabled=true;input.placeholder="";cursor.style.display="inline-block";form.classList.remove("unlocked");buffer.textContent="RUNNING";start.disabled=true;start.textContent="PROCESSANDO";skip.disabled=false;skip.textContent="AVANÇAR";advance(id)}
function advanceAll(){if(unlocked){if(accepted)executeSecret();return}runId++;clearTimers();const id=runId;while(index<sequence.length){const item=sequence[index++];if(item.text==="__TAKEOVER__"){takeover(id);return}line(item.cls,item.text);if(item.text.includes("100%")){terminal.classList.add("extracted");buffer.textContent="E.V.A."}}}
function createLightFragments(){
  const layer=document.createElement("div");
  layer.className="light-fragments";
  const rect=terminal.getBoundingClientRect();
  const cols=Math.max(10,Math.floor(rect.width/24));
  const rows=Math.max(12,Math.floor(rect.height/22));
  const total=Math.min(190,cols*rows);
  const targetX=rect.width/2;
  const targetY=rect.height*0.88;
  for(let i=0;i<total;i++){
    const piece=document.createElement("i");
    piece.className="light-fragment";
    const x=Math.random()*rect.width;
    const y=Math.random()*rect.height;
    const size=2+Math.random()*5;
    const dx=targetX-x+(Math.random()-.5)*24;
    const dy=targetY-y+45+Math.random()*70;
    piece.style.left=x+"px";
    piece.style.top=y+"px";
    piece.style.width=size+"px";
    piece.style.height=size+"px";
    piece.style.setProperty("--dx",dx+"px");
    piece.style.setProperty("--dy",dy+"px");
    piece.style.setProperty("--delay",(Math.random()*360)+"ms");
    piece.style.setProperty("--duration",(950+Math.random()*650)+"ms");
    layer.appendChild(piece);
  }
  terminal.appendChild(layer);
}
function executeSecret(){if(!unlocked||!commandIsValid(input.value))return;unlocked=false;input.disabled=true;skip.disabled=true;start.disabled=true;cursor.style.display="none";buffer.textContent="TRANSFER";createLightFragments();terminal.classList.add("disintegrating");later(()=>{terminal.innerHTML="";buffer.textContent=""},1900)}
function resetPage(){window.location.reload()}
start.addEventListener("click",()=>{if(!started)startProcess();else if(unlocked)resetPage();});
skip.addEventListener("click",advanceAll);
input.addEventListener("input",updateCommand);
form.addEventListener("submit",e=>{e.preventDefault();updateCommand();if(accepted)executeSecret();else if(unlocked){line("error","COMANDO NÃO RECONHECIDO");input.value="";updateCommand()}});
