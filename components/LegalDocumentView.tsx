import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Building2,
  ExternalLink,
  FileText,
  Info,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {CLINIC_INFO, LEGAL_INFO} from '@/data/clinic';
import {
  LEGAL_DOC_LIST,
  LEGAL_DOCUMENTS,
  MEDICAL_WORKERS_LIST,
  ORGANIZATION_DETAILS,
  SUPERVISING_AUTHORITIES,
  type LegalDocId,
} from '@/data/legal';

interface LegalDocumentViewProps {
  docId: LegalDocId;
}

export default function LegalDocumentView({docId}: LegalDocumentViewProps) {
  const doc = LEGAL_DOCUMENTS[docId];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFD] text-slate-900">
      {/* Компактная шапка правовых страниц */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <Link
              href="/"
              aria-label="МетаДент — вернуться на главную"
              className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0C275A] rounded"
            >
              <Image
                src="/assets/aistudio/bluemeta_61634f85.svg"
                alt="Логотип клиники МетаДент"
                width={153}
                height={32}
                referrerPolicy="no-referrer"
                style={{width: 'auto'}}
                className="h-6 sm:h-7 object-contain"
                priority
              />
            </Link>

            <span className="hidden sm:inline-block h-5 w-px bg-slate-200" aria-hidden="true" />

            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0C275A] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>На главную</span>
            </Link>
          </div>

          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#0C275A] hover:bg-[#091E46] transition-colors whitespace-nowrap tabular-nums shrink-0"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>
        </div>
      </header>

      <main className="flex-1 py-6 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
          <div className="sm:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0C275A] hover:underline"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Вернуться на главную</span>
            </Link>
          </div>

          {/* Переключатель между 5 документами */}
          <nav
            aria-label="Правовая документация клиники МетаДент"
            className="flex flex-wrap items-center gap-2"
          >
            {LEGAL_DOC_LIST.map((item) => {
              const isActive = item.id === doc.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
                    isActive
                      ? 'bg-[#0C275A] text-white border-[#0C275A] shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#0C275A]/40 hover:text-[#0C275A]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
                  <span>{item.shortTitle}</span>
                </Link>
              );
            })}
          </nav>

          {/* Основная карточка документа */}
          <article className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-xs overflow-hidden">
            {/* Шапка документа */}
            <div className="px-5 py-6 sm:px-8 sm:py-8 lg:px-10 bg-gradient-to-br from-[#F4F7FC] via-white to-white border-b border-slate-200/80 space-y-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0C275A]">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{doc.legalBasis}</span>
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>{doc.statusLabel}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight text-balance">
                {doc.title}
              </h1>

              <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                {doc.introParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Тело документа */}
            <div className="px-5 py-6 sm:px-8 sm:py-8 lg:px-10 space-y-8 sm:space-y-10">
              {/* Таблица реквизитов организации (только для /legal-info) */}
              {doc.showOrganizationTable && (
                <section className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#0C275A] shrink-0" aria-hidden="true" />
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
                      Основные сведения о медицинской организации
                    </h2>
                  </div>

                  <div className="rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-200/80">
                    {ORGANIZATION_DETAILS.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-4 py-3 sm:px-5 sm:py-3.5 text-sm bg-white even:bg-slate-50/50"
                      >
                        <div className="sm:col-span-4 font-medium text-slate-500">{row.label}</div>
                        <div className="sm:col-span-8 font-medium text-slate-900">{row.value}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Состав врачей имплантологии (только для /legal-info) */}
              {doc.showMedicalTeam && (
                <section className="space-y-4">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-[#0C275A] shrink-0" aria-hidden="true" />
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
                      Медицинские работники (направление имплантации All-on-4 и All-on-6)
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {MEDICAL_WORKERS_LIST.map((worker) => (
                      <div
                        key={worker.name}
                        className="rounded-2xl border border-slate-200 bg-[#F8FAFD] px-4 py-3.5 space-y-1"
                      >
                        <p className="font-display text-sm sm:text-base font-semibold text-slate-900">
                          {worker.name}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-600">
                          {worker.role} ·{' '}
                          <span className="font-medium text-[#0C275A]">{worker.experience}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Основные нумерованные разделы */}
              {doc.sections.map((section) => (
                <section key={section.heading} className="space-y-3.5">
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
                    {section.number ? `${section.number}. ${section.heading}` : section.heading}
                  </h2>

                  {section.paragraphs && (
                    <div className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                      {section.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed pl-1">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#0C275A] mt-2 shrink-0"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.callout && (
                    <div className="rounded-2xl bg-[#F4F7FC] border border-[#D4E2FA] px-4 py-3.5 sm:px-5 sm:py-4 flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <Info
                        className="w-4 h-4 text-[#0C275A] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <p>{section.callout}</p>
                    </div>
                  )}
                </section>
              ))}

              {/* Контролирующие органы Республики Дагестан (только для /legal-info) */}
              {doc.showAuthorities && (
                <section className="space-y-4">
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
                    4. Адреса и телефоны контролирующих органов Республики Дагестан
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {SUPERVISING_AUTHORITIES.map((authority) => (
                      <div
                        key={authority.name}
                        className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-4 sm:p-5 space-y-3 flex flex-col justify-between"
                      >
                        <div className="space-y-1.5">
                          <h3 className="font-display text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                            {authority.name}
                          </h3>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            {authority.scope}
                          </p>
                        </div>

                        <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 pt-2 border-t border-slate-200/80">
                          <p className="flex items-start gap-2">
                            <MapPin
                              className="w-3.5 h-3.5 text-[#0C275A] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{authority.address}</span>
                          </p>
                          <p className="flex items-start gap-2 tabular-nums">
                            <Phone
                              className="w-3.5 h-3.5 text-[#0C275A] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{authority.phone}</span>
                          </p>
                          <p className="flex items-start gap-2">
                            <Mail
                              className="w-3.5 h-3.5 text-[#0C275A] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <a
                              href={`mailto:${authority.email}`}
                              className="text-[#0C275A] hover:underline break-all"
                            >
                              {authority.email}
                            </a>
                          </p>
                          <p className="flex items-start gap-2">
                            <ExternalLink
                              className="w-3.5 h-3.5 text-[#0C275A] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <a
                              href={authority.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#0C275A] hover:underline break-all"
                            >
                              {authority.website.replace(/^https?:\/\//, '')}
                            </a>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </article>
        </div>
      </main>

      {/* Компактный футер правовых страниц */}
      <footer className="bg-[#050E22] text-slate-400 border-t border-white/10 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            {LEGAL_DOC_LIST.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`transition-colors ${
                  item.id === doc.id
                    ? 'text-slate-200 underline underline-offset-4'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {item.shortTitle}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
            <p>
              {LEGAL_INFO.entity} · {LEGAL_INFO.license}
            </p>
            <p>{LEGAL_INFO.disclaimer}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
