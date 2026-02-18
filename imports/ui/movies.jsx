import React from "react";

export const Movies = ({movies, search}) => {
    return (
        <div>

            {
                movies.filter((item) => item.title.toLowerCase().includes(search.toLowerCase())).map((movie) => (
                    <div className="movieDefault">
                        <div className="img">
                            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}  width={200} height={300} alt="no image" />
                        </div>
                        <div className="nameMovie">
                            <h3>{movie.title}</h3>
                        </div>
                        <div className="descriptionMovie">
                            <p>{movie.overview}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}
