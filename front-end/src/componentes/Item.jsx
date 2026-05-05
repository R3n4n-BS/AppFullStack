import React, { useState } from "react";
import { CgClose, CgPen } from "react-icons/cg";

import "./Item.css";

const Item = ({ item, updateConclusao, updateDelete, updateEditar }) => {
  const [editando, setEditando] = useState(false);
  const [textoEditado, setTextoEditado] = useState(item.titulo);

  const salvarEdicao = () => {
    if (textoEditado.trim() !== "") {
      updateEditar(item.id, textoEditado);
      setEditando(false);
    }
  };

  if (editando) {
    return (
      <div className="Item-Caixa">
        <input
          type="text"
          value={textoEditado}
          onChange={(e) => setTextoEditado(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && salvarEdicao()}
          autoFocus
        />
        <button onClick={salvarEdicao} style={{marginLeft: 250}} >✓</button>
        <button onClick={() => setEditando(false)}>✗</button>
      </div>
    );
  }
  return (
    <div
      className="Item-Caixa"
      style={
        item.conclusao
          ? {
              textDecoration: "line-through",
              fontStyle: "italic",
              background: "gray",
            }
          : {}
      }
    >
      <div className="Item-Titulo" onClick={() => updateConclusao(item.id)}>
        {item.titulo}
      </div>
      <div className="Caixa-Botoes">
        <button
          className="Botao-Remover"
          style={item.conclusao ? { background: "gray", color: "black" } : {}}
          onClick={() => updateDelete(item.id)}
        >
          <CgClose />
        </button>
        <button
          className="Editar-Botao"
          style={item.conclusao ? { background: "gray", color: "black" } : {}}
          onClick={() => setEditando(true)}
        >
          <CgPen />
        </button>
      </div>
    </div>
  );
};

export default Item;
