import '../scss/ModalMensaje.scss'

function MensajeModal({ onClose }) {
    const toast = document.querySelector('.toast');

    const handleToastClose = () => {
      toast.style.animation = "toast-hide 0.5s forwards";

      if (onClose) {
        onClose();
      }
    };

  return (
    <div className="toast">
      <div className="toast-content">
        <div className="toast-header">
          <strong>Usuario</strong>
          <button className="toast-close" onClick={handleToastClose}>
            ×
          </button>
        </div>
        <div className="toast-body">Mensaje del usuario</div>
      </div>
    </div>
  );
}

export default MensajeModal;