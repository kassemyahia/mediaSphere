import axios from 'axios';
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL??'/api',headers:{'Content-Type':'application/json'}});
api.interceptors.request.use(c=>{const token=localStorage.getItem('accessToken');if(token)c.headers.Authorization=`Bearer ${token}`;return c});
api.interceptors.response.use(r=>r,async error=>{const original=error.config;if(error.response?.status===401&&!original._retry&&localStorage.getItem('refreshToken')){original._retry=true;try{const {data}=await api.post('/auth/refresh',{refreshToken:localStorage.getItem('refreshToken')});localStorage.setItem('accessToken',data.accessToken);localStorage.setItem('refreshToken',data.refreshToken);return api(original)}catch{localStorage.clear();location.href='/login'}}return Promise.reject(error)});
