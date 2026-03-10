import './App.css';
import { useState, useEffect } from 'react';
import DigimonCard from './components/DigimonCard';

const App = () => {
  const [list, setList] = useState([]);
  const [nombre, setNombre] = useState('');
  const [imagen, setImagen] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://digi-api.com/api/v1/digimon?pageSize=10')
      .then(res => res.json())
      .then(data => setList(data.content));
  }, []);

  const agregar = (e) => {
    e.preventDefault();
    if (nombre.trim() === '' || !imagen.startsWith('http')) {
      setError('Por favor ingresa un nobre y una URL que sea válida');
      return;
    }

    const nuevo = { id: Date.now(), name: nombre, image: imagen };

    setList([...list, nuevo]);
    setNombre('');
    setImagen('');
    setError('');
  };

  const eliminar = (id) => {
    setList(list.filter(item => item.id !== id));
  };

  return (
    <>

      <h1>DM List Builder ugu</h1>
	  <p>los digimons q crees apareceran en la parte de abajo :D</p>
      
      <form onSubmit={agregar}>
        <input 
          value={nombre} 
          onChange={(e) => setNombre(e.target.value)} 
          placeholder="nombre" 
        />

        <input 
          value={imagen} 
          onChange={(e) => setImagen(e.target.value)} 
          placeholder="imagen URL" 
        />


        <button type="submit">Añadir diugimon</button>

      </form>


      {error && <p className="error">{error}</p>}

  
      <div className="container">
        {list.map(d => (
          <DigimonCard key={d.id} nombre={d.name} imagen={d.image} alEliminar={() => eliminar(d.id)}/> ))}
      </div>
    </>
  );
}

export default App;