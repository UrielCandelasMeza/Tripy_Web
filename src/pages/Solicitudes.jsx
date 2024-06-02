import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTravels } from "../context/TravelsContext";
import RequestCards from "../components/CardsComponents/RequestCards";
import SideBar from "../components/MainComponents/SideBar";
import LoadingPage from "../components/Loading/LoadingPage";
import MensajeModal from "../components/Mensaje";
import "../scss/Solicitudes.scss";

import EmptyTripRequestImage from "../assets/emptyTripRequest.svg";

function Solicitudes() {
	const navigate = useNavigate();
	const { user } = useAuth();
	const {
		getUserRequest,
		requests,
		addTravelSecondUser,
		deleteRequest,
		loading,
		message,
		setMessage,
		errors,
	} = useTravels();

	useEffect(() => {
		if (user) {
			getUserRequest(user.id);
		}
	}, []);

	const request = requests?.request;
	const travels = requests?.travels;
	const locations = requests?.locations;
	const users = requests?.users;
	const images = requests?.images;

	const handlerAccept = (id_user2, id_travel, id_request) => {
		const data = {
			id_user2,
			id_request,
			id_travel,
			id_user: user.id,
		};
		addTravelSecondUser(data);
	};

	const handlerDecline = (id) => {
		const data = {
			id_request: id,
			id_user: user.id,
		};
		deleteRequest(data);
	};
	const handleNavigateUser = (id) => {
		navigate("/verperfil", { state: id });
	};

	const handleCloseModal = () => {
		setMessage("");
	};
	return (
		<>
			<div className='generalContainerRequests'>
				<div className='sideBarRequests'>
					<SideBar />
				</div>
				{loading ? (
					<div className='divLoadingPage'>
						<LoadingPage />
					</div>
				) : (
					<>
						{message != "" && (
							<MensajeModal
								title={"¡Exito!"}
								message={message}
								onClose={handleCloseModal}
							/>
						)}
						{errors &&
							errors.map((error, i) => (
								<MensajeModal
									key={i}
									title={"Ocurrio un error..."}
									message={error}
									onClose={handleCloseModal}
								/>
							))}
						<div className='divCardsRequests'>
							{request?.length > 0 ? (
								request?.map((request, i) => (
									<RequestCards
										key={i}
										location={locations[i].location_name}
										date={travels[i].travel_date}
										userName={users[i].name}
										usersImg={images[i].image}
										className='requestCardsRequests'
										Accept={() => {
											handlerAccept(users[i].id, travels[i].id, request.id);
										}}
										Decline={() => handlerDecline(request.id)}
										navigateUser={() => {
											handleNavigateUser(users[i].id);
										}}
									/>
								))
							) : (
								<div className='emptyTripRequest'>
									<img src={EmptyTripRequestImage} alt='' />
									<p>¡No tienes solicitudes para aceptar!</p>
								</div>
							)}
						</div>
					</>
				)}
			</div>
		</>
	);
}

export default Solicitudes;
