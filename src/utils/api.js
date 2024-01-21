import axios from 'axios';

// Create an instance of axios
const axiosClient = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosClient;
