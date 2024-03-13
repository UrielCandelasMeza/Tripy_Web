import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import SideBar from "../components/MainComponents/SideBar";
import { CiEdit } from "react-icons/ci";
import "../scss/Editarperfil.scss";

function Editarperfil() {
  const location = useLocation();
  const { user } = location.state;
  const { setValue, register, handleSubmit } = useForm();
  useEffect(() => {
    setValue("userName", user.userName);
    setValue("email", user.email);
  }, []);
  return (
    <div className="generalContainerEditarperfil">
      <div className="sideBarEditarperfil">
        <SideBar userName="Janik" />
      </div>
      <div className="divContentEditarperfil">
        <p className="titleEditarperfil">
          <CiEdit className="iconEditarperfil" />
          Editar perfil
        </p>

        <div className="contentEditarperfil">
          <div className="userPorfileImg">
            <img className="imgperfil" src={user?.profileImg}></img>
          </div>
          <button className="rounded-buttonEditarperfil">
            Guardar cambios
          </button>

          <div className="formEditarperfil">
            <div className="usuarioEditarperfil">
              <p>Nombre de usuario</p>
              <input
                type="text"
                {...register("userName", { required: true })}
              />
            </div>

            <div className="correoEditarperfil">
              <p>Correo electrónico</p>
              <input type="text" {...register("email", { required: true })} />
            </div>

            <div className="newpasswordEditarperfil">
              <p>Nueva contraseña</p>
              <input
                type="password"
                {...register("password", { required: true })}
              />
            </div>

            <div className="confnewpasswordEditarperfil">
              <p>Confirmar nueva contraseña</p>
              <input
                type="password"
                {...register("confirmPassword", { required: true })}
              />
            </div>
          </div>

          {/*<p className="deleteaccountEditarperfil">Eliminar cuenta</p>*/}
        </div>
      </div>
    </div>
  );
}

export default Editarperfil;
