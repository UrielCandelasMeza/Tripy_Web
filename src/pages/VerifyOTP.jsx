import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import GeneralInput from "../components/GeneralComponents/GeneralInput";
import GeneralButton from "../components/GeneralComponents/GeneralButton";
import "../scss/VerifyOTP.scss";
function VerifyOTP() {
  const navigate = useNavigate();
  const { verifyOTPFunc, resendOTPFunc, isAuthenticated, provUser } = useAuth();

  const { register, handleSubmit } = useForm();

  const onSubmit = handleSubmit(async (data) => {
    try {
      const res = await verifyOTPFunc(data);
      navigate("/verifyID");
    } catch (error) { }
  });
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/main");
    }
  }, [isAuthenticated]);
  return (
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
    </div>
  );
}

export default VerifyOTP;
