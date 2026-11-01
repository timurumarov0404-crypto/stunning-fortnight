import React, {useEffect, useState} from "react";
import data from "../assets/data.json"
import {Container, Row, Col, Figure, Table, ButtonGroup, Button, Alert  } from "react-bootstrap";
import {Truck} from "react-bootstrap-icons"
import { Link, useParams } from "react-router-dom";
import {XCircle, CheckCircle, PencilSquare} from "react-bootstrap-icons"


export default ({api, role})=>{
    const [product,setProduct]=useState({})
    const [cnt, setCnt]=useState(0)
    let params = useParams()
    console.log(params)
    useEffect(()=>{
        api.getProduct(params.id)
        .then(res=>res.json())
        .then(data=>{
            setProduct(data)})
        }
        ,[])
    let p = data[params.id-1]
    return <Container>
        <Row>
            <Col xs={12}>
            {role==="creator" ? <><Link to={`/single/${p.id}`} > <PencilSquare/></Link>  <h1>{p.name}</h1> </> : <h1>{p.name}</h1>}
            </Col>
            <Col xs={12} md={8}>
                <Figure>
                     <Figure.Image src={p.picture} /> 
                </Figure>
            </Col>
            <Col xs={12} md={4}>
                {p.discount && <small><del>{p.price}</del></small>}₽ 
                <div><strong className={p.discount ? "text-danger" : "text-dark"}>{Math.ceil(p.price *((100-p.discount)/100))}₽ </strong></div>
                <Row>
                    <Col md={6}>
                    <ButtonGroup >
                        <Button size="sm" variant="light" disabled={!cnt} onClick={e => setCnt(cnt-1)}>-</Button>
                        <Button size="sm" variant="light" disabled={cnt} >{cnt}</Button>
                        <Button size="sm" variant="light" onClick={e => setCnt(cnt+1)}>+</Button>
                    </ButtonGroup>
                    </Col>
                    <Col md={6}>
                    <Button size="sm" variant="warning">В корзину</Button>
                    </Col>
                </Row>
                <Alert variant="sesecondary" className="mt-3"><Truck/><small>Доставка по всему миру!</small></Alert>
            </Col>
            <Col xs={12}>
                <h2>Описание</h2>
                <p>{p.description}</p>
            </Col>
            <Col xs={12}>
                <h3>Характеристики</h3>
                <Table>
                    <tbody>
                        <tr>
                            <th>Вес</th>
                            <td>{p.wight}</td>
                        </tr>
                        <tr>
                            <th>Цена</th>
                            <td>{p.price} ₽ </td>
                        </tr>
                        <tr>
                            <th>Польза</th>
                            <td>{p.description}</td>
                        </tr>
                    </tbody>
                </Table>
            </Col>
            <Col ex={12}>
                <h2>Отзывы</h2>
            </Col>
        </Row>
    </Container>
}