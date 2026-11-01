import React,{useState} from "react";
import Card from "../components/Card"
import Header from "../components/Header"
import Footer from "../components/Footer"

import data from "../../db.json"


import {Container, Row, Col, Figure, Table, ButtonGroup, Button, Alert  } from "react-bootstrap";
import {Truck} from "react-bootstrap-icons"

function ProductsSlider({ title, data, api }) {
  const [offset, setOffset] = useState(0);
  const cardWidth = 216;
  const visibleCards = 4;
  const maxOffset = Math.max(0, (data.length - visibleCards) * cardWidth);

  const scroll = (dir) => {
    const newOffset = offset + dir * cardWidth;
    if (newOffset >= 0 && newOffset <= maxOffset) {
      setOffset(newOffset);
    }
  };

  return (
    <>
      <Row style={{ marginLeft: 0, marginRight: 0, marginBottom: '16px' }}>
        <Col xs={12} style={{ padding: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ margin: 0, fontWeight: 'bold' }}>{title}</p>
            <ButtonGroup style={{ gap: '8px' }}>
              <Button size="sm" variant="light" onClick={() => scroll(-1)} disabled={offset === 0}>
                {"<"}
              </Button>
              <Button size="sm" variant="light" onClick={() => scroll(1)} disabled={offset >= maxOffset}>
                {">"}
              </Button>
            </ButtonGroup>
          </div>
        </Col>
      </Row>

      <div style={{ overflow: 'hidden', margin: '0 -15px' }}>
        <div
          style={{
            display: 'flex',
            gap: '16px',
            padding: '8px 15px',
            transform: `translateX(-${offset}px)`,
            transition: 'transform 0.3s ease',
          }}
        >
          {data.map((product) => (
            <div key={product.id} style={{ flex: '0 0 200px' }}>
              <Card {...product} api={api} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default function Primary({ api, updateProductLikes={updateProductLikes} }) {
  return (
    <>
      <Container fluid style={{ padding: 0, backgroundColor: "#FAD94C", justifyContent: "center" }}>
        <Row>
          <Col xs={9}>
            <p>Оригинальные товары с доставкой по России</p>
          </Col>
          <Col xs={3}>
            <Button size="sm" variant="light" style={{ backgroundColor: "#ffffff" }} active href="Catalog">
              Каталог
            </Button>
          </Col>
        </Row>
      </Container>

      <Container className="groups">
        <ProductsSlider updateProductLikes={updateProductLikes} title="Хиты"api={api} data={data.products.filter(product => product.isFavorite === true)} />

        <ProductsSlider updateProductLikes={updateProductLikes} title="Геймпады" api={api} data={data.products.filter(product=> product.name.toLowerCase().includes("геймпад"))} />

        <ProductsSlider updateProductLikes={updateProductLikes} title="Новости" api={api} data={data.products.slice(1)} />

        <ProductsSlider updateProductLikes={updateProductLikes} title="Вы смотрели" api={api} data={data.products.slice(12, 20)} />
      </Container>
    </>
  );
}