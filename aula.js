const AULAS={
'Frações':'<h3>Explicação</h3><p>Em 3/4, o 4 diz em quantas partes dividimos e o 3 quantas pegamos. Denominador igual: soma só em cima, 2/5 + 1/5 = 3/5. Denominador diferente: iguala pelo MMC. Em 1/2 + 1/3, vira 3/6 + 2/6 = 5/6.</p><p><b>Erro comum:</b> somar o denominador.</p><h3>Pratique</h3><p>Quanto é 3/4 - 1/6? Resposta: 7/12.</p>',
'Equação do 1º grau':'<h3>Explicação</h3><p>Equação é uma balança. O que soma passa subtraindo, o que multiplica passa dividindo. Em 2x + 5 = 17: 2x = 12 e x = 6.</p><h3>Pratique</h3><p>Resolva 3x + 7 = 25. Resposta: x = 6.</p>',
'Regra de 3 e porcentagem':'<h3>Explicação</h3><p>10% é dividir por 10, 50% é metade, 25% é um quarto. Camisa de R$ 120 com 25% de desconto sai por R$ 90.</p><h3>Pratique</h3><p>Tênis de R$ 200 com 30% de desconto? Resposta: R$ 140.</p>',
'Números até 10':'<h3>Vamos contar</h3><p>🍎 = 1, um<br>🍎🍎 = 2, dois<br>🍎🍎🍎 = 3, três<br>🍎🍎🍎🍎 = 4, quatro<br>🍎🍎🍎🍎🍎 = 5, cinco</p><h3>Agora você</h3><p>Quantos corações? ❤️❤️❤️❤️ Resposta: 4.</p>'
};
const params=new URLSearchParams(location.search);
const anoIdx=Number(params.get('ano')||0);
const modIdx=Number(params.get('modulo')||0);
const ano=ANOS[anoIdx];
const modulo=ano.modulos[modIdx];
let usuarioId='visitante';
function voltar(){location.href='index.html?ano='+anoIdx;}
document.getElementById('aulaAno').textContent=ano.ano;
document.getElementById('aulaTitulo').textContent=modulo[0];
document.getElementById('aulaInfo').textContent='Este módulo tem '+modulo[1]+' aulas, na ordem abaixo. Faça uma de cada vez, sem pular.';
document.getElementById('aulaTopicos').innerHTML=modulo[2].split(';').map(function(t){return '<li>'+t.trim()+'</li>';}).join('');
document.getElementById('aulaExtra').innerHTML=AULAS[modulo[0]]||'<p><i>Explicação completa com exemplos e exercícios em 3 níveis entra na próxima atualização deste módulo.</i></p>';
try{
const cliente=supabase.createClient('https://viqkqxeymxcntyqbnrze.supabase.co','sb_publishable_rXRCSRDZuyGSKc7ynN2FqQ_-rpoOwux');
cliente.auth.getSession().then(function(r){
if(r.data.session)usuarioId=r.data.session.user.id;
});
}catch(erro){console.log(erro);}
function concluir(){
const chaveFeitos='modulosFeitos_'+usuarioId;
const feitos=JSON.parse(localStorage.getItem(chaveFeitos)||'[]');
const id=ano.ano+'|'+modulo[0];
if(feitos.includes(id)){document.getElementById('msgAula').textContent='Você já concluiu este módulo.';return;}
feitos.push(id);
localStorage.setItem(chaveFeitos,JSON.stringify(feitos));
if(usuarioId!=='visitante'){
const chavePontos='pontos_'+usuarioId;
const pontos=Number(localStorage.getItem(chavePontos)||0)+20;
localStorage.setItem(chavePontos,pontos);
document.getElementById('msgAula').textContent='✅ Módulo concluído! +20 pontos. Agora volta e escolhe outra atividade.';
}else{
document.getElementById('msgAula').textContent='✅ Módulo concluído! Entra na sua conta na página inicial pra guardar os pontos.';
}
}
