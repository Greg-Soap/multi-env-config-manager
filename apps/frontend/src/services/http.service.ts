import { getToken } from '@/lib/cookies'
import axios from 'axios'

export const multipartHeaders = {
  headers: { 'Content-Type': 'multipart/form-data' },
}

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";

const api = axios.create({
  baseURL: apiUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

api.interceptors.request.use(
  (req) => {
    if (req.url?.includes('login')) return req

    const token = getToken()

    if (token) {
      req.headers.Authorization = `Bearer ${token}`
    }
    return req
  },
  (err) => {
    Promise.reject(err)
  },
)

export default api
