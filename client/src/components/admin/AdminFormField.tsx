import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react';

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 text-text text-sm focus:border-primary focus:ring-2 focus:ring-primary/15 focus:bg-white outline-none transition-all';

interface FieldProps {
  label: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}

export function AdminField({ label, hint, required, children }: FieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-text mb-1.5">
        {label}
        {required && <span className="text-primary ml-0.5">*</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-text-light mt-1.5">{hint}</p>}
    </div>
  );
}

export function AdminInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputClass} ${props.className || ''}`} />;
}

export function AdminTextarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`${inputClass} resize-none ${props.className || ''}`}
    />
  );
}

export function AdminSelect(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${inputClass} ${props.className || ''}`} />;
}

interface AdminCheckboxProps {
  id: string;
  label: string;
  hint?: string;
  name?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  ref?: React.Ref<HTMLInputElement>;
}

export function AdminCheckbox({ id, label, hint, ...rest }: AdminCheckboxProps) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
      <input
        type="checkbox"
        id={id}
        {...rest}
        className="w-4 h-4 mt-0.5 accent-primary rounded"
      />
      <div>
        <label htmlFor={id} className="text-sm font-medium text-text cursor-pointer">
          {label}
        </label>
        {hint && <p className="text-xs text-text-light mt-0.5">{hint}</p>}
      </div>
    </div>
  );
}
