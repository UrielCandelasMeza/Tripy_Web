import "../scss/Header.scss";
import "../scss/TravelUsersCards.scss";
import "../scss/Viajependiente.scss";
import TravelUsersCards from "../components/CardsComponents/TravelUsersCards";

function Viajependiente() {
	return (
		<div className='viajePendiente'>
			<p>Fecha del viaje</p>
			<TravelUsersCards />
		</div>
	);
}

export default Viajependiente;
