import "../scss/NotFoundPage.scss";

function NotFoundPage() {
	return (
		<div className="maincontainer404">
			<div className="flex-container">
				<div>
					<p className="num">404</p>
					<p className="text">Página no encontrada</p>
					<p className="text2">Redirígite a la página de <a href="/main" className="iniciolink">inicio</a> para encontrar tu próximo viaje</p>
					
				</div>
				<div>
					<img className= 'image' src='../../images/through_the_desert.svg' />
				</div>
			</div>
		</div>
	);
}

export default NotFoundPage;
