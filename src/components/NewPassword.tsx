import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { localePath, useTranslations, type Locale } from '../i18n/ui.js';
import { NewPasswordSchema } from '../lib/validations/auth.js';

interface NewPasswordProps {
  locale: Locale;
}

export default function NewPassword({ locale }: NewPasswordProps) {
  const t = useTranslations(locale);
  const [state, setState] = useState<'form' | 'done' | 'expired' | 'failed'>('form');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.input<typeof NewPasswordSchema>>({
    defaultValues: { password: '' },
    resolver: zodResolver(NewPasswordSchema)
  });

  async function submit(values: z.input<typeof NewPasswordSchema>): Promise<void> {
    const response = await fetch('/api/password-reset', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...values, token: window.location.hash.slice(1) })
    }).catch(() => null);
    // A missing or cut-off token is a dead link too.
    setState(response?.ok ? 'done' : response?.status === 410 || response?.status === 400 ? 'expired' : 'failed');
  }

  if (state === 'done' || state === 'expired') {
    return (
      <div className="card">
        <p role="status">{t(`reset.${state}`)}</p>
        <a className="mt-3 inline-flex min-h-[44px] items-center font-semibold underline" href={localePath(locale, '/profile')}>{t('profile.auth.login')}</a>
      </div>
    );
  }

  return (
    <form className="card space-y-3" noValidate onSubmit={handleSubmit(submit)}>
      <label className="block text-sm text-on-surface-variant">
        <span className="mb-1 block">{t('reset.newPassword')}</span>
        <input {...register('password')} type="password" autoComplete="new-password" placeholder={t('profile.auth.passwordPlaceholder')} aria-invalid={errors.password ? true : undefined} className="min-h-[44px] w-full rounded-2xl border border-outline-variant bg-surface px-3 text-base text-on-surface outline-none focus:border-primary" />
        {errors.password && <span role="alert" className="mt-1 block text-sm font-medium text-error">{t('profile.auth.invalid.password')}</span>}
      </label>
      <button type="submit" disabled={isSubmitting} className="min-h-[48px] w-full rounded-2xl bg-primary px-4 text-sm font-semibold text-on-primary transition-transform active:scale-95 disabled:opacity-60">{t('reset.save')}</button>
      {state === 'failed' && <p role="status" className="text-sm">{t('profile.auth.error')}</p>}
    </form>
  );
}
