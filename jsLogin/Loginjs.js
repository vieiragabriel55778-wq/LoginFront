import { PostLogin } from "../src/cenexao.js";

window.addEventListener("DOMContentLoaded",()=>{ 
const Email=document.querySelector("#Email");
const Senha=document.querySelector("#Senha");
const Botao=document.querySelector("#Enter");
const okLogin=document.querySelector("#okLogin");
const Login=document.querySelector("#Login");
const Erro=document.querySelector("#erros");
const ErrosText=["Senha incorreta","Email nao Existe","Campos vazios"];

Email.addEventListener("input",()=>{
Erro.textContent="";
});





Botao.addEventListener("click",async ()=>{

 const dados={
    Email:Email.value.trim(),
    Senha:Senha.value
 };   
   
 

try {
     const resposta=await PostLogin(dados);
     if (resposta.Sucesso) {
        console.log(resposta.mensagem);
        okLogin.style.display="grid";
        Login.style.display="none";

     }else{
        console.log(resposta.mensagem);
        Erro.style.display="grid";
        if (Email.value==="" && Senha.value==="") {
     Erro.style.display="grid";
        Erro.textContent=ErrosText[2];
}else{
    Erro.textContent=resposta.mensagem;
}
        
     }
} catch (error) {
        console.error("Erro",error.message);
    
   }
});

});
