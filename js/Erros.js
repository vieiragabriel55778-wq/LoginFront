import { booleanErros } from "./verifica.js";
export const spanNome=document.querySelector(".Span.Nome");
export const spanSobre=document.querySelector(".Span.Sobre");
export const spanEmail=document.querySelector(".span.Email");
export const spanSenha=document.querySelector(".span.Senha");
export const spanSenha2=document.querySelector(".span.senha2");
export const MengNome=document.querySelector(".meng.Nome");
export const MengSobre=document.querySelector(".Meng.Sobre");
export const MengEmail=document.querySelector(".meng.Email");
export const MengSenha=document.querySelector(".meng.Senha");
export const MengSenha2=document.querySelector(".meng.Senha2");

export function Span1() {
    spanNome.style.backgroundColor="red";
}
export function Span2() {
    spanSobre.style.backgroundColor="red";
}
export function Span3() {
    spanEmail.style.backgroundColor="red";
}
export function Span4() {
    spanSenha.style.backgroundColor="red";
}
export function Span5() {
    spanSenha2.style.backgroundColor="red";
}


export function clickMeng(){
   MengNome.style.backgroundColor="red";
   MengNome.style.color="white";
}
export function clickMeng2(){
   MengEmail.style.backgroundColor="red";
   MengEmail.style.color="white";
}
export function clickMeng3(){
   MengSenha.style.backgroundColor="red";
   MengSenha.style.color="white";
}
export function clickMeng4(){
   MengSenha2.style.backgroundColor="red";
   MengSenha2.style.color="white";
}






