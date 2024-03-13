import React, { useState } from 'react';
import AdminMain from '../components/MainComponents/AdminMain'
import ConsultLocations from '../components/MainComponents/ConsultLocations'
import SideBar from '../components/MainComponents/SideBar'
import { useAuth } from '../context/AuthContext'
import '../scss/Addgasto.scss'
import { IoCashOutline } from "react-icons/io5"

function Addgasto() {
    const { isAdmin } = useAuth();
    const [value, setValue] = useState('');
    const [selectedOption, setSelectedOption] = useState('opcion1');

    const handleInputChange = (event) => {
        const newValue = event.target.value.replace(/[^0-9]/g, '');
        setValue(`${newValue}`);
    };

    const handleOptionChange = (event) => {
        setSelectedOption(event.target.value);
    };



    return (
        <>
            {isAdmin ? (
                <AdminMain />
            ) : (
                <div className="generalContainerAddGasto">
                    <div className="sideBarAddGasto">
                        <SideBar userName="Janik" />
                    </div>
                    <div className="divContentAddGasto">
                        <div className='titleAddGastosContent'>
                            <p className='titleGastos'><IoCashOutline className='iconGastos' />Añadir gasto</p>
                        </div>

                        <div className='formAddGasto'>
                            <p className='spacetextAddGasto'>¿A qué viaje deseas añadir el gasto?</p>

                            <form action="#">
                                <select name="" id="lang">
                                    <option value="viaje1">Viaje 1</option>
                                    <option value="viaje2">Viaje 2</option>
                                    <option value="viaje3">Viaje 3</option>
                                </select>
                            </form>

                            <div className='numusuAddGasto'>
                            <p className='spacetextAddGasto'>Número de usuarios entre los que se divide</p>
                            <input type="text"
                                value={value}
                                onChange={handleInputChange} />
                            </div>

                            <p className='spacetextAddGasto'>Usuarios</p>
                            <div className='nomusuAddGasto'>
                            <p className='nombreusuarioAddGasto'>Nombres de los usuarios</p>
                            </div>
    
                            <p className='spacetextAddGasto'>Gasto por usuario</p>

                            <div className='gastoxusuAddGasto'>
                                <span>$</span>
                                <div className="rounded-containerAddGasto">
                                </div>
                            </div>

                            <button className="rounded-buttonAddGasto">Añadir gasto</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )


}

export default Addgasto;