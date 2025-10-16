import { Box, Button, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // Import SweetAlert

const AddProduct = () => {
    const [form, setForm] = useState({
        name: '',
        brand_name: '',
        price: '',
        color: '',
        size: '',
        description:''
    });

    const [image, setImage] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    const handleSubmit = async () => {
        const formData = new FormData();
        for (let key in form) {
            formData.append(key, form[key]);
        }
        if (image) {
            formData.append('image', image);
        }

        // console.log("Sending this data:");
        // for (let pair of formData.entries()) {
        //     console.log(`${pair[0]}:`, pair[1]);
        // }

        try {
            await axios.post('http://localhost:3005/api/create/product', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            Swal.fire({
                icon: 'success',
                title: 'Product Uploaded!',
                text: 'Your product has been added successfully.',
                confirmButtonColor: '#36454F'
            }).then(() => {
                navigate('/');
            });

        } catch (err) {
            console.error(err);
            Swal.fire({
                icon: 'error',
                title: 'Upload Failed',
                text: 'There was an error uploading the product.',
                confirmButtonColor: '#d33'
            });
        }
    };

    return (
        <Box sx={{ p: 4, bgcolor: 'white', mx: 'auto', my: 4, width: 400 }}>
            <Typography variant="h6" gutterBottom>Add Product</Typography>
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
                Upload Image
                <input type="file" hidden onChange={handleImageChange} />
            </Button>

            {image && (
                <Typography variant="body2" sx={{ mt: 1 }}>
                    Selected: {image.name}
                </Typography>
            )}

            <Button
                fullWidth
                variant="contained"
                sx={{ mt: 3, backgroundColor: '#36454F' }}
                onClick={handleSubmit}
            >
                Submit
            </Button>
        </Box>
    );
};

export default AddProduct;
