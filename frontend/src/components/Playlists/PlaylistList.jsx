import React from 'react';

const PlaylistList = ({ playlists, onSelect }) => {
  return (
    <div>
      <h3>Your Playlists</h3>
      <ul>
        {playlists && playlists.length > 0 ? (
          playlists.map((playlist) => (
            <li key={playlist.id} onClick={() => onSelect(playlist)}>
              {playlist.name}
            </li>
          ))
        ) : (
          <li>No playlists found.</li>
        )}
      </ul>
    </div>
  );
};

export default PlaylistList;
