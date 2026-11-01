import React,{useState, useEffect} from "react"
import Catalog from "./pages/Catalog"
import Product from "./pages/Product"
import Primary from "./pages/Primary"
import Profile from "./pages/profile"
import AddUser from "./pages/AddUser"
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header"
import Footer from "./components/Footer"
import Modal from "./components/Modal"
import Local from "./Local.js"
import Single from "./pages/Single.jsx"


import data from "./assets/data.json"


import {Container, Row, Col} from "react-bootstrap"
import 'bootstrap/dist/css/bootstrap.min.css'  

import Api from "./Api"
import AddProduct from "./pages/AddProduct.jsx"
import BasketOfGoods from "./pages/BasketOfGoods.jsx"

const Context = React.createContext({})

const App = ()=> {
    const [goods, setGoods]= useState([])
    const [data, setData]= useState([])
    const [token, setToken]=useState(Local.getItem("posos"))
    const [popupState,changePopupState]=useState(false)
    const [api,setApi]=useState(new Api(token))
    const [user,setUser]=useState(Local.getItem("u", true))
    const [likeIds, setLikeIds] = useState([])
    const [basket, setBasket]=useState([])
    
    const [products, setProducts] = useState([])
    const [searchText, search] = useState([])

    useEffect(()=>{
        setApi(new Api(token)) 
      },[token])

   useEffect(() => { 
    api.getProducts()
      .then(products => {
        setGoods(products);
        setData(products);
      })
  }, [api])
    const updateProductLikes = (productId, newLikes) => {
        setGoods(prevGoods =>
            prevGoods.map(product =>
                product.id === productId ? { ...product, likes: newLikes } : product )
    );}

     useEffect(()=>{
        const usId = Local.getItem(`u`, true).id
        console.log(user)
          if (!usId) {
            setLikeIds([]);
            return;
            } 
        const likedProductIds = goods.filter(product=>Array.isArray(product.likes) && product.likes.includes(usId)).map(product => product.id)
        setLikeIds(likedProductIds)
        setProducts(goods)
        setBasket(user.basket)
     }, [goods,user])
    return  <Context.Provider value={{
        setGoods:setGoods,
        api:api,
        setApi:setApi,
        goods:goods,
        products:products,
        searchText:searchText,
        setProducts: setProducts,
        search: search
    }}>
    <div className="wrapper">
        <Header  
            update={setGoods}  
            changeActiveHeader={changePopupState} 
            user={!!token} 
            setToken={setToken} 
            setUser={setUser}
            cntLikes={likeIds.length}
            role={user.role}
        />   
        <Routes>
        <Route path="/" element={<Navigate to="/primary" replace />} />
        <Route path="/catalog" element={<Catalog 
            user={!!token}
            api={api}
            basket={basket}
            updateProductLikes={updateProductLikes}
            />} />
        <Route path="/basket" element={<BasketOfGoods/>}/>
        <Route path="/single/:id" element={<Single/>}/>
        <Route path="/product/:id" element={ <Product api={api} role={user.role}/> }/>
        <Route path="/primary" element={<Primary api={api} updateProductLikes={updateProductLikes}/>} />
        <Route path="*" element={<div>Страница не найдена</div>} />
        <Route path="/add" element={<AddProduct/>} />
        <Route path="/profile" element={<Profile Api={api} setToken={setToken} user={user}/>}/>
        <Route path="/addUser" element={<AddUser setPopup={changePopupState}/>}/>
      </Routes>
        <Footer/>
        {!token && <Modal 
            isActive={popupState} 
            changeActive={changePopupState} 
            setToken={setToken} api={api} 
            setUser={setUser} 
        />} 
    </div>
        </Context.Provider>    
}

export {App, Context} 