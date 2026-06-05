import "./App.css"
import { useState } from "react";

function AppContainer() {

    let [data, setData] = useState(0);
    console.log(data);

    function funcPlus() {
        setData(data + 1);
    }

    function funcMinus() {
        setData(data - 1);
    }

    return (
        <div className="app">
            <h1 className="count">{data}</h1>
            <h1 className="name">counter</h1>
            <div className="controls">
                <button className="btn btn-plus" onClick={funcPlus}>+</button>
                <button className="btn btn-minus" onClick={funcMinus}>-</button>
            </div>
        </div>
    );
}

export default AppContainer;