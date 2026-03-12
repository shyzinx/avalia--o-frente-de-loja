const stars = document.querySelectorAll(".stars span");
const notaInput = document.getElementById("nota");

stars.forEach(star => {

star.addEventListener("click", () => {

let value = star.getAttribute("data-value");
notaInput.value = value;

stars.forEach(s => s.classList.remove("active"));

for(let i = 0; i < value; i++){
stars[i].classList.add("active");
}

});

});


document.getElementById("feedbackForm").addEventListener("submit", function(e){

e.preventDefault();

let atendente = document.getElementById("atendente").value;
let nota = document.getElementById("nota").value;
let comentario = document.getElementById("comentario").value;

console.log({
atendente,
nota,
comentario
});

document.getElementById("mensagem").innerText = "✅ Avaliação enviada! Obrigado.";

this.reset();

stars.forEach(s => s.classList.remove("active"));

});