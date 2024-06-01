import React from "react";
import Navbar from "../components/Navbar";
import { IoSearchOutline } from "react-icons/io5";
import "../scss/Support.scss";

function Support() {
	return (
		<div className='generalContainerSupport'>
			<div className='divNavBarAboutUs'>
				<Navbar />
			</div>
			<div className='divAllContentSupport'>
				<div className='divSideBarSupport'>
					<p>Algo</p>
					<p>Algo</p>
					<p>Algo</p>
					<p>Algo</p>
					<p>Algo</p>
					<p>Algo</p>
					<p>Algo</p>
				</div>
				<div className='divContentSupport'>
					<div className='divHeaderSupport'>
						<p>Soporte</p>
						<h1>¿En qué podemos ayudarte?</h1>
						<div className='divSearchInputSupport'>
							<IoSearchOutline className='iconSearchSupport' />
							<input
								className='searchInputSupport'
								placeholder='Buscar artículos de ayuda'
							/>
						</div>
					</div>
					<div className='divArtsSupport'></div>
				</div>
			</div>
		</div>
	);
}

export default Support;
