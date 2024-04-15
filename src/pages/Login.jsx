import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import GeneralButton from "../components/GeneralComponents/GeneralButton";
import GeneralInput from "../components/GeneralComponents/GeneralInput";
import "../scss/Login.scss";
import { useEffect } from "react";

function LoginPage() {
  const navigate = useNavigate();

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
      await signin(data);
      navigate("/main");
    } catch (error) {}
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
      const res = await googleAuthFunc();
    } catch (error) {}
  };

  return (
    <div className="container">
      <div className="divMensaje">
        <h1>¡Bienvenido a Tripy!</h1>
        <Link to={'/'} style={{ textDecoration: 'none' }}><img src="../../public/logo_tripy.svg"/></Link>
      </div>
      <div className="divLogin">
        <div className="divLogin2">
          {loginErrors.map((error, i) => (
            <div key={i}>{error}</div>
          ))}

          <h1>Iniciar Sesión</h1>
          <p>Ingresa tus datos para continuar</p>

          <form onSubmit={onSubmit}>
            <GeneralInput
              dataType="email"
              hookFormFunc={register}
              name="email"
              placeholder="Correo Electrónico"
            />
            {errors.email && <p>El email es requerido</p>}
            <GeneralInput
              dataType="password"
              hookFormFunc={register}
              name="password"
              placeholder="Contraseña"
              className="inputPassword"
            />
            {errors.password && <p>La contraseña es requerida</p>}

            <GeneralButton type="submit" text="Continuar" 
              className="login_btn"/>
          </form>
          <div className="divGoogle">
            <button className="google_btn" onClick={googleAuth}><img src="../../public/Logo_Google.svg"/>Iniciar sesión con Google</button>
          </div>
          <p className="no_account">
            ¿No tienes una cuenta?{" "}</p>
            <Link to="/register"><button className="signup_btn">Crear una cuenta
              </button></Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
