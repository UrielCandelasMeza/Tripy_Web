import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../scss/ChangeEmail.scss";

import EmailImage from "../assets/email.png";
import VectorImage from "../assets/Vector.png";

function ChangeEmail() {
	const navigate = useNavigate();
	const { register, handleSubmit } = useForm();
	const { changeEmailFunc, provUser } = useAuth();

	const onSubmit = handleSubmit((data) => {
		changeEmailFunc(data, provUser?.id);
		navigate("/verify");
	});

	return (
		<div className='containerOTP2'>
			<p className='title'>Cambiar correo</p>

			<img className='top_img' src={EmailImage} alt='' />
			<form onSubmit={onSubmit}>
				<label>
					<p className='text_intro2'>Introduce el nuevo correo:</p>
					<input
						type='email'
						{...register("email", { required: true })}
						placeholder='Email'
						className='input_OTP2'
					/>
				</label>
				<label className='btn_verify'>
					<input className='btnVerify' type='submit' value={"Continuar"} />
				</label>
			</form>
			<img className='bottom_img' src={VectorImage} alt='' />
		</div>
	);
}

export default ChangeEmail;
