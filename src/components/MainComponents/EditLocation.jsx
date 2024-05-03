import { useEffect } from "react";
import GeneralInput from "../GeneralComponents/GeneralInput";
import GeneralButton from "../GeneralComponents/GeneralButton";
import { useForm } from "react-hook-form";
import { useLocations } from "../../context/LocationsContext";
import { useNavigate, useParams } from "react-router-dom";
import { RiArrowGoBackFill } from "react-icons/ri";
import { MdErrorOutline } from "react-icons/md";
import "../../scss/EditLocation.scss";

function EditLocation() {
	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
	} = useForm();

	const navigate = useNavigate();
	const { id } = useParams();

	const {
		editSomeLocation,
		getSomeLocation,
		errors: locationAdminErrors,
	} = useLocations();

	const onSubmit = handleSubmit(async (values) => {
		editSomeLocation(values, id);
		navigate("/main");
	});

	useEffect(() => {
		async function loadLocation() {
			if (id) {
				const loc = await getSomeLocation(id);
				setValue("location_name", loc.location_name);
				setValue("location", loc.location);
				setValue("description", loc.description);
				setValue("cost", loc.cost);
				setValue("schedule", loc.schedule);
			}
		}
		loadLocation();
	}, []);
	return (
		<>
			{locationAdminErrors.map((error, i) => (
				<div key={i}>{error}</div>
			))}
			<div className="titleAddcontainer">
				<div className="titleAddsubcontainer">
				<h1 className="titleAdd">Editar la locacion:</h1>
				<p>{id}</p>
				</div>
				<GeneralButton
				text={<RiArrowGoBackFill />}
				className="backButton"
				onClickHandler={() => navigate(-1)} />
			</div>
			<form onSubmit={onSubmit}>
				<p className="pAdd">Nombre de la locación</p>
				<GeneralInput
					placeholder='Nombre de la locacion'
					dataType='text'
					hookFormFunc={register}
					name='location_name'
					className='inputNameLocation'
				/>

				{errors.location_name && <p className="pError"><MdErrorOutline className="error" />El nombre de la locacion es requerido</p>}
				<p className="pAdd">Dirección</p>
				<GeneralInput
					placeholder='Locacion'
					dataType='text'
					hookFormFunc={register}
					name='location'
					className='inputLocation'
				/>

				{errors.location && <p className="pError"><MdErrorOutline className="error" />La ubicacion es requerida es requerido</p>}
				<p className="pAdd">Descripción</p>
				<GeneralInput
					dataType='text'
					hookFormFunc={register}
					name='description'
					placeholder='Descripcion'
					className='inputDescription'
				/>

				{errors.description && <p className="pError"><MdErrorOutline className="error" />La descripcion es requerida</p>}
				<p className="pAdd">Costo</p>
				<GeneralInput
					dataType='text'
					hookFormFunc={register}
					name='cost'
					placeholder='Costo'
					className="inputCosts"
				/>

				{errors.cost && <p className="pError"><MdErrorOutline className="error" />El costo es requerido</p>}
				<p className="pAdd">Horario</p>
				<GeneralInput
					dataType='text'
					hookFormFunc={register}
					name='schedule'
					placeholder='Horarios'
					className="inputSchedule"
				/>

				{errors.schedule && <p className="pError"><MdErrorOutline className="error" />El horario es requerido</p>}

				<GeneralButton text='Editar Datos' type='submit' className="btnAdd2" />
			</form>
		</>
	);
}

export default EditLocation;
