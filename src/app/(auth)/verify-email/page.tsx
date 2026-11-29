'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { AuthCard } from '@/components/auth/AuthCard'
import { FormError } from '@/components/auth/FormError'
import { FormField } from '@/components/auth/FormField'
import { FormNotice } from '@/components/auth/FormNotice'
import { SubmitButton } from '@/components/auth/SubmitButton'
import { useAsyncAction } from '@/hooks/useAsyncAction'
import { useAuthReady } from '@/hooks/useAuthReady'
import { accountApi } from '@/lib/api'
import { useAuthStore } from '@/stores/authStore'

export default function VerifyEmailPage() {
  const t = useTranslations('auth')
  const router = useRouter()
  const user = useAuthStore((state) => state.user)
  const updateUser = useAuthStore((state) => state.updateUser)
  const { run, isLoading, error } = useAsyncAction()
  const [code, setCode] = useState('')
  const [notice, setNotice] = useState('')
  const authReady = useAuthReady()

  // Only a signed-in user has an email to confirm
  useEffect(() => {
    if (authReady && !user) router.replace('/login')
  }, [authReady, user, router])
  if (!user) return null

  const confirm = (e: React.FormEvent) => {
    e.preventDefault()
    run(async () => {
      await accountApi.verifyEmail(code.trim())
      updateUser({ email_verified: true })
      router.push('/dashboard')
    })
  }

  const resend = () =>
    run(async () => {
      const result = await accountApi.resendVerification()
      if (result === 'EMAIL_ALREADY_VERIFIED') updateUser({ email_verified: true })
      setNotice(result === 'EMAIL_ALREADY_VERIFIED' ? t('verifyEmail.alreadyVerified') : t('verifyEmail.resent'))
    })

  return (
    <AuthCard title={t('verifyEmail.title')} subtitle={t('verifyEmail.subtitle', { email: user.email })}>
      <form onSubmit={confirm} className="space-y-6">
        <FormError message={error} />
        <FormNotice message={notice} />
        <FormField
          id="code"
          type="text"
          label={t('fields.code')}
          placeholder={t('fields.codePlaceholder')}
          autoComplete="one-time-code"
          value={code}
          onChange={setCode}
        />
        <SubmitButton isLoading={isLoading} label={t('verifyEmail.submit')} loadingLabel={t('verifyEmail.submitting')} />
      </form>

      <div className="mt-6 flex justify-between text-sm">
        <button type="button" onClick={resend} disabled={isLoading} className="text-soccer-green hover:underline font-semibold">
          {t('verifyEmail.resend')}
        </button>
        <Link href="/dashboard" className="text-gray-600 hover:underline">
          {t('verifyEmail.skip')}
        </Link>
      </div>
    </AuthCard>
  )
}
