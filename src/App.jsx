import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import TermsConditions from "./pages/TermsConditions";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Main from "./pages/Main";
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
import ChangeEmail from "./pages/ChangeEmail";
import VerifyID from "./pages/VerifyID";
import GetAccountRequests from "./pages/GetAccountRequests";
import AdminRoute from "./auth/AdminRoutes";
import GetRequest from "./pages/GetRequest";
import RedirectRoute from "./auth/RedirectRoute";
import AddLocations from "./pages/AddLocations";
import SuccessPage from "./pages/SuccessPage";
import NotFoundPage from "./pages/NotFoundPage";
import VerTodosLosViajesLoc from "./pages/VerTodosLosViajesLoc";
import AboutUs from "./pages/AboutUs";
import Support from "./pages/Support";
import SupportFormulary from "./pages/SupportFormulary";
import GetTickets from "./pages/GetTickets";
import UpdateTicket from "./pages/UpdateTicket";
import ProgrammerRoute from "./auth/ProgrammerRoutes";
import ProgrammerTickets from "./pages/ProgrammerTickets";
import UpdateProgrammerTicket from "./pages/UpdateProgrammerTicket";
import CreateUpdate from "./pages/CreateUpdate";
import UpdateWall from "./pages/UpdateWall";

function App() {
	return (
		<AuthProvider>
			<LocationProvider>
				<TravelProvider>
					<UserProvider>
						<BrowserRouter>
							<Routes>
								<Route path='*' element={<NotFoundPage />} />
								<Route path='/' element={<Home />} />
								<Route path='/terms' element={<TermsConditions />} />
								<Route path='/register' element={<Register />} />
								<Route path='/login' element={<Login />} />
								<Route path='/verifyID' element={<VerifyID />} />
								<Route path='/success' element={<SuccessPage />} />
								<Route path='/redirectRoute' element={<RedirectRoute />} />
								<Route path='/aboutUs' element={<AboutUs />} />
								<Route path='/support' element={<Support />} />
								<Route path='/supportForm' element={<SupportFormulary />} />
								<Route path='/updates' element={<UpdateWall />} />

								<Route element={<OTPRoute />}>
									<Route path='/verify' element={<VerifyOTP />} />
									<Route path='/changeEmail' element={<ChangeEmail />} />
								</Route>

								<Route element={<ProtectedRoute />}>
									<Route path='/main' element={<Main />} />
									<Route path='/location' element={<Location />} />
									<Route path='/location/edit/:id' element={<EditLocation />} />
									<Route path='/perfil' element={<MiPerfil />} />
									<Route path='/verperfil' element={<VerPerfil />} />
									<Route path='/verviaje' element={<Verviaje />} />
									<Route path='/crearviaje' element={<Crearviaje />} />
									<Route path='/editarperfil' element={<Editarperfil />} />
									<Route path='/añadirGasto' element={<Addgasto />} />
									<Route path='/vermiviaje' element={<Vermiviaje />} />
									<Route path='/gastos' element={<Gastos />} />
									<Route path='/reseñaUsuario' element={<ReseñaUsuario />} />
									<Route path='/solicitudes' element={<Solicitudes />} />
									<Route
										path='/verTodosLosViajesLoc'
										element={<VerTodosLosViajesLoc />}
									/>
									<Route
										path='/viajescompartidos'
										element={<Viajescompartidos />}
									/>
									<Route
										path='/mihistorialviajes'
										element={<MiHistorialViajes />}
									/>
									<Route
										path='/viajespendientes'
										element={<Viajespendientes />}
									/>
									<Route
										path='/verTodosLosViajes/:id/:name'
										element={<VerTodosLosViajes />}
									/>
									<Route path='/chat' element={<Chat />} />
									<Route
										path='/verTodosMisViajes'
										element={<VerTodosMisViajes />}
									/>

									<Route element={<AdminRoute />}>
										<Route path='/addlocations' element={<AddLocations />} />
										<Route
											path='/getAccountRequests'
											element={<GetAccountRequests />}
										/>
										<Route path='/seeRequest' element={<GetRequest />} />
										<Route path='/getTickets' element={<GetTickets />} />
										<Route path='/updateTicket' element={<UpdateTicket />} />
										<Route path='/createUpdate' element={<CreateUpdate />} />
									</Route>

									<Route element={<ProgrammerRoute />}>
										<Route
											path='/getProgTickets'
											element={<ProgrammerTickets />}
										/>
										<Route
											path='/updateProgTicket'
											element={<UpdateProgrammerTicket />}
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
