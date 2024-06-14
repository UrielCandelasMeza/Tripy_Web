function GeneralInput({
	dataType,
	placeholder,
	hookFormFunc,
	name,
	onChangeHandler,
	className,
	rules = {},
}) {
	return (
		<input
			type={dataType}
			{...hookFormFunc(name, { ...rules, required: true })}
			placeholder={placeholder}
			onChange={onChangeHandler}
			className={className}
		/>
	);
}

export default GeneralInput;
