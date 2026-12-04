import { ChevronDown } from "lucide-react";

export const fieldClasses =
  "h-[44px] w-full rounded-[6px] border border-[#D8E0E2] bg-white px-[14px] font-manrope text-[13px] font-semibold text-[#526067] placeholder:text-[#526067] focus:border-[#9AA8AD] focus:outline-none max-md:h-[42px]";

export function TextField({
  id,
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  required = true,
  className = "",
  inputClassName = fieldClasses,
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={inputClassName}
      />
    </div>
  );
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  className = "",
  inputClassName = fieldClasses,
}) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        required
        className={`${inputClassName} appearance-none pr-[38px]`}
      >
        <option value="" disabled>
          {label}
        </option>
        {options.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-[14px] top-1/2 h-[16px] w-[16px] -translate-y-1/2 text-[var(--navy)]"
      />
    </div>
  );
}

export function MessageField({
  id,
  label,
  placeholder,
  value,
  onChange,
  className = "",
  fieldClassName = "min-h-[118px] w-full resize-y rounded-[6px] border border-[#D8E0E2] bg-white px-[14px] py-[14px] font-manrope text-[13px] font-medium text-[#526067] placeholder:text-[#76848A] focus:border-[#9AA8AD] focus:outline-none",
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        className={fieldClassName}
      />
    </div>
  );
}
