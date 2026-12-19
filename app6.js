/* app6 v11: controle de contas */
(function(){var st=document.createElement("style");st.textContent=".btn.btn2{color:var(--tx)}.ov{background:rgba(20,30,28,.38)}.opt{display:flex;align-items:center;gap:10px;width:100%;margin-top:8px;padding:14px 16px;border-radius:16px;border:1.5px solid var(--bd);background:var(--card);color:var(--tx);font-weight:600;text-align:left;font-size:15px}.opt b{margin-left:auto;font-weight:600;color:var(--mu)}.opt.on{border-color:var(--ac);background:var(--c4)}.opt.sec{background:transparent;color:var(--mu);font-weight:500}";document.head.appendChild(st)})();
delete CATS["Reserva"];
function fatPaga(k,v){var l=v.filter(function(o){return o.x.g==k});if(!l.length)return false;if((S.fp||{})[S.mes+"|"+k])return true;var m=l.filter(minha);return m.length>0&&m.every(pg)}
function fatRows(v){return["Mercado Pago","Play","Nu"].map(function(k){var l=v.filter(function(o){return o.x.g==k});if(!l.length)return"";var t=l.reduce(function(a,o){return a+o.x.v},0),pd=fatPaga(k,v);
 return'<div class="row '+(pd?"done":"")+'"><div class="ic" style="background:var('+GC[k]+')">💳</div><div class="n"><b>Fatura '+k+'</b><small>'+(pd?"✔ paga · ":"")+'vence '+vtxt({g:k,dia:0},S.mes)+' · '+l.length+' lançamentos</small></div><span class="v">'+R(t)+'</span><input type="checkbox" '+(pd?"checked":"")+' onchange="pagaFat(\''+k+'\')"></div>'}).join("")}
function pagarFat(k){var m=S.mes;S.fp=S.fp||{};S.fp[m+"|"+k]=true;vis().filter(function(o){return o.x.g==k&&minha(o)}).forEach(function(o){o.x.pago[m]=true});save();draw()}
function pagaFat(k){var m=S.mes,v=vis(),on=fatPaga(k,v);S.fp=S.fp||{};if(on){S.fp[m+"|"+k]=false;v.filter(function(o){return o.x.g==k&&minha(o)}).forEach(function(o){o.x.pago[m]=false});save();draw()}else pagarFat(k)}
var PQf=null;
function PQ(){var f=PQf;PQf=null;$("ov").style.display="none";if(f)f()}
function perguntaPaguei(t,sim,fn){PQf=fn;$("sh").innerHTML='<h1>'+t+'</h1><button class="opt on" onclick="PQ()">'+sim+'</button><button class="opt sec" onclick="PQf=null;$(\'ov\').style.display=\'none\';save();draw()">Ainda não</button>';$("ov").style.display="flex"}
function tog(id){var x=S.items.find(function(i){return i.id==id}),m=S.mes,rc=x.q&&x.q!="Eu";
 if(x.pago[m]){x.pago[m]=false;if(x.pg2)x.pg2[m]=false;save();draw();return}
 x.pago[m]=true;
 if(rc&&CARDS.indexOf(x.g)>-1&&x.g!="Outro"&&!fatPaga(x.g,vis()))perguntaPaguei("Você já pagou a fatura do "+x.g+"?","Sim, fatura paga",function(){pagarFat(x.g)});
 else if(rc&&x.g=="Outro")perguntaPaguei("Você já pagou essa parcela ("+R(x.v)+")?","Sim, já paguei",function(){x.pg2=x.pg2||{};x.pg2[m]=true;save();draw()});
 else{save();draw()}}
