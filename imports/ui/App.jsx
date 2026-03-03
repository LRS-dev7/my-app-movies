import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import React, {useState} from 'react';
import {Home} from "../../client/home/home";
import {FavoriteMovies} from "../../client/favorites_movies/favoriteMovies";

export const App = () => {
    const [search, setSearch] = useState('');

    const initSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
    }
    return (
        <BrowserRouter>
            <header>
                <div className="logo">
                    <h1>Aplication meteor movie</h1>
                </div>

                <div className="input">
                    <input onChange={initSearch} placeholder="search"/>
                </div>
                <div className="links">
                    <Link to="/">Home </Link>
                    <Link to="/favorites">Favorites</Link>
                </div>

            </header>

            <Routes>
                <Route path="/" element={<Home search={search} />} />
                <Route path="/favorites" element={<FavoriteMovies search={search} />} />
            </Routes>
        </BrowserRouter>
    )


}
