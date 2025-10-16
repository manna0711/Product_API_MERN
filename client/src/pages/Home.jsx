import { Box, Grid, CircularProgress } from '@mui/material';
import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../api/api';


const Home = ({ searchItem, isLoggedIn, setModalOpen, setRedirectToProduct }) => {
  const [filters, setFilters] = useState({
    brand: [],
    color: [],
    size: [],
    price: [0, 200000],
  });

  const queryClient = useQueryClient();

  // Fetching the products from the API
  const { data: products = [], isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  // console.log("fetched api response:",products);


  // Cleaning and formatting the data from the API response
  const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
  const cleanedProducts = products.map((p) => ({
    ...p,
    price: parseFloat(p.price) || 0,
    color: Array.isArray(p.color)
      ? p.color.map((c) => capitalize(c.trim()))
      : [capitalize(p.color.trim())],
    size: Array.isArray(p.size)
      ? p.size.map((s) => String(s).trim())
      : [String(p.size).trim()],
    brand_name: String(p.brand_name).trim(),
  }));


  // Applying filters to the products
  const filteredProducts = cleanedProducts.filter((p) => {
    const matchesBrand = filters.brand.length === 0 || filters.brand.includes(p.brand_name);
    const matchesColor = filters.color.length === 0 || filters.color.some(f => p.color.includes(f));
    const matchesSize = filters.size.length === 0 || filters.size.some(f => p.size.includes(f));
    const matchesPrice = p.price >= filters.price[0] && p.price <= filters.price[1];

    // Extended search logic
    const search = (searchItem || '').trim().toLowerCase();

    const matchesSearch =
      search === '' ||
      p.name.toLowerCase().includes(search) ||
      p.brand_name.toLowerCase().includes(search) ||
      p.color.some((c) => c.toLowerCase().includes(search)) ||
      p.size.some((s) => s.toLowerCase().includes(search)) ||
      p.price.toString().includes(search);

    return matchesBrand && matchesColor && matchesSize && matchesPrice && matchesSearch;
  });

  const handleProductDeleted = () => {
    queryClient.invalidateQueries({ queryKey: ['products'] });
  };

  return (

    <Box display="flex">
      {/* Filter Sidebar on the left */}
      <FilterSidebar filters={filters} setFilters={setFilters} />

      <Box flex={1} p={2}>
        {isLoading ? (
          <CircularProgress />
        ) : isError ? (
          <div>Error loading products.</div>
        ) : (
          <Grid container spacing={2}>
            {filteredProducts.map((product) => (
              <Grid item key={product._id}>
                <ProductCard
                  product={product}
                  isLoggedIn={isLoggedIn}
                  setModalOpen={setModalOpen}
                  setRedirectToProduct={setRedirectToProduct}
                  onProductDeleted={handleProductDeleted}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Box>
  );

};

export default Home;
