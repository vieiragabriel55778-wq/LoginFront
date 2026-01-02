const urlCadastro="http://localhost:8081/cadastro/Email";
const urlLogin="http://localhost:8081/cadastro/login";
const urlNovaSenha="http://localhost:8081/cadastro/Novasenha";
const urlEmail="http://localhost:8081/cadastro/EmailVeri";

//funcao Post
export async function PostCadastro(data) {
     const Salvar= await fetch(urlCadastro,{
     method:"POST",
     headers:{
       "content-type":"application/json" 
     },
     body:JSON.stringify(data)
     });

     return Salvar.json();
}

// 
export async function PostLogin(data) {
     const Login= await fetch(urlLogin,{
     method:"POST",
     headers:{
       "content-type":"application/json" 
     },
     body:JSON.stringify(data)
     });
     const json= await Login.json();
     return json;
}
//
export async function PostEmail(data) {
    const novaSenha=await fetch(urlEmail,{
    method:"POST",
    headers:{
      "content-type":"application/json"
    },
    body:JSON.stringify(data) 
    });
    const dados=await novaSenha.json();
    return dados;  
}
export async function PostNovaSenha(dados){
const resposta=await fetch(urlNovaSenha,{
method:"POST",
headers:{
 "content-Type":"application/json" 
},
body:JSON.stringify(dados)
});
return resposta.json();

}