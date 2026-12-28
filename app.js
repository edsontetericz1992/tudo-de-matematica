const AULAS={
'Frações':'<h3>Explicação</h3><p>Em 3/4, o 4 diz em quantas partes dividimos e o 3 quantas pegamos. Denominador igual: soma só em cima, 2/5 + 1/5 = 3/5. Denominador diferente: iguala pelo MMC. Em 1/2 + 1/3, vira 3/6 + 2/6 = 5/6.</p><p><b>Erro comum:</b> somar o denominador.</p><h3>Pratique</h3><p>Quanto é 3/4 - 1/6? Resposta: 7/12.</p>',
'Equação do 1º grau':'<h3>Explicação</h3><p>Equação é uma balança. O que soma passa subtraindo, o que multiplica passa dividindo. Em 2x + 5 = 17: 2x = 12 e x = 6.</p><h3>Pratique</h3><p>Resolva 3x + 7 = 25. Resposta: x = 6.</p>',
'Regra de 3 e porcentagem':'<h3>Explicação</h3><p>10% é dividir por 10, 50% é metade, 25% é um quarto. Camisa de R$ 120 com 25% de desconto sai por R$ 90.</p><h3>Pratique</h3><p>Tênis de R$ 200 com 30% de desconto? Resposta: R$ 140.</p>',
'Números até 10':'<h3>Vamos contar</h3><p>🍎 = 1, um<br>🍎🍎 = 2, dois<br>🍎🍎🍎 = 3, três<br>🍎🍎🍎🍎 = 4, quatro<br>🍎🍎🍎🍎🍎 = 5, cinco</p><h3>Agora você</h3><p>Quantos corações? ❤️❤️❤️❤️ Resposta: 4.</p>'
};
let usuario=null,anoAtual=0,moduloAtual=null;
function chave(n){return n+'_'+(usuario?usuario.id:'visitante');}
function feitos(){return JSON.parse(localStorage.getItem(chave('modulosFeitos'))||'[]');}
function totalModulos(){return ANOS.reduce(function(s,a){return s+a.modulos.length;},0);}
function desenharAnos(){
document.getElementById('anos').innerHTML=ANOS.map(function(a,i){return '<button class="ano'+(i===anoAtual?' ativo':'')+'" onclick="trocarAno('+i+')">'+a.ano+'</button>';}).join('');
const pct=Math.round(feitos().length/totalModulos()*100);
document.getElementById('progresso').style.width=pct+'%';
document.getElementById('porcentagem').textContent=pct+'%';
}
function trocarAno(i){anoAtual=i;document.getElementById('aula').style.display='none';desenharAnos();desenharModulos();}
function desenharModulos(){
const f=feitos(),a=ANOS[anoAtual];
document.getElementById('modulos').innerHTML='<h2 style="text-align:center">'+a.ano+'</h2>'+a.modulos.map(function(m,i){
const id=a.ano+'|'+m[0];
return '<button class="modulo" onclick="abrirModulo('+i+')"><b>'+(f.includes(id)?'✅ ':'▶ ')+(i+1)+'. '+m[0]+'</b><br><small>'+m[1]+' aulas · '+m[2]+'</small></button>';
}).join('');
}
function abrirModulo(i){
const a=ANOS[anoAtual],m=a.modulos[i];
moduloAtual={ano:a.ano,nome:m[0]};
document.getElementById('aula').style.display='block';
document.getElementById('aulaAno').textContent=a.ano;
document.getElementById('aulaTitulo').textContent=m[0];
document.getElementById('aulaInfo').textContent='Este módulo tem '+m[1]+' aulas, na ordem abaixo.';
document.getElementById('aulaTopicos').innerHTML=m[2].split(';').map(function(t){return '<li>'+t.trim()+'</li>';}).join('');
document.getElementById('aulaExtra').innerHTML=AULAS[m[0]]||'<p><i>Explicação completa com exemplos e exercícios em 3 níveis entra na próxima atualização deste módulo.</i></p>';
document.getElementById('msgAula').textContent='';
document.getElementById('aula').scrollIntoView({behavior:'smooth'});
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
function concluir(){
const f=feitos(),id=moduloAtual.ano+'|'+moduloAtual.nome;
if(f.includes(id)){document.getElementById('msgAula').textContent='Você já concluiu este módulo.';return;}
f.push(id);localStorage.setItem(chave('modulosFeitos'),JSON.stringify(f));
if(usuario)darPontos(20);
document.getElementById('msgAula').textContent='✅ Módulo concluído! '+(usuario?'+20 pontos.':'Entra na sua conta pra guardar os pontos.');
desenharAnos();desenharModulos();
}
desenharAnos();desenharModulos();
