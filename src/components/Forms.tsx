import Button from './Button';
import { useEffect, useState, FC } from 'react';
import { useForm } from 'react-hook-form';
import { useAppDispatch } from '../store/hook';
import { authSlice } from '../store/authSlice';
import { formatPhoneNumber } from '../utils/formatPhone';

// Константа для времени повтора отправки кода
const seconds = 30;

// Форма для ввода и проверки одноразового кода
const FormOTP: FC<{
    onSubmitOtp: (otp: string) => Promise<void>,
    resendOTP: () => void,
    retryDelay: number,
    error: string | null
}> = (props) => {

    const dispatch = useAppDispatch();
    const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<{ otp: string }>({
        mode: 'onChange'
    });

    const [remainingTime, setRemainingTime] = useState<number>(0);

    useEffect(() => {
        const initialDelay = Math.round(props.retryDelay / 1000) || seconds;
        setRemainingTime(initialDelay);
    }, [props.retryDelay]);

    useEffect(() => {
        if (remainingTime <= 0) return;
        const timer = setInterval(() => {
            setRemainingTime(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, [remainingTime]);

    const onSubmit = async (data: { otp: string }) => {
        await props.onSubmitOtp(data.otp);
        reset();
    };

    const handleResendOTP = () => {
        props.resendOTP();
        setRemainingTime(seconds);
        reset();
    };

    const handleOtpInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/[^0-9]/g, '');
        setValue('otp', value, { shouldValidate: true });
        // Очищаем ошибку при вводе нового кода
        if (props.error) {
            dispatch(authSlice.actions.clearError());
        }
    };

    const canResendCode = remainingTime <= 0;

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input
                className={errors.otp || props.error ? "input-error" : ""}
                type="text"
                id="otp"
                onInput={handleOtpInputChange}
                maxLength={6}
                placeholder="Введите 6-значный код"
                autoComplete="one-time-code"
                inputMode="numeric"
                autoFocus
                {...register('otp', {
                    required: true,
                    minLength: 6,
                    maxLength: 6,
                    pattern: /^\d{6}$/
                })}
            />
            <div className={"error-message"}>
                {props.error && <p>{props.error}</p>}
                {errors.otp && !props.error && <p>Код должен содержать 6 цифр</p>}
            </div>
            <Button type="submit" styleType="solid" disabled={isSubmitting}>
                {isSubmitting ? 'Входим...' : 'Войти'}
            </Button>
            <Button
                type="button"
                styleType="subtle"
                disabled={!canResendCode}
                onClick={handleResendOTP}
            >
                {canResendCode
                    ? "Запросить код еще раз"
                    : `Запросить код повторно можно через ${remainingTime} сек`}
            </Button>
        </form>
    );
};

// Форма для ввода номера телефона
const PhoneForm: FC<{ onSubmitPhone: (phone: string) => void }> = (props) => {

    const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<{
        phone: string;
    }>({
        mode: 'onChange',
    });

    const [unformattedPhone, setUnformattedPhone] = useState('');

    const handleOtpInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Получаем только цифры
        let raw = e.target.value.replace(/\D/g, '');

        // Если пользователь вводит 8 первой цифрой, меняем на 7
        if (raw.startsWith('8')) {
            raw = '7' + raw.slice(1);
        }

        setUnformattedPhone(raw);
        setValue('phone', raw, { shouldValidate: true });
    };

    const onSubmit = async (data: { phone: string }) => {
        // Формируем финальный номер с плюсом
        const formattedPhone = '+' + data.phone;
        props.onSubmitPhone(formattedPhone);
    };

    return (
        <div id="phone-form-wrapper">
            <form onSubmit={handleSubmit(onSubmit)}>
                <h1>Вход в личный кабинет</h1>
                <label htmlFor="phone-input">
                    Введите номер телефона для получения проверочного кода
                </label>

                <input
                    className={errors.phone ? 'input-error' : ''}
                    type="tel"
                    id="phone-input"
                    placeholder="+7 ___ ___ __ __"
                    value={formatPhoneNumber(unformattedPhone)}
                    onInput={handleOtpInputChange}
                    autoComplete="tel"
                    inputMode="tel"
                    autoFocus
                    {...register('phone', {
                        required: 'Поле является обязательным',
                        minLength: { value: 11, message: 'Введите корректный номер телефона' }
                    })}
                />

                <div className={'error-message'}>
                    {errors.phone && <p>{errors.phone.message || 'Поле является обязательным'}</p>}
                </div>

                <Button type="submit" styleType="solid" disabled={isSubmitting}>
                    {isSubmitting ? 'Отправляем...' : 'Продолжить'}
                </Button>
            </form>
        </div>
    );
};

export { FormOTP, PhoneForm };