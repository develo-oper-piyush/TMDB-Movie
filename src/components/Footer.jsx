import React from "react";

const Footer = () => {
    return <div className="w-screen bg-sec rounded-md text-white flex justify-start items-center font-gilroy-bold">
            <div className="ml-10 flex flex-col justify-center p-2 gap-0.5" >
                <ul className="list-disc font-gilroy" >
                    <a href="#" target="_blank">
                        <li>Movie 1</li>
                    </a>
                    <a href="#" target="_blank">
                        <li>Movie 2</li>
                    </a>
                    <a href="#" target="_blank">
                        <li>Movie 3</li>
                    </a>
                </ul>
            </div>
    </div>;
};

export default Footer;
