import { useContext } from 'react'
import Product from './Product'
import { GlobalContext } from '../context/GlobalContext'

export default function ProductList({products}) {
	const {totalPrice, dispatch} = useContext(GlobalContext)
	return (
		<div className='card-container'>
			<div className="card-container__header">
				<p className="card-container__title">Product List:</p>
				<div>
					<span className="card-container__price">Total Price: ${totalPrice}</span>
					<button onClick={() => dispatch({type: "CLEAR"})} className="btn card-container__btn">Clear</button>
				</div>
			</div>
			{products.map((product) => {
				return <Product key={product.id} product={product}/>
			})}
		</div>
	)
}
