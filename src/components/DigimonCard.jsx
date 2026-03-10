const DigimonCard = ({ nombre, imagen, alEliminar }) => {
  return (
    <div className="card">
      <img src={imagen} alt={nombre} />
      <h3>{nombre}</h3>
      <button onClick={alEliminar}>Eliminar</button>
    </div>
  );
};

export default DigimonCard;