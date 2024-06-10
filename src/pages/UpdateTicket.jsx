import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useUser } from "../context/UsersContext";
function UpdateTicket() {
	const location = useLocation();
	const { ticket } = location.state;
	const { getProgrammers, programmers, changePriority, addTicketProgrammer } =
		useUser();
	const { handleSubmit, register } = useForm();

	const [operation, setOperation] = useState("");

	const handleRadioChange = (e) => {
		setOperation(e.target.value);
	};

	const handlePrioritySend = handleSubmit((data) => {
		const { prioridad } = data;
		changePriority({ id: ticket.id, prioridad });
	});
	const handleProgrammerSend = handleSubmit((data) => {
		const { id_programmer } = data;
		addTicketProgrammer({ id_ticket: ticket.id, id_programmer });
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
							value='prioridad'
							onChange={handleRadioChange}
						/>
						Cambiar Prioridad
					</label>
					<label>
						<input
							type='radio'
							name='operation'
							value='programador'
							onChange={handleRadioChange}
						/>
						Asignar Programador
					</label>
				</div>

				{operation === "prioridad" && (
					<>
						<h1>Prioridad</h1>
						<form onSubmit={handlePrioritySend}>
							<select {...register("prioridad", { required: true })}>
								<option>Seleccionar</option>
								<option value='NONE'>Ninguna</option>
								<option value='LOW'>Baja</option>
								<option value='MIDDLE'>Media</option>
								<option value='HIGH'>Alta</option>
							</select>
							<button type='submit'>Cambiar</button>
						</form>
					</>
				)}
				{operation === "programador" && (
					<>
						<h1>Programador</h1>
						<form onSubmit={handleProgrammerSend}>
							<select {...register("id_programmer", { required: true })}>
								<option>Seleccionar</option>
								{programmers?.map((programmer, i) => (
									<option key={i} value={programmer.id_programador}>
										{programmer.email}
									</option>
								))}
							</select>
							<button type='submit'>Asignar</button>
						</form>
					</>
				)}
			</div>
		</>
	);
}

export default UpdateTicket;
