import React from "react";
import './stepbar.css';

export default function Step(props) {
    return (
        <div className={"stepBlock" + (props.selected ? " selected" : "")}>
            <div className="circleWrapper" onClick={() => props.updateStep(props.index + 1)}>
                <div className="circle" style={{position: "relative"}}>
                    <span className="m-0 p-0" style={{position: "absolute"}}>{props.index + 1}</span>
                </div>
            </div>
            <span>{props.label}</span>
        </div>
    )
}