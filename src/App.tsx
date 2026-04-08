import './App.css'
import { useEffect } from "react";
import AuthPage from "./pages/AuthPage.tsx";
import WelcomePage from "./pages/WelcomePage.tsx";
import {useAppDispatch, useAppSelector} from "./store/hook.ts";
import { getSessionActionCreator } from "./store/authSlice.ts";

function App() {
   const auth = useAppSelector(state => state.auth.auth);
   const dispatch = useAppDispatch();

   // При загрузке приложения восстанавливаем сессию если есть токен
   useEffect(() => {
       if (auth) {
           dispatch(getSessionActionCreator());
       }
   }, []);
   
   return (
       <div className="container">
           { auth ? <WelcomePage /> : <AuthPage /> }
       </div>
   )
}

export default App
