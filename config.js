let supabaseClient=null;
function mostrarCadastro(){document.getElementById('caixaLogin').classList.add('oculto');document.getElementById('caixaCadastro').classList.remove('oculto');}
function mostrarLogin(){document.getElementById('caixaCadastro').classList.add('oculto');document.getElementById('caixaLogin').classList.remove('oculto');}
async function cadastrar(){
const dados={nome:document.getElementById('cadNome').value,sobrenome:document.getElementById('cadSobrenome').value,idade:document.getElementById('cadIdade').value,escolaridade:document.getElementById('cadEscolaridade').value};
const opcoes={};
opcoes['da'+'ta']=dados;
const pacote={email:document.getElementById('cadEmail').value,password:document.getElementById('cadSenha').value,options:opcoes};
const r=await supabaseClient.auth.signUp(pacote);
document.getElementById('msgCadastro').textContent=r.error?('Erro: '+r.error.message):'Conta criada! Abre seu e-mail e clica no link de confirmação.';
}
async function entrar(){
const r=await supabaseClient.auth.signInWithPassword({email:document.getElementById('loginEmail').value,password:document.getElementById('loginSenha').value});
document.getElementById('msgLogin').textContent=r.error?('Erro: '+r.error.message):'Entrou!';
}
async function recuperar(){
const email=document.getElementById('loginEmail').value;
if(!email){document.getElementById('msgLogin').textContent='Digita seu e-mail primeiro.';return;}
const r=await supabaseClient.auth.resetPasswordForEmail(email);
document.getElementById('msgLogin').textContent=r.error?('Erro: '+r.error.message):'Te mandamos um e-mail pra criar senha nova.';
}
async function sair(){await supabaseClient.auth.signOut();}
function recompensaDiaria(){
const hoje=new Date().toDateString();
if(localStorage.getItem(chave('recompensa'))===hoje){document.getElementById('msgPerfil').textContent='Você já pegou a recompensa de hoje.';return;}
localStorage.setItem(chave('recompensa'),hoje);darPontos(10);
document.getElementById('msgPerfil').textContent='+10 pontos!';
}
function trocarFoto(e){
const leitor=new FileReader();
leitor.onload=function(){localStorage.setItem(chave('foto'),leitor.result);document.getElementById('fotoPerfil').src=leitor.result;};
leitor.readAsDataURL(e.target.files[0]);
}
try{
supabaseClient=supabase.createClient('https://viqkqxeymxcntyqbnrze.supabase.co','sb_publishable_rXRCSRDZuyGSKc7ynN2FqQ_-rpoOwux');
supabaseClient.auth.onAuthStateChange(function(evento,sessao){
usuario=sessao?sessao.user:null;
if(usuario){
document.getElementById('caixaLogin').classList.add('oculto');
document.getElementById('caixaCadastro').classList.add('oculto');
document.getElementById('caixaPerfil').classList.remove('oculto');
const d=usuario.user_metadata||{};
document.getElementById('nomeAluno').textContent='Olá, '+(d.nome||'')+' '+(d.sobrenome||'');
atualizarPerfil();
}else{
document.getElementById('caixaPerfil').classList.add('oculto');
document.getElementById('caixaLogin').classList.remove('oculto');
document.getElementById('areaUsuario').textContent='Aprenda no seu ritmo';
}
desenharAnos();desenharModulos();
});
}catch(erro){console.log(erro);}
