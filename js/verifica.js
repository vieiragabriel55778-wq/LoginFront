import { clickMeng,clickMeng2,clickMeng3,clickMeng4,MengEmail,MengNome, MengSenha, MengSenha2} from "./Erros.js";
import { spanNome,spanSobre,spanEmail,spanSenha,spanSenha2 } from "./Erros.js";
import { Span1,Span2,Span3,Span4,Span5 } from "./Erros.js";
import { PostCadastro} from "../src/cenexao.js";
const Nome=document.querySelector("#Nome");
const Sobre=document.querySelector("#Sobre");
const Email=document.querySelector("#Email");
const Senha=document.querySelector("#Senha");
const Senha2=document.querySelector("#Senha2");
const enderesos=["yahoo.com","gmail.com"];
const dominio=enderesos.join("|");
const caixa2=document.querySelector("#caixa2");
const form=document.querySelector("#caixa");
export let booleanErros=false;
// padroes
const padraoNome=/^[A-Za-z ]+$/;
const padraoEmail=new RegExp(
`(?<inicio>[A-Za-z][0-9]+)(?<meio>@)(?<fim>${dominio})`
);
const padraoSenha=/^(?=.*[A-Z])(?=.*[!@#$%*&])(?=.*[0-9]).{4,}$/;
//
 form.style.display="grid";
 caixa2.style.display="none";
//funcoes de verificacao
function veriNome() {
    if (!padraoNome.test(Nome.value) || !padraoNome.test(Sobre.value)) {
       if (!padraoNome.test(Nome.value)) {
        Span1();
        ErrosMeng();
        booleanErros=true;
       }
        if(!padraoNome.test(Sobre.value)){
        Span2();
       }
    }
}
function veriEmail() {
    if (!padraoEmail.test(Email.value)) {
        Span3();
        ErrosMeng();
        booleanErros=true;
    }
}
function veriSenha() {
    if (!padraoSenha.test(Senha.value)) {
        Span4();
        ErrosMeng();
        booleanErros=true;
    }
}
function veriSenha2() {
    if (Senha.value!==Senha2.value) {
        Span5();
        ErrosMeng();
        booleanErros=true;
    }
}

async function cadastro() {
    if (padraoNome.test(Nome.value) && padraoNome.test(Sobre.value) && padraoEmail.test(Email.value)&&Senha.value===Senha2.value ) {
     const dados={
       nome:Nome.value.trim(),
       sobrenome:Sobre.value.trim(),
       email:Email.value.trim(),
       senha:Senha.value
     }    
      const resposta= await PostCadastro(dados);
      
      console.log("DADOS VALIDOS",dados);
    }
}
//

function ErrosSpan() {
    Nome.addEventListener("input",()=>{
    spanNome.style.backgroundColor="transparent";
    MengNome.style.backgroundColor="transparent";
    MengNome.style.color="transparent";
    booleanErros=false
});
   Email.addEventListener("input",()=>{
    spanEmail.style.backgroundColor="transparent";
    MengEmail.style.backgroundColor="transparent";
    MengEmail.style.color="transparent";
    booleanErros=false
   });
   Senha.addEventListener("input",()=>{
    spanSenha.style.backgroundColor="transparent";
    MengSenha.style.backgroundColor="transparent";
    MengSenha.style.color="transparent";
    booleanErros=false
   });
    Senha2.addEventListener("input",()=>{
    spanSenha2.style.backgroundColor="transparent";
    MengSenha2.style.backgroundColor="transparent";
    MengSenha2.style.color="transparent";
    booleanErros=false
   });
   //
   //
   Sobre.addEventListener("input",()=>{
    spanSobre.style.backgroundColor="transparent";
   });

}
function ErrosMeng() {
   Nome.addEventListener("click",()=>{
         if (booleanErros===true) {
            clickMeng();
         }
   });
    Email.addEventListener("click",()=>{
         if (booleanErros===true) {
            clickMeng2();
         }
   });
    Senha.addEventListener("click",()=>{
         if (booleanErros===true) {
            clickMeng3();
         }
   });
    Senha2.addEventListener("click",()=>{
         if (booleanErros===true) {
            clickMeng4();
         }
   });
}
ErrosSpan();

// Gatilho de verificacao
form.addEventListener("submit", async(e)=>{
e.preventDefault();

booleanErros=false;

veriNome();
veriEmail();
veriSenha();
veriSenha2();
if (!booleanErros) {
    cadastro();
      form.style.display="none";
      caixa2.style.display="grid";
}
});


