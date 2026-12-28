const SUPA=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
let usuarioAtual=null;
async function entrar(){
const email=document.getElementById('email').value.trim();
const senha=document.getElementById('senha').value;
if(!email||!senha){alert('Preencha e-mail e senha.');return;}
const r=await SUPA.auth.signInWithPassword({email:email,password:senha});
if(r.error){alert('Não deu pra entrar: '+r.error.message);return;}
usuarioAtual=r.data.user;
atualizarLogin();carregarProgresso();
alert('Bem-vindo de volta!');
}
async function cadastrar(){
const email=document.getElementById('email').value.trim();
const senha=document.getElementById('senha').value;
if(!email||senha.length<6){alert('Use e-mail válido e senha com pelo menos 6 caracteres.');return;}
const r=await SUPA.auth.signUp({email:email,password:senha,options:{emailRedirectTo:location.href}});
if(r.error){alert('Não deu pra cadastrar: '+r.error.message);return;}
alert('Conta criada! Se pedirmos, confirme pelo e-mail e depois entre.');
}
async function sair(){
await SUPA.auth.signOut();
usuarioAtual=null;
atualizarLogin();carregarProgresso();
}
function atualizarLogin(){
const btn=document.getElementById('btnSair');
if(btn)btn.style.display=usuarioAtual?'inline-block':'none';
const campo=document.getElementById('camposLogin');
if(campo)campo.style.display=usuarioAtual?'none':'block';
const info=document.getElementById('infoUsuario');
if(info)info.textContent=usuarioAtual?'Olá, '+usuarioAtual.email:'Entre pra salvar seu progresso';
}
async function carregarProgresso(){
const el=document.getElementById('progressoTexto');
if(!usuarioAtual){if(el)el.textContent='Entre pra ver seu progresso';return;}
const r=await SUPA.from('progresso').select('*').eq('user_id',usuarioAtual.id).maybeSingle();
if(r.data){
document.getElementById('pontos').textContent=r.data.pontos;
document.getElementById('progresso').value=r.data.porcentagem;
if(el)el.textContent=r.data.porcentagem+'% concluído';
}
}
function abrirAno(i){location.href='ano.html?ano='+i;}
function desenharAnos(){
document.getElementById('anos').innerHTML=ANOS.map(function(a,i){
return '<button class="ano" onclick="abrirAno('+i+')">'+a.ano+'</button>';
}).join('');
}
(async function(){
desenharAnos();
const r=await SUPA.auth.getSession();
usuarioAtual=r.data.session?r.data.session.user:null;
atualizarLogin();carregarProgresso();
})();
