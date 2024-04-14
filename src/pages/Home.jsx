import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import "../scss/Landpage.scss";
import GeneralButton from "../components/GeneralComponents/GeneralButton";
import HeaderLanding from "../components/LandingHeader";
import Navbar from "../components/Navbar";
function Home() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/main");
    }
  }, [isAuthenticated]);

  return (
    <>
      <main className="landpage">
        <Navbar />
        <div className="hero-container">
          <HeaderLanding />
          <img className="img1" src="../../public/img1.png" alt="" />
        </div>
        <div className="b-container">
          <p>Conoce nuestros beneficios</p>
          <div className="card-container">
            <div className="card">
              <h3>Económico</h3>
              <p>
                Viaja de manera económica y accesible de acuerdo con tus
                necesidades
              </p>
            </div>
            <div className="card">
              <h3>Confiable</h3>
              <p>
                Disfruta de viajes seguros y bien organizados con nuestra
                confiabilidad
              </p>
            </div>
            <div className="card">
              <h3>Ecológico</h3>
              <p>
                Apoya un turismo responsable y sostenible, cuidando el medio
                ambiente
              </p>
            </div>
          </div>
          <div className="second-section">
            <img
              className="img2"
              src="../../public/pene.png"
              alt=""
              srcset=""
            />
            <div className="p-container2">
              <p>
                <h3>¿Por qué elegir Tripy?</h3>Tripy es más que una aplicación;
                es una iniciativa 100% mexicana comprometida con el cuidado del
                patrimonio natural y cultural de nuestro país. Conscientes de
                los impactos negativos del turismo, especialmente en nuestras
                zonas hoteleras y arqueológicas, en Tripy nos esforzamos por
                ofrecer una alternativa ecológica y responsable.
              </p>
            </div>
          </div>
        </div>
        <div className="m-container">
          <div className="text_info">
            <p>
              <h4>Embárcate en una Aventura Única con Tripy</h4>
              Únete a la comunidad Tripy y adéntrate en las zonas más hermosas y
              fascinantes de México, conectando con la naturaleza, la historia y
              las tradiciones locales de una manera consciente y sostenible.
            </p>
          </div>
          <div className="text_info_2">
            <p>
              <h4>Apoyo a las Familias Mexicanas y Viajeros Internacionales</h4>
              En Tripy, valoramos y apoyamos a las familias mexicanas y a los
              visitantes internacionales. Ofrecemos las herramientas necesarias
              para que puedan descubrir y disfrutar de las maravillas naturales
              y culturales de México.
            </p>
          </div>
          <div className="text_info">
            <p>
              <h4>
                Contribuyendo al Objetivo de Desarrollo Sostenible 13 (ODS 13)
              </h4>
              Nos enorgullece ser parte activa de la realización del ODS 13,
              trabajando de la mano con comunidades locales y viajeros para
              promover un turismo más sostenible y respetuoso con el medio
              ambiente.
            </p>
          </div>
        </div>
        <div className="third-section">
          <p className="top">Elige tu próximo destino</p>
          <div className="photos">
            <img src="../../public/destino_5.svg" alt="" srcset="" />
            <img src="../../public/destino_4.svg" alt="" srcset="" />
            <img src="../../public/destino_3.svg" alt="" srcset="" />
            <img src="../../public/destino_2.svg" alt="" srcset="" />
            <img src="../../public/destino_1.svg" alt="" srcset="" />
            <img src="" alt="" srcset="" />
          </div>
          <div className="text-3">
            <p>¡Viaja con propósito!</p>
            <p>
              Elije Tripy y sé parte del cambio hacia un turismo más ecológico y
              responsable en México.
            </p>
          </div>
        </div>
        <div className="footer">
          <div className="general_info">
            <p>
              <img src="../../public/location_icon.svg" alt="" srcset="" />
              Mar Mediterráneo 227, CDMX, México
            </p>
            <p>
              <img src="../../public/phone_icon.svg" alt="" srcset=""></img>+52
              7353451772
            </p>
            <p>
              <img src="../../public/email_icon.svg"></img>
              roostertech_inc@hotmail.com
            </p>
          </div>
          <div className="nav_footer">
            <h3>Navegar</h3>
            <p>
              <a href="http://"></a>About Us{" "}
              <img src="../../public/arrow-right.svg" />
            </p>
            <p>
              <a href="http://"></a>Soporte
              <img src="../../public/arrow-right.svg" />
            </p>
            <p>
              <a href="http://"></a>Términos y condiciones
              <img src="../../public/arrow-right.svg" />
            </p>
          </div>
          <div className="about_footer">
            <h3>RoosterTech</h3>
            <p>
              En RoosterTech, nos dedicamos a fomentar la innovación continua en
              la industria tecnológica, brindando soluciones de vanguardia
              accesibles para la comunidad.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default Home;
