function SongCard ({ song, Onlike}) {
    return (
        <div className="song-card">
            <img src={song.artworkUrl100} alt={song.trackName}></img>
            <h3>{song.trackName}</h3>
            <p>{song.artistName}</p>
            <button onClick={Onlike}>❤️ Me gusta</button>

        </div>
    )
}

export default SongCard;