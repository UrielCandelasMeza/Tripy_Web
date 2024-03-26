import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import GeneralInput from "../components/GeneralComponents/GeneralInput";
import GeneralButton from "../components/GeneralComponents/GeneralButton";

function VerifyOTP() {
  const navigate = useNavigate();
  const { verifyOTPFunc, resendOTPFunc, isAuthenticated, provUser } = useAuth();

  const { register, handleSubmit } = useForm();

  const onSubmit = handleSubmit(async (data) => {
    try {
      const res = await verifyOTPFunc(data);
      navigate("/verifyID");
    } catch (error) {}
  });
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/main");
    }
  }, [isAuthenticated]);
  return (
    <div>
      <form onSubmit={onSubmit}>
        <label>
          <p>Ingrese el otp que se le ha enviado por correo</p>
          <GeneralInput
            dataType={"number"}
            placeholder="OTP"
            name="otp"
            hookFormFunc={register}
          />
        </label>
        <label>
          <p>
            <Link to={"/changeEmail"}>Cambiar Email</Link>
          </p>
          <p>
            <a onClick={() => resendOTPFunc(provUser?.email)}>
              Volver a enviar OTP
            </a>
          </p>
        </label>
        <label>
          <GeneralButton text={"Verificar"} type={"submit"} />
        </label>
      </form>
    </div>
  );
}

export default VerifyOTP;
