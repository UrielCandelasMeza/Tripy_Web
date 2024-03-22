import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

function ChangeEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const { changeEmailFunc, provUser } = useAuth();
  const onSubmit = handleSubmit((data) => {
    changeEmailFunc(data, provUser?.id);
    navigate("/verify");
  });
  return (
    <div>
      <form onSubmit={onSubmit}>
        <label>
          <p>Ingrese el correo nuevo</p>
          <input
            type="email"
            {...register("email", { required: true })}
            placeholder="Email"
          />
        </label>
        <label>
          <input type="submit" value={"Submit"} />
        </label>
      </form>
    </div>
  );
}

export default ChangeEmail;
