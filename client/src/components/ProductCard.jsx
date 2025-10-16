import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const ProductCard = ({ product, isLoggedIn, setModalOpen, setRedirectToProduct, onProductDeleted }) => {
  // console.log("Product image URL:", product.image);
  const imagePath = product.image
    ? `http://localhost:3005/${product.image.startsWith('uploads')
      ? product.image.replace(/\\/g, '/')
      : `uploads/${product.image.replace(/\\/g, '/')}`
    }`
    : '/default.jpg';

  const navigate = useNavigate();

  const handleViewClick = () => {
    if (!isLoggedIn) {
      Swal.fire({
        icon: 'warning',
        title: 'Login Required',
        text: 'Please login first to view this page.',
        confirmButtonText: 'OK',
        confirmButtonColor: '#36454F'
      }).then(() => {
        setRedirectToProduct(product._id);
        setModalOpen(true); // Open the login modal
      });
      return;
    }

    navigate(`/product/${product._id}`);
  };

  //Function for delete button
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to delete this product?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#999',
      confirmButtonText: 'Yes, delete it!'
    });

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`http://localhost:3005/api/product/delete/${id}`);
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Product has been deleted.',
          confirmButtonColor: '#36454F'
        });

        // Notify parent to refresh product list
        if (onProductDeleted) {
          onProductDeleted(id);
        }
      } catch (err) {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Failed',
          text: 'Could not delete product.'
        });
      }
    }
  };

  return (
    <Card sx={{ margin: 2, width: 250 }}>
      <CardContent>
        <img src={imagePath} alt={product.name} style={{ width: '100px', height: 'auto' }} />
        <Typography variant="h6">{product.name}</Typography>
        {/* <Typography color="text.secondary">{product.brand_name}</Typography> */}
        <Typography>({product.color.join(', ')})</Typography>
        {/* <Typography>Size: {product.size.join(', ')}</Typography> */}
        {/* <Typography variant="body2" color="text.secondary" sx={{ marginBottom: 1 }}>
          {product.description}
        </Typography> */}
        <Typography>₹{product.price}</Typography>

        {/* View Button */}
        <Button
          variant="contained"
          size="small"
          fullWidth
          sx={{ marginTop: 1, backgroundColor: '#36454F', color: 'white' }}
          onClick={handleViewClick}
        >
          View
        </Button>
        {isLoggedIn && (
          <Box display="flex" gap={1} mt={1}>
            <Button
              variant="outlined"
              size="small"
              sx={{ color: '#36454F', borderColor: '#36454F' }}
              onClick={() => navigate(`/edit-product/${product._id}`)}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              size="small"
              color="error"
              onClick={() => handleDelete(product._id)}
            >
              Delete
            </Button>
          </Box>
        )}
      </CardContent>
    </Card>
  )
};

export default ProductCard;
