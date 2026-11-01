import React,{use, useContext, useState} from "react";
import {Form,Button} from "react-bootstrap";
import {XCircle} from "react-bootstrap-icons"
import "bootstrap/dist/css/bootstrap.min.css"
import "./style.css"
import Local from "../../Local";
import { Context } from "../../App";
import { Link } from "react-router-dom";

export default ({isActive, changeActive , setToken,setUser})=>{
    const {api} = useContext(Context)
    const[email,setEmail]=useState("")
    const[pwd,setPwd]=useState("")
    const handler = e => {
        e.preventDefault()
        api.logIn({"email":email,"password":pwd})
            .then(res=>res.json())
            .then(data=>{
                 Local.setItem("posos",data.accessToken)
                 Local.setItem("u",data.user,true)
                 setToken(data.accessToken)
                 setUser(data.user)        
                 setEmail("")
                 setPwd("")
                 changeActive(false)
                })
    }
    return <div className={isActive ? "popup-box active" : "popup-box"}> 
                <div className="popup">
                    <XCircle className="popup-close" onClick={e => {changeActive(false)}}/>
                    <Form onSubmit={handler}>
                        <Form.Group>
                            <Form.Label>Маил</Form.Label>
                            <Form.Control type="email" value={email} autoComplete="current-email" onChange={e => setEmail(e.target.value)} />
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Пароль</Form.Label>
                            <Form.Control type="password" value={pwd} autoComplete="current-password" onChange={e => setPwd(e.target.value) } />
                        </Form.Group>
                        <Button type="submit" variant="warning" >Войти</Button>
                        <Link to={"/addUser"}><Button type="button" variant="warning" onClick={e=>changeActive(false)}>Зарегаться</Button></Link>
                    </Form>
                </div>
            </div>
}