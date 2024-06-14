import { Link } from "react-router-dom";
import {
	IoHomeOutline,
	IoCashOutline,
	IoNotificationsOutline,
	IoMapOutline,
	IoLogOutOutline,
	IoChatboxEllipsesOutline,
	IoAddCircleOutline,
} from "react-icons/io5";
import { CiSquareQuestion } from "react-icons/ci";
import { useAuth } from "../../context/AuthContext";
import "../../scss/SideBar.scss";

function SideBar() {
	const { user, logoutFunc, isAdmin, isProgrammer } = useAuth();
	return (
		<>
			<div className='sideBar'>
				<div className='divUserSideBar'>
					<div className='halfDivSideBar'>
						<img
							src={user?.profileImg}
							alt='Perfil'
							className='profilePictureSideBar'
						></img>
						<Link to='/perfil' className='link'>
							<h2>{user.userName}</h2>
						</Link>
					</div>
				</div>

				<div
					className={isAdmin ? "divOptionsSideBarAdmin" : "divOptionsSideBar"}
				>
					<div className='divOneOptionsSideBar'>
						<Link to='/main' className='link'>
							<p>
								<IoHomeOutline className='iconSideBar' />
								Inicio
							</p>
						</Link>
					</div>

					<div className='divOneOptionsSideBar'>
						<Link to='/crearviaje' className='link'>
							<p>
								<IoAddCircleOutline className='iconSideBar' />
								Crear viaje
							</p>
						</Link>
					</div>

					<div className='divOneOptionsSideBar'>
						<Link to='/solicitudes' className='link'>
							<p>
								<IoNotificationsOutline className='iconSideBar' />
								Solicitudes
							</p>
						</Link>
					</div>

					<div className='divOneOptionsSideBar'>
						<Link to='/verTodosMisViajes' className='link'>
							<p>
								<IoMapOutline className='iconSideBar' />
								Mis viajes
							</p>
						</Link>
					</div>

					<div className='divOneOptionsSideBar'>
						<Link to='/añadirGasto' className='link'>
							<p>
								<IoCashOutline className='iconSideBar' />
								Añadir gasto
							</p>
						</Link>
					</div>

					<div className='divOneOptionsSideBar'>
						<Link to='/chat' className='link'>
							<p>
								<IoChatboxEllipsesOutline className='iconSideBar' />
								Chat
							</p>
						</Link>
					</div>

					{isProgrammer && (
						<>
							<div className='divOneOptionsSideBar'>
								<Link to='/getProgTickets' className='link'>
									<p>
										<CiSquareQuestion className='iconSideBar' />
										VerTickets
									</p>
								</Link>
							</div>
						</>
					)}
					{isAdmin && (
						<>
							<div className='divOptionsSideBarAdmin'>
								<Link to='/getAccountRequests' className='link'>
									<p>
										<CiSquareQuestion className='iconSideBar' />
										Solicitudes de cuenta
									</p>
								</Link>
							</div>
							<div className='divOptionsSideBarAdmin'>
								<Link to='/addlocations' className='link'>
									<p>
										<CiSquareQuestion className='iconSideBar' />
										Registrar locaciones
									</p>
								</Link>
							</div>
							<div className='divOptionsSideBarAdmin'>
								<Link to='/getTickets' className='link'>
									<p>
										<CiSquareQuestion className='iconSideBar' />
										VerTickets
									</p>
								</Link>
							</div>
							<div className='divOptionsSideBarAdmin'>
								<Link to='/createUpdate' className='link'>
									<p>
										<CiSquareQuestion className='iconSideBar' />
										Añadir Actualizaciones
									</p>
								</Link>
							</div>
						</>
					)}
				</div>

				<div className='divLogOutSideBar'>
					<Link className='link' onClick={logoutFunc}>
						<p>
							<IoLogOutOutline className='iconSideBar' />
							Cerrar Sesión
						</p>
					</Link>
				</div>
			</div>
		</>
	);
}

export default SideBar;
