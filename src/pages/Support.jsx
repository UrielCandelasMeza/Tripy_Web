import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { IoSearchOutline } from "react-icons/io5";
import "../scss/Support.scss";

function Support() {
	const [currentPage, setCurrentPage] = useState("default");
	const [searchValue, setSearchValue] = useState("");

	const navigate = useNavigate();

	const renderContent = () => {
		switch (currentPage) {
			case "startUsingTripy":
				return <StartUsingTripy />;
			case "createTrip":
				return <CreateTrip />;
			case "addExpense":
				return <AddExpense />;
			case "editProfile":
				return <EditProfile />;
			case "startChat":
				return <StartChat />;
			case "form":
				return <SupportForm />;
			default:
				return <DefaultContent setCurrentPage={setCurrentPage} />;
		}
	};

	const searchValues = [
		"Empezar a usar Tripy",
		"Crear un viaje",
		"Agregar gasto a un viaje",
		"Editar perfil",
		"Empezar un chat",
		"Formulario de soporte",
	];

	const handleChange = (e) => {
		for (let i = 0; i < searchValues.length; i++) {
			if (
				searchValues[i].toLowerCase().includes(e.target.value.toLowerCase())
			) {
				setSearchValue(searchValues[i]);
				console.log(searchValue);
				return;
			} else if (e.target.value === "") {
				setSearchValue("");
			} else {
				setSearchValue("");
			}
		}
	};

	useEffect(() => {
		if (searchValue == "") {
			setCurrentPage("default");
		} else if (searchValue === "Empezar a usar Tripy") {
			setCurrentPage("startUsingTripy");
		} else if (searchValue === "Crear un viaje") {
			setCurrentPage("createTrip");
		} else if (searchValue === "Agregar gasto a un viaje") {
			setCurrentPage("addExpense");
		} else if (searchValue === "Editar perfil") {
			setCurrentPage("editProfile");
		} else if (searchValue === "Empezar un chat") {
			setCurrentPage("startChat");
		} else if (searchValue === "Formulario de soporte") {
			setCurrentPage("form");
		}
	}, [searchValue]);

	return (
		<>
			<div className='generalContainerSupport'>
				<div className='divNavBarAboutUs'>
					<Navbar />
				</div>
				<div className='divAllContentSupport'>
					<div className='divSideBarSupport'>
						<h1 onClick={() => setCurrentPage("default")}>
							Todos los artículos
						</h1>
						<div
							className='divArtSupport1'
							onClick={() => setCurrentPage("startUsingTripy")}
						>
							Empezar a usar Tripy
						</div>
						<div
							className='divArtSupport'
							onClick={() => setCurrentPage("createTrip")}
						>
							Crear un viaje
						</div>
						<div
							className='divArtSupport'
							onClick={() => setCurrentPage("addExpense")}
						>
							Agregar gasto a un viaje
						</div>
						<div
							className='divArtSupport'
							onClick={() => setCurrentPage("editProfile")}
						>
							Editar perfil
						</div>
						<div
							className='divArtSupport'
							onClick={() => setCurrentPage("startChat")}
						>
							Empezar un chat con otro usuario
						</div>
						<div
							className='divArtSupport'
							onClick={() => setCurrentPage("form")}
						>
							Formulario de Soporte
						</div>
					</div>
					<div className='divContentSupport'>
						<div className='divHeaderSupport'>
							<div className='divOtherOption'>
								<p>
									Tienes otro problema? Contactanos por medio de nuestro
									Formulario:
								</p>
								<p
									onClick={() => navigate("/supportForm")}
									className='linkTicket'
								>
									Formulario de Soporte
								</p>
							</div>
							<p>Soporte</p>
							<h1>¿En qué podemos ayudarte?</h1>
							<div className='divSearchInputSupport'>
								<IoSearchOutline className='iconSearchSupport' />
								<input
									className='searchInputSupport'
									placeholder='Buscar artículos de ayuda'
									onChange={handleChange}
								/>
							</div>
						</div>
						<div className='divContentSupport'>{renderContent()}</div>
					</div>
				</div>
			</div>
		</>
	);
}

const StartUsingTripy = () => (
	<div>
		<h1>Empezar a usar Tripy</h1>
		<p>Contenido sobre cómo empezar a usar Tripy...</p>
	</div>
);

const CreateTrip = () => (
	<div>
		<h1>Crear un viaje</h1>
		<p>Contenido sobre cómo crear un viaje...</p>
	</div>
);

const AddExpense = () => (
	<div>
		<h1>Agregar gasto a un viaje</h1>
		<p>Contenido sobre cómo agregar gasto a un viaje...</p>
	</div>
);

const EditProfile = () => (
	<div>
		<h1>Editar perfil</h1>
		<p>Contenido sobre cómo editar el perfil...</p>
	</div>
);

const StartChat = () => (
	<div>
		<h1>Empezar un chat con otro usuario</h1>
		<p>Contenido sobre cómo empezar un chat con otro usuario...</p>
	</div>
);

const SupportForm = () => (
	<>
		<h1>Formulario de Soporte</h1>
		<Link to='/supportForm'>Formulario de Soporte</Link>
	</>
);

const DefaultContent = ({ setCurrentPage }) => (
	<div className='divDefaultContent'>
		<h1>Artículos populares</h1>
		<div className='divContentArtsSupport'>
			<div
				className='divContentArtSupport'
				onClick={() => setCurrentPage("startUsingTripy")}
			>
				<p>Empezar a usar Tripy</p>
			</div>
			<div
				className='divContentArtSupport'
				onClick={() => setCurrentPage("createTrip")}
			>
				<p>Crear un viaje</p>
			</div>
			<div
				className='divContentArtSupport'
				onClick={() => setCurrentPage("addExpense")}
			>
				<p>Agregar gasto a un viaje</p>
			</div>
		</div>
	</div>
);

export default Support;
