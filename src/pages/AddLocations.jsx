import AdminMain from "../components/MainComponents/AdminMain"
import SideBar from "../components/MainComponents/SideBar"
import React from 'react'

function AddLocations() {
    return (
        <>
            <div className='generalContainer'>
                <div className='sideBarGastos'>
                    {/*<SideBar />*/}
                </div>
                <div className="adminContainer">
                <AdminMain />
                </div>
            </div>
        </>
  )
}

export default AddLocations