import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import SideBar from "../components/MainComponents/SideBar";
import { CiEdit } from "react-icons/ci";
import { useAuth } from "../context/AuthContext";
import "../scss/Editarperfil.scss";

function Editarperfil() {
  const location = useLocation();
  const { user } = location.state;
  const { editAcount } = useAuth();
  const { setValue, register, handleSubmit } = useForm();
  useEffect(() => {
    setValue("userName", user.userName);
    setValue("email", user.email);
  }, []);
  const onSubmit = handleSubmit((data) => {
    const formData = new FormData();
    formData.append("image", data.image[0]);
    const dataToSend = {
      userName: data.userName,
      email: data.email,
      image: formData.get("image"),
      oldPassword: data.oldPassword,
      password: data.password,
      confirmPassword: data.confirmPassword,
      id: user.id,
    };
    editAcount(dataToSend);
  });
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
        <form onSubmit={onSubmit}>
          <div className="contentEditarperfil">
            <div className="userPorfileImg">
              <img className="imgperfil" src={user?.profileImg}></img>
            </div>
            <div>
              <input type="file" {...register("image", { required: true })} />
            </div>
            <input
              type="submit"
              value="Guardar cambios"
              className="rounded-buttonEditarperfil"
            />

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
                <p>Anterior contraseña</p>
                <input
                  type="password"
                  {...register("oldPassword", { required: true })}
                />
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
            <input
              type="hidden"
              {...register("id", { required: true })}
              value={user?.id}
            />

            {/*<p className="deleteaccountEditarperfil">Eliminar cuenta</p>*/}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Editarperfil;
