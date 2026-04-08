// Форматирование номера телефона в читаемый вид
export function formatPhoneNumber(value: string): string {
    // Убираем все нецифровые символы
    value = value.replace(/\D/g, '');

    // Если начинается с 8, меняем на 7
    if (value.startsWith('8')) {
        value = '7' + value.slice(1);
    }

    // Если пустое значение, возвращаем только плюс
    if (!value) return '+';

    // Формируем маску +7 XXX XXX XX XX
    let masked = '+' + value;
    if (value.length > 1) masked = '+' + value[0] + ' ' + value.slice(1, 4);
    if (value.length > 4) masked = '+' + value[0] + ' ' + value.slice(1, 4) + ' ' + value.slice(4, 7);
    if (value.length > 7) masked = '+' + value[0] + ' ' + value.slice(1, 4) + ' ' + value.slice(4, 7) + ' ' + value.slice(7, 9);
    if (value.length > 9) masked = '+' + value[0] + ' ' + value.slice(1, 4) + ' ' + value.slice(4, 7) + ' ' + value.slice(7, 9) + ' ' + value.slice(9, 11);

    return masked;
}
