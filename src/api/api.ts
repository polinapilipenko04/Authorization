import axios, { AxiosResponse } from 'axios';
import { CreateOtpDto, OtpResponse, SessionResponse, SignInDto, SignInResponse } from '../types/types';

// Базовый URL для всех запросов к серверу
const API_BASE_URL = "https://shift-backend.onrender.com";

// Создаем экземпляр axios с базовым URL
export const api = axios.create({
    baseURL: API_BASE_URL
});

// Интерцептор для автоматического добавления токена в заголовки
api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.set('Authorization', `Bearer ${token}`);
    }
    return config;
});

// Функция запроса OTP на сервер
export const requestOtp = async (phoneToGetOtp: CreateOtpDto) => {
    const response = await api.post<OtpResponse, AxiosResponse<OtpResponse>>('/auth/otp', phoneToGetOtp);
    return response.data;
}

// Функция логина пользователя по телефону и OTP
export const loginUser = async (signInData: SignInDto) => {
    const response = await api.post<SignInResponse, AxiosResponse<SignInResponse>>(`/users/signin`, signInData);
    return response.data;
}

// Функция получения текущей сессии пользователя
export const getSession = async () => {
    const response = await api.get<SessionResponse, AxiosResponse<SessionResponse>>(`/users/session`);
    return response.data;
}
