import React from 'react';
import './Botao.css'

const Botao = ({children, onClick}) => {
    return(
        <button onClick={onClick} className="Botao">
            {children}
        </button>
    );
};

export default Botao;