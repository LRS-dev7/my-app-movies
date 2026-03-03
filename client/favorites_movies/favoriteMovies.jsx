import React, {useEffect, useState} from 'react'
import {methodCall} from "../../imports/ui/methods";
import {Movies} from "../../imports/ui/movies";

export const FavoriteMovies = ({search}) => {

    const [favoriteMovies, setFavoriteMovies] = useState([]);

    const removeFavorite = (item) => {
        methodCall('removeFavorite', item).then(
            res => {console.log("sucess  qwqwq " + res.status)
                setFavoriteMovies(favoriteMovies.filter(movie => movie._id !== item._id))}
        ).catch(error => {
            console.log("erro ao favoritar filme" + error);
        })
    }

    useEffect(() => {
        methodCall('findFavoriteMovies').then(data => {
            setFavoriteMovies(data);

        }).catch(error => {console.log(error);});
    }, [])

    return (
        <div>
            <Movies movies={favoriteMovies} search={search} onRemove={removeFavorite}/>
        </div>
    )
}
