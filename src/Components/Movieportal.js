import React, { useState } from "react";
import { fetchmovies } from "../api/FetchMovies";
import { ErrorAlert } from "../Components/ErrorAlert";
import { MoviesDetails } from "../Components/MoviesDetails";

function Movieportal() {
  const [search, setSearch] = useState("");
  const [enteredSearch, setEnteredSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);

  const setSearchText = (e) => {
    e.preventDefault();
    if (!search.trim()) {
      setMovies([]);
      setError(null);
      setEnteredSearch("");
      return;
    }
    fetchmovies(search, setMovies, setError);
    setEnteredSearch(search);
  };

  return (
    <>
      

    
      <div className="container text-center my-4">
        <form className="d-flex justify-content-center" onSubmit={setSearchText}>
          <input
            className="form-control w-50"
            type="search"
            placeholder="Search for movies..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setError(null);
            }}
          />
        </form>
      </div>

      
      <div className="container">
        {error && (
          <ErrorAlert
            error={error}
            searchTerm={enteredSearch}
            onClose={() => setError(null)}
          />
        )}
      </div>

      
      <div className="container mb-3">
        {enteredSearch && !error && movies.length > 0 && (
          <p className="text-light">
            Showing {movies.length} movies for{" "}
            <span className="text-warning">"{enteredSearch}"</span>
          </p>
        )}
      </div>

      
      <div className="container">
        <div className="row">
          {movies.map((movie) => (
            <div key={movie.imdbID} className="col-md-6 col-lg-4 mb-4">
              <MoviesDetails movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Movieportal;
