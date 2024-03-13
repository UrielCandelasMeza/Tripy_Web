import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import GeneralInput from "../components/GeneralComponents/GeneralInput";
import GeneralButton from "../components/GeneralComponents/GeneralButton";

function VerifyOTP() {
  const navigate = useNavigate();
  const { verifyOTPFunc } = useAuth();

  const { register, handleSubmit } = useForm();

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);
    try {
      const res = await verifyOTPFunc(data);
      if (res == "OK" || res == 200) {
        navigate("/main");
      }
    } catch (error) {}
  });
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
          <GeneralButton text={"Verificar"} type={"submit"} />
        </label>
      </form>
    </div>
  );
}

export default VerifyOTP;
