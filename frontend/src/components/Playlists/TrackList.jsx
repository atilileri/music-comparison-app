import React from 'react';

const TrackList = ({ tracks }) => {
  return (
    <div>
      <h3>Tracks</h3>
      <ul>
        {tracks && tracks.length > 0 ? (
          tracks.map((track) => (
            <li key={track.id}>{track.name} - {track.artist}</li>
          ))
        ) : (
          <li>No tracks found.</li>
        )}
      </ul>
    </div>
  );
};

export default TrackList;
