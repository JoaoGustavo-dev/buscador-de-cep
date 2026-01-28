import { buscarCep } from "./api.js";
import {
  exibirErro,
  exibirNaTela,
  exibirLoading,
  esconderLoading,
} from "./ui.js";
const input = document.querySelector(".input");
const form = document.querySelector(".form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  exibirLoading();

  const valorDigitado = input.value;

  const regex = (cep) => /^\d{5}-?\d{3}$/gm.test(cep);

  try {
    if (!regex(valorDigitado)) {
      throw new Error("CEP inválido");
    }

    const cepLimpo = valorDigitado.replace("-", "");

    const resposta = await buscarCep(cepLimpo);

    exibirNaTela(resposta);

    input.value = "";
  } catch (error) {
    exibirErro(error.message);
  } finally {
    esconderLoading();
  }
});
