import React from "react";
import Item from "./Item";

const Lista = ({ lista, updateConclusao, updateDelete, updateEditar }) => {
  return (
    <>
      {lista.map((item) => (
        <Item
          key={item.id}
          item={item}
          updateConclusao={updateConclusao}
          updateDelete={updateDelete}
          updateEditar={updateEditar}
        />
      ))}
    </>
  );
};

export default Lista;
