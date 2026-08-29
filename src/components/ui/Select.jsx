import React from 'react';

export default function Select({
  label,
  options = [],
  className = '',
  id,
  placeholder,
  ...props
}) {
  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label htmlFor={id} className="admin-label">
          {label}
        </label>
      )}
      <select
        id={id}
        className={`admin-field ${className}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
