import { useState } from 'react'
import './App.css'
import Banner from './componentes/Banner/Banner'
import Formulario from './componentes/Formulario/Formulario'
import Area from './componentes/Area/Area'

function App() {
  const [produtos, setProdutos] = useState([])

  const adicionaProduto =(prod) =>{
    const listaNova = produtos.slice();
    listaNova.push(prod)
    setProdutos( listaNova )
    console.log(listaNova);
  }
  

  const areas = [
    {
      nome : 'Computadores',
      corPrimaria : '#b057c2ff',
      corSecundaria : '#d9f7e9'
    },

    {
      nome : 'Acessórios',
      corPrimaria : '#82cffa',
      corSecundaria : '#e8f8ff'
    },

    {
      nome : 'Impressoras',
      corPrimaria : '#a6d157',
      corSecundaria : '#f0f8e2'
    },

    {
      nome : 'Games',
      corPrimaria : '#e06b69',
      corSecundaria : '#fde7e8'
    },

    {
      nome : 'Gadgets',
      corPrimaria : '#a37474ff',
      corSecundaria : '#fde7e8'
    }
  ];

  const listaAreas = areas.map(area => area.nome)

  return (
    <div>
      <Banner />
      <Formulario areas={listaAreas} aoProdCadastrado={prod => adicionaProduto(prod)} />
      { areas.map(area => <Area key={area.nome}
                                nome={area.nome}
                                corPrimaria={area.corPrimaria}
                                corSecundaria={area.corSecundaria}
                                produtos={ produtos.filter(prod => prod.area === area.nome)} />) }

    </div>
  );
}
export default App
