const resultado = document.querySelector('#resultado')
const paragrafo = document.querySelector("#msg-error")
const loading = document.querySelector('.loading')

export const exibirNaTela = (dados) => {

    resultado.innerHTML = `
    <label for="cep-pesquisado">CEP pesquisado:</label>
    <p id="cep-pesquisado">${dados.cep}</p>
    <label for="logradouro">Logradouro:</label>
    <input id="logradouro" disabled type="text" value="${dados.logradouro}">
    <br>
    <label for="bairro">Bairro:</label>
    <input type="text" disabled id="bairro" value="${dados.bairro}">
    <br>
    <label for="localidade">Localidade:</label>
    <input type="text" disabled id="localidade" value="${dados.localidade}">
    <br>
    <label for="uf">Uf:</label>
    <input type="text" disabled id="uf" value="${dados.uf}">
    <br>
    `
    paragrafo.innerText = ''
}

export const exibirErro = (mensagem) => {
    resultado.innerHTML = ''
    paragrafo.innerText = mensagem
}

export const exibirLoading = () => {
    loading.style.display = 'block'
    resultado.innerHTML = ''
    paragrafo.innerText = ''
}

export const esconderLoading = () => {
    loading.style.display = 'none'
}