import React, { useState, useContext, useEffect} from "react";
import { Context } from "../App";
import Product from "./Product";
import { useParams } from "react-router-dom";
import {XCircle, CheckCircle, PencilSquare} from "react-bootstrap-icons"
import {Container, Row, Col, Form, Button, Image} from "react-bootstrap"




    
export default ()=>{
    const {api,goods, setGoods}=useContext(Context)
    const [product,setProduct]=useState({})
    const [name, setName]=useState(product.name || "")
        
    const [cnt,setCnt]=useState(0)
    const params = useParams()
    useEffect(()=>{
        api.getProduct(params.id)
            .then(res=>res.json())
            .then(data=>{
                console.log(data)
                setProduct(data)
                setName(data.name)
            })
    },[])
    
     const [inp1, setInp1]= useState("")
    const [inp2, setInp2]= useState("")
    const [inp3, setInp3]= useState("")
    const [inp4, setInp4]= useState("0")
    const [inp5, setInp5]= useState("")
    const [inp6, setInp6]= useState("")

    useEffect(() => {
        if (product && product.id) {
            setInp1(product.name || "");
            setInp2(product.picture || "");
            setInp3(product.price?.toString() || "");
            setInp4(product.discount?.toString() || "0");
            setInp5(product.wight || "");
            setInp6(product.description || "");
        }
}, [product]);

    const handler = e =>{
        e.preventDefault();
        const body = {
            picture:inp2,
            name:inp1,
            price:+inp3,
            discount:+inp4,
            wight:inp5,
            description:inp6
        }
        
        api.updProduct(params.id,body)
    }

    return <Container>
        <Row className="py-5">
            <Col xs={12} >
                <h2>добавить товар</h2>
            </Col>
            <Col xs={6} >
                <Form onSubmit={handler}>
                    <Form.Group>
                        <Form.Label>Название товара</Form.Label>
                        <Form.Control value={inp1} onChange={e=>setInp1(e.target.value)} type="text"></Form.Control>
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Ссылка на изображение</Form.Label>
                        <Form.Control value={inp2} onChange={e=>setInp2(e.target.value)} type="link"></Form.Control>
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Цена</Form.Label>
                        <Form.Control value={inp3} onChange={e=>setInp3(e.target.value)} type="number"></Form.Control>
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Процент скидки</Form.Label>
                        <Form.Select value={inp4} onChange={e=>setInp4(e.target.value)} > 
                            <option value="0">Без скидки</option>
                            <option value="5">5%</option>
                            <option value="10">10%</option>
                            <option value="15">15%</option>
                            <option value="25">25%</option>
                        </Form.Select>
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Вес</Form.Label>
                        <Form.Control value={inp5} onChange={e=>setInp5(e.target.value)} type="text"></Form.Control>
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Описание</Form.Label>
                        <Form.Control value={inp6} onChange={e=>setInp6(e.target.value)} as="textarea"></Form.Control>
                    </Form.Group>
                    <Button type="submit" className="btn-warning"></Button>
                </Form>
            </Col>
            <Col xs={6} >
                {inp2 && <Image src={inp2} className="w-100"/>}
            </Col>
        </Row>
    </Container>
}