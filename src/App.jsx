import React from "react"
import Card from "./components/Card"

import data from "./assets/data.json"

class App extends React.Component{
    render(){
        return(
            <div className="wrapper">
                <div className="cards-container">
                    {data.map((d , i) => <Card 
                        key={i}
                        img={d.picture}
                        text={d.name}
                        prise={d.price}
                        />)}
                </div>
            </div>
        )  
    }
}

export default App 