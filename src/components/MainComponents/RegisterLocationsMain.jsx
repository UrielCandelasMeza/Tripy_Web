import { useState } from "react";
import { useForm } from "react-hook-form";
import { IoCamera } from "react-icons/io5";
import { MdErrorOutline } from "react-icons/md";
import { useLocations } from "../../context/LocationsContext";
import LoadingPage from "../Loading/LoadingPage";
import GeneralInput from "../GeneralComponents/GeneralInput";
import GeneralButton from "../GeneralComponents/GeneralButton";
import MensajeModal from "../Mensaje";
import "../../scss/RegisterLocationsMain.scss";

function RegisteLocationsMain() {
	const [imagePreview1, setImagePreview1] = useState(null);
	const [imagePreview2, setImagePreview2] = useState(null);

	const handleImage1Change = (e) => {
		const file = e.target.files[0];

		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setImagePreview1(reader.result);
			};
			reader.readAsDataURL(file);
		}
	};
	const handleImage2Change = (e) => {
		const file = e.target.files[0];

		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setImagePreview2(reader.result);
			};
			reader.readAsDataURL(file);
		}
	};
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();

	const {
		registerNewLocation,
		errors: locationAdminErrors,
		loading,
		message,
		setMessage,
		errors: locationErrors,
	} = useLocations();

	const handleCloseModal = () => {
		setMessage("");
	};

	const onSubmit = async (values) => {
		const formData = new FormData();
		formData.append("image1", values.image1[0]);
		formData.append("image2", values.image2[0]);
		const data = {
			location_name: values.location_name,
			location: values.location,
			description: values.description,
			cost: values.cost,
			schedule: values.schedule,
			image1: formData.get("image1"),
			image2: formData.get("image2"),
		};
		await registerNewLocation(data);
	};
	return (
		<>
			{loading ? (
				<div className='divLoadingPage'>
					<LoadingPage />
				</div>
			) : (
				<>
					{locationAdminErrors.map((error, i) => (
						<div key={i}>{error}</div>
					))}
					{message != "" && (
						<MensajeModal
							title={"¡Exito!"}
							message={message}
							onClose={handleCloseModal}
						/>
					)}
					{locationErrors &&
						locationErrors.map((error, i) => (
							<MensajeModal
								key={i}
								title={"Ocurrio un error..."}
								message={error}
								onClose={handleCloseModal}
							/>
						))}
					<div className='mainContainer'>
						<h1>Añadir locación</h1>
						<form onSubmit={handleSubmit(onSubmit)}>
							<div className='column'>
								<p className='pAdd'>Nombre de la locación</p>
								<GeneralInput
									placeholder='Nombre de la locacion'
									dataType='text'
									hookFormFunc={register}
									name='location_name'
									className='inputNameLocation'
								/>

								{errors.location_name && (
									<p className='pError'>
										<MdErrorOutline className='error' />
										El nombre de la locacion es requerido
									</p>
								)}
								<p className='pAdd'>Dirección</p>
								<GeneralInput
									placeholder='Locacion'
									dataType='text'
									hookFormFunc={register}
									name='location'
									className='inputLocation'
								/>

								{errors.location && (
									<p className='pError'>
										<MdErrorOutline className='error' />
										La ubicacion es requerida es requerido
									</p>
								)}
								<p className='pAdd'>Descripción</p>
								<textarea
									cols='30'
									rows='10'
									{...register("description", { required: true })}
									placeholder='Descripcion'
									className='inputDescription'
								></textarea>

								{errors.description && (
									<p className='pError'>
										<MdErrorOutline className='error' />
										La descripcion es requerida
									</p>
								)}
								<p className='pAdd'>Costo</p>
								<GeneralInput
									dataType='number'
									hookFormFunc={register}
									name='cost'
									placeholder='Costo'
									className='inputCosts'
								/>

								{errors.cost && (
									<p className='pError'>
										<MdErrorOutline className='error' />
										El costo es requerido
									</p>
								)}
								<p className='pAdd'>Horario</p>
								<GeneralInput
									dataType='text'
									hookFormFunc={register}
									name='schedule'
									placeholder='Horarios'
									className='inputSchedule'
								/>

								{errors.schedule && (
									<p className='pError'>
										<MdErrorOutline className='error' />
										El horario es requerido
									</p>
								)}
							</div>
							<div className='column2'>
								<div className='inputFileContainer'>
									<p className='pAdd'>Imagen que se visualizará en el inicio</p>
									<label className='labelFile'>
										<input
											type='file'
											className='inputFile'
											{...register("image1", { required: true })}
											onChange={handleImage1Change}
										/>
										{imagePreview1 && (
											<img
												src={imagePreview1}
												alt='Imagen preview'
												className='imageFile'
											/>
										)}
										<span>
											<IoCamera className='camIcon' />
										</span>
									</label>
									{errors.schedule && (
										<p className='pError'>
											<MdErrorOutline className='error' />
											La primera imagen es requerida
										</p>
									)}
									<p className='pAdd'>
										Imagen que se visualizará en el encabezado de la locación
									</p>
									<label className='labelFile'>
										<input
											type='file'
											className='inputFile'
											{...register("image2", { required: true })}
											onChange={handleImage2Change}
										/>
										{imagePreview2 && (
											<img
												src={imagePreview2}
												alt='Imagen preview'
												className='imageFile'
											/>
										)}
										<span>
											<IoCamera className='camIcon' />
										</span>
									</label>

									{errors.schedule && (
										<p className='pError'>
											<MdErrorOutline className='error' />
											La segunda imagen es requerida
										</p>
									)}
									<GeneralButton
										text='Añadir'
										type='submit'
										className='btnAdd'
									/>
								</div>
							</div>
						</form>
					</div>
				</>
			)}
		</>
	);
}

export default RegisteLocationsMain;
