import clsx from 'clsx';

const variants = {
  success: 'bg-green-100 text-green-800 border-green-200',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  info: 'bg-blue-100 text-blue-800 border-blue-200',
  danger: 'bg-red-100 text-red-800 border-red-200',
  neutral: 'bg-gray-100 text-gray-800 border-gray-200',
  primary: 'bg-primary-100 text-primary-800 border-primary-200',
};

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
};

export default function Badge({
  children,
  variant = 'neutral',
  size = 'sm',
  dot,
  className,
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium rounded-full border',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {dot && (
        <span
          className={clsx(
            'w-1.5 h-1.5 rounded-full mr-1.5',
            {
              'bg-green-500': variant === 'success',
              'bg-yellow-500': variant === 'warning',
              'bg-blue-500': variant === 'info',
              'bg-red-500': variant === 'danger',
              'bg-gray-500': variant === 'neutral',
              'bg-primary-500': variant === 'primary',
            }
          )}
        />
      )}
      {children}
    </span>
  );
}
