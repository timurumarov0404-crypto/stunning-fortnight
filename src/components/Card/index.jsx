import React from "react"
import "./style.css"

const Card = ({text, prise, img}) => {
    const imgStyle={
        backgroundImage:`url(${img})`
    }
    return(
        <div className="card">
            <div className="card__img" style={imgStyle}></div>
            <div className="card__price">{prise}</div>
            <div className="card__text">{text}</div>
            <button className="btn" >В корзину</button>
        </div>
    )
}
export default Card