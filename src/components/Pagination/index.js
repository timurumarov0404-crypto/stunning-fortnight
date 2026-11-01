import React, { useEffect, useState } from "react";

export default ({hook}) =>{
    const [pages, setPages] = useState([])
    useEffect(()=>{
        const arr = []
        for(let i=1;i<=hook.maxPage;i++){
            arr.push(i)
        }
        setPages(arr)
    }, [hook])
    return  <div className="pagination">
        <button disabled={hook.page===1} onClick={()=>{hook.prev()}}>&lt;</button>
            {pages.map(p => {
                return <button 
                key={p} 
                onClick={()=>{hook.change(p)}} 
                style={{backgroundColor: hook.page === p ? "var(--main-color)" :"initial" }}    
            >{p}</button>})}
        <button disabled={hook.page===hook.maxPage} onClick={()=>{hook.next()}}>&gt;</button>
    </div>
}