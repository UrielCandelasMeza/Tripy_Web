import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Main from "./pages/Main";
import LandPage from "./pages/LandPage";
import Verviaje from "./pages/Verviaje";
import Crearviaje from "./pages/Crearviaje";
import Editarperfil from "./pages/Editarperfil";
import Addgasto from "./pages/Addgasto";
import Vermiviaje from "./pages/Vermiviaje";
import Gastos from "./pages/Gastos";
import ReseñaUsuario from "./pages/ReseñaUsuario";
import Solicitudes from "./pages/Solicitudes";
import Viajespendientes from "./pages/Viajespendientes";
import { AuthProvider } from "./context/AuthContext";
import OTPRoute from "./auth/OTPRoute";
import LocationProvider from "./context/LocationsContext";
import TravelProvider from "./context/TravelsContext";
import ProtectedRoute from "./auth/ProtectedRoutes.auth";
import Location from "./components/MainComponents/Location";
import EditLocation from "./components/MainComponents/EditLocation";
import VerTodosLosViajes from "./pages/VerTodosLosViajes";
import Chat from "./pages/Chat";
import VerTodosMisViajes from "./pages/VerTodosMisViajes";
import MiPerfil from "./pages/MiPerfil";
import VerPerfil from "./pages/VerPerfil";
import Viajescompartidos from "./pages/Viajescompartidos";
import MiHistorialViajes from "./pages/MiHistorialViajes";
import VerifyOTP from "./pages/VerifyOTP";
import UserProvider from "./context/UsersContext";

function App() {
  return (
    <AuthProvider>
      <LocationProvider>
        <TravelProvider>
          <UserProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<OTPRoute />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/verify" element={<VerifyOTP />} />
                  <Route element={<ProtectedRoute />}>
                    <Route path="/main" element={<Main />} />
                    <Route path="/location" element={<Location />} />
                    <Route
                      path="/location/edit/:id"
                      element={<EditLocation />}
                    />
                    <Route path="/perfil" element={<MiPerfil />} />
                    <Route
                      path="/verperfil/:id/:name"
                      element={<VerPerfil />}
                    />
                    <Route
                      path="/verviaje/:id_travel/:id_user1/:myId/:name/:companions/:expenses/:typeOfExpenses/:extras/:destination"
                      element={<Verviaje />}
                    />
                    <Route path="/crearviaje" element={<Crearviaje />} />
                    <Route path="/editarperfil" element={<Editarperfil />} />
                    <Route path="/addgasto" element={<Addgasto />} />
                    <Route path="/vermiviaje" element={<Vermiviaje />} />
                    <Route path="/gastos" element={<Gastos />} />
                    <Route
                      path="/reseñaUsuario/:id"
                      element={<ReseñaUsuario />}
                    />
                    <Route path="/solicitudes" element={<Solicitudes />} />
                    <Route
                      path="/viajescompartidos"
                      element={<Viajescompartidos />}
                    />
                    <Route
                      path="/mihistorialviajes"
                      element={<MiHistorialViajes />}
                    />
                    <Route
                      path="/viajespendientes"
                      element={<Viajespendientes />}
                    />
                    <Route
                      path="/verTodosLosViajes/:id/:name"
                      element={<VerTodosLosViajes />}
                    />
                    <Route path="/chat" element={<Chat />} />
                    <Route
                      path="/verTodosMisViajes"
                      element={<VerTodosMisViajes />}
                    />
                  </Route>
                </Route>
              </Routes>
            </BrowserRouter>
          </UserProvider>
        </TravelProvider>
      </LocationProvider>
    </AuthProvider>
  );
}

export default App;
