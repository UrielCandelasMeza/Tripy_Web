import { useForm } from "react-hook-form";
import { useUser } from "../context/UsersContext";

function SupportFormulary() {
	const { register, handleSubmit } = useForm();
	const { addTicket } = useUser();

	const onSubmit = handleSubmit((data) => {
		const formData = new FormData();
		formData.append("image", data.image[0]);
		const dataToSend = {
			email_usuario_reporte: data.email_usuario_reporte,
			descripcion: data.descripcion,
			image: formData.get("image"),
			tipo_ticket: data.tipo_ticket,
		};

		addTicket(dataToSend);
	});
	return (
		<div>
			<form onSubmit={onSubmit}>
				<label>
					<p>Ingrese su email para contactarlo</p>
					<input
						type='email'
						placeholder='Email'
						{...register("email_usuario_reporte", { required: true })}
					/>
				</label>
				<label>
					<p>Tipo de Problema</p>
					<select {...register("tipo_ticket", { required: true })}>
						<option>Seleccionar Opción</option>
						<option value='INCIDENT'>Reporte de interrupciones o fallas</option>
						<option value='SERVICE_REQUEST'>Solicitud de Servicio</option>
						<option value='QUERY'>Consulta de Politicas</option>
						<option value='INCIDENT'>Problemas Tecnicos especificos</option>
						<option value='COMPLAINT'>Reclamo o Queja</option>
					</select>
				</label>
				<label>
					<p>Ingrese una descripcion de su problema</p>
					<textarea {...register("descripcion", { required: true })}></textarea>
				</label>
				<label>
					<p>Adjunte una imagen</p>
					<input type='file' {...register("image", { required: true })} />
				</label>
				<label>
					<input type='submit' value='Enviar' />
				</label>
			</form>
		</div>
	);
}

export default SupportFormulary;
