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
import { useAuthStore } from '@/stores/authStore'

export default function LoginPage() {
  const t = useTranslations('auth')
  const errorMessage = useErrorMessage()
  const router = useRouter()
  const login = useAuthStore((state) => state.login)

  const [formData, setFormData] = useState({ email: '', password: '' })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const { user, ...tokens } = await authApi.login(formData.email, formData.password)
      login(user, tokens)
      router.push('/dashboard')
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthCard title={t('login.title')} subtitle={t('login.subtitle')}>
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
          id="password"
          type="password"
          label={t('fields.password')}
          placeholder={t('fields.passwordPlaceholder')}
          value={formData.password}
          onChange={(password) => setFormData({ ...formData, password })}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? t('login.submitting') : t('login.submit')}
        </button>
        <div className="text-right">
          <Link href="/forgot-password" className="text-sm text-soccer-green hover:underline">
            {t('login.forgotPassword')}
          </Link>
        </div>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-600">
          {t('login.noAccount')}{' '}
          <Link href="/register" className="text-soccer-green hover:underline font-semibold">
            {t('login.signUp')}
          </Link>
        </p>
      </div>
    </AuthCard>
  )
}
