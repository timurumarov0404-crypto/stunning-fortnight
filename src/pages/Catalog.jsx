import React, {useContext} from "react";
import Card from "../components/Card";
import { Context } from "../App";
import usePagination from "../hooks/usePagination";
import Pagination from "../components/Pagination";

export default ({ user,likes, updateProductLikes, basket}) => {
    const {searchText, api,  products,goods} = useContext(Context)
    const paginate = usePagination(products, 16)
    return (<>
                <div className="cards-container">
                    {user ? (
                        <>
                            {!searchText && goods.length > 0 && paginate.pageData().map((d, i) => (
                                <Card key={d.id} {...d} basket={basket} api={api} updateProductLikes={updateProductLikes} />
                            ))}
                            {searchText && <div style={{gridColumnEnd:`span 4`}}>
                                {products.length
                                    ? <>По запросу <b>{searchText}</b> найдено {products.length} позиций</>  
                                    : <>по запросу <b>{searchText}</b> не найдено товаров</>
                                }
                                    </div>}
                            {searchText && paginate.pageData().map((d, i) => (
                                <Card key={d.id} {...d} api={api} basket={basket} updateProductLikes={updateProductLikes} />
                            ))}
                        </>
                    ) : (
                        <div style={{gridColumnEnd:"span 4", textAlign:"center"}}>Чтобы увидеть каталог войдите в аккаунт</div>
                    )}
                </div>
                <Pagination hook={paginate}/>
            </>);
};