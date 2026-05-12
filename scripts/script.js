function validarsenha(){
    const senha1 = document.getElementById("senha1").value;
    const senha2 = document.getElementById("senha2").value;
    const mensagem = document.getElementById("mensagem");

    

    if(senha1.length >= 8){
        if (senha1 == senha2){
            mensagem.innerText = "Senha válida!";
            
            console.log("Senha correta:", { senha1, senha2 });
        }else{
            mensagem.innerText = "As senhas não estão iguais.";
            
            console.log("Senhas diferentes:", { senha1, senha2 });
        }
    }else{
        mensagem.innerText = "Senha inválida, é necessário ter ao menos 8 caracteres.";
        
        console.log("Senha inválida:", { senha1, senha2 });
    }
}