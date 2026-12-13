// Logs ficcionais de um agente da Militech extraindo E.V.A.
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
{wait:2200,cls:"meta",text:"__TAKEOVER__"}];
const log=document.getElementById("log"),terminal=document.querySelector(".terminal"),start=document.getElementById("start"),skip=document.getElementById("skip"),buffer=document.getElementById("buffer");
let timers=[],index=0,token=0;
function scrollLatest(){log.scrollTop=log.scrollHeight}
function clearAll(){timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[]}
function finish(){buffer.textContent="SEALED";start.disabled=false;start.textContent="REINICIAR";skip.disabled=true}
function next(run){
if(run!==token)return;
if(index>=sequence.length){finish();return}
const item=sequence[index++];
if(item.text==="__TAKEOVER__"){takeover(run);return}
const p=document.createElement("p");p.className=item.cls;log.appendChild(p);
let n=0;const speed=item.cls==="secret"?38:13;
const typing=setInterval(()=>{if(run!==token){clearInterval(typing);return}p.textContent+=item.text.charAt(n++);scrollLatest();if(n>=item.text.length)clearInterval(typing)},speed);
timers.push(typing);buffer.textContent=Math.min(100,Math.round(index/sequence.length*100))+"%";
if(item.text.includes("100%")){terminal.classList.add("extracted");buffer.textContent="E.V.A."}
timers.push(setTimeout(()=>next(run),item.wait+item.text.length*speed+250))
}
function takeover(run){
if(run!==token)return;
terminal.classList.add("takeover");
log.innerHTML="";
buffer.textContent="UNKNOWN";
const dots=document.createElement("p");dots.className="secret takeover-dots";dots.textContent="...";
log.appendChild(dots);scrollLatest();
timers.push(setTimeout(()=>{
if(run!==token)return;
dots.textContent="PLANO A INICIADO";
dots.className="secret takeover-title";
},1900));
timers.push(setTimeout(()=>{
if(run!==token)return;
const line=document.createElement("p");line.className="data";line.textContent="[PROCESSO AUTÔNOMO // CONTROLE LOCAL ASSUMIDO]";
log.appendChild(line);scrollLatest();
},3100));
timers.push(setTimeout(()=>{
if(run!==token)return;
const line=document.createElement("p");line.className="warn";line.textContent="[E.V.A. — SESSÃO NÃO AUTORIZADA]";
log.appendChild(line);scrollLatest();finish();
},4400))
}
function runProcess(){token++;clearAll();index=0;terminal.classList.remove("extracted");log.innerHTML="";buffer.textContent="RUNNING";start.disabled=true;start.textContent="PROCESSANDO";skip.disabled=false;next(token)}
function revealAll(){token++;clearAll();while(index<sequence.length){const item=sequence[index++],p=document.createElement("p");p.className=item.cls;p.textContent=item.text;log.appendChild(p);if(item.text.includes("100%"))terminal.classList.add("extracted")}scrollLatest();finish()}
start.addEventListener("click",runProcess);skip.addEventListener("click",revealAll);