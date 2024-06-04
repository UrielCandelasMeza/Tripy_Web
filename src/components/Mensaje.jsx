import "../scss/ModalMensaje.scss";
export default function MensajeModal({ onClose, message, title }) {
	const handleToastClose = () => {
		const toast = document.querySelector(".toast");
		toast.style.animation = "toast-hide 0.5s forwards";

		if (onClose) {
			setTimeout(onClose, 500);
		}
	};

	return (
		<div className='toast'>
			<div className='toast-content'>
				<div className='toast-header'>
					<strong>{title}</strong>
					<button className='toast-close' onClick={handleToastClose}>
						×
					</button>
				</div>
				<div className='toast-body'>{message}</div>
			</div>
		</div>
	);
}
