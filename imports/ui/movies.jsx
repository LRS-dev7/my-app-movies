import React from "react";
import {methodCall} from "./methods";
import {useLocation} from "react-router-dom";

export const Movies = ({movies, search, onRemove}) => {

    const insertFavorite = (item) => {
        methodCall('addFavorite', item).then(
            res => console.log("sucess " + res)
        ).catch(error => {console.log("erro ao favoritar filme" + error);});

    }

    const location = useLocation();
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
                            {location.pathname === "/" ? (
                                <button key={movie} onClick={() => insertFavorite(movie)}>adicionar favorito</button>
                            ): (
                                <button key={movie} onClick={() => onRemove(movie)}>remover favorito</button>
                            )}
                        </div>
                    </div>
                ))
            }
        </div>
    )
}
