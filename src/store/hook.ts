import {useDispatch, useSelector, TypedUseSelectorHook} from "react-redux";
import type {RootState, AppDispatch} from "./store.ts";

// Типизированный dispatch для удобства и автодополнения
export const useAppDispatch: () => AppDispatch = useDispatch;

// Типизированный selector для безопасного доступа к state
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;