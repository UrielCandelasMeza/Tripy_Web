import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UsersContext";
function ProgrammerTickets() {
	const { user } = useAuth();
	const { getProgrammerTickets, tickets } = useUser();
	const navigate = useNavigate();

	useEffect(() => {
		getProgrammerTickets(user.id);
	}, []);

	return (
		<>
			{tickets?.map((ticket, i) => (
				<ul
					key={i}
					className='ulContainer'
					onClick={() => navigate(`/updateProgTicket`, { state: { ticket } })}
				>
					<li>Email: {ticket.email_usuario_reporte}</li>
					<li>Descripcion: {ticket.descripcion}</li>
					<li>Prioridad: {ticket.prioridad}</li>
					<li>Tipo: {ticket.tipo_ticket}</li>
					<li>Estado: {ticket.estatus}</li>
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

export default ProgrammerTickets;
