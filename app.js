import { Usuario } from "./classes.js";

import {
    buscarCEP,
    salvarLocalStorage,
    carregarLocalStorage,
    validar
} from "./utils.js";

const form = document.getElementById("formCadastro");
const cepInput = document.getElementById("cep");
const mensagem = document.getElementById("mensagem");

// Campos
const campos = {
    nome: document.getElementById("nome"),
    email: document.getElementById("email"),
    cep: cepInput,
    logradouro: document.getElementById("logradouro"),
    bairro: document.getElementById("bairro"),
    cidade: document.getElementById("cidade"),
    estado: document.getElementById("estado")
};

// Buscar endereço pelo CEP
cepInput.addEventListener("blur", async () => {

    const cep = cepInput.value.replace(/\D/g, "");

    if (cep.length !== 8) return;

    try {

        const dados = await buscarCEP(cep);

        if (dados.erro) {
            mensagem.textContent = "CEP não encontrado.";
            return;
        }

        campos.logradouro.value = dados.logradouro;
        campos.bairro.value = dados.bairro;
        campos.cidade.value = dados.localidade;
        campos.estado.value = dados.uf;

        mensagem.textContent = "Endereço preenchido automaticamente!";

    } catch (erro) {

        mensagem.textContent = "Erro ao buscar CEP.";
        console.error(erro);

    }

});

// Salvar dados
form.addEventListener("submit", (e) => {

    e.preventDefault();

    if (!validar(campos.nome.value, campos.email.value)) {

        mensagem.textContent = "Preencha nome e e-mail.";

        return;

    }

    const usuario = new Usuario(

        campos.nome.value,
        campos.email.value,
        campos.cep.value,
        campos.logradouro.value,
        campos.bairro.value,
        campos.cidade.value,
        campos.estado.value

    );

    salvarLocalStorage(usuario);

    mensagem.textContent = "Dados salvos com sucesso!";

});

// Restaurar dados
window.addEventListener("load", () => {

    const usuario = carregarLocalStorage();

    if (!usuario) return;

    campos.nome.value = usuario.nome || "";
    campos.email.value = usuario.email || "";
    campos.cep.value = usuario.cep || "";
    campos.logradouro.value = usuario.logradouro || "";
    campos.bairro.value = usuario.bairro || "";
    campos.cidade.value = usuario.cidade || "";
    campos.estado.value = usuario.estado || "";

});