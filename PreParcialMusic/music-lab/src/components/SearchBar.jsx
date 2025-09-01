function SearchBar({searchTerm, setSearchTerm, onSearch}) {
    return (
        <div className="search-bar">
            <input 
            type="text" 
            placeholder="Escribe el nombre de una canción o artista" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}            
            ></input>
             
             <button
             onClick={onSearch} disabled={!searchTerm.trim()}>🔍 Buscar</button>
        </div>
    )
}

export default SearchBar;