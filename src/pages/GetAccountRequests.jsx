import { useEffect } from "react";
import { useUser } from "../context/UsersContext";
import { useNavigate } from "react-router-dom";
import RequestCard from "../components/CardsComponents/RequestCard.jsx";
import Xd from "../components/XdBar.jsx";
import SideBar from "../components/MainComponents/SideBar";
import "../scss/GetAccountRequest.scss";

function GetAccountRequests() {
	const navigate = useNavigate();
	const { getAllRequests, accountRequests } = useUser();
	useEffect(() => {
		getAllRequests();
	}, []);
	const navigateToRequest = (position) => {
		navigate("/seeRequest", { state: accountRequests[position] });
	};
	return (
		<div className='generalContainer'>
			<div className='sideBarGastos'>
				{/*<SideBar />*/}
			</div>
			<div className="requestSectionContainer">
				<h1 className="requestTitle">Solicitudes para obtención de cuenta</h1>
				<div className="requests-container">
					<RequestCard />
					<RequestCard />
					<RequestCard />
					<RequestCard />
					<RequestCard />
					<RequestCard />
				</div>
			</div>
			{accountRequests.length > 0 ? (
				accountRequests?.map((element, i) => (
					<div key={i} onClick={() => navigateToRequest(i)}>
						<p>Nombre del Usuario: {element.name}</p>
						<p>Apellido del usuario: {element.lastName}</p>
						<p>Segundo apellido del usuario: {element.secondLastName}</p>
						<p>Email del usuario: {element.email}</p>
						<br />
					</div>
				))
			) : (
				<div>No hay solicitudes</div>
			)}

		</div>
	);
}

export default GetAccountRequests;
