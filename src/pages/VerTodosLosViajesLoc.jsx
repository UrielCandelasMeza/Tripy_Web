import React, { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useLocations } from "../context/LocationsContext";
import { useAuth } from "../context/AuthContext";
import SideBar from "../components/MainComponents/SideBar";
import TravelUsersCards from "../components/CardsComponents/TravelUsersCards";
import LoadingPage from "../components/Loading/LoadingPage";
import { GiCommercialAirplane } from "react-icons/gi";
import { IoSearchOutline } from "react-icons/io5";
import "../scss/VerTodosLosViajesLoc.scss";

function VerTodosLosViajesLoc() {
	const locationHook = useLocation();
	const navigate = useNavigate();

	const { isAdmin, user } = useAuth();
	const { getTravelsImg2, travels: arrTrav, loading } = useLocations();
	const element = locationHook?.state;

	const image = useMemo(() => arrTrav.image?.image, [arrTrav]);
	const travelCards = useMemo(() => arrTrav?.travelCards, [arrTrav]);

	const [search, setSearch] = useState("");
	const [searchData, setSearchData] = useState(null);

	useEffect(() => {
		getTravelsImg2(element?.id);
	}, []);

	const handleChange = (e) => {
		setSearch(e.target.value);
	};

	useEffect(() => {
		for (let i = 0; i < travelCards?.length; i++) {
			if (
				travelCards[i]?.user.name.toLowerCase()?.includes(search.toLowerCase())
			) {
				setSearchData(travelCards[i]);
				return;
			}
		}
		console.log(searchData);
	}, [search]);

	return (
		<>
			<div className='generalContainerTodosViajesLoc'>
				<div className='sideBarTodosViajesLoc'>
					<SideBar />
				</div>
				{loading ? (
					<div className='divLoadingPage'>
						<LoadingPage />
					</div>
				) : (
					<div className='divContentTodosViajesLoc'>
						<div className='divTitleTodosViajesLoc'>
							<h2>{element.location_name}</h2>
							<span className='divTitleTodosViajesLoc2'>
								<GiCommercialAirplane className='iconTodosViajesLoc' />
								<p>Todos los viajes</p>
							</span>
						</div>
						<div className='divSearchInputMain'>
							<IoSearchOutline className='iconSearchMain' />
							<input
								className='searchInputMain'
								placeholder='Buscar por nombre de usuario o fecha de viaje (AAAA/MM/DD)'
								onChange={handleChange}
							/>
						</div>
						<div className='divTravelCardsTodosViajesOG'>
							<div className='divTravelCardsTodosViajesLoc'>
								{search ? (
									<TravelUsersCards
									sharedExpenses={searchData?.expense?.expense}
									userName={searchData?.user?.name}
									personsCuantity={searchData?.travel?.companions}
									expenses={searchData?.expense?.quantity}
									travelDate={searchData?.travel?.travel_date}
									className='travelCardsTodosViajes'
									onClick={() =>
										navigate("/verviaje", {
											state: { element, searchData, image },
										})
									}
								/>
								) : travelCards?.length > 0 ? (
									travelCards?.map((card, i) => {
										if (
											user.id != card?.user?.id &&
											card?.travel?.isActive == true &&
											card != null
										) {
											return (
												<TravelUsersCards
													key={i}
													sharedExpenses={card?.expense?.expense}
													userName={card?.user?.name}
													personsCuantity={card?.travel?.companions}
													expenses={card?.expense?.quantity}
													travelDate={card?.travel?.travel_date}
													className='travelCardsTodosViajes'
													onClick={() =>
														navigate("/verviaje", {
															state: { element, card, image },
														})
													}
												/>
											);
										}
										return null;
									})
								) : (
									<p>No hay viajes creados para esta locación</p>
								)}
							</div>
						</div>
					</div>
				)}
			</div>
		</>
	);
}

export default VerTodosLosViajesLoc;
