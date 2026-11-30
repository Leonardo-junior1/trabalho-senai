const API = "http://127.0.0.1:8000";

async function requisicao(caminho, opcoes = {}) {
  const resposta = await fetch(API + caminho, {
    headers: { "Content-Type": "application/json" },
    ...opcoes
  });

  if (!resposta.ok) {
    let mensagem = "Não foi possível concluir a operação.";
    try {
      const erro = await resposta.json();
      mensagem = erro.detail || mensagem;
    } catch {
      mensagem = "Erro de comunicação com o servidor.";
    }
    throw new Error(mensagem);
  }

  return resposta.json();
}

export function listarProdutos() {
  return requisicao("/produtos");
}

export function salvarProduto(produto, id) {
  if (id) {
    return requisicao(`/produtos/${id}`, {
      method: "PUT",
      body: JSON.stringify(produto)
    });
  }

  return requisicao("/produtos", {
    method: "POST",
    body: JSON.stringify(produto)
  });
}

export function apagarProduto(id) {
  return requisicao(`/produtos/${id}`, { method: "DELETE" });
}
