import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { useTranslations, type Locale } from '../i18n/ui.js';
import { ForgotSchema } from '../lib/validations/auth.js';

interface ForgotPasswordProps {
  locale: Locale;
}

export default function ForgotPassword({ locale }: ForgotPasswordProps) {
  const t = useTranslations(locale);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.input<typeof ForgotSchema>>({
    defaultValues: { email: '' },
    resolver: zodResolver(ForgotSchema)
  });

  async function submit(values: z.input<typeof ForgotSchema>): Promise<void> {
    setMessage('');
    const response = await fetch('/api/password-forgot', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...values, locale })
    }).catch(() => null);
    setMessage(t(response?.ok ? 'reset.sent' : 'profile.auth.error'));
  }

  return (
    <div className="mt-2">
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="min-h-[44px] text-sm font-medium underline">
        {t('reset.forgot')}
      </button>
      {open && (
        <form className="mt-2 space-y-3" noValidate onSubmit={handleSubmit(submit)}>
          <label className="block text-sm text-on-surface-variant">
            <span className="mb-1 block">{t('reset.email')}</span>
            <input {...register('email')} type="email" autoComplete="email" aria-invalid={errors.email ? true : undefined} className="min-h-[44px] w-full rounded-2xl border border-outline-variant bg-surface px-3 text-base text-on-surface outline-none focus:border-primary" />
            {errors.email && <span role="alert" className="mt-1 block text-sm font-medium text-error">{t('profile.auth.invalid.email')}</span>}
          </label>
          <button type="submit" disabled={isSubmitting} className="min-h-[48px] w-full rounded-2xl bg-primary px-4 text-sm font-semibold text-on-primary transition-transform active:scale-95 disabled:opacity-60">{t('reset.send')}</button>
          {message && <p role="status" className="text-sm">{message}</p>}
        </form>
      )}
    </div>
  );
}
