import axios from 'axios';

const BASE_URL = 'http://localhost:3005/api';

export const fetchProducts = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/product`);
    // console.log("Fetched products:",response.data.data);
    
  return response.data.data;
  } catch (error) {
    console.log("Error fetching products:", error);
    return [];
    
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/product/edit/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    throw error;
  }
};