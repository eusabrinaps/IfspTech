import Produtos from '../Produtos/produtos';
import './Area.css';

const Area = (props) => {
    const corDeFundo = { backgroundColor : props.corSecundaria }
    const corSublinhado = { borderColor : props.corPrimaria }

    return (
        (props.produtos.length > 0) ? <section className="area" style={ corDeFundo } >
            <h3 style={ corSublinhado }>{props.nome}</h3>

            <div className='produtos'>
                {props.produtos.map(prod => <Produtos
                key={prod.nome}
                nome={prod.nome}
                preco={prod.preco}
                marca={prod.marca}
                estado ={prod.estado}
            />)}
            </div>
        </section>
        :''
    )
}
export default Area;