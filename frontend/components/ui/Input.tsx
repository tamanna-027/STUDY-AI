import React from "react";

interface InputProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

export default function Input({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
}: InputProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-gray-800"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
    className="
  w-full
  rounded-xl
  border-2
  border-[#C4E2F5]
  bg-white
  px-4
  py-3
  text-gray-900
  placeholder:text-gray-400
  outline-none
  transition-all
  duration-200
  hover:border-[#4BB8FA]
  focus:border-[#1591DC]
  focus:ring-4
  focus:ring-[#4BB8FA]/20
"
      />
    </div>
  );
}