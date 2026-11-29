'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { AuthCard } from '@/components/auth/AuthCard'
import { FormError } from '@/components/auth/FormError'
import { FormField } from '@/components/auth/FormField'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import { authApi } from '@/lib/api'
import { AppError } from '@/lib/errors/AppError'
import { useAuthStore } from '@/stores/authStore'

// Matches the backend rule (accounts module, AccountRules)
const MIN_PASSWORD_LENGTH = 8

export default function RegisterPage() {
  const t = useTranslations('auth')
  const errorMessage = useErrorMessage()
  const router = useRouter()
  const login = useAuthStore((state) => state.login)

  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const validate = () => {
    if (formData.password !== formData.confirmPassword) throw new AppError('PASSWORDS_DONT_MATCH')
    if (formData.password.length < MIN_PASSWORD_LENGTH) {
      throw new AppError('PASSWORD_TOO_SHORT', { min: MIN_PASSWORD_LENGTH })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      validate()
      const { user, ...tokens } = await authApi.register({
        email: formData.email,
        username: formData.username,
        password: formData.password,
      })
      login(user, tokens)
      router.push('/verify-email')
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthCard title={t('register.title')} subtitle={t('register.subtitle')}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <FormError message={error} />

        <FormField
          id="email"
          type="email"
          label={t('fields.email')}
          placeholder={t('fields.emailPlaceholder')}
          value={formData.email}
          onChange={(email) => setFormData({ ...formData, email })}
        />
        <FormField
          id="username"
          type="text"
          label={t('fields.username')}
          placeholder={t('fields.usernamePlaceholder')}
          value={formData.username}
          onChange={(username) => setFormData({ ...formData, username })}
        />
        <FormField
          id="password"
          type="password"
          label={t('fields.password')}
          placeholder={t('fields.newPasswordPlaceholder')}
          value={formData.password}
          onChange={(password) => setFormData({ ...formData, password })}
        />
        <FormField
          id="confirmPassword"
          type="password"
          label={t('fields.confirmPassword')}
          placeholder={t('fields.confirmPasswordPlaceholder')}
          value={formData.confirmPassword}
          onChange={(confirmPassword) => setFormData({ ...formData, confirmPassword })}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? t('register.submitting') : t('register.submit')}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-600">
          {t('register.haveAccount')}{' '}
          <Link href="/login" className="text-soccer-green hover:underline font-semibold">
            {t('register.signIn')}
          </Link>
        </p>
      </div>
    </AuthCard>
  )
}
