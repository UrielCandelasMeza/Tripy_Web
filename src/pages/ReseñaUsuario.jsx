import React from "react";
import SideBar from "../components/MainComponents/SideBar";
import "../scss/ReseñaUsuario.scss";
import { MdOutlineRateReview } from "react-icons/md";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { useUser } from "../context/UsersContext";

function ReseñaUsuario() {
  const navigate = useNavigate();

  const { user } = useAuth();
  const { registerNewCommentary } = useUser();
  const location = useLocation();
  const id = location.state;

  const [rating, setRating] = useState(0);
  const [comentary, setComentary] = useState("");

  const handleStarPress = (selectedRating) => {
    setRating(selectedRating);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        commentary_text: comentary,
        rate: parseInt(rating),
        id_userComent: user.id,
        id_userComented: id,
      };
      const res = await registerNewCommentary(data);
      navigate(-1);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="generalContainerUserReview">
        <div className="sideBarUserReview">
          <SideBar />
        </div>
        <div className="divContentUserReview">
          <div className="divTitleUserReview">
            <MdOutlineRateReview className="iconUserReview" />
            <h1>Comparte tu experiencia</h1>
          </div>
          <div className="divFormUserReview">
            <form onSubmit={handleSubmit}>
              <p>¿Cómo fue tu experiencia con este usuario?</p>
              <textarea
                placeholder="Describe tu experiencia con este usuario"
                className="textAreaUserReview"
                onChange={(e) => setComentary(e.target.value)}
              ></textarea>
              <p className="pCalificationUserReview">Calificación</p>
              <div className="divCalificationUserReview">
                <p className="clasificacion">
                  <input
                    id="radio1"
                    type="radio"
                    name="estrellas"
                    value="5"
                    onClick={(e) => handleStarPress(e.target.value)}
                  />
                  <label htmlFor="radio1">★</label>
                  <input
                    id="radio2"
                    type="radio"
                    name="estrellas"
                    value="4"
                    onClick={(e) => handleStarPress(e.target.value)}
                  />
                  <label htmlFor="radio2">★</label>
                  <input
                    id="radio3"
                    type="radio"
                    name="estrellas"
                    value="3"
                    onClick={(e) => handleStarPress(e.target.value)}
                  />
                  <label htmlFor="radio3">★</label>
                  <input
                    id="radio4"
                    type="radio"
                    name="estrellas"
                    value="2"
                    onClick={(e) => handleStarPress(e.target.value)}
                  />
                  <label htmlFor="radio4">★</label>
                  <input
                    id="radio5"
                    type="radio"
                    name="estrellas"
                    value="1"
                    onClick={(e) => handleStarPress(e.target.value)}
                  />
                  <label htmlFor="radio5">★</label>
                </p>
              </div>
              <button type="submit" className="btnSendUserReview">
                Enviar reseña
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default ReseñaUsuario;
