
import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import React from 'react';

const buttonVariants = cva(
	'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
	{
		variants: {
			variant: {
			default: 'bg-[#0745d5] text-white hover:bg-[#0745d5]/90 shadow-md hover:shadow-[0_0_16px_#0745d5]/40 font-bold transition-all duration-300',
			brand: 'bg-[#0745d5] text-white hover:bg-[#0745d5]/90 shadow-md hover:shadow-[0_0_16px_#0745d5]/40 transition-all duration-300',
			destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
			outline:
			  'border-2 border-[#353535] bg-transparent text-[#0745d5] hover:bg-[#353535] hover:text-[#0745d5]',
			secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
			ghost: 'hover:bg-[#0745d5]/10 text-[#0745d5] hover:text-[#0745d5]/90 transition-colors duration-300',
			link: 'text-[#0745d5] underline-offset-4 hover:underline',
			},
			size: {
				default: 'h-10 px-4 py-2',
				sm: 'h-9 rounded-md px-3',
				lg: 'h-12 rounded-md px-8 text-base',
				icon: 'h-10 w-10',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	},
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	const Comp = asChild ? Slot : 'button';
	return (
		<Comp
			className={cn(buttonVariants({ variant, size, className }))}
			ref={ref}
			{...props}
		/>
	);
});
Button.displayName = 'Button';

export { Button, buttonVariants };
