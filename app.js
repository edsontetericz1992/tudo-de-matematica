let usuario=null,anoAtual=Number(new URLSearchParams(location.search).get('ano')||0),moduloAtual=null;
function chave(n){return n+'_'+(usuario?usuario.id:'visitante');}
function feitos(){return JSON.parse(localStorage.getItem(chave('modulosFeitos'))||'[]');}
function totalModulos(){return ANOS.reduce(function(s,a){return s+a.modulos.length;},0);}
function desenharAnos(){
document.getElementById('anos').innerHTML=ANOS.map(function(a,i){return '<button class="ano'+(i===anoAtual?' ativo':'')+'" onclick="trocarAno('+i+')">'+a.ano+'</button>';}).join('');
const pct=Math.round(feitos().length/totalModulos()*100);
document.getElementById('progresso').style.width=pct+'%';
document.getElementById('porcentagem').textContent=pct+'%';
}
function trocarAno(i){anoAtual=i;desenharAnos();desenharModulos();}
function desenharModulos(){
const f=feitos(),a=ANOS[anoAtual];
document.getElementById('modulos').innerHTML='<h2 style="text-align:center">'+a.ano+'</h2>'+a.modulos.map(function(m,i){
const id=a.ano+'|'+m[0];
return '<button class="modulo" onclick="abrirModulo('+i+')"><b>'+(f.includes(id)?'✅ ':'▶ ')+(i+1)+'. '+m[0]+'</b><br><small>'+m[1]+' aulas · '+m[2]+'</small></button>';
}).join('');
}
function abrirModulo(i){
location.href='aula.html?ano='+anoAtual+'&modulo='+i;
}
function pegarPontos(){return Number(localStorage.getItem(chave('pontos'))||0);}
function medalhaDe(p){return p>=1000?'🥇 Ouro':p>=500?'🥈 Prata':p>=200?'🥉 Bronze':p>=50?'⭐ Iniciante':'Nenhuma ainda';}
function atualizarPerfil(){
document.getElementById('pontos').textContent=pegarPontos();
document.getElementById('medalha').textContent=medalhaDe(pegarPontos());
document.getElementById('areaUsuario').textContent='⭐ '+pegarPontos()+' pontos';
const foto=localStorage.getItem(chave('foto'));
if(foto)document.getElementById('fotoPerfil').src=foto;
}
function darPontos(q){localStorage.setItem(chave('pontos'),pegarPontos()+q);atualizarPerfil();}
desenharAnos();desenharModulos();
