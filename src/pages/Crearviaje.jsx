import { useEffect, useState } from "react";
import SideBar from "../components/MainComponents/SideBar";
import MensajeModal from "../components/Mensaje";
import LoadingPage from "../components/Loading/LoadingPage";
import { useAuth } from "../context/AuthContext";
import { useLocations } from "../context/LocationsContext";
import { useTravels } from "../context/TravelsContext";
import { IoAirplaneOutline, IoPersonOutline } from "react-icons/io5";
// import { useNavigate } from "react-router-dom";
import "../scss/Crearviaje.scss";

function Crearviajepage() {
	// const navigate = useNavigate();
	const { locAndTransp, getLocations_Transports } = useLocations();
	const { user } = useAuth();
	const { registerNewTravelFunc, loading, errors, message, setMessage } =
		useTravels();

	const [value2, setValue2] = useState("");
	const [value, setValue] = useState(0);
	const [quantity, setQuantity] = useState("");
	const [companions, setCompanions] = useState(2);
	const [extra, setExtra] = useState("");
	const [travel_date, setTravel_date] = useState(null);
	const [typeOfExpenses, setTypeOfExpenses] = useState("");
	const [typeTransportation, setTypeTransportation] = useState(null);
	const [mostrarSelect, setMostrarSelect] = useState(false);
	// const [showModal, setShowModal] = useState(false);

	const id_user1 = user.id;

	let data1 = [];
	let data2 = [];

	useEffect(() => {
		async function fetchData() {
			try {
				await getLocations_Transports();
			} catch (error) {}
		}
		fetchData();
	}, []);
	data1 = locAndTransp?.locations;
	data2 = locAndTransp?.transports;

	const handleInputChange = (event) => {
		const value = event.target.value;
		const newValue = value.replace(/[^0-9]/g, "");
		setValue(newValue);
		setQuantity(newValue);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (value2 == "") {
			return alert("No ha seleccionado una locacion");
		} else {
			setValue2(value2);
		}

		const newTypeTransportation = () => {
			if (typeTransportation == null) {
				return 5;
			} else {
				return parseInt(typeTransportation);
			}
		};

		try {
			const newTravel = {
				id_user1,
				id_location: value2,
				travel_date,
				id_transportation: parseInt(newTypeTransportation()),
				expense: typeOfExpenses,
				quantity: parseInt(quantity),
				extra,
				companions: parseInt(companions),
			};
			await registerNewTravelFunc(newTravel);
			setValue2("");
			setValue(0);
			setQuantity("");
			setCompanions(2);
			setExtra("");
			setTravel_date(null);
			setTypeOfExpenses("");
			setTypeTransportation(null);
			setMostrarSelect(false);
		} catch (error) {
			alert("Ha ocurrido un error: " + error);
		}
	};

	const handleRadioChange = (e) => {
		const radio = e.target.value;

		if (radio === "Transporte") {
			setMostrarSelect(true);
		} else {
			setMostrarSelect(false);
		}
		setTypeOfExpenses(e.target.value);
	};
	const handleCloseModal = () => {
		setMessage("");
	};
	const getTodayDate = () => {
		const today = new Date();
		return today.toISOString().split("T")[0];
	};

	const getMaxDate = () => {
		const maxDate = new Date();
		maxDate.setFullYear(maxDate.getFullYear() + 2);
		return maxDate.toISOString().split("T")[0];
	};

	return (
		<>
			<div className='generalContainer'>
				<div className='sideBarCrearviaje'>
					<SideBar />
				</div>
				<div className='divContentCrearviaje'>
					{loading ? (
						<div>
							<LoadingPage />
						</div>
					) : (
						<>
							{message != "" ? (
								<MensajeModal
									title={"¡Exito!"}
									message={message}
									onClose={handleCloseModal}
								/>
							) : null}
							{errors
								? errors.map((error, i) => (
										<MensajeModal
											key={i}
											title={"Ocurrio un error..."}
											message={error}
											onClose={handleCloseModal}
										/>
									))
								: null}
							<div className='content'>
								<p className='title'>
									<IoAirplaneOutline className='iconCrearviaje' /> Crear viaje
								</p>

								<form onSubmit={handleSubmit}>
									<div className='divContentCrearviaje2'>
										<div className='divElementosIzquierdaCrearViaje'>
											<p className='textCrearviaje'>Destino</p>
											<select
												id='lang'
												onChange={(e) => setValue2(e.target.value)}
											>
												<option value=''>Seleccionar</option>
												{data1
													? data1.map((location, i) => (
															<option value={location.id} key={i}>
																{location.location_name}
															</option>
														))
													: null}
											</select>

											<div className='costoCrearviaje'>
												<p className='textCrearviaje'>Costo total aproximado</p>
												<div className='costo-input-container'>
													<span className='spancosto'>$</span>
													<input
														type='text'
														value={value || ""}
														onChange={handleInputChange}
													/>
												</div>
											</div>

											<div className='divFechaCrearviaje'>
												<p className='textCrearviaje'>Fecha de viaje</p>
												<div className='costo-input-container'>
													<input
														type='date'
														min={getTodayDate()}
														max={getMaxDate()}
														onChange={(e) => setTravel_date(e.target.value)}
													/>
												</div>
											</div>

											<p className='textCrearviaje'>Gastos a compartir</p>
											<div className='radiobuttonGastos'>
												<label>
													<input
														type='radio'
														name='gastosCompartir'
														value='Transporte'
														onChange={handleRadioChange}
													/>
													Transporte
												</label>
											</div>
											<div className='radiobuttonGastos'>
												<label>
													<input
														type='radio'
														name='gastosCompartir'
														value='Estancia'
														onChange={handleRadioChange}
													/>
													Estancia
												</label>
											</div>

											<p className='textCrearviaje'>
												Número de usuarios que se pueden unir al viaje
											</p>
											<div className='costo-input-container'>
												<span className='spanNumusuarios'>
													<IoPersonOutline className='iconPerson' />
												</span>
												<input
													type='text'
													onChange={(e) => {
														let text = e.target.value;
														text = text.charAt(0);
														const formattedText = text.replace(/[^2-9]/g, "");
														setCompanions(formattedText);
													}}
													value={companions}
												/>
											</div>
										</div>

										<div className='divElementosDerechaCrearViaje'>
											<div className='containerRequisitosExtra'>
												<p className='text1Crearviaje'>Requisitos extra</p>
												<div className='contenedorInputRequisitos'>
													<input
														className='rounded-inputCrearviaje'
														onChange={(e) => setExtra(e.target.value)}
													/>
												</div>
											</div>
											<div className='selectTransport'>
												{mostrarSelect && (
													<div>
														<label>
															Selecciona una opción:
															<select
																value={
																	typeTransportation
																		? typeTransportation.value
																		: ""
																}
																onChange={(e) => {
																	setTypeTransportation(e.target.value);
																}}
															>
																{data2
																	? data2.map((transport, i) => {
																			if (transport.id != 5) {
																				return (
																					<option key={i} value={transport.id}>
																						{transport.transport}
																					</option>
																				);
																			}
																			return null;
																		})
																	: null}
															</select>
														</label>
													</div>
												)}
											</div>
										</div>

										<div className='boton'>
											<button className='rounded-buttonCrearviaje'>
												Crear
											</button>
										</div>
									</div>
								</form>
							</div>
						</>
					)}
				</div>
			</div>
		</>
	);
}

export default Crearviajepage;
