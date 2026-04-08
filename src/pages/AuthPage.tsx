import { useState, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hook";
import { PhoneForm, FormOTP } from "../components/Forms";
import { createOTPActionCreator, getSessionActionCreator, signInActionCreator } from "../store/authSlice";
import { formatPhoneNumber } from "../utils/formatPhone";

// Компонент для отображения телефона и формы ввода одноразового кода
const CombinedAuthForm = ({
    phone,
    onSubmitOtp,
    resendOTP,
    retryDelay,
    error,
    onChangePhone
}: {
    phone: string;
    onSubmitOtp: (otp: string) => Promise<void>;
    resendOTP: () => void;
    retryDelay: number;
    error: string | null;
    onChangePhone: () => void;
}) => (
    <div id="phone-form-wrapper">
        <h1>Введите проверочный код</h1>
        <label>
            Мы отправили код на номер <strong>{formatPhoneNumber(phone)}</strong>
        </label>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <input
                type="text"
                value={formatPhoneNumber(phone)}
                readOnly
                disabled
                style={{ textAlign: 'center', fontWeight: '600', marginBottom: 0 }}
            />
            <button
                onClick={onChangePhone}
                style={{
                    background: 'none',
                    border: 'none',
                    color: '#1975FF',
                    cursor: 'pointer',
                    fontSize: '14px',
                    padding: '8px',
                    whiteSpace: 'nowrap',
                    fontWeight: '500'
                }}
                title="Изменить номер телефона"
            >
                ✎
            </button>
        </div>

        <FormOTP
            onSubmitOtp={onSubmitOtp}
            resendOTP={resendOTP}
            retryDelay={retryDelay}
            error={error}
        />
    </div>
);

// Основной компонент страницы авторизации
const AuthPage = () => {
    const [phone, setPhone] = useState('');
    const dispatch = useAppDispatch();
    const { retryDelay, error } = useAppSelector(state => state.auth);

    const onSubmitOtp = async (otp: string) => {
        // Очищаем ошибку перед новой попыткой
        const result = await dispatch(signInActionCreator({ phoneNumber: phone, otp: Number(otp) }));
        if (result.meta.requestStatus === 'fulfilled') {
            dispatch(getSessionActionCreator());
        }
    }

    const sendOTP = useCallback(async (newPhone?: string) => {
        if (newPhone) {
            setPhone(newPhone);
        }
        await dispatch(createOTPActionCreator(newPhone ?? phone));
    }, [dispatch, phone]);

    const handleChangePhone = () => {
        setPhone('');
    };

    return (
        <div className="form-wrapper">
            {!phone && <PhoneForm onSubmitPhone={sendOTP} />}
            {phone && (
                <CombinedAuthForm
                    phone={phone}
                    onSubmitOtp={onSubmitOtp}
                    resendOTP={() => sendOTP()}
                    retryDelay={retryDelay}
                    error={error}
                    onChangePhone={handleChangePhone}
                />
            )}
        </div>
    );
}
export default AuthPage;
