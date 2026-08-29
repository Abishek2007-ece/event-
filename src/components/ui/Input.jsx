import React from 'react';

export default function Input({
  label,
  className = '',
  id,
  ...props
}) {
  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label htmlFor={id} className="admin-label">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`admin-field ${className}`}
        {...props}
      />
    </div>
  );
}
