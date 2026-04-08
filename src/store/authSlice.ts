import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { requestOtp, getSession, loginUser } from '../api/api';
import { User, OtpResponse, SignInResponse, SessionResponse } from '../types/types';

// Асинхронный экшен для отправки одноразового кода на телефон
export const createOTPActionCreator = createAsyncThunk<
    OtpResponse,
    string,
    { rejectValue: string }
>(
    'auth/createOTP',
    async (phoneNumber: string, { rejectWithValue }) => {
        try {
            return await requestOtp({ phone: phoneNumber })
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : 'Не удалось отправить код';
            return rejectWithValue(message);
        }
    }
);

// Асинхронный экшен для входа по коду (OTP)
export const signInActionCreator = createAsyncThunk<
    SignInResponse,
    { phoneNumber: string; otp: number },
    { rejectValue: string }
>(
    'auth/loginUser',
    async ({ phoneNumber, otp }: { phoneNumber: string; otp: number }, { rejectWithValue }) => {
        try {
            return await loginUser({ phone: phoneNumber, code: otp })
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : 'Не удалось выполнить вход';
            return rejectWithValue(message);
        }
    }
);

// Асинхронный экшен для получения данных текущей сессии пользователя
export const getSessionActionCreator = createAsyncThunk<
    SessionResponse,
    void,
    { rejectValue: string }
>(
    'auth/getSession',
    async (_, { rejectWithValue }) => {
        try {
            return await getSession()
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : 'Не удалось получить данные сессии';
            return rejectWithValue(message);
        }
    }
);

// Типизация состояния аутентификации
export interface AuthState {
    loading: boolean,
    error: string | null,
    userData: User | null,
    token: string | null,
    auth: boolean,
    retryDelay: number
}

// Начальное состояние
const initialState: AuthState = {
    loading: false,
    error: null,
    userData: null,
    token: localStorage.getItem('token'),
    auth: !!localStorage.getItem('token'),
    retryDelay: 0
};

// Создаём slice для управления состоянием авторизации
export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logOut: (state) => {
            state.auth = false;
            state.error = null;
            state.token = null;
            state.userData = null;
        },
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(createOTPActionCreator.pending, (state: AuthState) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createOTPActionCreator.fulfilled, (state: AuthState, action: PayloadAction<OtpResponse>) => {
                state.loading = false;
                state.error = null;
                state.retryDelay = action.payload.retryDelay;
            })
            .addCase(createOTPActionCreator.rejected, (state: AuthState, action) => {
                state.loading = false;
                state.error = action.payload || "Ошибка при отправке кода";
            })
            .addCase(signInActionCreator.pending, (state: AuthState) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signInActionCreator.fulfilled, (state: AuthState, action: PayloadAction<SignInResponse>) => {
                state.loading = false;
                state.error = null;
                state.token = action.payload.token;
                state.userData = action.payload.user;
                localStorage.setItem('token', action.payload.token);
                state.auth = true;
            })
            .addCase(signInActionCreator.rejected, (state: AuthState, action) => {
                state.loading = false;
                state.error = action.payload || "Неверный код. Попробуйте ещё раз";
                state.auth = false;
            })
            .addCase(getSessionActionCreator.pending, (state: AuthState) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getSessionActionCreator.fulfilled, (state: AuthState, action: PayloadAction<SessionResponse>) => {
                state.loading = false;
                state.error = null;
                state.userData = action.payload.user;
            })
            .addCase(getSessionActionCreator.rejected, (state: AuthState) => {
                state.loading = false;
                // Не сбрасываем auth при ошибке getSession - пользователь уже авторизован
                state.error = null;
            });
    }
});

export default authSlice.reducer;