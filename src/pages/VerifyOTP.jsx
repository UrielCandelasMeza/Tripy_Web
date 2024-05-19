// TODO: Agregar Loading
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import GeneralInput from "../components/GeneralComponents/GeneralInput";
import GeneralButton from "../components/GeneralComponents/GeneralButton";
import LoadingPage from "../components/Loading/LoadingPage";
import "../scss/VerifyOTP.scss";
function VerifyOTP() {
	const navigate = useNavigate();
	const {
		verifyOTPFunc,
		resendOTPFunc,
		isAuthenticated,
		provUser,
		loading2,
		allowRedirect,
		setLoading2,
	} = useAuth();

	const { register, handleSubmit } = useForm();

	const onSubmit = handleSubmit(async (data) => {
		try {
			await verifyOTPFunc(data);
			setLoading2(false);
		} catch (error) {}
	});
	useEffect(() => {
		if (isAuthenticated) {
			navigate("/main");
		}
	}, [isAuthenticated]);
	useEffect(() => {
		if (allowRedirect) {
			navigate("/verifyID");
		}
	}, [allowRedirect]);
	return (
		<div className='containerOTP'>
			{loading2 ? (
				<div className='divLoading'>
					<LoadingPage />
				</div>
			) : (
				<>
					<p className='title'>Verificar</p>
					<img src='../../images/OTP_img.svg' alt='' srcSet='' />
					<form onSubmit={onSubmit}>
						<label>
							<p className='text_intro'>
								Introduce el código de verificación que te ha sido enviado a:
							</p>
							<p className='example'>{provUser?.email}</p>
							<p className='changeEmail'>
								<Link
									to={"/changeEmail"}
									style={{ textDecoration: "none", color: "#8F959E" }}
								>
									Cambiar dirección de correo electónico
								</Link>
							</p>
							<div className='input_container'>
								<GeneralInput
									className='input_OTP'
									dataType={"number"}
									placeholder='OTP'
									name='otp'
									hookFormFunc={register}
								/>
							</div>
						</label>
						<label>
							<p className='resend'>
								<a onClick={() => resendOTPFunc(provUser?.email)}>
									¿No lo recibiste?
									<br />
									Enviar de nuevo código de verificación
								</a>
							</p>
						</label>
						<label className='btn_verify'>
							<GeneralButton text={"Verificar"} type={"submit"} />
						</label>
					</form>
					<img
						className='bottom_img'
						src='../..images/Vector.png'
						alt=''
						srcSet=''
					/>
				</>
			)}
		</div>
	);
}

export default VerifyOTP;
