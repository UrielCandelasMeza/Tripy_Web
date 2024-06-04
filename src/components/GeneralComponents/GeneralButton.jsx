
function GeneralButton({ text, type, className, onClickHandler, disabled=false }) {
	return (
		<button disabled={disabled} type={type} onClick={onClickHandler} className={className} >
			{text}
		</button>
	);
}

export default GeneralButton;
