interface FormInputProps {
  label: string;
  placeholder?: string;
  type?: 'text' | 'number' | 'select' | 'textarea';
  options?: string[];
}

export function FormInput({ label, placeholder, type = 'text', options }: FormInputProps) {
  return (
    <div className="mb-4">
      <label className="block text-sm mb-2">{label}</label>
      {type === 'select' ? (
        <select className="w-full border-2 border-gray-800 p-2 bg-white">
          <option>-- Pilih {label} --</option>
          {options?.map((opt, i) => <option key={i}>{opt}</option>)}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          className="w-full border-2 border-gray-800 p-2 resize-none"
          rows={4}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          className="w-full border-2 border-gray-800 p-2"
          placeholder={placeholder}
        />
      )}
    </div>
  );
}
