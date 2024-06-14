import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUser } from "../context/UsersContext";
import { useForm } from "react-hook-form";
import GeneralZoomedImage from "../components/GeneralComponents/GeneralZoomedImage";
import SideBar from "../components/MainComponents/SideBar";
import "../scss/GetRequest.scss";

function GetRequest() {
	const [show, setShow] = useState(false);
	const location = useLocation();
	const navigate = useNavigate();
	const { acceptAccountReq, declineAccountReq } = useUser();
	const { register, handleSubmit } = useForm();

	const element = location?.state;

	const onSubmit = handleSubmit((data) => {
		const dataToSend = {
			reason: data.reason,
			id: element?.id,
		};
		declineAccountReq(dataToSend, element?.id);
		navigate("/getAccountRequests");
	});

	return (
		<div className='generalContainer'>
			<div className='sideBarGastos'>{<SideBar />}</div>
			<div className='requestContainer'>
				<h1 className='title-request'>Usuario a aceptar: </h1>
				<p>Nombre: {element?.name}</p>
				<p>Apellido Paterno: {element?.lastName}</p>
				<p>Apellido Materno: {element?.secondLastName}</p>
				<p>Correo Electronico: {element?.email}</p>
				<div className='gallery'>
					<GeneralZoomedImage
						src={element?.imageUser}
						alt={"imagenUsuario"}
						text={"Foto de perfil"}
					/>
					<GeneralZoomedImage
						src={element?.IDImageFront}
						alt={"imagenIDFrente"}
						text={"ID de frente"}
					/>
					<GeneralZoomedImage
						src={element?.IDImageBack}
						alt={"imagenIDReverso"}
						text={"ID de reverso"}
					/>
				</div>
				<div className='btn-request-container'>
					<label>
						<button
							className='btn-accept'
							onClick={() => {
								acceptAccountReq(element?.id);
								navigate("/getAccountRequests");
							}}
						>
							Aceptar Solicitud
						</button>
					</label>
					<label>
						<button className='btn-cancel' onClick={() => setShow(!show)}>
							Rechazar Solicitud
						</button>
					</label>
				</div>
				{show && (
					<div className='reason-container'>
						<form onSubmit={onSubmit}>
							<label>
								<textarea
									className='txtarea-reason'
									cols='30'
									rows='10'
									placeholder='¿Por qué no ha sido aceptada esta solicitud?'
									{...register("reason", { required: true })}
								></textarea>
							</label>
							<label>
								<input className='btn-submit' type='submit' value='Enviar' />
							</label>
						</form>
					</div>
				)}
			</div>
		</div>
	);
}

export default GetRequest;
