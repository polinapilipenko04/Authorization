// Ответ сервера при запросе OTP-кода
export interface OtpResponse {
    retryDelay: number
}

// Ответ сервера при входе
export interface SignInResponse {
    user: User,
    token: string
}

// Ответ сервера при получении текущей сессии
export interface SessionResponse {
    user: User
}

// Данные, отправляемые при запросе OTP
export interface CreateOtpDto {
    phone: string
}

// Данные, отправляемые при входе
export interface SignInDto {
    phone: string
    code: number
}

// Структура данных пользователя
export interface User {
    phone: string,
    firstname: string,
    middlename: string,
    lastname: string,
    email: string,
    city: string
}