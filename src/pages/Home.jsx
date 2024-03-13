import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import "../scss/Landpage.scss";
import GeneralButton from "../components/GeneralComponents/GeneralButton";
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
          <Header />
          <h1 className="h1-container">Tripy</h1>
          <p className="p-container">
            En TRIPY, estamos encantados de darte la bienvenida a nuestra
            emocionante plataforma diseñada para hacer que tus viajes a las
            principales zonas turísticas de México sean más accesibles,
            interactivos y ecológicos. Nuestro sistema innovador para compartir
            gastos en transporte y estadía no solo te brinda la oportunidad de
            conectarte con otros viajeros, sino que también promueve una opción
            más sostenible para explorar hermosos destinos. En TRIPY, creemos
            que cada experiencia de viaje debería ser memorable y enriquecedora,
            y estamos comprometidos a hacerlo posible.
          </p>
          <p className="p-container2">
            Agradecemos tu confianza en nosotros mientras trabajamos para crear
            una comunidad de viajeros comprometidos con la sano intercambio, la
            sostenibilidad y la exploración responsable. ¡Prepárate para una
            nueva era de viajes con TRIPY! Viajar nunca ha sido tan emocionante
            y respetuoso con el medio ambiente. ¡Bienvenido a bordo!
          </p>
        </main>
    </>
  );
}

export default Home;
