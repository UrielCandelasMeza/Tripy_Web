import "../scss/LoadingPage.scss";
import { useState, useEffect } from 'react';
import MoonLoader from "react-spinners/MoonLoader";


function LoadingPage() {
    const [loading, setLoading] = useState(false)
    useEffect(() => {
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
        }, 5000)
    }, [])
    return (
        <div className="loadingpage">
            <div className="rectangle">
                <div className="Tripy">
                    <img src="../../public/Logo1.svg" />
                    <p>Preparando tu experiencia única.<br/>¡Estamos casi listos para llevarte en un viaje inolvidable!</p>
                </div>
                <MoonLoader
                    color="#176B87"
                    cssOverride={{}}
                    speedMultiplier={0.5}
                    size={40}
                />
            </div>
        </div>
    );
}

export default LoadingPage;
