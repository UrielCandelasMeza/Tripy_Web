import "../../scss/LocationCommentsCard.scss";

function LocationCommentsCard({
	email,
	userName,
	comentario,
	className,
	onClick,
}) {
	return (
		<div className={className}>
			<div className='divLocationComments'>
				<p onClick={onClick} className="pLocationUsername">{userName}</p>
				<p className="pLocationEmail">{email}</p>
				<p className="pLocationComment">{comentario}</p>
			</div>
		</div>
	);
}

export default LocationCommentsCard;
