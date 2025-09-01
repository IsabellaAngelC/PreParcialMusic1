import { useState } from 'react';
import SearchBar from './components/SearchBar';
import SongCard from './components/SongCard';
import SongList from './components/SongList';
import LikedSongCard from './components/LikedSongs';
import './App.css';

function App() {
  // 1. Estados necesarios
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [likedSongs, setLikedSongs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 2. Función para buscar canciones
  const handleSearch = async () => {
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(searchTerm)}&entity=song&limit=12`
      );
      
      if (!response.ok) {
        throw new Error('Error en la respuesta del servidor');
      }
      
      const data = await response.json();
      setSearchResults(data.results || []);
      
    } catch (err) {
      setError('Error al conectar con iTunes: ' + err.message);
    }
    
    setLoading(false);
  };

  // 3. Función para agregar a favoritos
  const addToLiked = (song) => {
    // Evitar duplicados usando trackId
    if (!likedSongs.some(likedSong => likedSong.trackId === song.trackId)) {
      setLikedSongs([...likedSongs, song]);
    }
  };

  // 4. Función para quitar de favoritos
  const removeFromLiked = (trackId) => {
    setLikedSongs(likedSongs.filter(song => song.trackId !== trackId));
  };

  return (
    <div className="app">
      <h1>🎵 Mini Music App</h1>
      
      {/* Barra de búsqueda - TU COMPONENTE EXACTO */}
      <SearchBar 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={handleSearch}
      />
      
      {/* Mensajes de estado */}
      {loading && <p className="loading">Buscando canciones... ⏳</p>}
      {error && <p className="error">❌ {error}</p>}
      
      {/* Resultados de búsqueda */}
      <div className="search-results">
        <h2>Resultados de Búsqueda ({searchResults.length})</h2>
        
        {searchResults.length === 0 && !loading ? (
          <p className="empty-message">No se encontraron resultados. ¡Intenta con otra búsqueda!</p>
        ) : (
          /* TU COMPONENTE SongList CON renderItem */
          <SongList 
            songs={searchResults}
            renderItem={(song) => (
              <SongCard
                key={song.trackId}
                song={song}
                Onlike={() => addToLiked(song)} // ¡Ojo con la "O" mayúscula!
              />
            )}
          />
        )}
      </div>
      
      {/* Canciones favoritas */}
      <div className="liked-songs-section">
        <h2>❤️ Tus Canciones Favoritas ({likedSongs.length})</h2>
        
        {likedSongs.length === 0 ? (
          <p className="empty-message">Aún no tienes canciones favoritas</p>
        ) : (
          /* TU COMPONENTE SongList reutilizado para favoritos */
          <SongList 
            songs={likedSongs}
            renderItem={(song) => (
              <LikedSongCard
                key={song.trackId}
                song={song}
                onRmove={() => removeFromLiked(song.trackId)} // ¡Ojo con la "R" mayúscula!
              />
            )}
          />
        )}
      </div>
    </div>
  );
}

export default App;