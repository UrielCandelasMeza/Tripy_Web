function GeneralButton({ text, type, className, onClickHandler, disabled }) {
	return (
		<button
			type={type}
			onClick={onClickHandler}
			className={className}
			disabled={disabled}
		>
			{text}
		</button>
	);
}

export default GeneralButton;
