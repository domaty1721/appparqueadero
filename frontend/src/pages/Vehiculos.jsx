import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Vehiculos() {

    const [vehiculos, setVehiculos] = useState([]);

    const [placa, setPlaca] = useState("");
    const [tipo, setTipo] = useState("");
    const [color, setColor] = useState("");
    const [propietario, setPropietario] = useState("");
    const [horaEntrada, setHoraEntrada] = useState("");

    // AGREGAR VEHÍCULO
    const agregarVehiculo = () => {

        if (
            placa === "" ||
            tipo === "" ||
            color === "" ||
            propietario === "" ||
            horaEntrada === ""
        ) {
            alert("Todos los campos son obligatorios");
            return;
        }

        const nuevoVehiculo = {
            id: Date.now(),
            placa,
            tipo,
            color,
            propietario,
            horaEntrada
        };

        setVehiculos([...vehiculos, nuevoVehiculo]);

        // LIMPIAR CAMPOS
        setPlaca("");
        setTipo("");
        setColor("");
        setPropietario("");
        setHoraEntrada("");
    };

    // ELIMINAR VEHÍCULO
    const eliminarVehiculo = (id) => {

        const nuevosVehiculos = vehiculos.filter(
            (vehiculo) => vehiculo.id !== id
        );

        setVehiculos(nuevosVehiculos);
    };

    return (

        <>

            <Navbar />

            <div
                style={{
                    padding: "20px",
                    maxWidth: "700px",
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
                    INGRESO DE VEHÍCULOS
                </h1>

                {/* PLACA */}
                <input
                    type="text"
                    placeholder="Placa"
                    value={placa}
                    onChange={(e) => setPlaca(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                />

                {/* TIPO */}
                <input
                    type="text"
                    placeholder="Tipo de vehículo"
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                />

                {/* COLOR */}
                <input
                    type="text"
                    placeholder="Color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                />

                {/* PROPIETARIO */}
                <input
                    type="text"
                    placeholder="Propietario"
                    value={propietario}
                    onChange={(e) => setPropietario(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                />

                {/* HORA ENTRADA */}
                <input
                    type="datetime-local"
                    value={horaEntrada}
                    onChange={(e) => setHoraEntrada(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                />
                <button
                    onClick={agregarVehiculo}
                    style={{
                        padding: "10px 20px",
                        cursor: "pointer"
                    }}
                >
                    Registrar Ingreso
                </button>

                <hr />

                <h2>VEHÍCULOS INGRESADOS</h2>

                {
                    vehiculos.length === 0
                    ? (
                        <p>No hay vehículos registrados</p>
                    )
                    : (
                        vehiculos.map((vehiculo) => (

                            <div
                                key={vehiculo.id}
                                style={{
                                    border: "1px solid #ccc",
                                    padding: "15px",
                                    marginBottom: "10px",
                                    borderRadius: "5px"
                                }}
                            >

                                <p>
                                    <strong>Placa:</strong> {vehiculo.placa}
                                </p>

                                <p>
                                    <strong>Tipo:</strong> {vehiculo.tipo}
                                </p>

                                <p>
                                    <strong>Color:</strong> {vehiculo.color}
                                </p>

                                <p>
                                    <strong>Propietario:</strong> {vehiculo.propietario}
                                </p>

                                <p>
                                    <strong>Hora Entrada:</strong> {vehiculo.horaEntrada}
                                </p>

                                <button
                                    onClick={() => eliminarVehiculo(vehiculo.id)}
                                    style={{
                                        background: "red",
                                        color: "white",
                                        border: "none",
                                        padding: "8px",
                                        cursor: "pointer"
                                    }}
                                >
                                    Eliminar
                                </button>

                            </div>
                        ))
                    )
                }

            </div>
 <Footer />
        </>
    );
}

export default Vehiculos;