patchFn("resumo",[["gk=v.filter(function(o){return o.x.g==k&&minha(o)}),pd=gk.length&&gk.every(pg)","gk=0,pd=fatPaga(k,v)"],["else{t+=o.x.v;if(pg(o))pm+=o.x.v}","else if(o.x.cat!=\"Reserva\"&&o.x.g!=\"Dia a dia\"){t+=o.x.v;if(pg(o))pm+=o.x.v}"],["h+=saldo();",""]]);
patchFn("importar",[["if(p.m){var x=S.items.find(function(i){return i.id==p.m});x.pago[p.mes]=true}","if(p.m){var x=S.items.find(function(i){return i.id==p.m}),rcx=x.q&&x.q!=\"Eu\";if(!rcx)x.pago[p.mes]=true;else if(CARDS.indexOf(x.g)<0||x.g==\"Outro\"){x.pg2=x.pg2||{};x.pg2[p.mes]=true}if(CARDS.indexOf(x.g)>-1&&x.g!=\"Outro\"&&/fatura/.test(norm(p.t))){S.fp=S.fp||{};S.fp[p.mes+\"|\"+x.g]=true}}"],["else if(p.g){","else if(p.g){S.fp=S.fp||{};S.fp[p.mes+\"|\"+p.g]=true;"],["if(o.x.g==p.g)o.x.pago[p.mes]=true","if(o.x.g==p.g&&minha(o))o.x.pago[p.mes]=true"],["S.entradas.push({id:rid(),d:p.d,n:p.t||\"Depósito\",v:p.v});",""],["S.items.push({id:rid(),n:(p.t||\"Compra\").slice(0,40)","[].push({id:rid(),n:(p.t||\"Compra\").slice(0,40)"]]);
patchFn("agenda",[["v=vis(),ch=","v=vis().filter(function(o){return o.x.g!=\"Dia a dia\"}),ch="],["S.entradas.forEach(","[].forEach("],["🟣 compra · 🔵 entrada · ✏️ anotação","🟣 compra · ✏️ anotação"]]);
patchFn("row",[['" · 💸 "+x.q+" te deve"):"")','" · 💸 "+x.q+" te deve"):"")+(rc&&CARDS.indexOf(x.g)>-1&&x.g!="Outro"&&fatPaga(x.g,vis())?" · 💳 cartão pago":"")+(rc&&x.pg2&&x.pg2[S.mes]?" · ✔ parcela paga":"")']]);

/* ---- novidades: vencimentos no Resumo, conta fixa em cartão, calculadora ---- */
function rowRO(o){return row(o).replace(/<button class="x"[^>]*>✏️<\/button><input type="checkbox"[^>]*>/,"")}
function contas(){var v=vis(),h="";GR.forEach(function(g){if(g=="Dia a dia")return;var l=v.filter(function(o){return o.x.g==g}),ex=g=="Fixas"?fatRows(v):"";if(!l.length&&!ex)return;
 var t=l.reduce(function(a,o){return a+o.x.v},0)+(g=="Fixas"?fatTotal(v):0);h+='<h2>'+g+' · '+R(t)+(g=="Fixas"?" (com faturas)":"")+'</h2><div class="card">'+l.map(row).join("")+ex+"</div>"});
 return h+'<p class="mu" style="text-align:center">Toque numa conta pra editar · marque ✔ quando pagar</p>'}
