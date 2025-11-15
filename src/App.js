// import logo from './logo.svg';
// import './App.css';
// import API  from './services/api';
// import { useEffect, useState } from 'react';

import React from "react";
import TrabajadoresPage from "./pages/trabajadoresPage";

function App() {
  // const [usuarios, setusuarios] = useState([]);
  
  // useEffect(() => {
  //   const obtenerUsuarios = async () => {
  //     try {
  //           const res = await API.get('/trabajador') 
  //           setusuarios(res.data);

  //     } catch (error) {
  //       console.error("se ha presentado un error", error)
  //     }
      
  //   }
  //   obtenerUsuarios();
  // }, [])


  return (
    <div className="App">
      <TrabajadoresPage/>
      {/* <h1> Lista de usuarios </h1>
        <ul>
           {usuarios.map((u) => (
              <li key={u.id}>
                 {u.cedula}- {u.nombre} - {u.apellido} - {u.correo}  {u.cargo} - {u.activo} 
              </li>
           ) ) } 
        </ul> */


          /* //   <header className="App-header">
          //     <img src={logo} className="App-logo" alt="logo" />
          //     <p>
          //       Edit <code>src/App.js</code> and save to reload.
          //     </p>
          //     <a */
          /* //       className="App-link"
          //       href="https://reactjs.org"
          //       target="_blank"
          //       rel="noopener noreferrer"
          //     >
          //       Learn React
          //     </a>
          //   </header> */}




    </div>
  );
}

export default App;
