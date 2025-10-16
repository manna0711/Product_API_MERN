import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Button, TextField, Typography } from '@mui/material';
import Swal from 'sweetalert2';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    brand_name: '',
    price: '',
    color: '',
    size: '',
    description: '',
  });
  const [image, setImage] = useState(null);
  const [existingImage, setExistingImage] = useState('');

  // Fetch product details on mount
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:3005/api/product/edit/${id}`);
        const { name, brand_name, price, color, size, description, image } = res.data.product;
        setForm({ name, brand_name, price, color, size, description });
        setExistingImage(image);
      } catch (err) {
        console.error('Failed to fetch product:', err);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleUpdate = async () => {
    const formData = new FormData();
    for (let key in form) {
      formData.append(key, form[key]);
    }
    if (image) {
      formData.append('image', image);
    }

    try {
      await axios.post(`http://localhost:3005/api/product/update/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      Swal.fire({
        icon: 'success',
        title: 'Product Updated!',
        text: 'Your product has been updated successfully.',
        confirmButtonColor: '#36454F',
      }).then(() => {
        navigate('/');
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Update Failed',
        text: 'Something went wrong while updating.',
      });
    }
  };

  return (
    <Box sx={{ p: 4, bgcolor: 'white', mx: 'auto', my: 4, width: 400 }}>
      <Typography variant="h6" gutterBottom>Edit Product</Typography>
      {['name', 'brand_name', 'price', 'color', 'size', 'description'].map((field) => (
        <TextField
          key={field}
          name={field}
          label={field}
          fullWidth
          margin="normal"
          value={form[field]}
          onChange={handleChange}
        />
      ))}

      <Button
        variant="outlined"
        component="label"
        fullWidth
        sx={{ mt: 2, backgroundColor: '#36454F', color: 'white' }}
      >
        Upload New Image
        <input type="file" accept="image/*" hidden onChange={handleImageChange} />
      </Button>

      {image ? (
        <Typography variant="body2" sx={{ mt: 1 }}>
          Selected: {image.name}
        </Typography>
      ) : (
        existingImage && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            Current Image: {existingImage.split('/').pop()}
          </Typography>
        )
      )}

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 3, backgroundColor: '#36454F' }}
        onClick={handleUpdate}
      >
        Update
      </Button>
    </Box>
  );
};

export default EditProduct;
