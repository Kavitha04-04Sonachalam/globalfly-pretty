import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Send, AlertCircle } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import PhoneInputField from '../ui/PhoneInputField';
import { submitContact } from '../../services/api';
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
  subject: '',
  message: '',
  consent: false,
};

export const ContactForm = () => {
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
      const payload = {
        fullName: data.fullName.trim(),
        name: data.fullName.trim(),
        email: data.email.trim(),
        phone: data.phone?.trim() || '',
        subject: data.subject.trim(),
        message: data.message.trim(),
        consent: Boolean(data.consent),
      };

      const res = await submitContact(payload);
      if (res && res.success) {
        setSuccessMessage(res.message || 'Thank you! Your message has been sent. Our team will get back to you.');
        reset(DEFAULT_VALUES);
      } else {
        setErrorMessage(res?.message || 'Failed to send your message. Please try again.');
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
            <p className="font-bold text-sm text-[#166534]">Message Sent Successfully!</p>
            <p className="text-xs font-normal mt-0.5 text-[#15803D]">{successMessage}</p>
          </div>
        </div>
      )}
      {errorMessage && (
        <div role="alert" className="p-5 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3 shadow-sm">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-sm text-red-700">Error Sending Message</p>
            <p className="text-xs font-normal mt-0.5 text-red-600">{errorMessage}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Full Name *"
          placeholder="e.g. Rahul Verma"
          autoComplete="off"
          {...register('fullName', { validate: validateFullName })}
          error={errors.fullName?.message}
        />
        <Input
          label="Email Address *"
          type="email"
          placeholder="rahul@example.com"
          autoComplete="off"
          {...register('email', { validate: validateEmail })}
          error={errors.email?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PhoneInputField
          name="phone"
          control={control}
          label="Phone Number (Optional)"
          required={false}
          defaultCountry="IN"
          placeholder="Enter phone number"
          error={errors.phone?.message}
          disabled={isSubmitting}
        />
        <Input
          label="Subject *"
          placeholder="e.g. Nursing Job Inquiry / General Questions"
          autoComplete="off"
          {...register('subject', { validate: validateRequiredText('Subject', 2, 150) })}
          error={errors.subject?.message}
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-semibold text-[#0F172A]">Message *</label>
        <textarea
          rows={4}
          placeholder="Tell us how we can help, and our team will get back to you..."
          className={`w-full px-4 py-3 text-sm text-[#0F172A] bg-white border rounded-xl outline-none focus:ring-2 transition-all placeholder:text-[#94A3B8] ${
            errors.message
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
              : 'border-[#CBD5E1] focus:border-[#2563EB] focus:ring-[#2563EB]/10'
          }`}
          {...register('message', { validate: validateRequiredText('Message', 10, 2000) })}
        />
        {errors.message && <p className="text-xs text-red-600 font-medium">{errors.message.message}</p>}
      </div>

      <div className="flex items-start gap-2.5 pt-1">
        <input
          type="checkbox"
          id="contactConsent"
          className="mt-1 rounded border-gray-300 text-[#2563EB] focus:ring-[#2563EB] w-4 h-4 cursor-pointer"
          {...register('consent', { required: 'You must consent to the privacy policy to submit.' })}
        />
        <label htmlFor="contactConsent" className="text-xs text-[#64748B] leading-relaxed cursor-pointer select-none">
          I consent to GLOBALFLY Consultancy Pvt Ltd storing and processing my submitted details to respond to my enquiry in accordance with the Privacy Policy.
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
          className="w-full justify-center shadow-md hover:shadow-lg font-bold transition-all"
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <LoadingSpinner size="sm" /> Submitting...
            </span>
          ) : (
            'Send Message'
          )}
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
