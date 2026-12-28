const params=new URLSearchParams(location.search);
const anoIdx=Number(params.get('ano')||0);
const ano=ANOS[anoIdx];
function voltar(){location.href='index.html?v=16';}
function abrirModulo(i){location.href='aula.html?v=16&ano='+anoIdx+'&modulo='+i;}
document.getElementById('tituloAno').textContent=ano.ano;
let feitos=[];
try{
const chaves=Object.keys(localStorage).filter(function(k){return k.indexOf('modulosFeitos_')===0;});
chaves.forEach(function(k){
JSON.parse(localStorage.getItem(k)||'[]').forEach(function(id){
if(!feitos.includes(id))feitos.push(id);
});
});
}catch(erro){console.log(erro);}
document.getElementById('modulos').innerHTML=ano.modulos.map(function(m,i){
const id=ano.ano+'|'+m[0];
return '<button class="modulo" onclick="abrirModulo('+i+')"><b>'+(feitos.includes(id)?'✅ ':'▶ ')+(i+1)+'. '+m[0]+'</b><br><small>'+m[1]+' aulas · '+m[2]+'</small></button>';
}).join('');
