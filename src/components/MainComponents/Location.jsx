import { useEffect, useMemo, useState } from "react";
import { useLocations } from "../../context/LocationsContext";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import GeneralButton from "../GeneralComponents/GeneralButton";
import TravelUsersCards from "../CardsComponents/TravelUsersCards";
import SideBar from "./SideBar";
import "../../scss/Location.scss";
import { CiLocationOn } from "react-icons/ci";
import LocationCommentsCards from "../CardsComponents/LocationCommentsCard";
import { useTravels } from "../../context/TravelsContext";
import { useForm } from "react-hook-form";
import { GiCommercialAirplane } from "react-icons/gi";

function Location() {
	const navigate = useNavigate();
	const locationHook = useLocation();
	const { registerComent } = useTravels();
	const { register, handleSubmit, setValue } = useForm();

	const element = locationHook?.state;

	const { isAdmin, user } = useAuth();
	const { getTravelsImg2, travels: arrTrav } = useLocations();
	const [inputValue, setInputValue] = useState();

	const handleChange = (event) => {
		setInputValue(event.target.value);
	};

	useEffect(() => {
		getTravelsImg2(element?.id);
	}, []);

	const image = useMemo(() => arrTrav.image?.image, [arrTrav]);
	const travelCards = useMemo(() => arrTrav?.travelCards, [arrTrav]);
	const comentsComp = useMemo(() => arrTrav?.comentarios, [arrTrav]);
	const submit = handleSubmit((data) => {
		const obj = {
			uComent: data.uComent,
			idUser: user?.id,
			idLocation: element?.id,
		};
		registerComent(obj);
	});

	return (
		<>
			<div className='generalContainerLocation'>
				<div className='sideBarLocation'>
					<SideBar />
				</div>
				<div className='divContentLocation'>
					<div
						className='divImgLocation'
						style={{ backgroundImage: `url(${image})` }}
					>
						<div>¿ </div>
						<div className='divLocationName'>
							<CiLocationOn className='locationIconLocation' />
							<h1>{element?.location_name}</h1>
							<p>{element?.location}</p>
						</div>
					</div>
					<div className='divContentLocation2'>
						<div className='divDetailsLocation'>
							<div className='divDetailsLocation2'>
								<div className='divDescriptionLocation'>
									<h3>Descripción</h3>
									<p>{element?.description}</p>
								</div>
								<div className='divCostLocation'>
									<h3>Costo</h3>
									<p>${element?.cost}</p>
								</div>
								<div className='divScheduleLocation'>
									<h3>Horario</h3>
									<p>{element?.schedule}</p>
								</div>
							</div>
							{isAdmin ? (
								<GeneralButton
									text={"Editar la locación"}
									onClickHandler={() =>
										navigate(`/location/edit/${element?.id}`)
									}
								/>
							) : null}
						</div>
						<div className='divTravelCardsTitle'>
							<div className='divTravelCardsTitleLeft'>
								<GiCommercialAirplane className='iconTravelCards' />
								<h3>Viajes</h3>
							</div>
							<div className='divTravelCardsTitleRight'>
								<a href=''>Ver todos</a>
							</div>
							<section>
								<form onSubmit={submit}>
									<div className='coments'>
										<div className='coments2'>
											<img
												className='imgperfilComents'
												src={user?.profileImg}
											></img>
											<div className='coments3'>
												<label htmlFor='comentario'>
													<textarea
														placeholder='Ingresa comentario...'
														cols='50'
														rows='10'
														{...register("uComent", { required: true })}
														className='inputComents'
													></textarea>
												</label>
												<div className='btnComentsContainer'>
													<label htmlFor=''>
														<input
															className='buttonCancelComents'
															type='button'
															value='Cancelar'
															onClick={() => setValue("uComent", "")}
														/>
													</label>
													<label htmlFor='boton'>
														<input
															className='buttonSubmitComents'
															type='submit'
															value='Comentar'
														/>
													</label>
												</div>
											</div>
										</div>
									</div>
								</form>
							</section>
						</div>
						<div className='divTravelCardsLocationOG'>
							{travelCards?.length > 0 ? (
								travelCards?.map((card, i) => {
									if (
										i <= 3 &&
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
						<div className='divCommentaries'>
							<h3>Comentarios</h3>
							<section>
								<form onSubmit={submit}>
									<div className='coments'>
										<textarea
											placeholder='Describe tu experiencia en el lugar...'
											cols='50'
											rows='10'
											{...register("uComent", { required: true })}
											className='inputComents'
											onChange={handleChange}
											value={inputValue}
										></textarea>
										<div className='btnComentsContainer'>
											<button className='buttonSubmitComents' type='submit'>
												Enviar
											</button>
										</div>
									</div>
								</form>
							</section>
							<section className='divComentsCards'>
								{comentsComp?.length > 0 ? (
									comentsComp?.map((card, i) => (
										<LocationCommentsCards
											key={i}
											userName={card?.name}
											email={card?.email}
											comentario={card?.comentario}
											className='divComentsCardsUsers'
											onClick={() => {
												if (card?.id == user?.id) {
													return navigate("/perfil");
												}
												navigate("/verperfil", {
													state: card.id,
												});
											}}
										/>
									))
								) : (
									<div className="divNoComentsCards">
										<h3>No hay comentarios</h3>
										<p className="pNoComentsTripy">Tripy</p>
										<p className="pNoComents">Comenta sobre esta locación</p>
									</div>
								)}
							</section>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default Location;
