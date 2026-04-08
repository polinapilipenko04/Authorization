import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import { AuthState } from "./authSlice";

// Тип, описывающий всё состояние приложения
export type RootState = {
  auth: AuthState;
};

// Создание Redux store с подключённым редьюсером auth
const store = configureStore({
    reducer: {
        auth: authReducer
    }
});

// Тип dispatch, чтобы можно было использовать его в хуках и компонентах
export type AppDispatch = typeof store.dispatch;

export default store;