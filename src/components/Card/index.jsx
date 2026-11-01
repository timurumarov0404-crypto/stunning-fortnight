import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { HeartFill, Heart} from "react-bootstrap-icons"
import "./style.css"
import Local from "../../Local"

const Card = ({name, price, picture, id, likes = [], api, basket =[] }) => {
    const [Like,setLike]=useState(false)
    const imgStyle={
        backgroundImage:`url(${picture})`
    }
    useEffect(()=>{
        let id = Local.getItem("u",true).id
        if(likes.includes(id)){
            setLike(true) } 
    },[likes]
    )
    const likeHandler = e =>{
        e.stopPropagation();
        e.preventDefault();
        setLike(!Like)
        api.setLike(id, !Like)
        .then(res=>res.json())
    }         
    const basketHandler = e =>{
        e.stopPropagation();
        e.preventDefault();
        api.setBasket(id, true)
    console.log(basket)}
    return(<Link to={`/product/${id}`}>
        <div className="card">
            <div className="card__img" style={imgStyle}></div>
            <div className="card__price">{price}</div>
            <div className="card__text">{name}</div>
            {basket.includes(id) ?  <><Link to={"/basket"} className="btn" >В корзине</Link></> : <><button className="btn" onClick={basketHandler}>В корзину</button></> }
           <span className="card__like" onClick={likeHandler}> {Like ? <HeartFill/> :<Heart/>} </span>
        </div>
        </Link>
    )
}
export default Card