patchFn("resumo",[['"</div>"+metodos(v);','"</div>";'],["h+='<h2>🛍️ Últimas compras do dia a dia</h2>","if(0)h+='<h2>🛍️ Últimas compras do dia a dia</h2>"],["h+='<h2>🏁 Parcelas acabando</h2>","h+=vencBlk(v);h+='<h2>🏁 Parcelas acabando</h2>"],["prox.slice(0,6).map(row)","prox.slice(0,6).map(rowRO)"]]);
patchFn("sheet",[["h+='<div class=\"lab\">Como pagou?</div>'+chips(\"pay\",PAYS,f.pay);",""],["h+='<div class=\"lab\">Categoria</div>'","if(f.fix)h+='<div class=\"lab\">Fica em algum cartão?</div>'+chips(\"fc\",[\"Nenhum\"].concat(CARDS),f.fc||\"Nenhum\");h+='<div class=\"lab\">Categoria</div>'"]]);
patchFn("add",[["o={g:\"Fixas\",rec:!t2","o={g:(CARDS.indexOf(f.fc)>-1?f.fc:\"Fixas\"),rec:!t2"]]);
patchFn("openS",[["fix:x.rec&&x.g==\"Fixas\"||x.g==\"Fixas\",","fix:!!x.rec||x.g==\"Fixas\",fc:CARDS.indexOf(x.g)>-1?x.g:\"\","]]);
patchFn("dicas",[["var v=vis().filter(function(o){return !o.x.q||o.x.q==\"Eu\"})","var v=vis().filter(function(o){return (!o.x.q||o.x.q==\"Eu\")&&o.x.g!=\"Dia a dia\"})"]]);
patchFn("extrato",[["🆕 lançar","sem conta"],["💰 entrada","entrada (ignorada)"],["Importar '+(ok.length-nt)+' lançamentos","Dar baixa nas contas encontradas"],["✔ dá baixa · 🆕 vira compra · 💰 soma no saldo · ↔ transferência sua, não conta como entrada nem como gasto (","✔ dá baixa nas suas contas · 💸 recebido de alguém · ↔ transferência sua · o resto é ignorado ("]]);
function vencBlk(v){var cs=["Mercado Pago","Play","Nu"].map(function(k){return'<button class="vtile" style="background:var('+GC[k]+')" onclick="editaVenc(\''+k+'\')" aria-label="Mudar o dia do vencimento do '+k+'"><span class="vn">'+k+'</span><span class="vd"><small>dia</small>'+S.cartoes[k].venc+'</span><span class="vs">vence '+vtxt({g:k,dia:0},S.mes).split(" · ")[0]+'</span><span class="vs">fecha dia '+(S.cartoes[k].fecha||"?")+'</span></button>'}).join("");
 var fx=v.filter(function(o){return(o.x.g=="Fixas"||o.x.g=="Outro")&&o.dia}).sort(function(a,b){return a.dia-b.dia}).map(function(o){return'<div class="row" onclick="openS(\''+o.x.id+'\')"><div class="ic" style="background:var(--c1)">'+(o.x.emo||CATS[o.x.cat]||"✨")+'</div><div class="n"><b>'+o.x.n+'</b><small>vence '+vtxt(o.x,S.mes).split(" · ")[0]+'</small></div><span class="v">'+R(o.x.v)+'</span></div>'}).join("");
 return'<h2>📅 Vencimentos</h2><div class="card"><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">'+cs+'</div><div style="margin-top:10px">'+(fx||'<span class="mu">Toque numa conta fixa e preencha “Dia do vencimento”: ela aparece aqui.</span>')+'</div><p class="mu" style="margin:8px 0 0;font-size:12px">Toque num cartão para mudar o dia. Fim de semana ou feriado passa pro próximo dia útil.</p></div>'}
