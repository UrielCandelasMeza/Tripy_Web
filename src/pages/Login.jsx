import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import GeneralButton from "../components/GeneralComponents/GeneralButton";
import GeneralInput from "../components/GeneralComponents/GeneralInput";
import "../scss/Login.scss";

import Logo from "../assets/logo_tripy.svg";
import LogoGoogle from "../assets/Logo_Google.svg";

function LoginPage() {
	const navigate = useNavigate();

	const [loading, setLoading] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();

	const {
		signin,
		errors: loginErrors,
		isOnProcessing,
		googleAuthFunc,
		isAuthenticated,
	} = useAuth();
	const onSubmit = handleSubmit(async (data) => {
		try {
			setLoading(true);
			await signin(data);
			navigate("/main");
			setLoading(false);
		} catch (error) {
			setLoading(false);
		}
	});
	useEffect(() => {
		if (isAuthenticated) {
			navigate("/main");
		}
	}, [isAuthenticated]);

	useEffect(() => {
		if (isOnProcessing) {
			navigate("/verify");
		}
	}, [isOnProcessing]);
	const googleAuth = async () => {
		try {
			setLoading(true);
			await googleAuthFunc();
			setLoading(false);
		} catch (error) {
			setLoading(false);
		}
	};

	return (
		<div className='container'>
			<div className='divMensaje'>
				<h1 style={{ color: "white" }}>¡Bienvenido a Tripy!</h1>
				<Link to={"/"} style={{ textDecoration: "none" }}>
					<img src={Logo} />
				</Link>
			</div>
			<div className='divLogin'>
				<div className='divLogin2'>
					{loginErrors.map((error, i) => (
						<div key={i}>{error}</div>
					))}

					<h1>Iniciar Sesión</h1>
					<p>Ingresa tus datos para continuar</p>

					<form onSubmit={onSubmit}>
						<GeneralInput
							dataType='email'
							hookFormFunc={register}
							name='email'
							placeholder='Correo Electrónico'
							className='inputPassword'
							className='inputPassword'
						/>
						{errors.email && <p className='pErrors'>El email es requerido</p>}
						<GeneralInput
							dataType='password'
							hookFormFunc={register}
							name='password'
							placeholder='Contraseña'
							className='inputPassword'
						/>
						{errors.password && (
							<p className='pErrors'>La contraseña es requerida</p>
						)}

						<GeneralButton
							type='submit'
							text='Continuar'
							className={loading ? "btnLoginLoading" : "btnLogin"}
							disabled={loading}
						/>
					</form>
					<div className='divGoogle'>
						<button className='google_btn' onClick={googleAuth}>
							<img src={LogoGoogle} alt='Google Logo' />
							Iniciar sesión con Google
						</button>
					</div>
					<p className='no_account'>¿No tienes una cuenta? </p>
					<Link to='/register'>
						<button className='signup_btn'>Crear una cuenta</button>
					</Link>
				</div>
			</div>
		</div>
	);
}

export default LoginPage;
