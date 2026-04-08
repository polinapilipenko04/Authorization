import { ComponentPropsWithoutRef } from 'react';
import styles from './Button_css.module.css';
import { cva, VariantProps } from 'class-variance-authority';

// Интерфейс пропсов кнопки с поддержкой HTML-атрибутов и вариантов стиля
export interface ButtonVariantProps 
    extends React.ButtonHTMLAttributes<HTMLButtonElement>, 
    VariantProps<typeof buttonStyleVariants> {}

// Определяем варианты стилей кнопки
export const buttonStyleVariants = cva(styles.baseButton, {
    variants: {
        styleType: {
            solid: styles.buttonSolid,
            subtle: styles.buttonSubtle        
        }
    },
    defaultVariants: { styleType: 'solid' }
});

// Тип пропсов компонента кнопки
type AppButtonProps = ComponentPropsWithoutRef<'button'> & ButtonVariantProps & {
    styleType?: 'solid' | 'subtle'
}

// Компонент кнопки и генерация нужных классов, рендер кнопки
const AppButton= ({ children, styleType, className, ...props }: AppButtonProps) => {
    return (
        <button className={buttonStyleVariants({ styleType, className })} {...props}>
            {children}
        </button>
    );
};
export default AppButton;