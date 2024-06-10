import { useEffect } from "react";
import { useUser } from "../context/UsersContext";
function UpdateWall() {
	const { updates, getAllUpdates } = useUser();
	useEffect(() => {
		getAllUpdates();
	}, []);
	return (
		<div>
			<h1>Muro de Actualizaciones</h1>
			{updates.map((update) => (
				<div key={update.id}>
					<h2>{update.number}</h2>
					<h3>{update.name}</h3>
					<p>{update.description}</p>
					<h4>Tickets:</h4>
					<ul>
						{update.tickets.map((ticket, i) => (
							<section key={i}>
								<li>Descripcion: {ticket.descripcion}</li>
								<li>Tipo de Ticket: {ticket.tipo_ticket}</li>
							</section>
						))}
					</ul>
				</div>
			))}
		</div>
	);
}

export default UpdateWall;
