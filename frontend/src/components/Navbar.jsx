import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const cerrarSesion = () => {

        navigate("/");
    };

    // ESTILO PARA TODOS LOS BOTONES
    const estiloBoton = {

        background: "#4CAF50",
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "5px",
        cursor: "pointer",
        fontSize: "16px"
    };

    return (

        <nav
            style={{
                background: "#222",
                padding: "15px",
                display: "flex",
                gap: "10px",
                justifyContent: "center"
            }}
        >

            <Link to="/usuarios">

                <button style={estiloBoton}>
                    Usuarios
                </button>

            </Link>

            <Link to="/vehiculos">

                <button style={estiloBoton}>
                    Registrar Vehículos
                </button>

            </Link>

            <button
                onClick={cerrarSesion}
                style={estiloBoton}
            >
                Cerrar Sesión
            </button>

        </nav>
    );
}

export default Navbar;
