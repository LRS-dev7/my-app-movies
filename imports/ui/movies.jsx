import React from "react";
import {methodCall} from "./methods";

export const Movies = ({movies, search}) => {
    const insertFavorite = (item) => {
        methodCall('addFavorite', item).then(
            res => console.log("sucess " + res)
        ).catch(error => {console.log("erro ao favoritar filme" + error);});

    }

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
                        <div className="favoriteButton">
                            <button key={movie} onClick={() => insertFavorite(movie)}>i</button>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}
