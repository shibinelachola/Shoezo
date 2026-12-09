import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: ' https://shoezo-fs8c.onrender.com',
});

export default axiosInstance;
