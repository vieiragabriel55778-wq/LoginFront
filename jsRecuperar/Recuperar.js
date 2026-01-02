import { PostEmail,PostNovaSenha} from "../src/cenexao.js";
const Email=document.querySelector("#Email");
const BotaoVeri=document.querySelector("#btn");
const BotaoTroca=document.querySelector("#btnTroca");
const Troca=document.querySelector("#Troca");
const recu=document.querySelector("#Recu");
const passTroca=document.querySelector("#passTroca");
const conclu=document.querySelector("#conclusao");
let EmailConfirmado="";
const padraoSenha=/^(?=.*[A-Z])(?=.*[!@#$%*&])(?=.*[0-9]).{4,}$/;
             Troca.style.display="none";
             recu.style.display="grid";
             conclu.style.display="none";



BotaoTroca.addEventListener("click",()=>{
if (padraoSenha.test(passTroca.value)) {

const Senhatroca=passTroca.value.trim();    

if(!Senhatroca){
    console.log("senha vazia");
}

try {

    const reposta={
        Email:EmailConfirmado,
        NovaSenha:Senhatroca
    }
    PostNovaSenha(reposta);
    Troca.style.display="none";
    recu.style.display="none";
    conclu.style.display="grid";

    console.log("ok");
} catch (error) {
    console.error("requisicao erro",error)
}


}else if (!padraoSenha.test(passTroca.value)) {
    console.log("padrao incorreto")
}

});

window.addEventListener("DOMContentLoaded",async ()=>{


BotaoVeri.addEventListener("click",async()=>{

     const EmailVeri= Email.value.trim();


     if (!EmailVeri) {
        console.log("Campo de e-mail vazio");
        return;
     }

     try {
        const reposta= await PostEmail({
            Email:EmailVeri
        });
        
        if (reposta.Sucesso) {
            console.log("Email encontrado",reposta);
             Troca.style.display="grid";
             recu.style.display="none";
             EmailConfirmado=Email.value;
             console.log(EmailConfirmado);
        }else{
            console.log("nao existe",reposta);
        }


     } catch (erro) {
        console.error("Erro de requisicao",erro);
     }

   
   });

});



