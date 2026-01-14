import React, { useEffect, useState } from "react";
import "./Style.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Movielist from "./components/Movielist";
import Card from "./components/Card";

//API key --> From .env
// (Only fetches Popular movies)

const App = () => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        fetchMovies();
        console.log(movies);
    }, []);

    const fetchMovies = async () => {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const apiUrl = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`;

        const response = await fetch(apiUrl);
        const data = await response.json();
        setMovies(data.results);
    };

    return (
        <>
            <div className="w-screen h-screen bg-prim overflow-x-hidden">
                <Navbar />
                <Movielist />
                <section className="grid grid-cols-7 gap-3 p-4 w-fit">
                    {movies.map((movie) => (
                        <Card key={movie.id} movie={movie} />
                    ))}
                </section>
                <Footer />
            </div>
        </>
    );
};

export default App;
