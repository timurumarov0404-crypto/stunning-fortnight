import React, {useState, useEffect, useContext} from "react"
import Logo from "../Logo"
import "./style.css" 
import {ReactComponent as FavIcon} from "./img/ic-favorites.svg"
import {ReactComponent as CartIcon} from "./img/ic-cart.svg"
import logoIcon from "./img/logo.jpg"
import {BoxArrowInRight,BoxArrowRight, PlusCircle} from "react-bootstrap-icons"
import { Link } from "react-router-dom"
import Local from "../../Local"

import { Context } from "../../App"


export default({  changeActiveHeader, user, setToken, setUser, cntLikes, role })=>{
    const {searchText,search,setProducts,products,goods}= useContext(Context)
    
    const handler = e =>{
        search(e.target.value)
        const result = goods.filter((el=>el.name.toLowerCase().search(e.target.value.toLowerCase()) !== -1))
        setProducts(result)
    }
    const logout = e => {
        localStorage.removeItem("posos")
        localStorage.removeItem("u")
        setToken(false)
        setUser({})
    }
    return<>
    <header>
        <Logo/>
        <input type="search" value={searchText}  onChange={handler}/>
        <div className="nav">
            {user && <a href="#" ><FavIcon/></a>}
            {user && <a className="cntLikes">{cntLikes}</a>}
            {user && <Link to={"/basket"} ><CartIcon/></Link>}
            {user && <Link to={"/profile"} className="logoIcon"><img src={logoIcon} alt="Логотип" /></Link>}
            {user && <Link to={"/primary"} onClick={logout}><BoxArrowRight/></Link>}
            {!user && <a  onClick={e =>{e.preventDefault(); changeActiveHeader(true)}} href="#"><BoxArrowInRight/></a>}
            {user && role==="creator" && <Link to={"/add"}><PlusCircle/></Link>}
        </div>
    </header>
    
    </>
    }
