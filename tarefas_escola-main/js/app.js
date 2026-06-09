if(localStorage.getItem("logado") !== "true"){
    window.location.href = "login.html";
}

const lista = document.getElementById("listaTarefas");
const input = document.getElementById("tarefa");
const status = document.getElementById("status");

let tarefas =
JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar(){
    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );
}

function renderizar(){

    lista.innerHTML = "";

    if(tarefas.length === 0){

        lista.innerHTML = `
            <li class="list-group-item text-center">
                Nenhuma tarefa cadastrada.
            </li>
        `;

        return;
    }

    tarefas.forEach((tarefa, indice)=>{

        let badge = "";

        switch(tarefa.status){

            case "Pendente":
                badge =
                `<span class="badge bg-warning text-dark">
                    Pendente
                </span>`;
                break;

            case "Em Andamento":
                badge =
                `<span class="badge bg-primary">
                    Em Andamento
                </span>`;
                break;

            case "Concluída":
                badge =
                `<span class="badge bg-success">
                    Concluída
                </span>`;
                break;
        }

        lista.innerHTML += `
        <li class="list-group-item">

            <div>

                <h5>${tarefa.descricao}</h5>

                ${badge}

            </div>

            <div class="status-container">

                <button
                    class="btn btn-secondary btn-sm"
                    onclick="alterarStatus(${indice})">

                    Alterar Status

                </button>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="remover(${indice})">

                    Excluir

                </button>

            </div>

        </li>
        `;
    });
}

document
.getElementById("btnAdicionar")
.addEventListener("click", ()=>{

    const descricao = input.value.trim();

    if(descricao === ""){
        alert("Digite uma tarefa.");
        return;
    }

    tarefas.push({
        descricao: descricao,
        status: status.value
    });

    salvar();
    renderizar();

    input.value = "";
    input.focus();

});

function remover(indice){

    if(confirm("Deseja excluir esta tarefa?")){

        tarefas.splice(indice,1);

        salvar();
        renderizar();
    }
}

function alterarStatus(indice){

    const statusAtual = tarefas[indice].status;

    if(statusAtual === "Pendente"){
        tarefas[indice].status = "Em Andamento";
    }
    else if(statusAtual === "Em Andamento"){
        tarefas[indice].status = "Concluída";
    }
    else{
        tarefas[indice].status = "Pendente";
    }

    salvar();
    renderizar();
}

document
.getElementById("logout")
.addEventListener("click", ()=>{

    localStorage.removeItem("logado");

    window.location.href = "login.html";

});

renderizar();