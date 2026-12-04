'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { AuthCard } from '@/components/auth/AuthCard'
import { FormError } from '@/components/auth/FormError'
import { FormField } from '@/components/auth/FormField'
import { FormNotice } from '@/components/auth/FormNotice'
import { SubmitButton } from '@/components/auth/SubmitButton'
import { useAsyncAction } from '@/hooks/useAsyncAction'
import { authApi } from '@/lib/api'

type Step = 'email' | 'code' | 'done'

// Two steps on one page, so the email never has to travel in the URL
export default function ForgotPasswordPage() {
  const t = useTranslations('auth')
  const { run, isLoading, error } = useAsyncAction()
  const [step, setStep] = useState<Step>('email')
  const [form, setForm] = useState({ email: '', code: '', password: '' })

  const sendCode = (e: React.FormEvent) => {
    e.preventDefault()
    run(async () => {
      await authApi.forgotPassword(form.email)
      setStep('code')
    })
  }

  const reset = (e: React.FormEvent) => {
    e.preventDefault()
    run(async () => {
      await authApi.resetPassword(form.email, form.code.trim(), form.password)
      setStep('done')
    })
  }

  return (
    <AuthCard title={t('forgotPassword.title')} subtitle={t('forgotPassword.subtitle')}>
      {step === 'email' && (
        <form onSubmit={sendCode} className="space-y-6">
          <FormError message={error} />
          <FormField
            id="email"
            type="email"
            label={t('fields.email')}
            placeholder={t('fields.emailPlaceholder')}
            value={form.email}
            onChange={(email) => setForm({ ...form, email })}
          />
          <SubmitButton isLoading={isLoading} label={t('forgotPassword.send')} loadingLabel={t('forgotPassword.sending')} />
        </form>
      )}

      {step === 'code' && (
        <form onSubmit={reset} className="space-y-6">
          <FormNotice message={t('forgotPassword.codeSent')} />
          <FormError message={error} />
          <FormField
            id="code"
            type="text"
            label={t('fields.code')}
            placeholder={t('fields.codePlaceholder')}
          autoComplete="one-time-code"
            value={form.code}
            onChange={(code) => setForm({ ...form, code })}
          />
          <FormField
            id="password"
            type="password"
            label={t('fields.newPassword')}
            placeholder={t('fields.newPasswordPlaceholder')}
            autoComplete="new-password"
            value={form.password}
            onChange={(password) => setForm({ ...form, password })}
          />
          <SubmitButton isLoading={isLoading} label={t('forgotPassword.submit')} loadingLabel={t('forgotPassword.submitting')} />
        </form>
      )}

      {step === 'done' && (
        <div className="space-y-6 text-center">
          <FormNotice message={t('forgotPassword.done')} />
          <Link href="/login" className="btn-primary inline-block w-full py-3">
            {t('forgotPassword.signIn')}
          </Link>
        </div>
      )}

      {step !== 'done' && (
        <div className="mt-6 text-center">
          <Link href="/login" className="text-accent hover:text-accent-hover text-sm">
            {t('forgotPassword.backToLogin')}
          </Link>
        </div>
      )}
    </AuthCard>
  )
}
