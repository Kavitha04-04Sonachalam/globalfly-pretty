import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import PhoneInputField from '../ui/PhoneInputField';
import { registerCandidate } from '../../services/api';
import {
  validateFullName,
  validateEmail,
  validateRequiredText,
  validateDateOfBirth,
  validateResumeFile,
  formatSubmissionError,
} from '../../utils/formValidation';

const DEFAULT_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  dob: '',
  currentLocation: '',
  targetCountry: 'Germany',
  preferredIndustry: 'Healthcare & Nursing',
  experience: 'Entry Level',
  education: 'ITI / Diploma',
  germanLevel: 'None / Beginner',
  englishLevel: 'Basic',
  resume: null,
  additionalInfo: '',
};

export const CandidateForm = () => {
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
  const fileInputRef = useRef(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const resumeField = register('resume', {
    validate: (files) => validateResumeFile(files, { required: true }),
  });

  const onSubmit = async (data) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSuccessMessage('');
    setErrorMessage('');
    try {
      const formData = new FormData();
      Object.keys(data).forEach((key) => {
        if (key === 'resume') {
          if (data[key]?.[0]) formData.append('resume', data[key][0]);
        } else if (data[key] !== undefined && data[key] !== null) {
          formData.append(key, typeof data[key] === 'string' ? data[key].trim() : data[key]);
        }
      });

      const res = await registerCandidate(formData);
      if (res.success) {
        setSuccessMessage(res.message || 'Candidate registration submitted successfully!');
        reset(DEFAULT_VALUES);
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else {
        setErrorMessage(res.message || 'Registration failed.');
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
          label="Full Name *"
          placeholder="e.g. Suresh Kumar"
          autoComplete="off"
          {...register('fullName', { validate: validateFullName })}
          error={errors.fullName?.message}
        />
        <Input
          label="Email Address *"
          type="email"
          placeholder="suresh@example.com"
          autoComplete="off"
          {...register('email', { validate: validateEmail })}
          error={errors.email?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <PhoneInputField
          name="phone"
          control={control}
          label="Phone / WhatsApp *"
          required
          defaultCountry="IN"
          placeholder="Enter phone number"
          error={errors.phone?.message}
          disabled={isSubmitting}
        />
        <Input
          label="Date of Birth *"
          type="date"
          max={new Date().toISOString().split('T')[0]}
          {...register('dob', { validate: validateDateOfBirth })}
          error={errors.dob?.message}
        />
        <Input
          label="Current Location *"
          placeholder="City, State, Country"
          autoComplete="off"
          {...register('currentLocation', { validate: validateRequiredText('Current location', 2, 100) })}
          error={errors.currentLocation?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select
          label="Target Country"
          options={['Germany', 'Other EU Countries']}
          {...register('targetCountry')}
        />
        <Select
          label="Preferred Industry *"
          options={[
            'Healthcare & Nursing',
            'Chef & Culinary Arts',
            'Driving & Logistics',
            'Hospitality & Services',
            'Skilled Trades',
            'IT & Software',
            'Manufacturing & CNC',
            'Ausbildung Program',
          ]}
          {...register('preferredIndustry', { required: 'Industry is required.' })}
          error={errors.preferredIndustry?.message}
        />
        <Select
          label="Total Experience"
          options={['Entry Level', '1–3 Years', '3–5 Years', '5+ Years']}
          {...register('experience')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select
          label="Education Level"
          options={['ITI / Diploma', 'Bachelor Degree', 'Master Degree', 'Other']}
          {...register('education')}
        />
        <Select
          label="German Language Level"
          options={['None / Beginner', 'A1', 'A2', 'B1', 'B2+']}
          {...register('germanLevel')}
        />
        <Select
          label="English Level"
          options={['Basic', 'Intermediate', 'Fluent']}
          {...register('englishLevel')}
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-semibold text-[#0F172A]">
          Upload CV / Resume (PDF, DOC, DOCX up to 10 MB) *
        </label>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          name={resumeField.name}
          onChange={resumeField.onChange}
          onBlur={resumeField.onBlur}
          ref={(el) => {
            resumeField.ref(el);
            fileInputRef.current = el;
          }}
          className={`w-full text-xs text-[#64748B] file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#EFF6FF] file:text-[#2563EB] hover:file:bg-[#DBEAFE] cursor-pointer ${
            errors.resume ? 'border border-red-500 rounded-xl p-1' : ''
          }`}
        />
        {errors.resume && (
          <p className="text-xs text-red-600 font-medium">{errors.resume.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-semibold text-[#0F172A]">
          Additional Details / Key Credentials (Optional)
        </label>
        <textarea
          rows={3}
          placeholder="Mention any active registrations, passport validity, notice period..."
          className="w-full px-4 py-3 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] rounded-xl outline-none focus:border-[#2563EB]"
          {...register('additionalInfo', {
            maxLength: { value: 2000, message: 'Additional details must not exceed 2000 characters.' },
          })}
        />
        {errors.additionalInfo && (
          <p className="text-xs text-red-600 font-medium">{errors.additionalInfo.message}</p>
        )}
      </div>

      <div className="pt-2">
        <Button type="submit" variant="primary" size="md" disabled={isSubmitting} className="w-full justify-center">
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <LoadingSpinner size="sm" /> Submitting...
            </span>
          ) : (
            'Register Candidate Profile'
          )}
        </Button>
      </div>
    </form>
  );
};

export default CandidateForm;
