import React, { useContext } from "react";
import { Container, Row, Col, Figure } from 'react-bootstrap'
import { Link } from "react-router-dom";
import { Context } from "../App";


export default ({setToken, user})=>{
    const {api} = useContext(Context)
    const logout = e => {
        localStorage.removeItem("posos")
        setToken(false)
    } 
    console.log(user)
    if (!user) return <Container><p>Загрузка профиля...</p></Container>;
    console.log(user)
    return(<>
        <Container>
            {user.name &&
            <Row>
                <Col md={6}>
                    <h1>Профиль</h1>
                    {user.name && <h2>{user.name}</h2>}
                    {user.email && (
                        <a href={`mailto:${user.email}`}>{user.email}</a>
                    )}
                    {user.about && <p>{user.about}</p>}
                </Col>
                <Col md={6}>
                {user.avatar && (
                    <Figure>
                    <Figure.Image
                        src={user.avatar}
                        alt="Аватар пользователя"
                        rounded
                    />
                    <Figure.Caption>Аватар</Figure.Caption>
                    </Figure>
                )}
                </Col>
            </Row>}
        </Container>


            <Link to={"/primary"} onClick={logout}><p>Выйти</p></Link>
    </>
    )
}