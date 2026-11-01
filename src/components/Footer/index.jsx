import React from "react"
import "./style.css"

export default ()=>{
    return(
        <footer>
            <div className="left">
                <a href="#" ><div className="img"></div></a>
                <a href="#" className="text min"> Какой-то текст я хз</a>
            </div>
             <div className="links min">
                <a href="#">Каталог</a>
                <a href="#">Часто спрашивают</a>
                <a href="#">Акции</a>
                <a href="#">Оплата и доставка</a>
                <a href="#">Новости</a>
                <a href="#">Обратная связь</a>
                <a href="#">Статьи</a>
                <a href="#">контакты</a>
            </div>
            <div className="komp">
                <a href="#" className="large">Мы на связи</a>
                <a href="#">8 (999) 00-00-00</a>
                <a href="#">timurumarov633$MAIL.RU</a>
                <div className="brands ">
                    <a href="#"><i className="fa-brands fa-telegram"></i></a>
                    <a href="#"><i className="fa-brands fa-whatsapp"></i></a>
                    <a href="#"><i className="fa-brands fa-viber"></i></a>
                    <a href="#"><i className="fa-brands fa-vk"></i></a>
                    <a href="#"><i className="fa-brands fa-instagram"></i></a>
                </div>
            </div>
        </footer>
    )
}
