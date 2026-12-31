import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Send, Upload, AlertCircle } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import PhoneInputField from '../ui/PhoneInputField';
import { submitChefApplication } from '../../services/api';
import {
  validateFullName,
  validateEmail,
  validateRequiredText,
  validateResumeFile,
  formatSubmissionError,
} from '../../utils/formValidation';

const CUISINE_OPTIONS = [
  'Indian Cuisine', 'Continental Cuisine', 'Italian Cuisine',
  'Bakery and Pastry', 'Multi-Cuisine', 'Other',
];
const EXPERIENCE_OPTIONS = ['Fresher (0-1 Year)', '1-2 Years', '3-5 Years', '5+ Years'];
const QUALIFICATION_OPTIONS = [
  'Degree in Culinary Arts', 'Diploma in Hotel Management',
  'Craft Certification / Apprenticeship', 'Other Culinary Credential',
];
const PREFERRED_ROLE_OPTIONS = [
  'Executive Chef / Head Chef', 'Sous Chef', 'Chef de Partie',
  'Commis Chef / Line Cook', 'Bakery & Pastry Chef', 'Specialty Indian Chef',
];
const GERMAN_OPTIONS = ['None / Beginner', 'A1 Certificate', 'A2 Certificate', 'B1 Certificate', 'B2+ Certificate'];
const ENGLISH_OPTIONS = ['Basic', 'Intermediate', 'Fluent'];

const DEFAULT_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  currentLocation: '',
  currentJobTitle: '',
  cuisineSpecialisation: CUISINE_OPTIONS[0],
  otherCuisine: '',
  yearsOfExperience: EXPERIENCE_OPTIONS[1],
  qualification: QUALIFICATION_OPTIONS[0],
  preferredRole: PREFERRED_ROLE_OPTIONS[1],
  germanLevel: GERMAN_OPTIONS[0],
  englishLevel: ENGLISH_OPTIONS[1],
  additionalMessage: '',
  resume: null,
  consent: false,
};

export const ChefForm = () => {
  const {
    register,
    control,
    handleSubmit,
    watch,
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

  const cuisineSelected = watch('cuisineSpecialisation');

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

      const res = await submitChefApplication(formData);
      if (res.success) {
        setSuccessMessage(res.message || 'Your Chef Application has been submitted successfully!');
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left" noValidate autoComplete="off">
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
          placeholder="e.g. Vikram Singh"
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
          placeholder="City, Country (e.g. Mumbai, India)"
          autoComplete="off"
          {...register('currentLocation', { validate: validateRequiredText('Current location', 2, 100) })}
          error={errors.currentLocation?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Current Job Title *"
          placeholder="e.g. Executive Sous Chef / Commis I"
          autoComplete="off"
          {...register('currentJobTitle', { validate: validateRequiredText('Current job title', 2, 100) })}
          error={errors.currentJobTitle?.message}
        />
        <Select
          label="Cuisine Specialisation *"
          options={CUISINE_OPTIONS}
          {...register('cuisineSpecialisation', {
            required: 'Cuisine specialisation is required.',
            validate: (v) => CUISINE_OPTIONS.includes(v) || 'Please select a valid cuisine.',
          })}
          error={errors.cuisineSpecialisation?.message}
        />
      </div>

      {cuisineSelected === 'Other' && (
        <Input
          label="Specify Other Cuisine *"
          placeholder="e.g. Japanese / Thai / Mediterranean"
          autoComplete="off"
          {...register('otherCuisine', {
            validate: (v) =>
              cuisineSelected !== 'Other' ||
              validateRequiredText('Cuisine specialisation', 2, 100)(v),
          })}
          error={errors.otherCuisine?.message}
        />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select
          label="Years of Experience *"
          options={EXPERIENCE_OPTIONS}
          {...register('yearsOfExperience', {
            required: 'Experience is required.',
            validate: (v) => EXPERIENCE_OPTIONS.includes(v) || 'Please select valid experience.',
          })}
          error={errors.yearsOfExperience?.message}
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
        <Select
          label="Preferred Role"
          options={PREFERRED_ROLE_OPTIONS}
          {...register('preferredRole')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="German Language Level *"
          options={GERMAN_OPTIONS}
          {...register('germanLevel', {
            required: 'German level is required.',
            validate: (v) => GERMAN_OPTIONS.includes(v) || 'Please select a valid German level.',
          })}
          error={errors.germanLevel?.message}
        />
        <Select
          label="English Language Level *"
          options={ENGLISH_OPTIONS}
          {...register('englishLevel', {
            required: 'English level is required.',
            validate: (v) => ENGLISH_OPTIONS.includes(v) || 'Please select a valid English level.',
          })}
          error={errors.englishLevel?.message}
        />
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-semibold text-[#475569] flex items-center gap-1.5">
          <Upload className="w-3.5 h-3.5 text-[#2563EB]" />
          Upload Culinary CV / Resume{' '}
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

      <div className="space-y-1">
        <label className="block text-sm font-semibold text-[#0F172A]">
          Additional Message <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
        </label>
        <textarea
          rows={3}
          placeholder="Detail your kitchen station experience, hotel brands worked with, or notice period..."
          className={`w-full px-4 py-3 text-sm text-[#0F172A] bg-white border rounded-xl outline-none focus:ring-2 transition-all placeholder:text-[#94A3B8] ${
            errors.additionalMessage
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
              : 'border-[#CBD5E1] focus:border-[#2563EB] focus:ring-[#2563EB]/10'
          }`}
          {...register('additionalMessage', {
            maxLength: { value: 2000, message: 'Message must not exceed 2000 characters.' },
          })}
        />
        {errors.additionalMessage && (
          <p className="text-xs text-red-600 font-medium">{errors.additionalMessage.message}</p>
        )}
      </div>

      <div className="flex items-start gap-2 pt-2">
        <input
          type="checkbox"
          id="chefConsent"
          className="mt-1 rounded border-gray-300 text-[#2563EB] focus:ring-[#2563EB] w-4 h-4 cursor-pointer"
          {...register('consent', { required: 'You must consent to the privacy policy to submit.' })}
        />
        <label htmlFor="chefConsent" className="text-xs text-[#64748B] leading-relaxed cursor-pointer select-none">
          I consent to GLOBALFLY Consultancy Pvt Ltd holding my profile to contact me regarding culinary and chef recruitment opportunities in Germany.
        </label>
      </div>
      {errors.consent && <p className="text-xs text-red-600 font-medium">{errors.consent.message}</p>}

      <div className="pt-2">
        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={isSubmitting}
          icon={isSubmitting ? undefined : Send}
          className="w-full justify-center"
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <LoadingSpinner size="sm" /> Submitting...
            </span>
          ) : (
            'Send My Details'
          )}
        </Button>
      </div>

      <p className="text-[11px] text-[#64748B] text-center pt-2 leading-relaxed italic border-t border-[#F1F5F9]">
        Submitting this form allows our team to review your profile. Submission does not guarantee employment or visa approval.
      </p>
    </form>
  );
};

export default ChefForm;
