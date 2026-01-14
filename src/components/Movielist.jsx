import React from "react";
import Dropdown from "./DaisyUI/Dropdown";

const Movielist = () => {
    const filterHandler = (rate) => {
        
    };

    return (
        <div className="w-screen p-1 pl-6 pr-8 bg-sec flex justify-between font-gilroy text-white">
            <h1 className="text-emerald-500 font-gilroy-bold text-2xl ">
                Popular
            </h1>
            <div className="flex justify-between items-center gap-2">
                <p
                    onClick={filterHandler(8)}
                    className="underline-animate cursor-pointer"
                >
                    8+ star
                </p>
                <p
                    onClick={filterHandler(7)}
                    className="underline-animate cursor-pointer"
                >
                    7+ star
                </p>
                <p
                    onClick={filterHandler(6)}
                    className="underline-animate cursor-pointer"
                >
                    6+ star
                </p>
                <Dropdown
                    title={"SortBy"}
                    item1={"Movie name"}
                    item2={"Rating"}
                />
                <Dropdown
                    title={"Ascending"}
                    item1={"Descending"}
                    item2={"Rating"}
                />
            </div>
        </div>
    );
};

export default Movielist;
