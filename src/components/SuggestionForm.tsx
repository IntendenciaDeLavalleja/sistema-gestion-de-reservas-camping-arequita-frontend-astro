import { useId } from 'react';
import { useStore } from '@nanostores/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Send, MessageSquare, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { $language } from '../stores/language';
import { t } from '../i18n/translations';
import { createSuggestion } from '../lib/campingApi';
import WhatsAppLink from './WhatsAppLink';

const schema = z.object({
  name: z.string().min(2, 'Min 2 characters').max(100, 'Max 100 characters'),
  email: z.email('Invalid email').max(150, 'Max 150 characters'),
  confirmEmail: z.email('Invalid email').max(150, 'Max 150 characters'),
  category: z.string().min(1, 'Required').max(50),
  message: z.string().min(10, 'Min 10 characters').max(2000, 'Max 2000 characters'),
}).refine((data) => data.email === data.confirmEmail, {
  error: "Emails don't match",
  path: ["confirmEmail"],
});

type FormData = z.infer<typeof schema>;

export default function SuggestionForm() {
  const lang = useStore($language, { ssr: 'initial' });
  const formId = useId();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      await createSuggestion({ ...data, lang });
      toast.success(t('sug_success', lang), {
        duration: 5000,
        style: {
          borderRadius: '16px',
          background: 'var(--color-base-100)',
          color: 'var(--color-base-content)',
        },
      });
      reset();
    } catch {
      toast.error(t('error', lang));
    }
  };

  const categories = [
    { value: 'general', label: t('sug_cat_general', lang) },
    { value: 'services', label: t('sug_cat_services', lang) },
    { value: 'facilities', label: t('sug_cat_facilities', lang) },
    { value: 'activities', label: t('sug_cat_activities', lang) },
  ];

  return (
    <section id="contact" className="camp-section camp-section-tint" tabIndex={-1}>
      <div className="camp-shell">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="camp-section-title">{t('sug_title', lang)}</h2>
            <p className="camp-section-copy mb-3">{t('sug_subtitle', lang)}</p>
            <div className="mb-8 font-semibold text-(--camp-accent)"><WhatsAppLink /></div>

            {/* Decorative Cards */}
            <div className="space-y-4">
              <motion.div
                whileHover={{ x: 10 }}
                className="camp-card flex items-center gap-4 p-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-base-content">
                    {lang === 'es' ? 'Tu opinión importa' : lang === 'en' ? 'Your opinion matters' : lang === 'pt' ? 'Sua opinião importa' : '你的意见很重要'}
                  </h3>
                  <p className="text-sm text-(--camp-muted)">
                    {lang === 'es'
                      ? 'Cada sugerencia es revisada por nuestro equipo'
                      : lang === 'en'
                      ? 'Every suggestion is reviewed by our team'
                      : lang === 'pt'
                      ? 'Cada sugestão é revisada pela nossa equipe'
                      : '我们的团队会审核每一条建议'}
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 10 }}
                className="camp-card flex items-center gap-4 p-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-base-content">
                    {lang === 'es' ? 'Mejoramos constantemente' : lang === 'en' ? 'We constantly improve' : lang === 'pt' ? 'Melhoramos constantemente' : '我们持续改进'}
                  </h3>
                  <p className="text-sm text-(--camp-muted)">
                    {lang === 'es'
                      ? 'Implementamos las mejores ideas de nuestros visitantes'
                      : lang === 'en'
                      ? 'We implement the best ideas from our visitors'
                      : lang === 'pt'
                      ? 'Implementamos as melhores ideias dos nossos visitantes'
                      : '我们会落实访客最好的想法'}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="camp-card space-y-5 p-5 sm:p-8"
            >
              {/* Name */}
              <div className="form-control">
                <label className="label" htmlFor={`${formId}-name`}>
                  <span className="label-text font-medium">{t('sug_name', lang)}</span>
                </label>
                <input
                  id={`${formId}-name`}
                  {...register('name')}
                  type="text"
                  placeholder={t('sug_name', lang)}
                  className={`input input-bordered w-full rounded-xl focus:ring-2 focus:ring-primary/30 ${
                    errors.name ? 'input-error' : ''
                  }`}
                />
                {errors.name && (
                  <span className="text-error text-xs mt-1">{errors.name.message}</span>
                )}
              </div>

              {/* Email */}
              <div className="form-control">
                <label className="label" htmlFor={`${formId}-email`}>
                  <span className="label-text font-medium">{t('sug_email', lang)}</span>
                </label>
                <input
                  id={`${formId}-email`}
                  {...register('email')}
                  type="email"
                  placeholder={t('sug_email', lang)}
                  className={`input input-bordered w-full rounded-xl focus:ring-2 focus:ring-primary/30 ${
                    errors.email ? 'input-error' : ''
                  }`}
                />
                {errors.email && (
                  <span className="text-error text-xs mt-1">{errors.email.message}</span>
                )}
              </div>

              {/* Confirm Email */}
              <div className="form-control">
                <label className="label" htmlFor={`${formId}-confirm-email`}>
                  <span className="label-text font-medium">{t('sug_confirm_email', lang)}</span>
                </label>
                <input
                  id={`${formId}-confirm-email`}
                  {...register('confirmEmail')}
                  type="email"
                  placeholder={t('sug_confirm_email', lang)}
                  className={`input input-bordered w-full rounded-xl focus:ring-2 focus:ring-primary/30 ${
                    errors.confirmEmail ? 'input-error' : ''
                  }`}
                />
                {errors.confirmEmail && (
                  <span className="text-error text-xs mt-1">
                    {lang === 'es' ? 'Los correos no coinciden' : lang === 'en' ? "Emails don't match" : lang === 'pt' ? 'Os e-mails não coincidem' : '邮箱地址不一致'}
                  </span>
                )}
              </div>

              {/* Category */}
              <div className="form-control">
                <label className="label" htmlFor={`${formId}-category`}>
                  <span className="label-text font-medium">{t('sug_category', lang)}</span>
                </label>
                <select
                  id={`${formId}-category`}
                  {...register('category')}
                  className={`select select-bordered w-full rounded-xl ${
                    errors.category ? 'select-error' : ''
                  }`}
                >
                  <option value="">{t('sug_category', lang)}</option>
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <span className="text-error text-xs mt-1">{errors.category.message}</span>
                )}
              </div>

              {/* Message */}
              <div className="form-control">
                <label className="label" htmlFor={`${formId}-message`}>
                  <span className="label-text font-medium">{t('sug_message', lang)}</span>
                </label>
                <textarea
                  id={`${formId}-message`}
                  {...register('message')}
                  placeholder={t('sug_message', lang)}
                  rows={4}
                  className={`textarea textarea-bordered w-full rounded-xl resize-none focus:ring-2 focus:ring-primary/30 ${
                    errors.message ? 'textarea-error' : ''
                  }`}
                />
                {errors.message && (
                  <span className="text-error text-xs mt-1">{errors.message.message}</span>
                )}
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="camp-action camp-action-primary w-full"
              >
                {isSubmitting ? (
                  <span className="loading loading-spinner" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {t('sug_submit', lang)}
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
