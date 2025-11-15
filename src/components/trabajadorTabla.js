// import './App.css'
import API from '../services/api';
import DataTable from 'react-data-table-component'
import React, { useEffect, useState } from 'react'
import '../App.css'


const TrabajadorTabla = () => {
    const [trabajadores, setTrabajador] = useState([]);
    const [records, setRecords] = useState([]);

    useEffect(() => {
        const obtenerrTrabajadores =  async () => {
                try {
                    const res = await API.get('/trabajador')
                    setTrabajador(res.data);
                    setRecords(res.data);

                } catch (error) {
                    console.error("Se ha presentado un error", error)
                }
        }
        obtenerrTrabajadores();

    }, [])

    const columnas = [
        {name: 'ID', selector: row => row.id, sortable: true},
        {name: 'Cedula', selector: row => row.cedula, sortable: true},
        {name: 'Nombre', selector: row => row.nombre, sortable: true},
        {name: 'Apellido', selector: row => row.apellido },
        {name: 'Correo', selector: row => row.correo },
        {name: 'Cargo', selector: row => row.cargo},
        {name: 'Activoo', selector: row => row.activo, sortable: true},
        {name: 'Action', selector: row => row.action, sortable: true},


        {
            name: 'Acciones',
            cell: (row) => (
               <diV className="">
                  <button className='btn btn-sm btn-info' onClick={() => handleEditar(row)}>
                            Editar
                  </button>

                   <button className='btn btn-sm btn-danger' onClick={() => handleEliminar(row.id)}>
                            Eliminar
                  </button>

               </diV>
            )
        }
    ]

    const customStyles = {
        headCells: {
            styles: {
                backgroundColor: 'black',
                color: 'white',
                fontSize : '17px',
                fontWeight: 'bolder'
            }

        }
    }


    const handleEditar = (e) => {
            console.log("Hola mundo",e)
    }

    const handleEliminar = async(id) => {
        if(Window.confirm('Seguro que quieres eliminar el registro')) {
            try {
                const res = await API.delete('/delete/{id}')
                obtenerrTrabajadores()
            } catch (error) {
                console.error("Se ha presentado un error", error)
            }
        }
    }


    const handleChange = (e) => {
        let query = e.target.value.toLocaleLowerCase()
        const newRecords = trabajadores.filter(item =>   
            (item.nombre.toLocaleLowerCase() || '').includes(query)||
            (item.apellido?.toLocaleLowerCase() || "").includes(query) ||
            (item.cedula?.toString().includes(query)) ||
            (item.correo?.toLocaleLowerCase() || "").includes(query)  
        )
        setRecords(newRecords);
    }



    return(
        <div className='homeDiv container mt-4'>
            <h2 style={{textAlign: "center"}} >Lista de trabajadores</h2>
            <div className='search'>
                <h2>Listi</h2>
                <input type='text' placeholder='Escribe aqui para buscar' onChange={handleChange}></input>
            </div>


            <DataTable
                columns= {columnas}
                data= {records}
                customStyles = {customStyles}
                search
                pagination
                paginationPerPage={5}
                paginationRowsPerPageOptions={[5,10,15,20]}
                striped
                highlightOnHover 
                fixedHeader
                fixedHeaderScrollHeight='600px'
            />
        </div>
    )
}

export default TrabajadorTabla;
