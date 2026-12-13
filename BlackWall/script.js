const sequence=[
{cmd:"whoami",wait:650,cls:"data",text:"AGL"},
{cmd:"id",wait:650,cls:"meta",text:"uid=0714(AGL) gid=militech-field groups=ops,archive-read,blackwall-relay"},
{cmd:"hostname",wait:550,cls:"meta",text:"MILITECH-FN07"},
{cmd:"date -u",wait:550,cls:"meta",text:"2079-11-18 22:41:08 UTC"},
{cmd:"authctl status --session",wait:850,cls:"success",text:"SESSION: AUTHENTICATED | USER: AGL | CREDENTIAL: LEGACY / VALID"},
{cmd:"netroute --trace blackwall-edge",wait:1100,cls:"data",text:"Rota encontrada: setor isolado além da zona de contenção."},
{cmd:"eva-scan --deep --signature any",wait:1250,cls:"success",text:"Alvo localizado: fragmento de consciência artificial."},
{cmd:"eva-scan --identify",wait:950,cls:"data",text:"Identificador encontrado: E.V.A."},
{cmd:"netroute --return-path",wait:900,cls:"warn",text:"AVISO: rota de retorno indisponível. Telemetria comprometida."},
{cmd:"blackwall-link --mode read-only",wait:1000,cls:"success",text:"Canal estabelecido em modo somente leitura."},
{cmd:"extract --source E.V.A. --stage",wait:1300,cls:"data",text:"Extração iniciada. Estrutura de dados parcialmente recuperada."},
{cmd:"transfer --status",wait:850,cls:"data",text:"[■■□□□□□□□□] 18% — bloco inicial recuperado."},
{cmd:"netwatch --channel active",wait:1000,cls:"error",text:"ERRO: pacote de resposta recebido antes da solicitação."},
{cmd:"packetctl reject --unrequested",wait:950,cls:"data",text:"Retorno descartado. Canal unidirecional mantido."},
{cmd:"sigcheck --source E.V.A.",wait:1100,cls:"warn",text:"[■■■■□□□□□□] 43% — assinatura não consta no banco de dados."},
{cmd:"containment --verify-operator",wait:1050,cls:"error",text:"ALERTA: sistema de contenção perdeu referência do operador."},
{cmd:"persist --copy-keys",wait:1050,cls:"data",text:"Chaves de persistência copiadas para o pacote temporário."},
{cmd:"netwatch --trace-parallel",wait:1100,cls:"warn",text:"[■■■■■■■□□□] 76% — atividade paralela detectada no canal."},
{cmd:"netwatch --identify-source",wait:950,cls:"error",text:"AVISO: origem do tráfego paralelo não identificada."},
{cmd:"extract --isolate E.V.A.",wait:1150,cls:"data",text:"Pacote E.V.A. isolado dos dados residuais."},
{cmd:"transfer --resume --verify",wait:1250,cls:"success",text:"[■■■■■■■■■■] 100% — transferência concluída."},
{cmd:"hashcheck --file E.V.A.",wait:1050,cls:"meta",text:"Verificando integridade do arquivo..."},
{cmd:"archive --compare-size",wait:1050,cls:"error",text:"FALHA: tamanho do arquivo excede o volume extraído."},
{cmd:"sigcheck --scan-unregistered",wait:1100,cls:"secret",text:"Anomalia registrada: conteúdo adicional sem assinatura de origem."},
{cmd:"filectl status E.V.A.",wait:950,cls:"success",text:"E.V.A. // STATUS: ARQUIVO LOCAL"},
{cmd:"netroute --disconnect blackwall-edge",wait:950,cls:"error",text:"[CONEXÃO REMOTA INTERROMPIDA]"},
{cmd:"session --close",wait:900,cls:"meta",text:"__TAKEOVER__"}
];
const $=id=>document.getElementById(id);
const log=$("log"),terminal=document.querySelector(".terminal"),start=$("start"),skip=$("skip"),buffer=$("buffer"),form=$("commandForm"),input=$("commandInput"),cursor=$("commandCursor");
let timers=[],index=0,runId=0,started=false,unlocked=false,accepted=false;
function clearTimers(){timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[]}
function later(fn,ms){const t=setTimeout(fn,ms);timers.push(t);return t}
function scrollLog(){log.scrollTop=log.scrollHeight}
function line(cls,text){const p=document.createElement("p");p.className=cls;p.textContent=text;log.appendChild(p);scrollLog();return p}
function commandLine(cmd){const p=document.createElement("p");p.className="command-echo";const prompt=document.createElement("span");prompt.className="command-prompt";prompt.textContent="AGL@MILITECH-FN07:~$ ";const typed=document.createElement("span");typed.className="command-typed";p.append(prompt,typed);log.appendChild(p);scrollLog();return typed}
function typeText(el,text,id,speed,done){let n=0;const t=setInterval(()=>{if(id!==runId){clearInterval(t);return}el.textContent+=text.charAt(n++);scrollLog();if(n>=text.length){clearInterval(t);done&&done()}},speed);timers.push(t)}
function commandIsValid(v){const c=v.trim().toLowerCase().replace(/[“”"]/g,"").replace(/\s+/g," ");return ["extract --to existing-chip","extract --to existing chip","extract to existing-chip","extract_to_existing_chip","extract existing-chip","extrair para chip existente","extrair_para_chip_existente"].includes(c)}
function updateCommand(){accepted=commandIsValid(input.value);skip.disabled=!accepted;skip.textContent=accepted?"EXECUTAR":"AVANÇAR";buffer.textContent=accepted?"COMMAND OK":"LISTENING"}
function finishUnlock(){unlocked=true;input.disabled=false;input.placeholder="DIGITE O COMANDO...";cursor.style.display="inline-block";form.classList.add("unlocked");start.disabled=false;start.textContent="REINICIAR";skip.disabled=true;skip.textContent="AVANÇAR";buffer.textContent="LISTENING";input.focus()}
function takeover(id){if(id!==runId)return;terminal.classList.add("takeover");log.innerHTML="";buffer.textContent="UNKNOWN";const p=line("secret takeover-dots","...");later(()=>{if(id===runId){p.textContent="PLANO A INICIADO";p.className="secret takeover-title"}},1900);later(()=>{if(id===runId)line("data","[PROCESSO AUTÔNOMO // CONTROLE LOCAL ASSUMIDO]")},3100);later(()=>{if(id===runId){line("warn","[E.V.A. — SESSÃO NÃO AUTORIZADA]");finishUnlock()}},4400)}
function showOutput(item,id){if(item.text==="__TAKEOVER__"){takeover(id);return}line(item.cls,item.text);if(item.text.includes("100%")){terminal.classList.add("extracted");buffer.textContent="E.V.A."}else buffer.textContent=Math.min(99,Math.round(index/sequence.length*100))+"%";later(()=>advance(id),item.wait+420)}
function advance(id){if(id!==runId||index>=sequence.length)return;const item=sequence[index++];const typed=commandLine(item.cmd);typeText(typed,item.cmd,id,30,()=>later(()=>showOutput(item,id),180))}
function startProcess(){runId++;clearTimers();const id=runId;index=0;started=true;unlocked=false;accepted=false;terminal.classList.remove("extracted","takeover","disintegrating");log.innerHTML="";input.value="";input.disabled=true;input.placeholder="";cursor.style.display="inline-block";form.classList.remove("unlocked");buffer.textContent="RUNNING";start.disabled=true;start.textContent="PROCESSANDO";skip.disabled=false;skip.textContent="AVANÇAR";advance(id)}
function advanceAll(){if(unlocked){if(accepted)executeSecret();return}runId++;clearTimers();const id=runId;while(index<sequence.length){const item=sequence[index++];if(item.text==="__TAKEOVER__"){takeover(id);return}const typed=commandLine(item.cmd);typed.textContent=item.cmd;line(item.cls,item.text);if(item.text.includes("100%")){terminal.classList.add("extracted");buffer.textContent="E.V.A."}}}
function createLightFragments(){const layer=document.createElement("div");layer.className="light-fragments";const rect=terminal.getBoundingClientRect();const cols=Math.max(10,Math.floor(rect.width/24));const rows=Math.max(12,Math.floor(rect.height/22));const total=Math.min(190,cols*rows);const targetX=rect.width/2;const targetY=rect.height*.88;for(let i=0;i<total;i++){const piece=document.createElement("i");piece.className="light-fragment";const x=Math.random()*rect.width,y=Math.random()*rect.height,size=2+Math.random()*5;piece.style.left=x+"px";piece.style.top=y+"px";piece.style.width=size+"px";piece.style.height=size+"px";piece.style.setProperty("--dx",(targetX-x+(Math.random()-.5)*24)+"px");piece.style.setProperty("--dy",(targetY-y+45+Math.random()*70)+"px");piece.style.setProperty("--delay",(Math.random()*360)+"ms");piece.style.setProperty("--duration",(950+Math.random()*650)+"ms");layer.appendChild(piece)}terminal.appendChild(layer)}
function executeSecret(){if(!unlocked||!commandIsValid(input.value))return;unlocked=false;input.disabled=true;skip.disabled=true;start.disabled=true;cursor.style.display="none";buffer.textContent="TRANSFER";createLightFragments();terminal.classList.add("disintegrating");later(()=>showChipInsertion(),1900)}


function showChipInsertion(){
  terminal.classList.remove("disintegrating","extracted","takeover");
  terminal.classList.add("chip-sequence");
  terminal.innerHTML = `
    <div class="chip-stage chip-only" aria-label="Chip azul completo sendo arrastado para fora da tela">
      <div class="chip-object">
        <div class="chip-depth"></div>
        <div class="chip-face">
          <div class="chip-traces">
            <svg viewBox="0 0 300 74" role="presentation" aria-hidden="true">
              <path d="M8 38 H48 L62 20 H91 L105 38 H142 L157 23 H195 L210 38 H244 L258 20 H291" />
              <path d="M8 48 H37 L52 58 H88 L103 48 H137 L151 58 H187 L202 48 H237 L252 58 H291" />
              <path d="M28 25 H48 M105 38 V12 H132 M157 23 V9 H180 M210 38 V60 H229 M258 20 V8 H278" />
            </svg>
          </div>
          <div class="chip-mark">E.V.A.</div>
        </div>
        <div class="chip-contacts"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </div>
    </div>`;
  window.setTimeout(()=>terminal.classList.add("chip-fading"),100);
  window.setTimeout(()=>{
    terminal.innerHTML="";
    terminal.classList.remove("chip-sequence","chip-fading","chip-fadeout");
    terminal.classList.add("blackout");
    buffer.textContent="";
  },3600);
}

function resetPage(){window.location.reload()}
start.addEventListener("click",()=>{if(!started)startProcess();else if(unlocked)resetPage()});
skip.addEventListener("click",advanceAll);
input.addEventListener("input",updateCommand);
form.addEventListener("submit",e=>{e.preventDefault();updateCommand();if(accepted)executeSecret();else if(unlocked){line("error","COMANDO NÃO RECONHECIDO");input.value="";updateCommand()}});
