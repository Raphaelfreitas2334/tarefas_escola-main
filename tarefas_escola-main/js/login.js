const emailPadrao = "admin@email.com";
const senhaPadrao = "123456";

document
.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if(
        email === emailPadrao &&
        senha === senhaPadrao
    ){

        localStorage.setItem("logado", "true");

        window.location.href = "index.html";

    }else{

        document.getElementById("mensagem").innerHTML = `
            <div class="alert alert-danger">
                Email ou senha inválidos.
            </div>
        `;
    }

});