import React from "react";
import DarkMode from "./ToggleSwitch";

const Navbar = () => {
    return (
        <div className="w-screen h-15 flex justify-between items-center text-white font-gilroy bg-sec rounded-md relative top-0.5">
            <h1 className="text-xl flex items-center justify-center gap-5">
                <img
                    src="/images/movie.png"
                    alt="icon"
                    className="ml-4 scale-75 mb-3 select-none cursor-pointer w-10 h-10"
                />
                <p className="cursor-pointer">Movies</p>
            </h1>
            <ul className="mr-10 text-lg flex justify-between items-center gap-5">
                <DarkMode className = "scale-50 mt-1" />
                <a href="#" target="_blank" rel="noopener noreferrer">
                    <li>Home</li>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer">
                    <li>About</li>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer">
                    <li>Contact Us</li>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer">
                    <li>Your Account</li>
                </a>
            </ul>
        </div>
    );
};

export default Navbar;
