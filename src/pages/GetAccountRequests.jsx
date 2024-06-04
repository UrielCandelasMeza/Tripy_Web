import { useEffect } from "react";
import { useUser } from "../context/UsersContext";
import { useNavigate } from "react-router-dom";
import RequestCard from "../components/CardsComponents/RequestCard";
import SideBar from "../components/MainComponents/SideBar";
import LoadingPage from "../components/Loading/LoadingPage";
import "../scss/GetAccountRequest.scss";

import EmptyRequestImage from "../assets/emptyRequest.svg";

function GetAccountRequests() {
	const navigate = useNavigate();
	const { getAllRequests, accountRequests, loading } = useUser();

	useEffect(() => {
		getAllRequests();
	}, []);

	const navigateToRequest = (position) => {
		console.log(accountRequests[position]);
		navigate("/seeRequest", { state: accountRequests[position] });
	};

	return (
		<div className='generalContainer'>
			<div className='sideBarGastos'>
				<SideBar />
			</div>

			<>
				{loading ? (
					<div className='divLoadingPage'>
						<LoadingPage />
					</div>
				) : (
					<div className='requestSectionContainer'>
						<h1 className='requestTitle'>
							Solicitudes para obtención de cuenta
						</h1>
						<div className='requests-container'>
							{accountRequests.length > 0 ? (
								accountRequests?.map((request, i) => (
									<RequestCard
										key={i}
										nomb={request.name}
										app={request.lastName}
										app2={request.secondLastName}
										email={request.email}
										onClick={() => navigateToRequest(i)}
									/>
								))
							) : (
								<div>
									<div className='emptyRequest'>
										<img src={EmptyRequestImage} alt='' />
										<p>¡No tienes solicitudes para crear cuentas!</p>
									</div>
								</div>
							)}
						</div>
					</div>
				)}
			</>
		</div>
	);
}

export default GetAccountRequests;
