import React, {useEffect, useState} from 'react';
import {methodCall} from "./methods";
import {Movies} from "./movies";

export const App = () => {

    const [search, setSearch] = useState('');
    const [movies, setMovies] = useState([]);

    const initSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
    }

    useEffect(() => {
        methodCall('getMovies').then(response => {
            setMovies(response.results);
           }).catch(error => {console.log(error)});
    }, [])

    useEffect(() => {
        console.log("Estado atualizado: ", movies);
    }, [movies]);

    return (
        <div className="app-default">

            <div className="header">
                <header>
                    <div className="logo">
                        <h1>Aplication meteor movie</h1>
                    </div>

                    <div className="input">
                        <input onChange={initSearch} placeholder="search"/>
                    </div>
                </header>
                <main>
                    <Movies movies={movies} search={search} />
                </main>
            </div>

        </div>
    )
}
