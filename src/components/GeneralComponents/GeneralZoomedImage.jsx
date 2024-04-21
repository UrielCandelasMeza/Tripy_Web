import { useState } from "react";

import "../../scss/GetAccountRequest.scss";
function GeneralZoomedImage({ src, alt, text }) {
	const [zoomed, setZoomed] = useState(false);
	const toggleZoom = () => {
		setZoomed(!zoomed);
	};
	return (
		<div>
			<div className={`image-container ${zoomed ? "zoomed" : ""}`} onClick={toggleZoom}>
				<img src={src} alt={alt} />
			</div>
			<div className={`image-caption ${zoomed ? "zoomed" : ""}`} onClick={toggleZoom}>
				<p>{text}</p>
			</div>
		</div>
	);
}

export default GeneralZoomedImage;
