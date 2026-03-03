import React, {useEffect, useState} from 'react';
import {methodCall} from "../../imports/ui/methods";
import {Movies} from "../../imports/ui/movies";

export const Home = ({search}) => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        methodCall('getMovies').then(response => {
            setMovies(response.results);

        }).catch(error => {console.log(error)});
    }, [])

    return (
        <div className="app-default">

            <div className="header">

                <div className="linkFavoriteMovies"></div>

                <main>
                    <Movies movies={movies} search={search} />
                </main>
            </div>

        </div>
    )
}
