import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  children,
  type = "button",
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
className="
  w-full
  rounded-xl
  border-2
  border-[#2C5EAD]
  bg-[#2C5EAD]
  px-4
  py-3
  font-bold
  text-white
  shadow-[4px_4px_0px_#4BB8FA]
  transition-all
  duration-200
  hover:-translate-y-0.5
  hover:bg-[#1591DC]
  hover:border-[#1591DC]
  hover:shadow-[5px_5px_0px_#2C5EAD]
  active:translate-y-0
  active:shadow-[2px_2px_0px_#4BB8FA]
  focus:outline-none
  focus:ring-4
  focus:ring-[#4BB8FA]/20
  disabled:cursor-not-allowed
  disabled:opacity-50
"
    >
      {children}
    </button>
  );
}