import React, {useState} from "react";
import Logo from "../Logo"
import "./style.css" 
import {ReactComponent as FavIcon} from "./img/ic-favorites.svg"
import {ReactComponent as CartIcon} from "./img/ic-cart.svg"
import logoIcon from "./img/logo.jpg";


    export default({products})=>{
    const [text,changeText]=useState("")
    const[cnt, setCnt]=useState(0)
    const handler = e =>{
        changeText(e.target.value)
        const result = products.filter((el=>el.name.toLowerCase().search(e.target.value.toLowerCase()) !== -1))
        setCnt(result.length)
    }
    return<>
    <header>
        <Logo/>
        <input type="search" value={text}  onChange={handler}/>
        <div className="nav">
            <a href="#" ><FavIcon/></a>
            <a href="#"><CartIcon/></a>
            <a className="logoIcon" href="#">
                <img src={logoIcon} alt="Логотип" />
            </a>
        </div>
    </header>
    <div>
        {text ? `По запросу ${text} найдено ${cnt} позиций` : "Поиск" }
    </div>
    </>
    }
