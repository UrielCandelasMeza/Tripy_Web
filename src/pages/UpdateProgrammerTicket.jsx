import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useUser } from "../context/UsersContext";
function UpdateProgrammerTicket() {
	const location = useLocation();
	const { ticket } = location.state;
	const { getProgrammers, changeStatus } = useUser();
	const { handleSubmit, register } = useForm();

	const [operation, setOperation] = useState("");

	const handleRadioChange = (e) => {
		setOperation(e.target.value);
	};

	const handleStatusSend = handleSubmit((data) => {
		const { estatus } = data;
		changeStatus({ id: ticket.id, status: estatus });
	});

	useEffect(() => {
		getProgrammers();
	}, []);
	return (
		<>
			<h1>Update Ticket</h1>
			<div>
				<p>Email: {ticket.email_usuario_reporte}</p>
				<p>Descripcion: {ticket.descripcion}</p>
				<p>Prioridad: {ticket.prioridad}</p>
				<p>Tipo: {ticket.tipo_ticket}</p>
				<p>Estatus: {ticket.estatus}</p>
				<p>
					Fecha:{" "}
					{new Date(ticket.createdAt).toLocaleDateString("es-MX", {
						year: "numeric",
						month: "long",
						day: "numeric",
						hour: "2-digit",
						minute: "2-digit",
						second: "2-digit",
					})}
				</p>
				<img src={ticket.image} alt='image' width={300} />
				<div>
					<label>
						<input
							type='radio'
							name='operation'
							value='estatus'
							onChange={handleRadioChange}
						/>
						Cambiar Estatus
					</label>
				</div>
				{operation === "estatus" && (
					<>
						<h1>Estatus</h1>
						<form onSubmit={handleStatusSend}>
							<select {...register("estatus", { required: true })}>
								<option>Seleccionar</option>
								<option value='IN_PROGRESS'>En progreso</option>
								<option value='PENDING'>Pendiente</option>
								<option value='RESOLVED'>Resuelto</option>
								<option value='CLOSED'>Cerrado</option>
							</select>
							<button type='submit'>Cambiar</button>
						</form>
					</>
				)}
			</div>
		</>
	);
}

export default UpdateProgrammerTicket;