function editaVenc(k){var c=S.cartoes[k];$("sh").innerHTML='<div class="top"><h1>'+k+'</h1><button onclick="closeS()">✕</button></div><p class="mu">A fatura vence todo mês no dia:</p><input id="dv" type="number" inputmode="numeric" min="1" max="28" value="'+c.venc+'"><p class="mu">E fecha no dia:</p><input id="dfc" type="number" inputmode="numeric" min="1" max="28" value="'+(c.fecha||"")+'"><p class="mu" style="font-size:12px">Compras feitas depois do fechamento entram na fatura do mês seguinte.</p><button class="btn" onclick="salvaVenc(\''+k+'\')">Salvar</button>';$("ov").style.display="flex"}
function salvaVenc(k){var d=+$("dv").value,f=+$("dfc").value;if(!(d>=1&&d<=28)||!(f>=1&&f<=28)){alert("Escolha dias de 1 a 28.");return}S.cartoes[k].venc=d;S.cartoes[k].fecha=f;save();closeS();draw()}
patchFn("resumo",[["h+='<h2>⏰ Próximos vencimentos</h2>","if(0)h+='<h2>⏰ Próximos vencimentos</h2>"],['(pd?"✔ paga":"vence "+vs(k))','(pd?"✔ paga":"")']]);
(function(){var st=document.createElement("style");st.textContent=".vtile{border:0;border-radius:16px;padding:10px 6px;text-align:center;display:flex;flex-direction:column;gap:2px;color:var(--tx);min-width:0;width:100%}.vtile .vn{font-size:12px;color:var(--mu);font-weight:600}.vtile .vd{font-size:30px;font-weight:700;line-height:1.1}.vtile .vd small{font-size:12px;font-weight:500;color:var(--mu);margin-right:4px}.vtile .vs{font-size:12px;color:var(--mu)}";document.head.appendChild(st)})();
/* calculadora */
var CX="";
function cav(s){var t=s.replace(/,/g,".").replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-"),nums=[],ops=[],n="",i,c;
 for(i=0;i<t.length;i++){c=t[i];if(/[0-9.]/.test(c))n+=c;else if(c=="-"&&n===""&&(i==0||/[*\/+\-]/.test(t[i-1])))n="-";else if(/[*\/+\-]/.test(c)){if(n===""||n=="-"||isNaN(+n))return null;nums.push(+n);ops.push(c);n=""}else return null}
 if(n===""||n=="-"||isNaN(+n))return null;nums.push(+n);
 var a=[nums[0]],p=[];for(i=0;i<ops.length;i++){var x=nums[i+1];if(ops[i]=="*")a[a.length-1]*=x;else if(ops[i]=="/"){if(x===0)return null;a[a.length-1]/=x}else{p.push(ops[i]);a.push(x)}}
 var r=a[0];for(i=0;i<p.length;i++)r=p[i]=="+"?r+a[i+1]:r-a[i+1];return Math.round(r*1e10)/1e10}
function cfmt(n){return String(n).replace(".",",")}
function cdraw(){var r=cav(CX),tem=/[×÷−+]/.test(CX.replace(/^−/,"")),e=$("cex"),s=$("crs");if(!e)return;e.textContent=CX||" ";s.textContent=(tem&&r!==null)?"= "+cfmt(r):(CX===""?"0":(CX.length&&r===null&&tem?"…":CX))}
function cadd(k){var ops="÷×−+",ult=CX.slice(-1);
 if(k=="C")CX="";else if(k=="⌫")CX=CX.slice(0,-1);
 else if(k=="="){var r=cav(CX);CX=r===null?(CX===""?"":"Erro"):cfmt(r);if(CX=="Erro"){cdraw();CX="";return}}
 else if(ops.indexOf(k)>-1){if(CX===""){if(k=="−")CX="−"}else if(ops.indexOf(ult)>-1){if(CX.length>1||ult!="−")CX=CX.slice(0,-1)+k}else CX+=k}
 else if(k==","){var seg=CX.split(/[÷×−+]/).pop();if(seg.indexOf(",")<0)CX+=(seg===""?"0":"")+","}
 else CX+=k;
 cdraw()}
