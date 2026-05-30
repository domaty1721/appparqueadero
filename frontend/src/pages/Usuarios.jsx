import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Usuarios() {

    const [usuarios, setUsuarios] = useState([]);
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");

    const agregarUsuario = () => {

        if(nombre === "" || correo === ""){
            alert("Todos los campos son obligatorios");
            return;
        }

        const nuevoUsuario = {
            id: Date.now(),
            nombre,
            correo
        };

        setUsuarios([...usuarios, nuevoUsuario]);

        setNombre("");
        setCorreo("");
    };

    const eliminarUsuario = (id) => {

        const nuevosUsuarios = usuarios.filter(
            (usuario) => usuario.id !== id
        );

        setUsuarios(nuevosUsuarios);
    };

    return (

        <>
        
            <Navbar />

            <div
                style={{
                    padding: "20px",
                    maxWidth: "500px",
                    margin: "0 auto"
                }}
            >

                <h1
                    style={{
                        textAlign: "center",
                        marginBottom: "20px",
                        fontSize: "35px"
                    }}
                >
                    REGISTRAR USUARIOS
                </h1>

                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                />

                <input
                    type="email"
                    placeholder="Correo"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                />

                <button onClick={agregarUsuario}>
                    Agregar Usuario
                </button>

                <hr />

                <h2>LISTA DE USUARIOS</h2>

                {
                    usuarios.length === 0
                    ? <p>No hay usuarios registrados</p>
                    : usuarios.map((usuario) => (

                        <div
                            key={usuario.id}
                            style={{
                                border: "1px solid #ccc",
                                padding: "10px",
                                marginBottom: "10px"
                            }}
                        >

                            <p>
                                {usuario.nombre}
                            </p>

                            <p>
                                {usuario.correo}
                            </p>

                            <button
                                onClick={() => eliminarUsuario(usuario.id)}
                            >
                                Eliminar
                            </button>

                        </div>
                    ))
                }

            </div>
              <Footer />
        </>
    );
}

export default Usuarios;
