import React from "react";

const Dropdown = (props) => {
    return (
        <div className="dropdown dropdown-start">
            <div tabIndex={0} role="button" className="btn transition-all duration-200 m-1">
                {props.title}
            </div>
            <ul
                tabIndex={0}
                className="dropdown-content menu bg-base-100 rounded-box z-1 w-30 p-2 shadow-sm font-bold"
            >
                <li>
                    <a>{props.item1}</a>
                </li>
                <li>
                    <a>{props.item1}</a>
                </li>
            </ul>
        </div>
    );
};

export default Dropdown;
