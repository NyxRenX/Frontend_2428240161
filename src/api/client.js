import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:3000',headers:{'Content-Type':'application/json'}});
api.interceptors.request.use(config=>{const token=localStorage.getItem('dealer_token'); if(token) config.headers.Authorization=`Bearer ${token}`; return config;});
api.interceptors.response.use(r=>r,e=>{if(e.response?.status===401 && localStorage.getItem('dealer_token')) {localStorage.removeItem('dealer_token');localStorage.removeItem('dealer_user');} return Promise.reject(e);});
export default api;