function calcToggle(){var c=$("calc");c.style.display=c.style.display=="block"?"none":"block";cdraw()}
(function(){var st=document.createElement("style");st.textContent=".cbtn{position:fixed;left:18px;bottom:calc(18px + env(safe-area-inset-bottom,0px));width:52px;height:52px;border-radius:50%;background:var(--card);color:var(--tx);border:1.5px solid var(--bd);font-size:24px;box-shadow:0 6px 18px rgba(120,100,170,.25);z-index:5;padding:0}.calc{position:fixed;left:14px;bottom:calc(82px + env(safe-area-inset-bottom,0px));width:264px;background:var(--card);color:var(--tx);border:1.5px solid var(--bd);border-radius:20px;padding:12px;box-shadow:0 10px 30px rgba(40,30,70,.3);z-index:8;display:none}.calc .cdsp{background:var(--c6);border-radius:12px;padding:8px 10px;text-align:right;min-height:62px}.calc #cex{color:var(--mu);font-size:13px;min-height:16px;word-break:break-all}.calc #crs{font-size:26px;font-weight:700;color:var(--tx);word-break:break-all}.ck{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}.ck button{height:46px;border-radius:14px;border:0;background:var(--c6);color:var(--tx);font-size:18px;font-weight:600;padding:0}.ck button.op{background:var(--c4)}.ck button.eq{background:var(--c4);border:2px solid var(--ac)}";document.head.appendChild(st);
 var b=document.createElement("button");b.className="cbtn";b.setAttribute("aria-label","Calculadora");b.textContent="🧮";b.onclick=calcToggle;document.body.appendChild(b);
 var keys=["C","⌫","÷","×","7","8","9","−","4","5","6","+","1","2","3","=","0",","],c=document.createElement("div");c.id="calc";c.className="calc";
 c.innerHTML='<div class="top"><b>🧮 Calculadora</b><button class="x" onclick="calcToggle()" aria-label="Fechar">✕</button></div><div class="cdsp"><div id="cex"> </div><div id="crs">0</div></div><div class="ck">'+keys.map(function(k){return'<button class="'+("÷×−+".indexOf(k)>-1?"op":k=="="?"eq":"")+'" onclick="cadd(\''+k+'\')">'+k+'</button>'}).join("")+'</div>';document.body.appendChild(c)})();
