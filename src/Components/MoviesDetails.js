import React from "react";

export function MoviesDetails({ movie }) {
  return (
    <div className="card bg-dark text-light shadow-sm border-0 p-2 text-center">
  
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/200x300?text=No+Image"
        }
        alt={movie.Title}
        className="rounded mx-auto d-block mb-2"
        style={{ width: "150px", height: "225px", objectFit: "cover" }}
      />

      
      <div className="card-body p-2">
        <h6 className="card-title fw-bold mb-2">{movie.Title}</h6>

        <p className="mb-2 small text-muted">
          <strong>Year:</strong> {movie.Year || "N/A"} <br />
          <strong>Genre:</strong> {movie.Genre || "N/A"} <br />
          <strong>Runtime:</strong> {movie.Runtime || "N/A"} <br />
          <strong>IMDb:</strong> {movie.imdbRating || "N/A"}
        </p>

       
        <p
          className="card-text small mb-2"
          style={{
            maxHeight: "13em",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }}
        >
          {movie.Plot && movie.Plot !== "N/A"
            ? movie.Plot
            : "No plot available."}
        </p>

    
        <div className="d-flex justify-content-center gap-2">
          <a
            href={`https://www.imdb.com/title/${movie.imdbID}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm btn-warning px-3"
          >
            IMDb
          </a>
          <a
            href={`https://www.youtube.com/results?search_query=${movie.Title} trailer`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm btn-outline-light px-3"
          >
            Trailer
          </a>
        </div>
      </div>
    </div>
  );
}
