export default function ListaEstudiante({ estudiantes, eliminarEstudiante, editarEstudiante }) {
  return (
    <div className="card">
      <h3>Lista de estudiantes</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Num. Ine</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((est) => (
            <tr key={est.documento}>
              <td><b>{est.documento}</b></td>
              <td>{est.nombre}</td>
              <td>{est.apellido}</td>
              <td>{est.correo}</td>
              <td>{est.telefono}</td>
              <td>
                <button onClick={() => editarEstudiante(est)} className="btn-editar">
                  Editar
                </button>
                <button onClick={() => eliminarEstudiante(est.documento)} className="btn-eliminar">
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
