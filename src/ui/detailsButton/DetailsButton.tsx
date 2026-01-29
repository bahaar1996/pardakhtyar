import type React from "react";

type ButtonVariant = "primary" | "outline" | "danger";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-blue-600 text-paperWhite border border-blue-600",
  outline: "border border-gray-250 text-blue-light",
  danger: "bg-red-600 text-paperWhite border border-red-600",
};

interface TDetailsButton extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  handleOpenDetails?: () => void;
  width: string;
  variant?: ButtonVariant;
}

const DetailsButton: React.FC<TDetailsButton> = ({
  handleOpenDetails,
  width,
  children,
  variant = "primary",
  className = "",
  ...rest
}) => {

  return (
    <button
      onClick={handleOpenDetails}
      className={`${width} flex justify-center items-center py-2 px-4 rounded-md  h-8 ${variantClasses[variant]} font-medium text-[14px] ${className} `}
      {...rest}
    >
      {children}
    </button>
  );
};

export default DetailsButton;
