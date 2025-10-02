import { useState, useEffect } from "react";

export default function Formulario({ agregarEstudiante, cancelarEdicion, estudianteEditar }) {
  const [documento, setDocumento] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");

  useEffect(() => {
    if (estudianteEditar) {
      setDocumento(estudianteEditar.documento);
      setNombre(estudianteEditar.nombre);
      setApellido(estudianteEditar.apellido);
      setTelefono(estudianteEditar.telefono);
      setCorreo(estudianteEditar.correo);
    }
  }, [estudianteEditar]);

  const manejarSubmit = (e) => {
    e.preventDefault();
    if (!documento || !nombre || !apellido || !telefono || !correo) return;

    agregarEstudiante({
      documento,
      nombre,
      apellido,
      telefono,
      correo
    });

    setDocumento("");
    setNombre("");
    setApellido("");
    setTelefono("");
    setCorreo("");
  };

  return (
    <form onSubmit={manejarSubmit} className="card">
      <h3>Formulario</h3>

      <label>Num. Ine:</label>
      <input type="text" value={documento} onChange={(e) => setDocumento(e.target.value)} />

      <label>Nombre:</label>
      <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />

      <label>Apellido:</label>
      <input type="text" value={apellido} onChange={(e) => setApellido(e.target.value)} />

      <label>Teléfono:</label>
      <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} />

      <label>Correo:</label>
      <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} />

      <button type="submit" className="btn-registrar">
        Registrar
      </button>
      <button type="button" onClick={cancelarEdicion} className="btn-cancelar">
        Cancelar
      </button>
    </form>
  );
}
