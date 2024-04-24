import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import GeneralInput from "../components/GeneralComponents/GeneralInput";
import GeneralButton from "../components/GeneralComponents/GeneralButton";

import "../scss/Register.scss";

function RegisterPage() {
	const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm();

  const {
    signup,
    errors: registerErrors,
    isOnProcessing,
    googleAuthFunc,
    isAuthenticated,
  } = useAuth();
  const navigate = useNavigate();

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

  const onSubmit = handleSubmit(async (values) => {
    signup(values);
  });
  return (
    <div>
      <div className="container">
        <div className="divMensaje">
          <h1 style={{ color: 'white' }}>¡Bienvenido a Tripy!</h1>
          <Link to={'/'} style={{ textDecoration: 'none' }}><img src="../../public/logo_tripy.svg"/></Link>
        </div>
        <div className="divRegister">
          <div className="divRegister2">
            {registerErrors.map((error, i) => (
              <div key={i}>{error}</div>
            ))}
            <h1>Crea tu cuenta</h1>
            <form onSubmit={onSubmit}>
              <div className="divForm">
                <div className="input-group">
                  <div className="half-width2Nom">
                    <p>Nombres(s)</p>
                  </div>
                  <div className="half-width2">
                    <GeneralInput
                      dataType="text"
                      hookFormFunc={register}
                      name="name"
                      className="inputName"
                    />
                  </div>
                </div>

                <div className="input-group">
                  <div className="half-width">
                    <p>Apellido Paterno</p>
                    <GeneralInput
                      dataType="text"
                      hookFormFunc={register}
                      name="lastName"
                      className="inputApp"
                    />
                  </div>
                  <div className="half-width" id="half-widthApp">
                    <p>Apellido Materno</p>
                    <GeneralInput
                      dataType="text"
                      hookFormFunc={register}
                      name="secondLastName"
                      className="inputApm"
                    />
                  </div>
                </div>

                <div className="input-group">
                  <div className="half-width2Nom">
                    <p>Nombre de usuario</p>
                  </div>
                  <div className="half-width2">
                    <GeneralInput
                      dataType="text"
                      hookFormFunc={register}
                      name="userName"
                      className="inputUsuario"
                    />

                    {errors.name && <p>El nombre de usuario es requerido</p>}
                  </div>

                  <div className="half-width2Nom">
                    <p>Correo Electrónico</p>
                  </div>
                  <div className="half-width2">
                    <GeneralInput
                      dataType="email"
                      hookFormFunc={register}
                      name="email"
                      className="inputEmail"
                    />

                    {errors.email && <p>El email es requerido</p>}
                  </div>

                  <div className="half-width2Nom">
                    <p>Contraseña</p>
                  </div>
                  <div className="half-width2">
                    <GeneralInput
                      dataType="password"
                      hookFormFunc={register}
                      name="password"
                      className="inputPassword"
                    />

                    {errors.password && <p>La contraseña es requerida</p>}
                  </div>

                  <div className="half-width2Nom">
                    <p>Verificar contraseña</p>
                  </div>
                  <div className="half-width2">
                    <GeneralInput
                      dataType="password"
                      hookFormFunc={register}
                      name="confirmPassword"
                      className="inputPassword"
                    />
                  </div>

                  {errors.confirmPassword && (
                    <p>La confirmacion de la contraseña es requerida</p>
                  )}
                </div>
                <div className="btn_container">
                  <GeneralButton
                    text="Registrarse"
                    type="submit"
                    className="singup_btn2"
                  />
                </div>
              </div>
            </form>
            <div className="divGoogle2">
              <button className="google_btn2" onClick={googleAuth}><img src="../../public/Logo_Google.svg"/>Iniciar sesión con Google</button>
            </div>
            <div className="btn_container">
            <p>
              ¿Ya tienes una cuenta? </p><Link to="/login"><button className="login_btn2">Iniciar sesión
              </button></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

}

export default RegisterPage;
