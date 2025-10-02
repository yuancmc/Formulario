import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Formulario from "./Formulario";
import ListaEstudiante from "./ListaEstudiante";
import "./App.css";

function App() {
  const [estudiantes, setEstudiantes] = useState([
    {
      documento: "123456789",
      nombre: "Camila",
      apellido: "Chiu",
      correo: "camila.chiu65@unach.mx",
      telefono: "961111111"
    }
  ]);
  const [estudianteEditar, setEstudianteEditar] = useState(null);

  const agregarEstudiante = (nuevo) => {
    setEstudiantes([
      ...estudiantes.filter(e => e.documento !== nuevo.documento),
      nuevo
    ]);
    setEstudianteEditar(null);
  };

  const eliminarEstudiante = (doc) => {
    setEstudiantes(estudiantes.filter(e => e.documento !== doc));
  };

  const editarEstudiante = (est) => {
    setEstudianteEditar(est);
  };

  const cancelarEdicion = () => {
    setEstudianteEditar(null);
  };

  return (
    <div className="container">
      <Formulario
        agregarEstudiante={agregarEstudiante}
        cancelarEdicion={cancelarEdicion}
        estudianteEditar={estudianteEditar}
      />
      <ListaEstudiante
        estudiantes={estudiantes}
        eliminarEstudiante={eliminarEstudiante}
        editarEstudiante={editarEstudiante}
      />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
