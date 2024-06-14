import { useEffect, useState } from "react";
import Select from "react-select";
import { useUser } from "../context/UsersContext";

const CustomOption = (props) => {
	return (
		<div
			{...props.innerProps}
			style={{ padding: "10px", borderBottom: "1px solid #ccc" }}
		>
			<strong>{props.data.label}</strong>
			<p>{props.data.descripcion}</p>
			<p>{props.data.prioridad}</p>
			<p>{props.data.tipo_ticket}</p>
		</div>
	);
};

function CreateUpdate() {
	const { getTicketsClosed, tickets, createUpdate } = useUser();
	const [components, setComponents] = useState([]);
	const [counter, setCounter] = useState(0);
	const [selectedOptions, setSelectedOptions] = useState({});
	const [nombreActualizacion, setNombreActualizacion] = useState("");
	const [numeroActualizacion, setNumeroActualizacion] = useState("");
	const [descripcionActualizacion, setDescripcionActualizacion] = useState("");

	useEffect(() => {
		getTicketsClosed();
	}, []);

	const addComponent = () => {
		if (tickets.length > counter) {
			setCounter(counter + 1);
			setComponents([...components, counter]);
		}
	};

	const deleteComponent = () => {
		if (counter > 0) {
			const newComponents = components.slice(0, -1);
			const newSelectedOptions = { ...selectedOptions };
			delete newSelectedOptions[counter - 1];
			setCounter(counter - 1);
			setComponents(newComponents);
			setSelectedOptions(newSelectedOptions);
		}
	};

	const handleSelectChange = (selectedOption, index) => {
		const newSelectedOptions = { ...selectedOptions, [index]: selectedOption };
		setSelectedOptions(newSelectedOptions);
	};

	const handleSendUpdate = () => {
		const newSelectedIds = Object.values(selectedOptions).map(
			(opt) => opt.value,
		);

		const data = {
			name: nombreActualizacion,
			number: numeroActualizacion,
			description: descripcionActualizacion,
			tickets: newSelectedIds,
		};
		//
		createUpdate(data);
	};

	const customStyles = {
		option: (provided) => ({
			...provided,
			padding: 20,
		}),
		singleValue: (provided) => ({
			...provided,
			display: "flex",
			flexDirection: "column",
		}),
	};

	const getFilteredOptions = (index) => {
		const selectedIds = Object.values(selectedOptions).map((opt) => opt.value);
		return tickets
			.filter(
				(ticket) =>
					!selectedIds.includes(ticket.id) ||
					selectedOptions[index]?.value === ticket.id,
			)
			.map((ticket) => ({
				value: ticket.id,
				label: ticket.email_usuario_reporte,
				descripcion: ticket.descripcion,
				prioridad: ticket.prioridad,
				tipo_ticket: ticket.tipo_ticket,
			}));
	};

	return (
		<div>
			<button onClick={addComponent}>Añadir Ticket</button>
			<button onClick={deleteComponent}>Eliminar Ticket</button>
			<button onClick={handleSendUpdate}>Enviar</button>
			<div>
				<label>
					<p>Nombre de la Actualización</p>
					<input
						type='text'
						value={nombreActualizacion}
						onChange={(e) => setNombreActualizacion(e.target.value)}
					/>
				</label>
				<label>
					<p>Número de la Actualización</p>
					<input
						type='text'
						value={numeroActualizacion}
						onChange={(e) => setNumeroActualizacion(e.target.value)}
					/>
				</label>
				<label>
					<p>Descripción de la Actualización</p>
					<textarea
						value={descripcionActualizacion}
						onChange={(e) => setDescripcionActualizacion(e.target.value)}
					></textarea>
				</label>
			</div>
			<div>
				<p>Tickets añadidos a la actualización</p>
				{components.map((component, i) => (
					<Select
						key={i}
						options={getFilteredOptions(i)}
						components={{ Option: CustomOption }}
						styles={customStyles}
						placeholder='Selecciona un ticket'
						onChange={(selectedOption) => handleSelectChange(selectedOption, i)}
						value={selectedOptions[i] || null}
					/>
				))}
			</div>
		</div>
	);
}

export default CreateUpdate;
