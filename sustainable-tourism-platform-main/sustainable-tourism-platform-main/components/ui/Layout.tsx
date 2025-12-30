import { HTMLAttributes, forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const Section = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
    ({ className, children, ...props }, ref) => {
        return (
            <section
                ref={ref}
                className={cn('py-16 md:py-24', className)}
                {...props}
            >
                {children}
            </section>
        );
    }
);
Section.displayName = 'Section';

export const Container = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
    ({ className, children, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn('mx-auto max-w-7xl px-4 sm:px-6 lg:px-8', className)}
                {...props}
            >
                {children}
            </div>
        );
    }
);
Container.displayName = 'Container';
