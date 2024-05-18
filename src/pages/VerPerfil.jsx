import { useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UsersContext";
import SideBar from "../components/MainComponents/SideBar";
import LoadingPage from "../components/Loading/LoadingPage";
import TravelUsersCards from "../components/CardsComponents/TravelUsersCards";
import ReviewCard from "../components/CardsComponents/ReviewCard";

import "../scss/VerPerfil.scss";
import { GiCommercialAirplane } from "react-icons/gi";
import { MdOutlineRateReview } from "react-icons/md";
import GeneralButton from "../components/GeneralComponents/GeneralButton";

function VerPerfil() {
	const navigate = useNavigate();
	const location = useLocation();
	const { user } = useAuth();
	const { getTravelsComents, travelsAndComents, loading } = useUser();

	const state = location.state;

	useEffect(() => {
		const data = {
			id_owner: state.id_owner,
			id_me: state.id_me,
		};
		getTravelsComents(data);
	}, []);

	const reviews = travelsAndComents?.reviews;
	// const users = reviews?.users;
	// const comentaries = reviews?.comentary;

	const travels = travelsAndComents?.myTravels;
	const sharedTravels = travelsAndComents?.sharedTravels;

	const otherUser = travelsAndComents?.user;
	const image = travelsAndComents?.image;

	const isSharedTravel = travelsAndComents?.isSharedTravel;

	function getDate(dateparams) {
		const date = new Date(dateparams);
		const day = date.getDate();
		const month = date.getMonth() + 1;
		const year = date.getFullYear();
		return `${day}/${month}/${year}`;
	}

	return (
		<>
			<div className='generalContainerTodosViajes'>
				<div className='sideBarTodosViajes'>
					<SideBar />
				</div>
				{loading ? (
					<div className='divLoadingPage'>
						<LoadingPage />
					</div>
				) : (
					<div className='divContentTodosViajes'>
						<div className='divUserTodosViajes'>
							<h2>{otherUser?.name}</h2>
							<div className='divProfilePictureTodosViajes'>
								<img src={image} className='profilePictureTodosViajes'></img>
							</div>
						</div>
						<div className='divTitleTodosViajes'>
							<div className='divTitleIzquierda'>
								<GiCommercialAirplane className='iconTodosViajes' />
								<p>Viajes</p>
							</div>
							<div className='divTitleDerecha'>
								{travels?.length > 0 && sharedTravels.length > 0 ? (
									<Link
										to='/mihistorialviajes'
										state={{ travels, sharedTravels }}
										className='link'
									>
										<p>Ver todo</p>
									</Link>
								) : null}
							</div>
						</div>
						<div className='divTravelCardsTodosViajesOG'>
							<div className='divTravelCardsTodosViajes'>
								{travels?.length > 0 ? (
									travels?.map((travel, i) => {
										if (i < 5) {
											return (
												<TravelUsersCards
													key={i}
													userName={travel.location.location_name}
													expenses={travel.quantity}
													travelDate={travel.travel.travel_date}
													className='travelCardsTodosViajes'
													personsCuantity={travel.travel.companions}
													sharedExpenses={travel.expense}
													onClick={() =>
														navigate(`/vermiviaje`, { state: { travel } })
													}
												/>
											);
										}
										return null;
									})
								) : (
									<p>No hay viajes</p>
								)}
								{sharedTravels?.length > 0
									? sharedTravels?.map((travel, i) => {
											if (i < 5) {
												return (
													<TravelUsersCards
														key={i}
														userName={travel.location.location_name}
														expenses={travel.quantity}
														travelDate={travel.travel.travel_date}
														className='travelCardsTodosViajes'
														personsCuantity={travel.travel.companions}
														sharedExpenses={travel.expense}
														onClick={() =>
															navigate(`/vermiviaje`, { state: { travel } })
														}
													/>
												);
											}
											return null;
										})
									: null}
							</div>
						</div>
						<div className='headerReviews'>
							<p className='p-Reviews'>Reseñas</p>
							{isSharedTravel && (
								<GeneralButton
									text='Añadir reseña'
									className='buttonReviews'
									onClickHandler={() => {
										navigate(`/reseñaUsuario`, { state });
									}}
								/>
							)}
						</div>
						<div className='divReviews'>
							{reviews?.length > 0 ? (
								reviews?.map((comentary, i) => (
									<ReviewCard
										key={i}
										onClick={() => {
											if (comentary.user.id === user.id) {
												return navigate("/perfil");
											}
											return navigate("/verperfil", {
												state: comentary.user.id,
											});
										}}
										comment={comentary.comentary.comentary_text}
										date={getDate(comentary.comentary.createdAt)}
										punctuation={comentary.comentary.rate}
										userName={comentary.user.userName}
										usersImg={comentary.imgReviews}
									/>
								))
							) : (
								<div className='divNoReviews'>
									<h3>No hay reseñas todavía</h3>
									<p>Sé el primero en dejar una</p>
									<MdOutlineRateReview className='iconNoReviews' />
								</div>
							)}
						</div>
					</div>
				)}
			</div>
		</>
	);
}

export default VerPerfil;
