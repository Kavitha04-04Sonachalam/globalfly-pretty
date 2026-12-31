import React from 'react';
import { Controller } from 'react-hook-form';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { validatePhoneNumber } from '../../utils/formValidation';

/**
 * International phone input with country selector, flags, auto-formatting,
 * and libphonenumber-js validation. Stores values in E.164 format (e.g. +919876543210).
 */
export const PhoneInputField = ({
  name = 'phone',
  control,
  label = 'Phone Number *',
  required = true,
  defaultCountry = 'IN',
  placeholder = 'Enter phone number',
  error,
  helperText,
  disabled = false,
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-1.5 text-sm font-semibold text-[#0F172A]">
          {label}
        </label>
      )}
      <Controller
        name={name}
        control={control}
        rules={{
          validate: (val) => validatePhoneNumber(val, { required }),
        }}
        render={({ field: { onChange, onBlur, value, ref } }) => (
          <div
            className={`gf-phone-input flex items-center w-full px-3 py-2.5 text-sm text-[#0F172A] bg-white border rounded-xl transition-all duration-200 focus-within:ring-2 ${
              error
                ? 'border-red-500 focus-within:border-red-500 focus-within:ring-red-200'
                : 'border-[#CBD5E1] focus-within:border-[#2563EB] focus-within:ring-[#2563EB]/20'
            } ${disabled ? 'bg-[#F1F5F9] opacity-75 cursor-not-allowed' : ''}`}
          >
            <PhoneInput
              international
              countryCallingCodeEditable={false}
              defaultCountry={defaultCountry}
              placeholder={placeholder}
              value={value || undefined}
              onChange={(val) => onChange(val || '')}
              onBlur={onBlur}
              disabled={disabled}
              inputRef={ref}
              className="w-full"
              numberInputProps={{
                className:
                  'w-full bg-transparent outline-none text-sm text-[#0F172A] placeholder:text-[#94A3B8] pl-2',
                autoComplete: 'off',
              }}
            />
          </div>
        )}
      />
      {error && <p className="mt-1 text-xs text-red-600 font-medium">{error}</p>}
      {helperText && !error && (
        <p className="mt-1 text-xs text-[#64748B]">{helperText}</p>
      )}
    </div>
  );
};

export default PhoneInputField;
