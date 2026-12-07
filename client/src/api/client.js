import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_PROXY || import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
})

export const errMsg = (e, fallback = 'Something went wrong') => e?.response?.data?.message || fallback
export const get = (path, params) => api.get(path, { params }).then((r) => r.data)
