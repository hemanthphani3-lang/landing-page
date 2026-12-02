import { AlertTriangle, Info, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CivicReveal } from '@/components/common/MotionPrimitives';
import { PageMeta } from '@/components/common/PageMeta';
import { SITE_CONFIG } from '@/config/site';

interface ContactChannelData {
  title: string;
  description: string;
}

export default function ContactPage() {
  const { t } = useTranslation();
  const channels = t('contact.channels', { returnObjects: true }) as ContactChannelData[];
  const supportEmail = SITE_CONFIG.supportEmail;

  return (
    <>
      <PageMeta pageKey="contact" />
      <section className="civic-section bg-white">
        <div className="civic-container">
          <div className="mx-auto max-w-4xl">
            <CivicReveal>
              <p className="text-xs font-bold uppercase tracking-widest text-civic-blue">
                {t('contact.eyebrow')}
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-civic-navy sm:text-4xl">
                {t('contact.heading')}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-civic-muted">
                {t('contact.intro')}
              </p>
            </CivicReveal>

            {/* Primary Support Email Card */}
            <CivicReveal delay={0.05}>
              <div className="mt-8 rounded-2xl border border-civic-blue-border bg-civic-blue-soft/60 p-6 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-civic-navy text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-bold text-civic-navy">
                      {t('contact.emailCard.title')}
                    </h2>

                    {supportEmail ? (
                      <>
                        <p className="mt-2">
                          <a
                            href={`mailto:${supportEmail}`}
                            className="inline-flex min-h-[40px] items-center rounded-lg border border-civic-blue-border bg-white px-3.5 py-2 font-mono text-sm font-semibold text-civic-navy transition-colors hover:bg-civic-surface"
                          >
                            {supportEmail}
                          </a>
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-civic-muted">
                          {t('contact.emailCard.placeholderCaveat')}
                        </p>
                      </>
                    ) : (
                      <div
                        role="alert"
                        className="mt-3 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs font-medium text-amber-950"
                      >
                        <AlertTriangle
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                          aria-hidden="true"
                        />
                        <span>{t('contact.emailCard.missingNotice')}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CivicReveal>

            {/* Guidance Channels */}
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {channels.map((channel, idx) => (
                <CivicReveal key={idx} delay={0.08 + idx * 0.03} className="flex">
                  <article className="flex w-full flex-col rounded-2xl border border-civic-line bg-civic-surface p-5">
                    <h2 className="text-base font-bold text-civic-navy">{channel.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-civic-muted">
                      {channel.description}
                    </p>
                  </article>
                </CivicReveal>
              ))}
            </div>

            <CivicReveal delay={0.14}>
              <div className="mt-8 flex items-start gap-3 rounded-xl border border-civic-line bg-white p-4 text-xs leading-relaxed text-civic-muted sm:text-sm">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-civic-blue" aria-hidden="true" />
                <p>{t('contact.noFakeFormNote')}</p>
              </div>
            </CivicReveal>
          </div>
        </div>
      </section>
    </>
  );
}
