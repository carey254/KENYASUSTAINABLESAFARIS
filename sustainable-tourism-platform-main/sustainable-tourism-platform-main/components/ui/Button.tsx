import { ButtonHTMLAttributes, forwardRef } from 'react';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'white';
    size?: 'sm' | 'default' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'default', ...props }, ref) => {
        const variants = {
            primary: 'bg-primary text-white hover:bg-[#257548]',
            outline: 'border-2 border-primary text-primary hover:bg-primary/5',
            white: 'bg-white text-primary hover:bg-gray-100',
        };

        const sizes = {
            sm: 'px-4 py-2 text-sm',
            default: 'px-6 py-3 text-base',
            lg: 'px-8 py-4 text-lg',
        };

        return (
            <button
                ref={ref}
                className={cn(
                    'rounded-full font-medium transition duration-200 cursor-pointer flex items-center justify-center',
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = 'Button';

export { Button, cn };
