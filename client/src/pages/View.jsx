import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchProductById } from '../api/api';
import { Box, Typography, CircularProgress, Card, CardContent } from '@mui/material';

const View = () => {
  const { id } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
  });

  if (isLoading) return <CircularProgress />;
  if (isError) return <Typography>Error loading product details</Typography>;

  const product = data?.data || {};

  const imagePath = product.image
    ? `http://localhost:3005/${
        product.image.startsWith('uploads')
          ? product.image.replace(/\\/g, '/')
          : `uploads/${product.image.replace(/\\/g, '/')}`
      }`
    : '/default.jpg';

  return (
    <Box display="flex" justifyContent="center" p={4}>
      <Card sx={{ maxWidth: 600 }}>
        <CardContent>
          <img
            src={imagePath}
            alt={product.name}
            style={{ width: '100%', height: 'auto', borderRadius: 8 }}
          />
          <Typography variant="h4" gutterBottom>{product.name}</Typography>
          <Typography variant="h6" color="text.secondary">Brand:{product.brand_name}</Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>{product.description}</Typography>
          <Typography sx={{ mt: 1 }} color="text.secondary">Color: {product.color?.join(', ')}</Typography>
          <Typography color="text.secondary">Size: {product.size?.join(', ')}</Typography>
          <Typography sx={{ mt: 1, fontWeight: 'bold' }}>Price: ₹{product.price}</Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default View;
