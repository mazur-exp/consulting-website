import { useEffect } from 'react';
import { AnswerLayout, AnswerCta, Block, syncOpenGraph } from '../components/AnswerLayout';
import { INSIGHT_MATERIALS, InsightCard } from '../components/InsightsIndex';
import { useLanguage } from '../hooks/useLanguage';

const URL = 'https://booster.delivery/insights';

/**
 * Хаб раздела «Новости и разборы» (решение Алекса 09.12.2026, CONTENT_PLAYBOOK §1).
 * Новость о площадках, правилах и отчётах Grab и GoTo, разобранная с точки
 * зрения владельца ресторана. Список берётся из реестра InsightsIndex.tsx.
 */
export default function InsightsHubPage() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title =
      language === 'ru'
        ? 'Новости и разборы: GrabFood, GoFood и правила доставки - Delivery Booster'
        : 'News & Analysis: GrabFood, GoFood and delivery rules - Delivery Booster';
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = URL;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description)
      description.content =
        language === 'ru'
          ? 'Новости о Grab, Gojek и правилах доставки в Юго-Восточной Азии, разобранные для владельца ресторана: что изменилось, касается ли это вашего ресторана и что делать.'
          : 'News about Grab, Gojek and delivery rules in Southeast Asia, worked through for restaurant owners: what changed, whether it affects your restaurant and what to do.';
    syncOpenGraph();
  }, [language]);

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: t('Новости и разборы', 'News & Analysis'),
    url: URL,
    numberOfItems: INSIGHT_MATERIALS.length,
    itemListElement: INSIGHT_MATERIALS.map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `https://booster.delivery${m.href}`,
      name: t(m.titleRu, m.titleEn),
      description: t(m.gistRu, m.gistEn),
    })),
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('Новости и разборы', 'News & Analysis'),
    url: URL,
    isPartOf: { '@type': 'WebSite', name: 'Delivery Booster', url: 'https://booster.delivery' },
    about: 'GrabFood, GoFood, Grab, Gojek, food delivery regulation, platform commission, Indonesia, Thailand',
  };

  return (
    <AnswerLayout
      h1={t('Новости и разборы', 'News & Analysis')}
      lead={t(
        'Новости о Grab, Gojek и правилах доставки, разобранные с точки зрения владельца ресторана: что на самом деле изменилось, касается ли это вашего ресторана и что делать. Факты со ссылками на первоисточники, наши цифры только из бенчмарка.',
        'News about Grab, Gojek and delivery rules, worked through from a restaurant owner\'s point of view: what actually changed, whether it affects your restaurant and what to do. Facts linked to primary sources, our own numbers only from the benchmark.'
      )}
      meta={{ datePublished: '2026-12-09', minutes: 1 }}
      schemas={[collectionSchema, itemListSchema]}
    >
      <Block title={t('Свежие разборы', 'Latest analysis')}>
        <div className="grid gap-4">
          {INSIGHT_MATERIALS.map((m) => (
            <InsightCard key={m.href} m={m} />
          ))}
        </div>
      </Block>

      <Block title={t('Ответы на частые вопросы', 'Answers to common questions')}>
        <p className="text-brand-muted max-w-3xl">
          {t('Вопросы, которые не зависят от новостей (комиссии, реклама, рейтинг, кого нанять), разобраны в разделе ',
             'Questions that do not depend on the news (fees, ads, rating, who to hire) are worked through in ')}
          <a href="/answers" className="text-brand-green hover:underline">
            {t('«Ответы»', 'Answers')}
          </a>
          .
        </p>
      </Block>

      <AnswerCta />
    </AnswerLayout>
  );
}
