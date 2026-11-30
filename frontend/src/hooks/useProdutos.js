import { useEffect, useState } from "react";
import { listarProdutos, salvarProduto, apagarProduto } from "../api";

export default function useProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function atualizarLista() {
    try {
      setErro("");
      const dados = await listarProdutos();
      setProdutos(dados);
    } catch (erro) {
      setErro(erro.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    atualizarLista();
  }, []);

  async function gravar(produto, id) {
    await salvarProduto(produto, id);
    await atualizarLista();
  }

  async function remover(id) {
    await apagarProduto(id);
    await atualizarLista();
  }

  return { produtos, carregando, erro, gravar, remover };
}
