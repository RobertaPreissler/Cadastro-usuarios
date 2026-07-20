export async function buscarCEP(cep) {

    const resposta =
        await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    return await resposta.json();

}

export function salvarLocalStorage(usuario) {

    localStorage.setItem(
        "usuario",
        JSON.stringify(usuario)
    );

}

export function carregarLocalStorage() {

    return JSON.parse(
        localStorage.getItem("usuario")
    );

}

export function validar(nome, email) {

    if (nome === "" || email === "") {
        return false;
    }

    return true;

}