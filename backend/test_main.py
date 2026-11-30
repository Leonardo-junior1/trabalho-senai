import os
import tempfile
import pytest
from fastapi.testclient import TestClient
import database
import main

@pytest.fixture
def cliente(monkeypatch):
    arquivo = tempfile.NamedTemporaryFile(delete=False)
    arquivo.close()
    monkeypatch.setattr(database, "DB_FILE", arquivo.name)
    database.criar_tabela()
    with TestClient(main.app) as client:
        yield client
    os.unlink(arquivo.name)

def dados():
    return {
        "nome": "Teclado",
        "categoria": "Informática",
        "quantidade": 10,
        "preco": 79.90
    }

def test_criar_e_listar(cliente):
    resposta = cliente.post("/produtos", json=dados())
    assert resposta.status_code == 201
    assert resposta.json()["nome"] == "Teclado"
    lista = cliente.get("/produtos")
    assert lista.status_code == 200
    assert len(lista.json()) == 1

def test_atualizar(cliente):
    produto = cliente.post("/produtos", json=dados()).json()
    novo = dados()
    novo["quantidade"] = 4
    resposta = cliente.put(f"/produtos/{produto['id']}", json=novo)
    assert resposta.status_code == 200
    assert resposta.json()["quantidade"] == 4

def test_excluir(cliente):
    produto = cliente.post("/produtos", json=dados()).json()
    resposta = cliente.delete(f"/produtos/{produto['id']}")
    assert resposta.status_code == 200
    assert cliente.get("/produtos").json() == []

def test_nao_aceita_quantidade_negativa(cliente):
    produto = dados()
    produto["quantidade"] = -1
    resposta = cliente.post("/produtos", json=produto)
    assert resposta.status_code == 422
