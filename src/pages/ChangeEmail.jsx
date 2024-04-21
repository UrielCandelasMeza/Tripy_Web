import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import GeneralButton from "../components/GeneralComponents/GeneralButton";
import "../scss/ChangeEmail.scss";

function ChangeEmail() {
	// const location = useLocation();
	const navigate = useNavigate();
	const { register, handleSubmit } = useForm();
	const { changeEmailFunc, provUser } = useAuth();
	const onSubmit = handleSubmit((data) => {
		changeEmailFunc(data, provUser?.id);
		navigate("/verify");
	});
	return (
		<div className="containerOTP2">
			<p className="title">Cambiar correo</p>

			<img  className="top_img" src="../../public/email.png" alt="" srcset="" />
			<form onSubmit={onSubmit}>
				<label>
					<p className="text_intro2">Introduce el nuevo correo:</p>
					<input
						type='email'
						{...register("email", { required: true })}
						placeholder='Email'
						className="input_OTP2"
					/>
				</label>
				<label className="btn_verify">
					<input className="btnVerify" type='submit' value={"Continuar"} />
				</label>
			</form>
			<img className="bottom_img" src="../../public/Vector.png" alt="" srcset="" />
		</div>
	);
}

export default ChangeEmail;
/*
<div className="containerOTP">
<p className="title">Verificar</p>
<img src="../../public/OTP_img.svg" alt="" srcset="" />
<form onSubmit={onSubmit}>
  <label>
	<p className="text_intro">Introduce el código de verificación que te ha sido enviado a:</p>
	<p className="example">ejemplo@gmail.com</p>
	<p className="changeEmail">
	<Link to={"/changeEmail"} style={{ textDecoration: 'none', color: '#8F959E' }}>Cambiar dirección de correo electónico</Link>
	</p>
	<div className="input_container">
	<GeneralInput
	  className="input_OTP"
	  dataType={"number"}
	  placeholder="OTP"
	  name="otp"
	  hookFormFunc={register}
	/>
	</div>
  </label>
  <label>
	<p className="resend">
	  <a onClick={() => resendOTPFunc(provUser?.email)}>
		¿No lo recibiste?<br/>
		Enviar de nuevo código de verificación
	  </a>
	</p>
  </label>
  <label className="btn_verify">
	<GeneralButton text={"Verificar"} type={"submit"} />
  </label>
</form>
<img className="bottom_img" src="../../public/Vector.png" alt="" srcset="" />
</div>*/