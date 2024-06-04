import { Link, useLocation } from "react-router-dom";
import SideBar from "../components/MainComponents/SideBar";
import { useAuth } from "../context/AuthContext";
import { useTravels } from "../context/TravelsContext";
import MensajeModal from "../components/Mensaje";
import LoadingPage from "../components/Loading/LoadingPage";

import "../scss/Verviaje.scss";

function Verviajepage() {
	const { user } = useAuth();
	const location = useLocation();
	// const navigate = useNavigate();
	const data = location?.state;

	const card = data?.card;
	const element = data?.element;
	const image = data?.image;
	const expense = card?.expense;
	const extra = card?.extra;
	// const transport = card?.transport;
	const travel = card?.travel;
	const travelUser = card?.user;

	const { addRequest, message, setMessage, loading, errors } = useTravels();

	const handleSubmit = async (e) => {
		e.preventDefault();
		const data = {
			id_travel: travel?.id,
			id_user1: travelUser?.id,
			id_user2: user?.id,
		};
		await addRequest(data);
	};
	const handleCloseModal = () => {
		setMessage("");
	};
	return (
		<>
			<div className='generalContainerVerviaje'>
				<div className='sideBarVerviaje'>
					<SideBar />
				</div>
				<div className='divContentVerviaje'>
					{loading ? (
						<div>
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
							<div className='destino-picture-container'>
								<img src={image} className='destino-pictureVerviaje' />
							</div>

							<div className='contentVerviaje'>
								<p className='titleVerviaje'>{element?.location_name}</p>
								<Link
									to={`/verperfil`}
									state={{ id_owner: travelUser?.id }}
									className='link'
								>
									<p className='usernameVerviaje'>{travelUser?.name}</p>
								</Link>

								<div>
									<p className='info'>
										Se comparten los gastos de{" "}
										<a className='text1'>{expense?.expense}</a>
									</p>
									<p className='info'>
										Máximo de personas en el viaje{" "}
										<a className='text1'># {travel?.companions}</a>
									</p>
									<p className='info'>
										Gasto total aproximado{" "}
										<a className='text1'>$ {expense?.quantity}</a>
									</p>
									<p className='info2'>Requisitos extra:</p>

									<div className='rounded-container'>
										{extra
											? extra?.extra_commentary
											: "No hay requisitos extra"}
									</div>
								</div>

								<div className='boton' onClick={handleSubmit}>
									<button className='rounded-button'>
										Solicitar unirse al viaje
									</button>
								</div>
							</div>
						</>
					)}
				</div>
			</div>
		</>
	);
}

export default Verviajepage;
