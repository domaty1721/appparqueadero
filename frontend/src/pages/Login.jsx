import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const iniciarSesion = async (e) => {

    e.preventDefault();

    try {

      const respuesta = await api.post("/auth/login", {
        correo,
        password
      });

      alert(respuesta.data.mensaje);

      navigate("/usuarios");

    } catch (error) {

      alert("Credenciales incorrectas");

    }

  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f4f4f4"
      }}
    >

      <form
        onSubmit={iniciarSesion}
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          width: "300px"
        }}
      >

        <h1>Acceso</h1>

        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px"
          }}
        >
          Ingresar
        </button>

      </form>

    </div>
  );
}

export default Login;
