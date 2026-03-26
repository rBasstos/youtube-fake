const input_busca = document.getElementById("campo-busca");
const botao_busca = document.getElementById("botao-busca");

botao_busca.addEventListener("click", search);

input_busca.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        search();
    }
});

function search(){
    let texto_pesquisado = input_busca.value.trim()
    alert("Você está pesquisando por: " + texto_pesquisado);
}