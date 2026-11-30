from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from database import conectar, criar_tabela

app = FastAPI(title="API de Gerenciamento de Estoque")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ProdutoEntrada(BaseModel):
    nome: str = Field(min_length=2, max_length=80)
    categoria: str = Field(min_length=2, max_length=60)
    quantidade: int = Field(ge=0)
    preco: float = Field(ge=0)

def preparar_produto(linha):
    return dict(linha)

@app.on_event("startup")
def iniciar():
    criar_tabela()

@app.get("/")
def inicio():
    return {"mensagem": "API de estoque funcionando"}

@app.get("/produtos")
def listar_produtos():
    conexao = conectar()
    linhas = conexao.execute("SELECT * FROM produtos ORDER BY id DESC").fetchall()
    conexao.close()
    return [preparar_produto(linha) for linha in linhas]

@app.get("/produtos/{produto_id}")
def buscar_produto(produto_id: int):
    conexao = conectar()
    linha = conexao.execute(
        "SELECT * FROM produtos WHERE id = ?", (produto_id,)
    ).fetchone()
    conexao.close()
    if linha is None:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    return preparar_produto(linha)

@app.post("/produtos", status_code=201)
def criar_produto(produto: ProdutoEntrada):
    conexao = conectar()
    cursor = conexao.execute(
        """INSERT INTO produtos (nome, categoria, quantidade, preco)
           VALUES (?, ?, ?, ?)""",
        (produto.nome.strip(), produto.categoria.strip(),
         produto.quantidade, produto.preco)
    )
    conexao.commit()
    produto_id = cursor.lastrowid
    linha = conexao.execute(
        "SELECT * FROM produtos WHERE id = ?", (produto_id,)
    ).fetchone()
    conexao.close()
    return preparar_produto(linha)

@app.put("/produtos/{produto_id}")
def atualizar_produto(produto_id: int, produto: ProdutoEntrada):
    conexao = conectar()
    cursor = conexao.execute(
        """UPDATE produtos
           SET nome = ?, categoria = ?, quantidade = ?, preco = ?
           WHERE id = ?""",
        (produto.nome.strip(), produto.categoria.strip(),
         produto.quantidade, produto.preco, produto_id)
    )
    conexao.commit()
    if cursor.rowcount == 0:
        conexao.close()
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    linha = conexao.execute(
        "SELECT * FROM produtos WHERE id = ?", (produto_id,)
    ).fetchone()
    conexao.close()
    return preparar_produto(linha)

@app.delete("/produtos/{produto_id}")
def excluir_produto(produto_id: int):
    conexao = conectar()
    cursor = conexao.execute(
        "DELETE FROM produtos WHERE id = ?", (produto_id,)
    )
    conexao.commit()
    conexao.close()
    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    return {"mensagem": "Produto excluído"}