try{TEMAS=Object.assign({"Rosé":10},TEMAS);if(S.tema===undefined){S.tema="Rosé";save();aplicaTema()}}catch(e){}
/* ---- v10: dividir conta, fechamento da fatura, data da compra, valor por mês ---- */
var APPV="11";
var FECHA0={"Mercado Pago":2,"Play":17,"Nu":17};
function fechaPad(){S.cartoes=S.cartoes||{};["Mercado Pago","Play","Nu"].forEach(function(k){S.cartoes[k]=S.cartoes[k]||{venc:{"Mercado Pago":7,"Play":23,"Nu":24}[k]};if(!S.cartoes[k].fecha)S.cartoes[k].fecha=FECHA0[k]})}
patchFn("mig",[["migC()}","migC();fechaPad()}"]]);
fechaPad();
function mesFatura(g,d){var c=S.cartoes&&S.cartoes[g];if(!c||!c.fecha)return d.slice(0,7);var y=+d.slice(0,4),m=+d.slice(5,7);if(+d.slice(8,10)>c.fecha){m++;if(m>12){m=1;y++}}return y+"-"+String(m).padStart(2,"0")}
function notaFat(f){var g=(f.pay=="Crédito"&&!f.fix)?f.card:"",c=S.cartoes&&S.cartoes[g],d=f.fdt;if(!c||!c.fecha||!d)return"";var m=mesFatura(g,d);return"Fecha dia "+c.fecha+" · entra na fatura de "+MN(m)+" (vence "+vtxt({g:g,dia:0},m).split(" ·")[0]+")"}
function vm(x,mo){if(!x.vh)return x;var v=x.v;x.vh.forEach(function(e){if(e.m<=mo)v=e.v});if(v===x.v)return x;var y=Object.assign({},x);y.v=v;return y}
patchFn("vis",[["return{x:x,c:c,","return{x:vm(x,mm||S.mes),c:c,"],["else if(!x.rec&&o!==0)return null","else if(x.rec?o<0:o!==0)return null"]]);
patchFn("openS",[["fv:x.v,fn:x.n,fdt:\"\",fp:","fv:vm(x,S.mes).v,fn:x.n,fdt:x.dc||\"\",fp:"]]);
patchFn("add",[["o.mes=(f.fdt||iso()).slice(0,7);","o.mes=f.fix?S.mes:mesFatura(o.g,f.fdt||iso());o.dc=(o.g==\"Fixas\"||o.rec)?\"\":(f.fdt||iso());"]]);
patchFn("sheet",[["if(!ed)h+='<div class=\"lab\">Data</div><input id=\"fdt\" type=\"date\" value=\"'+f.fdt+'\">'}","h+='<div class=\"lab\">'+(ed?\"Data da compra\":\"Data\")+'</div><input id=\"fdt\" type=\"date\" value=\"'+f.fdt+'\" onchange=\"rd();var nn=document.getElementById(\\'fnote\\');if(nn)nn.textContent=notaFat(F)\"><div class=\"mu\" id=\"fnote\" style=\"margin:-4px 2px 8px;font-size:12px\">'+notaFat(f)+'</div>'}"],["if(f.fix){h+='<div class=\"lab\">Dia do vencimento</div>","if(f.fix){h+=(ed?'<div class=\"mu\" style=\"margin:0 2px 8px\">O novo valor vale deste mês em diante (<b>'+MN(S.mes)+'</b>). Os meses anteriores não mudam.</div>':'<div class=\"mu\" style=\"margin:0 2px 8px\">Esta conta começa em <b>'+MN(S.mes)+'</b> e continua nos meses seguintes. Os meses anteriores não mudam.</div>')+'<div class=\"lab\">Dia do vencimento</div>"],["Quem gastou? (se não for você, ela te deve)</div>'+chips(\"q\",S.pessoas,f.q)","'+(ed?\"Quem gastou? (se não for você, ela te deve)\":\"Quem divide a conta? Toque em quem participa; o total é dividido igualmente.\")+'</div>'+(ed?chips(\"q\",S.pessoas,f.q):divChips(f))"]]);
patchFn("lp",[["if(F.q==n)F.q=\"Eu\";","if(F.q==n)F.q=\"Eu\";if(F.div)F.div=F.div.filter(function(x){return x!=n});"]]);
function divChips(f){f.div=f.div&&f.div.length?f.div:["Eu"];var n=f.div.length,tot=parseFloat(f.fv);
 return'<div class="chips">'+S.pessoas.map(function(p){return'<button class="chip '+(f.div.indexOf(p)>-1?"on":"")+'" onclick="tgDiv(\''+p+'\')" onpointerdown="lp(\''+p+'\')" onpointerup="lpc()" onpointerleave="lpc()" onpointercancel="lpc()" oncontextmenu="return false">'+p+'</button>'}).join("")+'</div>'+(n>1&&tot>0?'<div class="mu" style="margin:-4px 2px 8px;font-size:13px">Cada um paga cerca de <b>'+R(tot/n)+'</b> ('+n+' pessoas)</div>':'<div class="lab" style="margin-top:-6px">Segure o dedo num nome para remover.</div>')}
