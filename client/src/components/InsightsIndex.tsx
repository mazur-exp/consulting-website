import { useLanguage } from '../hooks/useLanguage';

/**
 * Реестр раздела «Новости и разборы» (/insights). Один список на весь сайт:
 * из него строятся хаб /insights и его ItemList-схема, а check-pages.mjs
 * сверяет, что каждый маршрут /insights/* из App.tsx есть здесь.
 *
 * Почему отдельный раздел, а не ещё одна страница в /answers (решение Алекса
 * 09.12.2026, CONTENT_PLAYBOOK §1 «Новость → статья»): новость устаревает и
 * обновляется, страница-ответ живёт годами. Ответы не раздуваем: на ближайшей
 * странице-ответе стоит одна строка «Обновление, <месяц год>» со ссылкой сюда.
 *
 * Новые статьи сверху. `date` - datePublished статьи, та же, что в её схеме.
 */
export interface Insight {
  href: string;
  date: string;
  minutes: number;
  titleRu: string;
  titleEn: string;
  gistRu: string;
  gistEn: string;
}

export const INSIGHT_MATERIALS: Insight[] = [
  {
    href: '/insights/grab-gojek-8-percent-commission-cap',
    date: '2026-12-09',
    minutes: 8,
    titleRu: 'Индонезия ограничила комиссию Grab и Gojek с поездок 8%. Ресторанам стоит следить, кто заплатит дальше',
    titleEn: "Indonesia capped Grab and Gojek's ride commission at 8%. Restaurants should watch who pays next",
    gistRu:
      'Потолок 8% с 1 июля 2026 касается только GoRide и GrabBike, комиссию ресторанов он не снизил. Отчёты за 3-й квартал показывают, что площадки добирают на доставке и рекламе, а правило Komdigi о тарифах доставки еды ещё пишется.',
    gistEn:
      'Since 1 July 2026 the 8% cap covers only GoRide and GrabBike and did not lower restaurant commission. Q3 reports show the platforms making it back on delivery and ads, and the Komdigi food delivery tariff rule is still being written.',
  },
];

/** Карточка статьи. Настоящая <a href>, чтобы краулер прошёл по ней без JS. */
export const InsightCard = ({ m }: { m: Insight }) => {
  const { t, language } = useLanguage();
  const locale = language === 'ru' ? 'ru-RU' : language === 'id' ? 'id-ID' : language === 'th' ? 'th-TH' : 'en-GB';
  const date = new Date(m.date + 'T00:00:00Z').toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <a
      href={m.href}
      data-testid={`insight-card-${m.href}`}
      className="group block rounded-2xl border border-white/10 bg-white/[0.02] hover:border-brand-green/50 hover:bg-white/[0.04] transition-all duration-300 p-6 sm:p-7"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[11px] uppercase tracking-wider text-brand-green/90 border border-brand-green/30 rounded px-2 py-0.5">
          {t('Разбор', 'Analysis', 'Analisis', 'บทวิเคราะห์')}
        </span>
        <time dateTime={m.date} className="text-[11px] text-brand-muted">
          {date}
        </time>
        <span className="text-[11px] text-brand-muted">
          · {m.minutes} {t('мин', 'min', 'menit', 'นาที')}
        </span>
      </div>
      <h3 className="font-semibold group-hover:text-brand-green transition-colors text-xl sm:text-2xl">
        {t(m.titleRu, m.titleEn)}
      </h3>
      <p className="text-brand-muted mt-2 text-base">{t(m.gistRu, m.gistEn)}</p>
    </a>
  );
};
