function LikedSongCard ({song, onRmove}) {
    return (
        <div className="liked-song">
            <img src={song.artworkUrl100} alt={song.trackName}></img>
            <h3>{song.trackName}</h3>
            <p>{song.artistName}</p>
            <button onClick={onRmove}>Ya no me gusta</button>
        </div>
    )
}

export default LikedSongCard;