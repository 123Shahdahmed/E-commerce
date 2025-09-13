import {useContext,useState} from 'react';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { EcommerceContext } from "../context/menueContext";
export default function Cart(){
    const {products, setProducts,
    CartProduct, setCartProducts,
    addToCart, deleteProduct}=useContext(EcommerceContext);
     const [open, setopen] = useState(false);
        const [selectedProduct, setSelectedProduct] = useState(null);
    
        const handleopen = (product,index) => {
        deleteProduct(index); 
        setopen(true); 
      };
    
      const handleClose = () => {
        setopen(false);
        setSelectedProduct(null);
      };
    let TotalPrice=0;
    return(
        <div className="cart">
        <h2>Cart</h2>
        {
          
          CartProduct.map((cartproduct,index)=>{
            
            TotalPrice+=cartproduct.price;
            return(
              <div className="cart-item" key={cartproduct.id}>
              <img src={cartproduct.image} alt={cartproduct.title} />
                <h3>{cartproduct.title}</h3>
                <p style={{color:"red"}}>${cartproduct.price}</p>
                <button onClick={() => handleopen(cartproduct, index)}>Remove</button>
          
            </div>
            )
            
          })
          // 
        }
        <h2><span className="Price">TOTAL PRICE:</span> ${TotalPrice}</h2>
         {/* Dialog */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Removed susseccefully To The Cart ✅</DialogTitle>
        <DialogContent>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
      </div>

    );
}