import Product from "./pages/Product"
import Local from "./Local"

export default class Api{
    constructor(t){
        this.path = "http://localhost:3000"
        this.token = t
    }
    getProducts(){
        return fetch(`${this.path}/products`,{
            headers:{
                "Authorization":`Bearer ${this.token}`}
            
        })
        .then(res=>res.json())
        .then(data=>data)
    }
    getProduct(id){
        return fetch(`${this.path}/products/${id}`,{
            headers:{
                "Authorization":`Bearer ${this.token}`}
            
        })}
    addProduct(body){
        return fetch(`${this.path}/products`,{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${this.token}`
            },
            body: JSON.stringify(body)
        })
    }
    updProduct(id,body){
        return fetch(`${this.path}/products/${id}`,{
        method:"PATCH" ,
        headers:{
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${this.token}`
                },
            body: JSON.stringify(body)
    })
    }

    delProduct(id){
        return fetch(`${this.path}/products/${id}`,{
            method:"DELETE",
            headers:{
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${this.token}`
                }})
    }
    logIn(body) { 
        return fetch(`${this.path}/signin`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"  ,
                "Accept": "application/json"
            },
            body: JSON.stringify(body)
        })
    }
      signUp(body) {
        return fetch(`${this.path}/signup`, {
          method: "POST",
          headers: {
           "Content-Type": "application/json",
           "Accept": "application/json"
         },
          body: JSON.stringify(body)
     })
    }
    setLike(id, flag) {
        const userId = Local.getItem("u", true)?.id;
        console.log(Local.getItem("u", true))
        if (!userId) {
            return Promise.reject(new Error("Пользователь не авторизован"));
        }
        
        return fetch(`${this.path}/products/${id}`, {
            headers: { Authorization: `Bearer ${this.token}` }
        })
        .then(res => res.json())
        .then(product => {
            const current = product.likes || [];
            const likes = flag
            ? [...new Set([...current, userId])]
                : current.filter(uid => uid !== userId);
                return fetch(`${this.path}/products/${id}`, {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${this.token}`
                    },
                    body: JSON.stringify({ likes })
                });
            });
    }
    setBasket(prodId,flag){
        const user = Local.getItem("u", true)
        
        if(!user){return (console.log("Вы не авторизованы"))}
       
        const userId = user.id
        
        return fetch(`${this.path}/users/${userId}`,{
            headers: {Authorization: `Bearer ${this.token}`}})
            .then(res=>res.json())
            .then(userData=>{
                const currentBasket = userData.basket || [] 

        const newBasket = flag
        ? [...new Set([ ...currentBasket , prodId])]
        : currentBasket.filter(id => id !== prodId )
        
        return fetch(`${this.path}/users/${userId}`,{
            method:"PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${this.token}`}
                ,
            body: JSON.stringify({ basket: newBasket })
            })
             .then(res => {
                if (!res.ok) throw new Error("Не удалось обновить корзину")
                user.basket = newBasket
                Local.setItem("u", user, true)
                return res.json()
            })
        })
    }
}
