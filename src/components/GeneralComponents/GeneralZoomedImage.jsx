import { useState } from "react";

import "../../scss/GetAccountRequest.scss";
function GeneralZoomedImage({ src, alt }) {
  const [zoomed, setZoomed] = useState(false);
  const toggleZoom = () => {
    setZoomed(!zoomed);
  };
  return (
    <div
      className={`image-container ${zoomed ? "zoomed" : ""}`}
      onClick={toggleZoom}
    >
      <img src={src} alt={alt} />
    </div>
  );
}

export default GeneralZoomedImage;
