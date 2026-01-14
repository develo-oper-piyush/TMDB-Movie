import React from "react";

const Card = ({ movie }) => {
    return (
        <>
            <a
                href="https://www.imdb.com/chart/moviemeter/"
                target="_blank"
                className="rounded-xl overflow-hidden shadow-2xl cursor-pointer relative transition-all duration-300 ease-in-out hover:scale-103"
            >
                <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    className="select-none z-0 w-full h-full object-contain"
                    alt="movie_poster"
                />
                <div className="transition-all duration-350 ease-in-out opacity-0 hover:bg-gradient-to-b to-black hover:opacity-80 flex flex-col justify-end items-start absolute top-0 w-full h-full p-1">
                    <h3 className="text-amber-400 font-bold">
                        {movie.original_title}
                    </h3>
                    <div className=" pr-1 w-full flex justify-between">
                        <p className="text-yellow-300 text-sm">
                            {movie.release_date}
                        </p>
                        <p className="text-yellow-200 text-sm">
                            {movie.vote_average}
                        </p>
                    </div>
                    <p className="text-[0.8rem] cursor-text text-white">
                        {movie.overview.slice(0, 100) + "..."}
                    </p>
                </div>
            </a>
        </>
    );
};

export default Card;
