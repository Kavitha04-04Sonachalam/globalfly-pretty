import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import PhoneInputField from '../ui/PhoneInputField';
import { submitEmployerEnquiry } from '../../services/api';
import {
  validateEmail,
  validateRequiredText,
  formatSubmissionError,
} from '../../utils/formValidation';

const DEFAULT_VALUES = {
  companyName: '',
  contactPerson: '',
  email: '',
  phone: '',
  country: 'Germany',
  industry: 'Healthcare & Hospitals',
  position: '',
  vacancies: '',
  requiredExperience: 'Entry Level',
  languageRequirement: 'German A1/A2',
  additionalRequirements: '',
};

export const EmployerForm = () => {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: DEFAULT_VALUES,
  });

  const submittingRef = useRef(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const onSubmit = async (data) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSuccessMessage('');
    setErrorMessage('');
    try {
      const payload = Object.fromEntries(
        Object.entries(data).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v])
      );
      const res = await submitEmployerEnquiry(payload);
      if (res.success) {
        setSuccessMessage(res.message || 'Employer hiring request submitted successfully!');
        reset(DEFAULT_VALUES);
      } else {
        setErrorMessage(res.message || 'Submission failed.');
      }
    } catch (err) {
      setErrorMessage(formatSubmissionError(err));
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left" noValidate autoComplete="off">
      {successMessage && (
        <div role="status" className="p-4 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] flex items-start gap-2.5 text-xs font-semibold text-[#166534]">
          <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs font-semibold text-red-700">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Company Name *"
          placeholder="e.g. Bavarian Health Network GmbH"
          autoComplete="off"
          {...register('companyName', { validate: validateRequiredText('Company name', 2, 150) })}
          error={errors.companyName?.message}
        />
        <Input
          label="Contact Person Name *"
          placeholder="e.g. Klaus Weber"
          autoComplete="off"
          {...register('contactPerson', { validate: validateRequiredText('Contact person name', 2, 150) })}
          error={errors.contactPerson?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Input
          label="Business Email *"
          type="email"
          placeholder="weber@company.de"
          autoComplete="off"
          {...register('email', { validate: validateEmail })}
          error={errors.email?.message}
        />
        <PhoneInputField
          name="phone"
          control={control}
          label="Phone Number *"
          required
          defaultCountry="DE"
          placeholder="Enter phone number"
          error={errors.phone?.message}
          disabled={isSubmitting}
        />
        <Input
          label="Company Country *"
          placeholder="Germany"
          autoComplete="off"
          {...register('country', { validate: validateRequiredText('Country', 2, 100) })}
          error={errors.country?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select
          label="Industry / Sector *"
          options={[
            'Healthcare & Hospitals',
            'Hospitality & Catering',
            'Logistics & Freight',
            'Manufacturing & Engineering',
            'Construction & Trades',
            'IT & Software',
          ]}
          {...register('industry', { required: 'Industry is required.' })}
          error={errors.industry?.message}
        />
        <Input
          label="Position / Role Title *"
          placeholder="e.g. Registered Nurse, CNC Machinist"
          autoComplete="off"
          {...register('position', { validate: validateRequiredText('Position title', 2, 150) })}
          error={errors.position?.message}
        />
        <Input
          label="Number of Vacancies *"
          type="number"
          min="1"
          max="10000"
          placeholder="e.g. 5"
          {...register('vacancies', {
            required: 'Number of vacancies is required.',
            validate: (v) => {
              const n = Number(v);
              if (!Number.isInteger(n) || n < 1 || n > 10000) {
                return 'Please enter a valid number between 1 and 10,000.';
              }
              return true;
            },
          })}
          error={errors.vacancies?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Required Experience Level"
          options={['Entry Level', '1–3 Years', '3–5 Years', '5+ Years']}
          {...register('requiredExperience')}
        />
        <Select
          label="Language Requirement"
          options={['German A1/A2', 'German B1/B2', 'English Only']}
          {...register('languageRequirement')}
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-semibold text-[#0F172A]">
          Additional Role Requirements / Hiring Criteria (Optional)
        </label>
        <textarea
          rows={3}
          placeholder="Describe specific qualifications, shift timing, housing provision..."
          className="w-full px-4 py-3 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] rounded-xl outline-none focus:border-[#2563EB]"
          {...register('additionalRequirements', {
            maxLength: { value: 2000, message: 'Requirements must not exceed 2000 characters.' },
          })}
        />
        {errors.additionalRequirements && (
          <p className="text-xs text-red-600 font-medium">{errors.additionalRequirements.message}</p>
        )}
      </div>

      <div className="pt-2">
        <Button type="submit" variant="gold" size="md" disabled={isSubmitting} className="w-full justify-center">
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <LoadingSpinner size="sm" /> Submitting...
            </span>
          ) : (
            'Submit Hiring Requirement'
          )}
        </Button>
      </div>
    </form>
  );
};

export default EmployerForm;
