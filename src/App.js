import React, { useEffect, useState } from "react";
import {EcommerceContext} from './context/menueContext'
import axios from "axios"
import "./App.css"; 
import { Routes, Route, Link } from "react-router-dom";
import Menue from './components/menue'
import Cart from './components/cart'
import { BrowserRouter } from "react-router-dom";
import { createSvgIcon } from '@mui/material/utils';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ToggleButtons from './components/toggler'
import Login from './components/login';
import Register from './components/register';

const HomeIcon = createSvgIcon(
  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />,
  'Home',
);

function App() {
    const[products,setProducts]=useState([]);
    const [erorr,setErorr]=useState("");
    const [CartProduct,setCartProducts]=useState([])
    const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  
    const url="https://fakestoreapi.com/products";
    useEffect(()=>{
      axios.get(url)
      .then((response)=>{
        console.log(response.data)
        setProducts(response.data)
        
      })
      .catch((erorr)=>{
        alert(erorr)
      })

    },[])
    const [isOpen, setIsOpen] = useState(false);

    function toggleAside() {
      setIsOpen(!isOpen);

   }
   function closeside(){
    setIsOpen(false)
   }
   useEffect(() => {
    const handleScroll = () => {
      setIsOpen(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

    function addToCart(product){
      console.log(product)
      let All=[...CartProduct,product]
      localStorage.setItem("products",JSON.stringify(All))
      setCartProducts(All)
      
    }
    function deleteProduct(id){
      const newCart =[...CartProduct]
      newCart.splice(id,1);
      localStorage.setItem("products",JSON.stringify(newCart))
      setCartProducts(newCart)
    }
     //const Product=JSON.parse(localStorage.getItem("products"))
     
        useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("products")) || [];
    setCartProducts(savedCart);
  }, []);
  let TotalPrice=0;


     
   if (!isLoggedIn) {
    return showRegister ? (
      <Register switchToLogin={() => setShowRegister(false)} />
    ) : (
      <Login 
        setIsLoggedIn={setIsLoggedIn} 
        switchToRegister={() => setShowRegister(true)} 
      />
    );
  }  
    

  return (
    <EcommerceContext.Provider value={{
    products, setProducts,
    CartProduct, setCartProducts,
    addToCart, deleteProduct
    }}>
      <BrowserRouter>
      <div className="app">
      {/* <h2 className="logo">E-commerce</h2> */}
      <div className="content">
        <div className="toggler" onClick={toggleAside}>
        <ToggleButtons />
        </div>

        <ul className={`aside ${isOpen ? "open" : ""}`} id="sideMenue">
          <div className="inner">
            <li><Link to="/" className="link" onClick={()=>{closeside()}}> <HomeIcon  className="icon"/>Products</Link></li>
            <li><Link to="/cart" className="link2" onClick={()=>{closeside()}}><ShoppingCartIcon className="icon"/>Cart</Link></li>
            {/* <div style={{margin:"40px 5px"}}>
            <Link to="/login" className="login" >Login</Link>
             <Link to="/register"  style={{marginLeft:"10px"}} className="login">Register</Link>
            </div> */}
            
          </div>
        </ul>
      
      
        <Routes>
          
        
          <Route path="/" element={<Menue />} />
          <Route path="/cart" element={<Cart />} />
          {/* <Route path="/login"  element={<Login setIsLoggedIn={setIsLoggedIn} switchToRegister={() => setShowRegister(true)} />}/>
          <Route path="/register" element={<Register switchToLogin={() => setShowRegister(false)} />}  /> */}
        </Routes>
      
      
      </div>
      
    </div>
      </BrowserRouter>
      
    </EcommerceContext.Provider>
    
  );
}

export default App;
