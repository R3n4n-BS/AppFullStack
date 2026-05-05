import React, { useState, useEffect } from "react";
import Lista from "./componentes/Lista";
import AdicionarItem from "./componentes/AdicionarItem";
import Cabecalho from "./componentes/Cabecalho";
import api from './servicos/api'; // ← SEM ACENTO na pasta
import "./App.css";

const App = () => {
  const [lista, setLista] = useState([]);

  // Carregar itens do back-end
  useEffect(() => {
    api.get('/tarefas').then(response => {
      setLista(response.data);
    });
  }, []);

  // Adicionar item
  const updateAdicionarItem = (itemTitulo) => {
    api.post('/tarefas', {
      titulo: itemTitulo,
      conclusao: false
    }).then(response => {
      setLista([...lista, response.data]);
    });
  };

  // Alternar conclusão
  const updateConclusao = (itemId) => {
    const item = lista.find(i => i.id === itemId);
    api.put(`/tarefas/${itemId}`, {
      ...item,
      conclusao: !item.conclusao
    }).then(response => {
      setLista(lista.map(i => i.id === itemId ? response.data : i));
    });
  };

  // Deletar item
  const updateDelete = (itemId) => {
    api.delete(`/tarefas/${itemId}`).then(() => {
      setLista(lista.filter(i => i.id !== itemId));
    });
  };

  // Editar item
  const updateEditar = (id, novoTitulo) => {
    const item = lista.find(i => i.id === id);
    api.put(`/tarefas/${id}`, {
      ...item,
      titulo: novoTitulo
    }).then(response => {
      setLista(lista.map(i => i.id === id ? response.data : i));
    });
  };

  return (
    <div className="caixa">
      <Cabecalho />
      <AdicionarItem updateAdicionarItem={updateAdicionarItem} />
      <Lista
        lista={lista}
        updateConclusao={updateConclusao}
        updateDelete={updateDelete}
        updateEditar={updateEditar}
      />
    </div>
  );
};

export default App;
