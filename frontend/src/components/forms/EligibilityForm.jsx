import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AlertCircle } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import PhoneInputField from '../ui/PhoneInputField';
import { submitEligibility } from '../../services/api';
import {
  validateFullName,
  validateEmail,
  validateRequiredText,
  formatSubmissionError,
} from '../../utils/formValidation';

const DEFAULT_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  age: '',
  education: '10th / 12th Pass',
  fieldOfStudy: '',
  totalExperience: 'Fresher (0 Years)',
  currentRole: '',
  germanLevel: 'No German yet (Willing to learn)',
  englishLevel: 'Basic',
  targetOpportunity: 'Skilled Job (Healthcare / Nursing)',
  targetCountry: 'Germany',
};

export const EligibilityForm = () => {
  const [step, setStep] = useState(1);
  const {
    register,
    control,
    handleSubmit,
    trigger,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: DEFAULT_VALUES,
  });

  const submittingRef = useRef(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const formData = watch();

  const nextStep = async () => {
    let fieldsToValidate = [];
    if (step === 1) fieldsToValidate = ['fullName', 'email', 'phone', 'age'];
    if (step === 2) fieldsToValidate = ['education', 'fieldOfStudy'];
    if (step === 3) fieldsToValidate = ['totalExperience', 'currentRole'];
    if (step === 4) fieldsToValidate = ['germanLevel', 'englishLevel'];
    if (step === 5) fieldsToValidate = ['targetOpportunity'];

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setStep((prev) => Math.min(prev + 1, 6));
    }
  };

  const prevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const onSubmit = async (data) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setErrorMessage('');
    try {
      const payload = Object.fromEntries(
        Object.entries(data).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v])
      );
      const res = await submitEligibility(payload);
      if (res.success) {
        reset(DEFAULT_VALUES);
        setIsSubmitted(true);
      } else {
        setErrorMessage(res.message || 'Submission failed. Try again.');
      }
    } catch (err) {
      setErrorMessage(formatSubmissionError(err));
    } finally {
      submittingRef.current = false;
    }
  };

  if (isSubmitted) {
    return (
      <div role="status" className="text-center py-12 px-6 bg-white rounded-3xl border border-[#E2E8F0] shadow-sm max-w-xl mx-auto space-y-5">
        <div className="w-16 h-16 bg-[#DCFCE7] text-[#166534] rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
          ✓
        </div>
        <h3 className="text-2xl font-bold font-display text-[#0F172A]">
          Assessment Submitted Successfully
        </h3>
        <p className="text-sm text-[#475569] leading-relaxed">
          Your information has been submitted for an eligibility assessment.
        </p>
        <p className="text-xs text-[#64748B]">
          A GlobalFly consultancy expert will evaluate your profile details against current German immigration guidelines and reach out via email/phone.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-10 shadow-sm max-w-2xl mx-auto text-left">
      {/* Step Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-bold text-[#2563EB] uppercase mb-2">
          <span>Step {step} of 6</span>
          <span>
            {step === 1 && 'Personal Information'}
            {step === 2 && 'Education Background'}
            {step === 3 && 'Work Experience'}
            {step === 4 && 'Language Proficiency'}
            {step === 5 && 'Target Opportunity'}
            {step === 6 && 'Review & Final Submit'}
          </span>
        </div>
        <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#2563EB] transition-all duration-300"
            style={{ width: `${(step / 6) * 100}%` }}
          />
        </div>
      </div>

      {errorMessage && (
        <div role="alert" className="p-4 mb-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs font-semibold text-red-700">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate autoComplete="off">
        {/* Step 1: Personal Info */}
        {step === 1 && (
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-[#0F172A] font-display">Step 1: Personal Details</h4>
            <Input
              label="Full Name *"
              placeholder="e.g. Rahul Sharma"
              autoComplete="off"
              {...register('fullName', { validate: validateFullName })}
              error={errors.fullName?.message}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Email Address *"
                type="email"
                placeholder="rahul@example.com"
                autoComplete="off"
                {...register('email', { validate: validateEmail })}
                error={errors.email?.message}
              />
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
            </div>
            <Input
              label="Age / Date of Birth *"
              placeholder="e.g. 26 Years (or DD/MM/YYYY)"
              autoComplete="off"
              {...register('age', { validate: validateRequiredText('Age details', 1, 40) })}
              error={errors.age?.message}
            />
          </div>
        )}

        {/* Step 2: Education */}
        {step === 2 && (
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-[#0F172A] font-display">Step 2: Educational Credentials</h4>
            <Select
              label="Highest Qualification *"
              options={[
                '10th / 12th Pass',
                'ITI / Craft Diploma',
                'General Nursing & Midwifery (GNM)',
                'B.Sc / B.Tech / BE',
                'Master Degree (M.Sc / M.Tech / MBA)',
                'Other Vocational Certification',
              ]}
              {...register('education', { required: 'Highest qualification is required.' })}
              error={errors.education?.message}
            />
            <Input
              label="Field of Study / Discipline *"
              placeholder="e.g. Nursing, Culinary Arts, Mechanical, Computer Science"
              autoComplete="off"
              {...register('fieldOfStudy', { validate: validateRequiredText('Field of study', 2, 120) })}
              error={errors.fieldOfStudy?.message}
            />
          </div>
        )}

        {/* Step 3: Work Experience */}
        {step === 3 && (
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-[#0F172A] font-display">Step 3: Work Experience</h4>
            <Select
              label="Total Work Experience *"
              options={['Fresher (0 Years)', '1–2 Years', '3–5 Years', '5+ Years']}
              {...register('totalExperience', { required: 'Total experience is required.' })}
              error={errors.totalExperience?.message}
            />
            <Input
              label="Current Job Title / Designation *"
              placeholder="e.g. Staff Nurse, Commis Chef, Heavy Truck Driver"
              autoComplete="off"
              {...register('currentRole', { validate: validateRequiredText('Current role', 2, 120) })}
              error={errors.currentRole?.message}
            />
          </div>
        )}

        {/* Step 4: Language Level */}
        {step === 4 && (
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-[#0F172A] font-display">Step 4: Language Proficiency</h4>
            <Select
              label="German Language Level *"
              options={['No German yet (Willing to learn)', 'A1 Certificate', 'A2 Certificate', 'B1 Certificate', 'B2+ Certificate']}
              {...register('germanLevel', { required: 'German language level is required.' })}
              error={errors.germanLevel?.message}
            />
            <Select
              label="English Language Proficiency *"
              options={['Basic', 'Intermediate', 'Fluent / Professional']}
              {...register('englishLevel', { required: 'English level is required.' })}
              error={errors.englishLevel?.message}
            />
          </div>
        )}

        {/* Step 5: Target Opportunity */}
        {step === 5 && (
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-[#0F172A] font-display">Step 5: Target Pathway</h4>
            <Select
              label="Preferred Pathway in Germany *"
              options={[
                'Skilled Job (Healthcare / Nursing)',
                'Skilled Job (Chef / Hospitality)',
                'Skilled Job (Logistics / Driving)',
                'Skilled Job (Trades / Engineering)',
                'Ausbildung Dual Vocational Program',
                'University Study Program',
              ]}
              {...register('targetOpportunity', { required: 'Target opportunity required.' })}
              error={errors.targetOpportunity?.message}
            />
          </div>
        )}

        {/* Step 6: Review & Final Submit */}
        {step === 6 && (
          <div className="space-y-4 text-xs sm:text-sm text-[#475569]">
            <h4 className="text-lg font-bold text-[#0F172A] font-display">Step 6: Review Your Summary</h4>
            <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-2">
              <div><strong>Name:</strong> {formData.fullName} ({formData.email})</div>
              <div><strong>Phone:</strong> {formData.phone}</div>
              <div><strong>Education:</strong> {formData.education} - {formData.fieldOfStudy}</div>
              <div><strong>Experience:</strong> {formData.totalExperience} ({formData.currentRole})</div>
              <div><strong>German Level:</strong> {formData.germanLevel}</div>
              <div><strong>Target Pathway:</strong> {formData.targetOpportunity}</div>
            </div>
            <p className="text-xs text-[#64748B]">
              By submitting, you agree to allow GlobalFly consultants to evaluate your credentials. No visa outcome is automatically guaranteed.
            </p>
          </div>
        )}

        {/* Buttons navigation */}
        <div className="pt-4 flex items-center justify-between border-t border-[#F1F5F9]">
          {step > 1 ? (
            <Button type="button" variant="outline" size="md" onClick={prevStep}>
              Back
            </Button>
          ) : <div />}

          {step < 6 ? (
            <Button type="button" variant="primary" size="md" onClick={nextStep}>
              Continue
            </Button>
          ) : (
            <Button type="submit" variant="gold" size="md" disabled={isSubmitting}>
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <LoadingSpinner size="sm" /> Submitting...
                </span>
              ) : (
                'Submit for Assessment'
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default EligibilityForm;
