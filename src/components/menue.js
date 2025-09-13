
import { useContext,useState } from 'react';
import { EcommerceContext } from "../context/menueContext";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
export default function Menue(){
    const {products, setProducts,
    CartProduct, setCartProducts,
    addToCart, deleteProduct}=useContext(EcommerceContext)
    const [open, setOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const handleOpen = (product) => {
    addToCart(product); // يضيف المنتج للسلة
    setSelectedProduct(product); // يخزن المنتج عشان يظهر في الديالوج
    setOpen(true); // يفتح الديالوج
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProduct(null);
  };


    return(
      <div className="products" style={{textAlign:"center"}}>
      <h1>Products</h1>
      <div className='products-grid'>
        {
        products.map((product)=>{
           return(
            <Card sx={{ maxWidth: 345 }} className="product-card" key={product.id}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product.image}
          alt={product.title}
        />
        <CardContent>
          
          <h3>{product.title}</h3>
            
        </CardContent>
      </CardActionArea>
      <CardActions style={{textAlign:"center",marginLeft:"20px"}}>
        <p style={{color:"red"}}>${product.price}</p>
        <button onClick={() => handleOpen(product)}>Add to Cart</button>
      </CardActions>
    </Card>
           )})
      }
      </div>
      {/* Dialog */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Added susseccefully To The Cart ✅</DialogTitle>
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