import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then(async (data) => {
        const details = await Promise.all(
          data.results.map((p) => fetch(p.url).then((res) => res.json())),
        );
        setPokemons(details);
      });
  }, []);

  return (
    <div className="page">
      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <div className="pokemon-card" key={pokemon.id}>
            <img src={pokemon.sprites.front_default} alt={pokemon.name} />
            <span>{pokemon.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;