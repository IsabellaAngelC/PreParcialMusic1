function SongList ({songs, renderItem}) {
    return(
        <div className="song-list">
            {songs.map((song) => renderItem(song))}
        </div>
    )
}

export default SongList;