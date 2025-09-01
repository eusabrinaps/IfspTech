import React, { useState } from 'react';
import './Formulario.css';
import CampoTexto from "../CampoTexto/CampoTexto";
import ListaSuspensa from '../ListaSuspensa/ListaSuspensa';
import Botao from '../Botao/Botao';

const Formulario = (props) => {
    const marcas = [
        'HP',
        'DELL',
        'Positivo',
        'Asus',
        'Xing Ling'
    ]

    const [secao, setSecao] = useState('')
    const [marca, setMarca] = useState('')
    const [nome, setNome] = useState('')
    const [preco, setPreco] = useState('')
    const [estado, setEstado] = useState('')


    const aoSalvar =(evento) => {
        evento.preventDefault()
        props.aoProdCadastrado(
            {
                "area" : secao,
                "marca" : marca,
                "nome" : nome,
                "preco" : preco,
                "estado" : estado
            }
        )
        setSecao('');
        setMarca('');
        setNome('');
        setPreco('');
        setEstado('');
        
    }

    return (
        <section className="formulario">
            <form onSubmit={aoSalvar}>
                <h2>Dados do produto:</h2>
                <ListaSuspensa 
                label="Seção" 
                itens={props.areas} 
                valor={secao} 
                aoAlterado={valor => setSecao(valor)} />

                <ListaSuspensa 
                label="Marca" 
                itens={marcas} 
                valor={marca} 
                aoAlterado={valor => setMarca(valor)} />

                <CampoTexto 
                label="Nome" 
                placeholder="Digite o nome do produto"
                valor={nome}   
                aoAlterado={valor => setNome(valor)} />

                <CampoTexto 
                label="Preço" 
                placeholder="Digite o preço do produto"  
                valor={preco}
                aoAlterado={valor => setPreco(valor)} />

                <div className="campo-radio">
                    <label>
                        <input
                        type="radio"
                        name="estado"
                        value="novo"
                        checked={estado === "novo"}
                        onChange={() => setEstado("novo")}
                        />
                        Novo
                    </label>
                    <label>
                        <input
                        type="radio"
                        name="estado"
                        value="usado"
                        checked={estado === "usado"}
                        onChange={() => setEstado("usado")}
                        />
                        Usado
                    </label>
                </div>

                <Botao>Inserir Produto</Botao>
                
            </form>
        </section>
    )
}
export default Formulario;