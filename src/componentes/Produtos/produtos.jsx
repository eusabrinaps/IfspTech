import './produtos.css'

const Produtos = (props) => {
  const marcas = {
    HP: "/imagens/HPlogo.png",
    DELL: "/imagens/DELLlogo.png",
    Positivo: "/imagens/positivo.png",
    Asus: "/imagens/asus.png",
    "Xing Ling": "/imagens/xingling.png"
  };

  return (
    <div className='produto'>
      <div className='cabecalho'>
        <img src={marcas[props.marca]} alt={props.marca} />
      </div>
      <div className='rodape'>
        <h4>{props.nome}</h4>
        <h5>Preço: R$ {props.preco}</h5>
        <h5>Estado: {props.estado}</h5>
      </div>
    </div>
  )
}

export default Produtos;
