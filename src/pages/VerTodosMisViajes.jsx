import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GiCommercialAirplane } from "react-icons/gi";
import { useAuth } from "../context/AuthContext";
import { useTravels } from "../context/TravelsContext";
import SideBar from "../components/MainComponents/SideBar";
import LoadingPage from "../components/Loading/LoadingPage";
import TravelUsersCards from "../components/CardsComponents/TravelUsersCards";
import MensajeModal from "../components/Mensaje";
import "../scss/VerTodosMisViajes.scss";

function VerTodosMisViajes() {
	const navigate = useNavigate();

	const { user } = useAuth();

	const {
		getTravelsActive,
		travelsActive,
		loading,
		message,
		setMessage,
		reload,
	} = useTravels();

	useEffect(() => {
		getTravelsActive(user.id);
	}, []);

	const myTravels = travelsActive.travels;
	const myLocations = travelsActive.locations_user1;
	const myExpenses = travelsActive.expenses_user1;

	const sharedTravels = travelsActive.sharedTravels;
	const sharedLocations = travelsActive.locations_user2;
	const sharedExpenses = travelsActive.expenses_user2;

	const travelsInactive = travelsActive.travelsInactive;
	const expensesInactive = travelsActive.expenses_inactive;
	const locationsInactive = travelsActive.locations_inactive;

	const handleCloseModal = () => {
		setMessage("");
	};

	useEffect(() => {
		getTravelsActive(user.id);
	}, [reload]);

	return (
		<>
			<div className='generalContainerMisViajes'>
				<div className='sideBarMisViajes'>
					<SideBar />
				</div>
				{loading ? (
					<div className='divLoadingPage'>
						<LoadingPage />
					</div>
				) : (
					<div className='divContentMisViajes'>
						{message != "" ? (
							<MensajeModal
								title={"¡Exito!"}
								message={message}
								onClose={handleCloseModal}
							/>
						) : null}
						<div className='divTitleMisViajes'>
							<GiCommercialAirplane className='iconMisViajes' />
							<h1>Mis viajes</h1>
						</div>
						<div className='divTravelCardsMisViajesOG'>
							<div className='divTravelCardsMisViajesCompartidos'>
								<h3>Mis viajes compartidos</h3>
								{myTravels?.length > 0 ? (
									myTravels?.map((travel, i) => (
										<TravelUsersCards
											key={i}
											userName={
												myLocations ? (
													myLocations[i].location_name
												) : (
													<p>Cargando</p>
												)
											}
											expenses={
												myExpenses ? (
													myExpenses[i].totalExpenses
												) : (
													<p>Cargando</p>
												)
											}
											myTravel={true}
											travelDate={travel.travel_date}
											id_travel={travel.id}
											className='travelUsersCardMisViajes'
											personsCuantity={travel.companions}
											sharedExpenses={
												myExpenses ? (
													myExpenses[i]?.expenses?.find(
														(expense) => expense.id_user2 === null,
													).expense
												) : (
													<p>Cargando</p>
												)
											}
											onClick={() =>
												navigate(`/gastos`, {
													state: { expenses: myExpenses[i]?.expenses },
												})
											}
											id_user={user.id}
										/>
									))
								) : (
									<p>No tiene viajes pendientes</p>
								)}
							</div>
							<div className='divTravelCardsMisViajesCompartidos'>
								<h3>Mis viajes externos compartidos</h3>
								{sharedTravels?.length > 0 ? (
									sharedTravels?.map((travel, i) => (
										<TravelUsersCards
											key={i}
											userName={
												sharedLocations ? (
													sharedLocations[i].location_name
												) : (
													<p>Cargando</p>
												)
											}
											expenses={
												sharedExpenses ? (
													sharedExpenses[0].quantity
												) : (
													<p>Cargando</p>
												)
											}
											travelDate={travel.travel_date}
											className='travelUsersCardMisViajes'
											personsCuantity={travel.companions}
											sharedExpenses={
												sharedExpenses ? (
													sharedExpenses[0].expense
												) : (
													<p>Cargando</p>
												)
											}
											onClick={() =>
												navigate(`/gastos`, {
													state: { expenses: sharedExpenses[i]?.expenses },
												})
											}
										/>
									))
								) : (
									<p>No tiene viajes compartidos pendientes</p>
								)}
							</div>
							<div className='divTravelCardsMisViajesCompartidos'>
								<h3>Viajes sin compartir</h3>
								{travelsInactive?.length > 0 ? (
									travelsInactive?.map((travel, i) => (
										<TravelUsersCards
											key={i}
											userName={
												locationsInactive ? (
													locationsInactive[i].location_name
												) : (
													<p>Cargando</p>
												)
											}
											expenses={
												expensesInactive ? (
													expensesInactive[i].expenses[0].quantity
												) : (
													<p>Cargando</p>
												)
											}
											travelDate={travel.travel_date}
											className='travelUsersCardMisViajes'
											personsCuantity={travel.companions}
											sharedExpenses={
												expensesInactive ? (
													expensesInactive[i].expenses[0].expense
												) : (
													<p>Cargando</p>
												)
											}
											myTravel={true}
											inactiveTravel={true}
											id_travel={travel.id}
										/>
									))
								) : (
									<p>No tiene viajes sin compartir creados</p>
								)}
							</div>
						</div>
					</div>
				)}
			</div>
		</>
	);
}

export default VerTodosMisViajes;
