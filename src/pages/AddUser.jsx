import React,{useState,useContext} from "react";
import { Context } from "../App";
import {Container, Row, Col, Form, Button, Image} from "react-bootstrap"

export default ({setPopup})=>{
    const {api, setGoods}=useContext(Context)

    const [inp1, setInp1]= useState("")
    const [inp2, setInp2]= useState("")
    const [inp3, setInp3]= useState("")
    const [inp4, setInp4]= useState("")
    const [inp5, setInp5]= useState("")
    const [inp6, setInp6]= useState("")


    const handler = (e) => {
        e.preventDefault
        const body ={
            "email": inp2 ,
            "password":inp3,
            "name": inp1 ,
            "about": inp6 ,
            "avatar":inp4 ,
            "role":inp5
        }
        api.signUp(body)
            .then(res=>res.json())
    
        
    }
    return(<>
        <Container>
            <Row className="py-5">
                        <Col xs={12} >
                            <h2>добавить товар</h2>
                        </Col>
                        <Col xs={6} >
                            <Form onSubmit={handler}>
                                <Form.Group>
                                    <Form.Label>Ник</Form.Label>
                                    <Form.Control value={inp1} onChange={e=>setInp1(e.target.value)} type="text"></Form.Control>
                                </Form.Group>
                                <Form.Group>
                                    <Form.Label>Маил</Form.Label>
                                    <Form.Control value={inp2} onChange={e=>setInp2(e.target.value)} type="email"></Form.Control>
                                </Form.Group>
                                <Form.Group>
                                    <Form.Label>Пароль</Form.Label>
                                    <Form.Control value={inp3} onChange={e=>setInp3(e.target.value)} type="password"></Form.Control>
                                </Form.Group>
                                <Form.Group>
                                    <Form.Label>Аватар</Form.Label>
                                    <Form.Control value={inp4} onChange={e=>setInp4(e.target.value)} type="link" ></Form.Control>
                                </Form.Group>
                                <Form.Group>
                                    <Form.Label>Роль</Form.Label>
                                    <Form.Control value={inp5} onChange={e=>setInp5(e.target.value)} type="text"></Form.Control>
                                </Form.Group>
                                <Form.Group>
                                    <Form.Label>О себе</Form.Label>
                                    <Form.Control value={inp6} onChange={e=>setInp6(e.target.value)} as="textarea"></Form.Control>
                                </Form.Group>
                                <Button type="submit" className="btn-warning">Продолжить</Button>
                            </Form>
                        </Col>
                        <Col xs={6} >
                            {inp4 && <Image src={inp4} className="w-100"/>}
                        </Col>
                    </Row>
        </Container>
    </>
    )
}