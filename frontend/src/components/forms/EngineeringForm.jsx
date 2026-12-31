import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Send, Upload, AlertCircle } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import PhoneInputField from '../ui/PhoneInputField';
import { submitEngineeringApplication } from '../../services/api';
import {
  validateFullName,
  validateEmail,
  validateRequiredText,
  validateResumeFile,
  formatSubmissionError,
} from '../../utils/formValidation';

const DISCIPLINE_OPTIONS = [
  'Mechanical & Mechatronics', 'Electrical & Automation', 'IT & Software Engineering',
  'Automotive & Vehicle Systems', 'Civil & Structural Engineering',
  'Industrial & Production Engineering', 'Other Engineering Discipline',
];
const QUALIFICATION_OPTIONS = [
  'Bachelor of Engineering (B.E / B.Tech)', 'Master of Engineering (M.E / M.Tech / M.S)',
  'Polytechnic / Advanced Diploma', 'Other Technical Credential',
];
const EXPERIENCE_OPTIONS = ['Fresher / Under 1 Year', '1-2 Years', '2-4 Years', '5+ Years'];
const GERMAN_OPTIONS = [
  'None / Beginner (English Fluent)', 'A1 German Completed', 'A2 German Completed',
  'B1 German (Eligible for broader roles)', 'B2+ Fluent Professional',
];

const DEFAULT_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  currentLocation: '',
  discipline: DISCIPLINE_OPTIONS[0],
  qualification: QUALIFICATION_OPTIONS[0],
  experience: EXPERIENCE_OPTIONS[2],
  germanLevel: GERMAN_OPTIONS[0],
  message: '',
  resume: null,
  consent: false,
};

export const EngineeringForm = () => {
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
    validate: (files) => validateResumeFile(files, { required: false }),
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
          if (data[key] && data[key].length > 0) formData.append('resume', data[key][0]);
        } else if (data[key] !== undefined && data[key] !== null && data[key] !== '') {
          formData.append(key, typeof data[key] === 'string' ? data[key].trim() : data[key]);
        }
      });

      const res = await submitEngineeringApplication(formData);
      if (res.success) {
        setSuccessMessage(res.message || 'Your Engineering Application has been submitted successfully!');
        reset(DEFAULT_VALUES);
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else {
        setErrorMessage(res.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setErrorMessage(formatSubmissionError(err));
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-left" noValidate autoComplete="off">
      {successMessage && (
        <div role="status" className="p-5 rounded-2xl bg-[#DCFCE7] border border-[#86EFAC] flex items-start gap-3 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-sm text-[#166534]">Application Submitted Successfully!</p>
            <p className="text-xs font-normal mt-0.5 text-[#15803D]">{successMessage}</p>
          </div>
        </div>
      )}
      {errorMessage && (
        <div role="alert" className="p-5 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3 shadow-sm">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-sm text-red-700">Submission Error</p>
            <p className="text-xs font-normal mt-0.5 text-red-600">{errorMessage}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Full Name *"
          placeholder="e.g. Vikram Sharma"
          autoComplete="off"
          {...register('fullName', { validate: validateFullName })}
          error={errors.fullName?.message}
        />
        <Input
          label="Email Address *"
          type="email"
          placeholder="vikram@example.com"
          autoComplete="off"
          {...register('email', { validate: validateEmail })}
          error={errors.email?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PhoneInputField
          name="phone"
          control={control}
          label="Phone Number *"
          required
          defaultCountry="IN"
          placeholder="Enter phone number"
          error={errors.phone?.message}
          disabled={isSubmitting}
        />
        <Input
          label="Current Location *"
          placeholder="e.g. Bengaluru, India"
          autoComplete="off"
          {...register('currentLocation', { validate: validateRequiredText('Current location', 2, 100) })}
          error={errors.currentLocation?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Engineering Discipline *"
          options={DISCIPLINE_OPTIONS}
          {...register('discipline', {
            required: 'Engineering discipline is required.',
            validate: (v) => DISCIPLINE_OPTIONS.includes(v) || 'Please select a valid discipline.',
          })}
          error={errors.discipline?.message}
        />
        <Select
          label="Highest Qualification *"
          options={QUALIFICATION_OPTIONS}
          {...register('qualification', {
            required: 'Qualification is required.',
            validate: (v) => QUALIFICATION_OPTIONS.includes(v) || 'Please select a valid qualification.',
          })}
          error={errors.qualification?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Relevant Work Experience *"
          options={EXPERIENCE_OPTIONS}
          {...register('experience', {
            required: 'Work experience is required.',
            validate: (v) => EXPERIENCE_OPTIONS.includes(v) || 'Please select valid experience.',
          })}
          error={errors.experience?.message}
        />
        <Select
          label="German Language Level *"
          options={GERMAN_OPTIONS}
          {...register('germanLevel', {
            required: 'German language level is required.',
            validate: (v) => GERMAN_OPTIONS.includes(v) || 'Please select a valid German level.',
          })}
          error={errors.germanLevel?.message}
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-semibold text-[#0F172A]">
          Message or Technical Profile Summary{' '}
          <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
        </label>
        <textarea
          rows={3}
          placeholder="Mention your key software/CAD tools, industry domain, notice period, or EU Blue Card inquiries..."
          className={`w-full px-4 py-3 text-sm text-[#0F172A] bg-white border rounded-xl outline-none focus:ring-2 transition-all placeholder:text-[#94A3B8] ${
            errors.message
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
              : 'border-[#CBD5E1] focus:border-[#2563EB] focus:ring-[#2563EB]/10'
          }`}
          {...register('message', {
            maxLength: { value: 2000, message: 'Message must not exceed 2000 characters.' },
          })}
        />
        {errors.message && <p className="text-xs text-red-600 font-medium">{errors.message.message}</p>}
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-semibold text-[#475569] flex items-center gap-1.5">
          <Upload className="w-3.5 h-3.5 text-[#2563EB]" />
          Attach Engineering Resume / CV{' '}
          <span className="text-[#94A3B8] font-normal">(Optional — PDF, DOC, DOCX up to 10 MB)</span>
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
        {errors.resume && <p className="text-xs text-red-600 font-medium">{errors.resume.message}</p>}
      </div>

      <div className="flex items-start gap-2.5 pt-1">
        <input
          type="checkbox"
          id="engineeringConsent"
          className="mt-1 rounded border-gray-300 text-[#2563EB] focus:ring-[#2563EB] w-4 h-4 cursor-pointer"
          {...register('consent', { required: 'You must consent to the privacy policy to submit.' })}
        />
        <label htmlFor="engineeringConsent" className="text-xs text-[#64748B] leading-relaxed cursor-pointer select-none">
          I consent to GLOBALFLY Consultancy Pvt Ltd reviewing my technical engineering credentials and contacting me regarding German engineering vacancies and EU Blue Card pathways.
        </label>
      </div>
      {errors.consent && <p className="text-xs text-red-600 font-medium">{errors.consent.message}</p>}

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          icon={isSubmitting ? undefined : Send}
          className="w-full justify-center shadow-lg hover:shadow-xl transition-all"
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <LoadingSpinner size="sm" /> Submitting...
            </span>
          ) : (
            'Submit Engineering Enquiry'
          )}
        </Button>
      </div>
    </form>
  );
};

export default EngineeringForm;
