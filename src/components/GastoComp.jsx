import "../scss/GastoComp.scss";
import "../scss/Header.scss";

function Gasto({ expense, quantity }) {
	return (
		<div className='gastoComp'>
			<p>Gasto: {expense}</p>
			<p className='simbolGasto'>${quantity}</p>
		</div>
	);
}

export default Gasto;
