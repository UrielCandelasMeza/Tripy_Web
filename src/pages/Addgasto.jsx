import SideBar from "../components/MainComponents/SideBar";
import GeneralInput from "../components/GeneralComponents/GeneralInput";
import LoadingPage from "../components/Loading/LoadingPage";
import MensajeModal from "../components/Mensaje";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { IoCashOutline } from "react-icons/io5";
import { useTravels } from "../context/TravelsContext";
import { useEffect } from "react";
import "../scss/Addgasto.scss";

function Addgasto() {
	const { user } = useAuth();
	const {
		getTravelsActive,
		travelsActive,
		registerExpense,
		loading,
		errors,
		message,
		setMessage,
	} = useTravels();
	const { register, handleSubmit, reset } = useForm();

	useEffect(() => {
		getTravelsActive(user?.id);
	}, []);

	const onSubmit = handleSubmit(async (data) => {
		// console.log(data);
		let obj = {};
		if (travels.length > 0) {
			obj = {
				id_travel: data.id_travel,
				id_user1: travels.find((travel) => travel.id === data.id_travel)
					?.id_user1,
				id_user2: travels.find((travel) => travel.id === data.id_travel)
					?.id_user2,
				expense: data.expense,
				quantity: data.quantity,
			};
		} else {
			obj = {
				id_travel: data.id_travel,
				id_user1: sharedTravels.find((travel) => travel.id === data.id_travel)
					?.id_user1,
				id_user2: sharedTravels.find((travel) => travel.id === data.id_travel)
					?.id_user2,
				expense: data.expense,
				quantity: data.quantity,
			};
		}

		try {
			await registerExpense(obj);
			reset();
		} catch (error) {
			alert(error);
		}
	});
	const travels = travelsActive ? travelsActive?.travels : [];
	const sharedTravels = travelsActive ? travelsActive?.sharedTravels : [];
	const locations_user1 = travelsActive ? travelsActive?.locations_user1 : [];
	const locations_user2 = travelsActive ? travelsActive?.locations_user2 : [];

	const handleCloseModal = () => {
		setMessage("");
	};

	return (
		<>
			<div className='generalContainerAddGasto'>
				<div className='sideBarAddGasto'>
					<SideBar />
				</div>
				{loading ? (
					<div className='divLoadingPage'>
						<LoadingPage />
					</div>
				) : (
					<div className='divContentAddGasto'>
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
							<div className='titleAddGastosContent'>
								<p className='titleGastos'>
									<IoCashOutline className='iconGastos' />
									Añadir gasto
								</p>
							</div>

							<div className='formAddGasto'>
								<p className='spacetextAddGasto'>
									¿A qué viaje deseas añadir el gasto?
								</p>

								<form className='formcontainer' onSubmit={onSubmit}>
									<select
										id='lang'
										required
										{...register("id_travel", { required: true })}
									>
										<option value=''>Seleccionar</option>
										{locations_user1?.map((location, i) => (
											<option value={travels[i]?.id} key={i}>
												{location?.location_name}
											</option>
										))}
										{locations_user2?.map((location, i) => (
											<option value={sharedTravels[i]?.id} key={i}>
												{location?.location_name}
											</option>
										))}
									</select>

									<div className='numusuAddGasto'>
										<p className='spacetextAddGasto'>Cantidad del gasto</p>
										<span>$</span>
										<GeneralInput
											dataType='number'
											hookFormFunc={register}
											name='quantity'
											placeholder={"0"}
										/>

										<p className='spacetextAddGasto'>Nombre del gasto</p>
										<GeneralInput
											dataType='text'
											hookFormFunc={register}
											name='expense'
											placeholder={"Cargar gasolina..."}
										/>
									</div>
									<div className='btnContainer'>
										<button className='rounded-buttonAddGasto' type='submit'>
											Añadir gasto
										</button>
									</div>
								</form>
							</div>
						</>
					</div>
				)}
			</div>
		</>
	);
}

export default Addgasto;
