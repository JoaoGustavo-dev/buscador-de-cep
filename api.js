export const buscarCep =  async (cep) => {
    try {

        const url = `https://viacep.com.br/ws/${cep}/json/`

        const response = await fetch(url)

        if (!response.ok) {
            throw new Error('Erro ao conectar com o serviço de CEP')
        }

        const dados = await response.json()

        if (dados.erro) {
            throw new Error('CEP não encontrado.')
        }

        return dados

    } catch (error) {
        throw error
    }
}

