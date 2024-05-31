import { useEffect, useState } from "react";
import { useUser } from "../context/UsersContext";
import { Link, useNavigate } from "react-router-dom";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import RequestCard from "../components/CardsComponents/RequestCard.jsx";
import SideBar from "../components/MainComponents/SideBar";
import "../scss/GetAccountRequest.scss";

function GetAccountRequests() {
	const navigate = useNavigate();
	const { getAllRequests, accountRequests } = useUser();
	useEffect(() => {
		getAllRequests();
	}, []);
	const navigateToRequest = (position) => {
		console.log(accountRequests[position])
		navigate("/seeRequest", { state: accountRequests[position] });
	};
	const [reload, setReload] = useState(false);

	const reloadComponent = () => {
		setReload(!reload);
	};
	return (
		<div className='generalContainer'>
			<div className='sideBarGastos'>
				<SideBar />
			</div>
			<div className="divContent">
				<div className='divTitleRequestsAdmin'>
					<MdOutlineMarkEmailUnread className='titleIconRequests' />
					<h1>Solicitudes de Cuentas</h1>
				</div>
				<div className='requestSectionContainer'>

					<div className='requests-container'>
						{accountRequests.length > 0 ? (accountRequests?.map((request, i) => (
							<RequestCard
								key={i}
								nomb={request.name}
								app={request.lastName}
								app2={request.secondLastName}
								email={request.email}
								onClick={() => navigateToRequest(i)} />
						))) : (
							<div>
								<div className='emptyRequest'>
									<img src="../../public/emptyRequest.svg" alt="" srcset="" />
									<p>¡No tienes solicitudes para crear cuentas!</p>
								</div>
							</div>
						)
						}

					</div>
				</div>
			</div>
		</div>
	);
}

export default GetAccountRequests;
