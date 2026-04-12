
import axios from 'axios'

export const axiosInstance = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials:true
})

axiosInstance.interceptors.response.use(
    (response) => response,

    (error) => {
        if (
            error.response.status === 401 &&
            error.response.data.message === "invalid access token"
        ) {
            const newAccessToken = generateRefres()
        }

        if (
            error.response.status === 401 &&
            error.response.data.message === "AUthentication invalid"
        ) {
            window.location.href = '/login'
        }

    }
)