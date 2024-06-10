import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UsersContext";
import "../scss/GetTicket.scss";
function GetTickets() {
	const { getTickets, tickets } = useUser();
	const navigate = useNavigate();
	useEffect(() => {
		getTickets();
	}, []);
	return (
		<>
			{tickets?.map((ticket, i) => (
				<ul
					key={i}
					className='ulContainer'
					onClick={() => navigate(`/updateTicket`, { state: { ticket } })}
				>
					<li>Email: {ticket.email_usuario_reporte}</li>
					<li>Descripcion: {ticket.descripcion}</li>
					<li>Prioridad: {ticket.prioridad}</li>
					<li>Tipo: {ticket.tipo_ticket}</li>
					<li>Estado: {ticket.estatus}</li>
					{ticket.emailProgramador != "" && (
						<li>Programador Asignado: {ticket.emailProgramador}</li>
					)}
					<li>
						Fecha:{" "}
						{new Date(ticket.createdAt).toLocaleDateString("es-MX", {
							year: "numeric",
							month: "long",
							day: "numeric",
							hour: "2-digit",
							minute: "2-digit",
							second: "2-digit",
						})}
					</li>
				</ul>
			))}
		</>
	);
}

export default GetTickets;
