import { useTranslations } from 'next-intl'

export function KickComposer() {
  const t = useTranslations('dashboard.composer')

  return (
    <div className="card mb-6">
      <h2 className="text-xl font-semibold mb-4">{t('title')}</h2>
      <div className="space-y-4">
        <textarea placeholder={t('placeholder')} className="input-field min-h-[100px] resize-none" />
        <div className="flex justify-between items-center">
          <div className="flex space-x-2">
            <button className="text-soccer-green hover:text-soccer-blue">{t('addMedia')}</button>
            <button className="text-soccer-green hover:text-soccer-blue">{t('addHashtags')}</button>
          </div>
          <button className="btn-primary">{t('post')}</button>
        </div>
      </div>
    </div>
  )
}
