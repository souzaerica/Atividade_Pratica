function trocar_tema(){
    var body = document.getElementById("corpo")
    body?.classList.toggle("tema-claro")
}

// Simulção de envio de formulario
document.getElementById("formulario-contato").addEventListener("submit", function(event) {
        event.preventDefault();
        // Validação se campos estão vazios
        let email = document.getElementById("email").value.trim();
        let mensagem = document.getElementById("mensagem").value.trim();  
        if(!email||!mensagem){
            alert("Preencha todos os campos!")
            return
        }else{ 
            /// Limpar
            document.getElementById("email").value = ""
            document.getElementById("mensagem").value = ""
            alert("Sua mensagem foi enviada com sucesso!")
        }
    }
)