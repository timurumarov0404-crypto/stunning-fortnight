import React,{useState} from "react"
import Card from "./components/Card"
import Header from "./components/Header"

import data from "./assets/data.json"


const App = ()=> {
    const [goods, setcoods]= useState(data) 
        return(
            <div className="wrapper">
                    <Header products={goods}/>                   
                <div className="cards-container">
                    {goods.map((d , i) => <Card 
                        key={i}
                        img={d.picture}
                        text={d.name}
                        prise={d.price}
                        />)}
                </div>
            </div>
        )  
}

export default App 