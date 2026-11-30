import sqlite3
from pathlib import Path

DB_FILE = Path(__file__).with_name("estoque.db")

def conectar():
    conexao = sqlite3.connect(DB_FILE)
    conexao.row_factory = sqlite3.Row
    return conexao

def criar_tabela():
    conexao = conectar()
    conexao.execute("""
        CREATE TABLE IF NOT EXISTS produtos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            categoria TEXT NOT NULL,
            quantidade INTEGER NOT NULL CHECK (quantidade >= 0),
            preco REAL NOT NULL CHECK (preco >= 0)
        )
    """)
    conexao.commit()
    conexao.close()
