import React, { useState } from "react";
import "./AdicionarItem.css";
import Botao from "./Botao";

const AdicionarItem = ({ updateAdicionarItem }) => {
  const [inputData, setInputData] = useState("")

  const updateMudaInput = (i) => {
    setInputData(i.target.value)
    
  };

  const updateAdicionaClick = () => {
    if(inputData.trim() !== ""){
      updateAdicionarItem(inputData)
      setInputData("")
    }
  };

  const updateEnter = (e) => {
    if(e.key === 'Enter'){
      updateAdicionaClick()
    }
  }

  return (
    <div className="Adicionar-Item-Caixa">
      <input
        className="Adicionar-Item-Input"
        type="text"
        onChange={updateMudaInput}
        onKeyDown={updateEnter}
        value={inputData}
      />
      <div>
        <Botao onClick={updateAdicionaClick}>Adicionar</Botao>
      </div>    
    </div>
  );
};

export default AdicionarItem;