function tgDiv(p){if(LPf){LPf=0;return}rd();var d=F.div&&F.div.length?F.div.slice():["Eu"],i=d.indexOf(p);if(i>-1){if(d.length>1)d.splice(i,1)}else d.push(p);F.div=d;sheet()}
function addP(){rd();var n=($("np").value||"").trim();if(n&&S.pessoas.indexOf(n)<0)S.pessoas.push(n);if(n){F.q=n;F.div=(F.div&&F.div.length?F.div:["Eu"]).filter(function(x){return x!=n}).concat([n])}save();sheet()}
var addBase=add;
add=function(){rd();var id=ed,x0=id&&S.items.find(function(i){return i.id==id}),oldV=x0?vm(x0,S.mes).v:0,oldBase=x0?x0.v:0,oldVh=x0&&x0.vh?x0.vh.slice():null,oldDc=x0?(x0.dc||""):"";
 if(!id){var d=F.div&&F.div.length?F.div:["Eu"];
  if(d.length>1||d[0]!="Eu"){var tot=parseFloat(F.fv),nm=(F.fn||"").trim();if(isNaN(tot)||!nm){F.q=d[0];return addBase()}
   var cents=Math.round(tot*100),base=Math.floor(cents/d.length),rest=cents-base*d.length,rd0=rd;rd=function(){};
   try{d.forEach(function(p,i){F.fv=(base+(i<rest?1:0))/100;F.q=p;F.fn=d.length>1&&p!="Eu"?nm+" ("+p+")":nm;addBase()})}finally{rd=rd0}
   return}
  F.q="Eu";return addBase()}
 addBase();var x=S.items.find(function(i){return i.id==id});if(!x)return;
 if(x.rec&&Math.abs(x.v-oldV)>0.004){var nv=x.v,h=oldVh?oldVh.filter(function(e){return e.m<S.mes}):[];if(!h.length)h=[{m:"0000-00",v:oldVh?oldVh[0].v:oldBase}];h.push({m:S.mes,v:nv});x.vh=h;x.v=nv}
 if(F.fdt&&F.fdt!=oldDc&&x.g!="Fixas"&&!x.rec){x.dc=F.fdt;var m1=mesFatura(x.g,F.fdt);x.mes=m1;if(x.tot)x.cur=1;S.mes=m1}
 save();draw()};
function verCard(){return'<h2>ℹ️ Versão</h2><div class="card"><p class="mu">Versão do app: <b>v'+APPV+'</b></p><button class="chip on" onclick="atualizaApp()">🔄 Atualizar o app agora</button><p class="mu" style="font-size:12px">Busca os arquivos mais novos. Seus dados não são apagados.</p></div>'}
async function atualizaApp(){try{var rs=await navigator.serviceWorker.getRegistrations();for(var i=0;i<rs.length;i++)await rs[i].unregister();var ks=await caches.keys();for(var j=0;j<ks.length;j++)await caches.delete(ks[j])}catch(e){}location.reload()}
patchFn("ajustes",[["+bkCard();$(\"ov\")","+bkCard()+verCard();$(\"ov\")"],["<h2>🎨 Tema</h2><div class=\"card\">","<h2>🎨 Tema</h2><div class=\"card\"><p class=\"mu\" style=\"margin:0 0 8px\">💡 Sugestão: tema Rosé, a cor do ícone do app.</p>"]]);
function bkBanner(){if(!S.items.length)return'<div class="card" style="background:var(--c2)">👋 App vazio. Toque no ⚙️ (no alto) pra restaurar um backup, ou no + pra lançar.</div>';if(S.ultBackup==iso())return"";return'<div class="card" style="background:var(--c2)">💾 O backup de hoje ainda não foi feito. <button class="chip on" onclick="ajustes()">Fazer agora</button></div>'}
function bkDia(){if(!S.items.length||S.ultBackup==iso()||S.lembrou==iso())return;var el=$("lk");if(el&&el.style.display!="none"&&pinCfg())return;S.lembrou=iso();save();
 $("sh").innerHTML='<h1>💾 Backup de hoje</h1><p class="mu">Seus dados ficam só neste aparelho. Que tal guardar uma cópia agora?</p><button class="opt on" onclick="compartilhar();closeS()">📤 Compartilhar (Drive, WhatsApp…)</button><button class="opt" onclick="baixar();closeS()">⬇️ Baixar arquivo</button><button class="opt sec" onclick="closeS()">Agora não</button>';$("ov").style.display="flex"}
patchFn("destrava",[['if(el)el.style.display="none"','if(el)el.style.display="none";setTimeout(bkDia,300)']]);
setTimeout(bkDia,900);
(function(){var r0=row;row=function(o){return r0(o).replace(/<small>\s*· /,"<small>").replace(/(· ){2,}/g,"· ").replace(/ ·\s*<\/small>/g,"</small>")}})();
(function(){var h=document.querySelector(".top h1");if(h)h.textContent="💰 Minhas Contas"})();
draw();
