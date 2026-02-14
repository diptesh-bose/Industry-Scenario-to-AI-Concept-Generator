
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  children,
  isLoading = false,
  variant = 'primary',
  className,
  ...props
}) => {
  const baseStyle = "font-semibold py-2.5 px-6 rounded-lg shadow-lg focus:outline-none focus:ring-4 transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95 flex items-center justify-center";
  
  const variantStyles = {
    primary: "bg-pink-500 hover:bg-pink-600 text-white focus:ring-pink-500/50",
    secondary: "bg-purple-600 hover:bg-purple-700 text-white focus:ring-purple-600/50",
  };
  
  const disabledStyle = "opacity-60 cursor-not-allowed hover:scale-100";

  return (
    <button
      className={`${baseStyle} ${variantStyles[variant]} ${isLoading || props.disabled ? disabledStyle : ''} ${className || ''}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <>
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing...
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
