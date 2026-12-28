const SUPA=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const params=new URLSearchParams(location.search);
const anoIdx=Number(params.get('ano')||0);
const moduloIdx=Number(params.get('modulo')||0);
const ano=ANOS[anoIdx];
const modulo=ano.modulos[moduloIdx];
function voltar(){location.href='ano.html?ano='+anoIdx;}
document.getElementById('tituloAula').textContent=modulo[0];
document.getElementById('infoAula').textContent=ano.ano+' · '+modulo[1]+' aulas · '+modulo[2];
const chave=ano.ano+'|'+modulo[0];
let texto='';
if(typeof CONTEUDO!=='undefined'&&CONTEUDO[chave]){
texto=CONTEUDO[chave];
}else{
texto='<h3>Vamos entender</h3><p>'+modulo[2]+'</p><p>Nesta aula a gente estuda <b>'+modulo[0]+'</b> passo a passo, com exemplos resolvidos e exercícios no final.</p><h3>Exemplo</h3><p>Leia com calma, tente refazer sozinho e só depois confira.</p><h3>Agora você</h3><p>Faça os exercícios do caderno e marque
