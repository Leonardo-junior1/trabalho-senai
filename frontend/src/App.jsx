import { useState } from "react";
import useProdutos from "./hooks/useProdutos";

const vazio = {
  nome: "",
  categoria: "",
  quantidade: 0,
  preco: 0
};

export default function App() {
  const { produtos, carregando, erro, gravar, remover } = useProdutos();
  const [formulario, setFormulario] = useState(vazio);
  const [editando, setEditando] = useState(null);
  const [mensagem, setMensagem] = useState("");

  function mudar(campo, valor) {
    setFormulario({ ...formulario, [campo]: valor });
  }

  async function enviar(evento) {
    evento.preventDefault();
    try {
      await gravar({
        ...formulario,
        quantidade: Number(formulario.quantidade),
        preco: Number(formulario.preco)
      }, editando);
      setFormulario(vazio);
      setEditando(null);
      setMensagem(editando ? "Produto atualizado!" : "Produto cadastrado!");
    } catch (erro) {
      setMensagem(erro.message);
    }
  }

  function editar(produto) {
    setFormulario({
      nome: produto.nome,
      categoria: produto.categoria,
      quantidade: produto.quantidade,
      preco: produto.preco
    });
    setEditando(produto.id);
    setMensagem("");
  }

  async function excluir(id) {
    if (!window.confirm("Quer mesmo excluir este produto?")) return;
    try {
      await remover(id);
      setMensagem("Produto excluído!");
    } catch (erro) {
      setMensagem(erro.message);
    }
  }

  function cancelar() {
    setFormulario(vazio);
    setEditando(null);
  }

  const baixo = produtos.filter((produto) => produto.quantidade <= 5).length;

  return (
    <main className="pagina">
      <header className="topo">
        <div>
          <p className="subtitulo">CONTROLE DE PRODUTOS</p>
          <h1>Meu Estoque</h1>
          <p>Um jeito simples de organizar os produtos.</p>
        </div>
        <div className="caixa-total">
          <span>Produtos cadastrados</span>
          <strong>{produtos.length}</strong>
        </div>
      </header>

      <section className="resumo">
        <div className="cartao">
          <span>Total de produtos</span>
          <strong>{produtos.length}</strong>
        </div>
        <div className="cartao alerta">
          <span>Estoque baixo (até 5 unidades)</span>
          <strong>{baixo}</strong>
        </div>
      </section>

      <section className="painel">
        <h2>{editando ? "Editar produto" : "Cadastrar produto"}</h2>
        <form onSubmit={enviar}>
          <label>
            Nome do produto
            <input value={formulario.nome} onChange={(e) => mudar("nome", e.target.value)}
              minLength="2" maxLength="80" required />
          </label>
          <label>
            Categoria
            <input value={formulario.categoria}
              onChange={(e) => mudar("categoria", e.target.value)}
              minLength="2" maxLength="60" required />
          </label>
          <label>
            Quantidade
            <input type="number" min="0" value={formulario.quantidade}
              onChange={(e) => mudar("quantidade", e.target.value)} required />
          </label>
          <label>
            Preço (R$)
            <input type="number" min="0" step="0.01" value={formulario.preco}
              onChange={(e) => mudar("preco", e.target.value)} required />
          </label>
          <div className="botoes">
            <button type="submit">{editando ? "Salvar alterações" : "Cadastrar"}</button>
            {editando && <button type="button" className="secundario" onClick={cancelar}>Cancelar</button>}
          </div>
        </form>
        {mensagem && <p className="mensagem">{mensagem}</p>}
        {erro && <p className="erro">{erro} Confira se a API está ligada.</p>}
      </section>

      <section className="painel">
        <h2>Produtos em estoque</h2>
        {carregando ? <p>Carregando...</p> : produtos.length === 0 ? (
          <p>Nenhum produto cadastrado ainda.</p>
        ) : (
          <div className="tabela-area">
            <table>
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>Categoria</th>
                  <th>Quantidade</th>
                  <th>Preço</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {produtos.map((produto) => (
                  <tr key={produto.id}>
                    <td>{produto.nome}</td>
                    <td>{produto.categoria}</td>
                    <td>
                      {produto.quantidade}
                      {produto.quantidade <= 5 && <span className="selo"> Baixo</span>}
                    </td>
                    <td>{Number(produto.preco).toLocaleString("pt-BR", {
                      style: "currency", currency: "BRL"
                    })}</td>
                    <td className="acoes">
                      <button className="pequeno" onClick={() => editar(produto)}>Editar</button>
                      <button className="pequeno excluir" onClick={() => excluir(produto.id)}>Excluir</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <footer>Projeto acadêmico • Sistema de Gerenciamento de Estoque</footer>
    </main>
  );
}
