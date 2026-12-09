import { useEffect, ReactNode } from 'react';
import {
  AnswerLayout,
  AnswerCta,
  Block,
  FaqList,
  KeepReading,
  faqPageSchema,
  articleSchema,
  syncOpenGraph,
} from '../components/AnswerLayout';
import { useLanguage } from '../hooks/useLanguage';

const SLUG = 'grab-gojek-8-percent-commission-cap';
const URL = `https://booster.delivery/insights/${SLUG}`;
const DATE_PUBLISHED = '2026-12-09';
const DATE_MODIFIED = '2026-12-09';

/**
 * Первая статья раздела «Новости и разборы» (/insights, решение Алекса 09.12.2026).
 * Текст утверждён Алексом 09.12.2026 (work/статьи/grab-gojek-8-percent-article.md),
 * перестроен по анатомии CONTENT_PLAYBOOK §8: ответ в первом предложении, H2 как
 * задачи владельца, FAQ из пяти вопросов, которых нет ни на одной другой странице.
 *
 * Факты только из статьи и её источников. Наши цифры только из бенчмарка 2026.
 * Раздел про Komdigi обновить, когда выйдет приказ, и поднять DATE_MODIFIED.
 * Переводов на ID и TH нет: t(ru, en) падает на английский.
 */

const Src = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand-green hover:underline">
    {children}
  </a>
);

const P = ({ children, last = false }: { children: ReactNode; last?: boolean }) => (
  <p className={`text-brand-muted max-w-3xl${last ? '' : ' mb-4'}`}>{children}</p>
);

const S = {
  antara: 'https://en.antaranews.com/news/414304/may-day-prabowo-caps-ride-hailing-commissions-at-8-percent',
  perpres: 'https://katadata.co.id/digital/startup/6ac739b03ad37/perpres-ojol-resmi-dirilis-atur-tarif-antar-makanan-status-kemitraan',
  bisnis: 'https://ekonomi.bisnis.com/read/20260623/98/1982762/tok-goto-grab-berlakukan-potongan-ojol-8-mulai-1-juli-2026',
  uber: 'https://www.grab.com/my/press/business/grab-merges-with-uber-in-sea/',
  fine: 'https://sg.news.yahoo.com/singapore-fines-grab-uber-us-9-5m-over-042710073.html',
  profit: 'https://www.grab.com/sg/press/others/grab-reports-fourth-quarter-and-2025-results-with-first-full-year-net-profit/',
  goto: 'https://www.dealstreetasia.com/stories/goto-q3-2026-earnings-499588',
  grabq3: 'https://www.sec.gov/Archives/edgar/data/1855612/000185561226000148/a2026q3-earningspressrelea.htm',
  komdigi: 'https://katadata.co.id/digital/startup/6ac74dada28c8/komdigi-akan-buat-aturan-tarif-ojol-antar-makanan-dan-barang',
  formula: 'https://katadata.co.id/digital/startup/6b07e3730da8e/komdigi-cari-formula-tarif-kurir-agar-driver-ojol-untung-konsumen-tak-terbebani',
  merger: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2025/11/13/indonesia-government-backs-planned-merger-of-grab-and-goto-sources-say',
};

const SOURCES: Array<[string, string]> = [
  ['Grab, merger with Uber in Southeast Asia, 26.03.2018', S.uber],
  ['Singapore fines Grab and Uber, 24.09.2018', S.fine],
  ['Grab, Q4 and full-year 2025 results, first full-year net profit, 12.02.2026', S.profit],
  ['Antara, Prabowo caps ride-hailing commissions at 8%, 01.05.2026', S.antara],
  ['Bisnis, GoTo and Grab apply the 8% cut from 1 July 2026, 23.06.2026', S.bisnis],
  ['Katadata, Perpres Ojol released, 08.10.2026', S.perpres],
  ['Katadata, Komdigi to set food and goods delivery tariffs, 08.10.2026', S.komdigi],
  ['Katadata, Komdigi looks for a delivery tariff formula, deadline before 31.12.2026, 26.11.2026', S.formula],
  ['DealStreetAsia, GoTo Q3 2026 earnings, 29.10.2026', S.goto],
  ['Grab, Q3 2026 results (SEC filing), 03.11.2026', S.grabq3],
  ['The Star (Reuters), Indonesia government backs planned Grab-GoTo merger, 13.11.2025', S.merger],
  ['Delivery Booster, Bali and Phuket Delivery Benchmark 2026', 'https://booster.delivery/benchmark'],
];

export default function InsightsGrabGojek8PercentPage() {
  const { t, language } = useLanguage();
  const ru = language === 'ru';
  /** Абзацы со ссылками на источники внутри фразы: две версии JSX вместо t(). */
  const L = (ruNode: ReactNode, enNode: ReactNode) => (ru ? ruNode : enNode);

  useEffect(() => {
    document.title =
      language === 'ru'
        ? 'Потолок 8% для Grab и Gojek: снизилась ли комиссия ресторанов?'
        : 'Grab and Gojek 8% cap: did it lower restaurant commission?';
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = URL;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description)
      description.content =
        language === 'ru'
          ? 'Нет. С 1 июля 2026 потолок 8% в Индонезии касается только пассажирских поездок GoRide и GrabBike. Комиссию ресторанов он не тронул, а отчёты за 3-й квартал 2026 показывают, что площадки больше зарабатывают на доставке и рекламе.'
          : "No. Since 1 July 2026 Indonesia's 8% cap covers only GoRide and GrabBike passenger rides. Restaurant commission is untouched, and Q3 2026 reports show the platforms earning more on delivery and ads.";
    syncOpenGraph();
  }, [language]);

  const faq: Array<[string, string]> = [
    [
      t('Потолок 8% снизил мою комиссию в GrabFood или GoFood?',
        'Did the 8% cap lower my GrabFood or GoFood commission?'),
      t('Нет. С 1 июля 2026 года потолок 8% касается только пассажирских поездок на мотоцикле, GoRide и GrabBike. Министр транспорта сказал, что пока он распространяется только на пассажирские перевозки на двухколёсном транспорте. То, что Grab и Gojek берут с ресторанов, ни один закон не изменил.',
        'No. Since 1 July 2026 the 8% cap applies only to passenger rides on motorbikes, GoRide and GrabBike. The Transport Minister said it so far covers two-wheeler passenger transport only. No law has changed what Grab and Gojek charge restaurants.'),
    ],
    [
      t('Когда выйдут правила о тарифах на доставку еды?',
        'When will the food delivery tariff rules come out?'),
      t('Указ президента отдаёт доставку еды и посылок Komdigi, Министерству коммуникаций и цифровых дел. На 26 ноября 2026 года Komdigi ещё работал над формулой и планировал выпустить приказ до 31 декабря 2026 года. Министерство даст площадкам формулу, а не цены, и не станет автоматически переносить раздел 92/8 из пассажирских поездок. Мы обновим статью, когда приказ выйдет.',
        'The Presidential Regulation leaves food and goods delivery to Komdigi, the Ministry of Communication and Digital Affairs. As of 26 November 2026 Komdigi was still working on the formula and aimed to issue its regulation before 31 December 2026. It will give platforms a formula rather than set prices, and it will not automatically copy the 92/8 split from passenger rides. We will update this article when the regulation is out.'),
    ],
    [
      t('Мой ресторан в итоге заплатит за рост дохода водителей?',
        'Will my restaurant end up paying for higher driver income?'),
      t('Пока никто не знает. Если водитель должен зарабатывать больше на каждой доставке еды, кто-то заплатит: покупатель через более дорогую доставку, а значит меньше заказов, или ресторан через комиссию и условия промо. Komdigi заявил, что тариф должен учитывать малый пищевой бизнес. Посчитайте реальную стоимость заказа сейчас, чтобы было с чем сравнить, когда условия изменятся.',
        'Nobody knows yet. If drivers must earn more on every food delivery, someone pays: the customer through a higher delivery fee, which means fewer orders, or the restaurant through commission and promo terms. Komdigi has said the tariff must take small food businesses into account. Work out your real cost per order now, so you have a number to compare with when the terms change.'),
    ],
    [
      t('Почему та же позиция в рекламе с каждым кварталом стоит мне дороже?',
        'Why does the same ad position cost me more every quarter?'),
      t('Рекламу покупает больше ресторанов, и каждый тратит больше. В 3-м квартале 2026 года число активных рекламодателей на рекламной платформе самообслуживания Grab выросло на 39% год к году, а средние расходы одного рекламодателя - на 13%. В нашем бенчмарке 2026 года по 96 ресторанам медианный ROAS был 12,1x, пока реклама оставалась ниже 6% выручки, и 8,6x выше этой границы. Поэтому после 6% лучшая карточка окупается сильнее, чем более высокая ставка.',
        "More restaurants are buying ads, and each one spends more. In Q3 2026 Grab's quarterly active advertisers on its self-serve ads platform grew 39% year on year and average spend per advertiser grew 13%. In our 2026 benchmark of 96 restaurants, median ROAS was 12.1x while ads stayed under 6% of revenue and 8.6x above that line, so past about 6% a better menu page pays back more than a higher bid."),
    ],
    [
      t('Что будет с моим рестораном, если Grab и Gojek сольются?',
        'What happens to my restaurant if Grab and Gojek merge?'),
      t('Вы потеряете единственный рычаг против условий площадки: перевести объём на другую. В ноябре 2025 года Reuters сообщил, что правительство Индонезии поддержало возможное слияние Grab и GoTo, и по оценке Euromonitor у объединённой компании было бы больше 91% рынка. Подписанной сделки мы не видели. Единственной реальной альтернативой останется ShopeeFood.',
        'You lose the one tool you have against a platform\'s terms: moving your volume to the other one. In November 2025 Reuters reported that the Indonesian government backed a possible Grab-GoTo merger, and according to Euromonitor the combined company would hold over 91% of the market. We have not seen a signed deal. ShopeeFood would be the only real alternative left.'),
    ],
  ];

  return (
    <AnswerLayout
      h1={t('Индонезия ограничила комиссию Grab и Gojek с поездок 8%. Ресторанам стоит следить, кто заплатит дальше',
            "Indonesia capped Grab and Gojek's ride commission at 8%. Restaurants should watch who pays next")}
      lead={
        <>
          <p className="mb-4">
            {t('Нет: потолок 8%, который действует с 1 июля 2026 года, касается только пассажирских поездок на мотоцикле, GoRide и GrabBike, и комиссию, которую Grab и Gojek берут с ресторанов, он не снизил. Изменилось другое: на чём зарабатывают площадки. Их отчёты за 3-й квартал 2026 года показывают, что большую часть прибыли теперь несут доставка и реклама, а правило о тарифах на доставку еды ещё пишется.',
               'No: the 8% cap that took effect on 1 July 2026 applies only to passenger rides on motorbikes, GoRide and GrabBike, and it did not lower the commission Grab and Gojek charge restaurants. What did change is where the platforms earn. Their Q3 2026 reports show delivery and advertising carrying more of the profit, and the tariff rule for food delivery is still being written.')}
          </p>
          <p>
            {t('Я пишу это не для того, чтобы сказать, что площадки плохие. Моя компания ведёт GrabFood и GoFood для 110+ ресторанов под управлением сегодня, 200+ с 2023 года, и именно на этих двух площадках наши клиенты получают большую часть выручки с доставки. Я пишу это потому, что площадка, которая теряет один источник маржи, находит другой. В Индонезии один источник маржи только что закрыли законом. Если у вас кафе или ресторан, стоит понимать, где площадки будут искать деньги дальше.',
               'I am not writing this to say the platforms are bad. My company runs GrabFood and GoFood for 110+ restaurants under management today, 200+ since 2023, and both platforms are where our clients make most of their delivery revenue. I am writing it because a platform that loses one source of margin finds another. In Indonesia one source of margin has just been closed by law. If you own a cafe or a restaurant, it is worth understanding where the platforms will look next.')}
          </p>
        </>
      }
      meta={{ datePublished: DATE_PUBLISHED, dateModified: DATE_MODIFIED, minutes: 8 }}
      schemas={[
        articleSchema({
          headline: t('Потолок 8% для Grab и Gojek: снизилась ли комиссия ресторанов?',
                      'Grab and Gojek 8% cap: did it lower restaurant commission?'),
          url: URL,
          about: 'Indonesia 8% ride-hailing commission cap, Perpres Ojol, GoRide, GrabBike, GrabFood commission, GoFood commission, Komdigi food delivery tariff, Grab-GoTo merger, restaurants',
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          language,
        }),
        faqPageSchema(faq),
      ]}
    >
      <Block card title={t('Проверить, что на самом деле покрывает потолок 8%', 'Check what the 8% cap actually covers')}>
        <P>
          {L(
            <>1 мая 2026 года на митинге в честь Дня труда в Джакарте президент Прабово объявил, что приложения такси и мототакси могут брать не больше 8% с поездки. До этого площадки брали с водителей комиссию до 20% (<Src href={S.antara}>Antara</Src>). Это Указ президента № 27 от 2026 года, так называемый «Perpres Ojol», официально представленный парламенту 8 октября 2026 года (<Src href={S.perpres}>Katadata</Src>).</>,
            <>On 1 May 2026, at the Labour Day rally in Jakarta, President Prabowo announced that ride-hailing platforms may take no more than 8% per trip. Before that, platforms charged drivers commissions of up to 20% (<Src href={S.antara}>Antara</Src>). The rule is Presidential Regulation No. 27 of 2026, the so-called "Perpres Ojol", formally presented to parliament on 8 October 2026 (<Src href={S.perpres}>Katadata</Src>).</>
          )}
        </P>
        <P last>
          {L(
            <>Деталь, которую упускает большинство заголовков: с 1 июля 2026 года потолок 8% действует только для пассажирских поездок на мотоцикле, GoRide и GrabBike (<Src href={S.bisnis}>Bisnis</Src>). Министр транспорта сказал, что пока потолок касается только пассажирских перевозок на двухколёсном транспорте. Он не снижает то, что Grab и Gojek берут с ресторанов. Вашу комиссию ни один закон не тронул.</>,
            <>The detail most headlines miss: from 1 July 2026 the 8% cap applies only to passenger rides on motorbikes, GoRide and GrabBike (<Src href={S.bisnis}>Bisnis</Src>). The Transport Minister said the cap so far covers two-wheeler passenger transport only. It does not cut what Grab and Gojek charge restaurants. No law has touched your commission.</>
          )}
        </P>
      </Block>

      <Block title={t('Ждать, что площадки доберут маржу в другом месте', 'Expect the platforms to make up the margin elsewhere')}>
        <P>
          {L(
            <>Grab такое уже делал. В марте 2018 года Uber продал свой бизнес в Юго-Восточной Азии Grab в обмен на 27,5% акций компании (<Src href={S.uber}>пресс-релиз Grab</Src>). Через несколько месяцев антимонопольный регулятор Сингапура установил, что после сделки Grab поднял фактические цены поездок на 10-15%, и оштрафовал Grab и Uber на S$13 млн на двоих (<Src href={S.fine}>Yahoo News</Src>). В 2025 году Grab впервые в истории закончил год с чистой прибылью: $200 млн при рекордной выручке $3,37 млрд (<Src href={S.profit}>Grab</Src>).</>,
            <>Grab has done this before. In March 2018 Uber sold its Southeast Asia business to Grab in exchange for a 27.5% stake in the company (<Src href={S.uber}>Grab press release</Src>). Within months, Singapore's competition regulator found that Grab had raised effective fares by 10-15% after the deal and fined Grab and Uber S$13 million between them (<Src href={S.fine}>Yahoo News</Src>). In 2025 Grab posted the first full-year net profit in its history: $200 million on a record $3.37 billion of revenue (<Src href={S.profit}>Grab</Src>).</>
          )}
        </P>
        <P last>
          {t('Вывод не в том, что площадки плохие. Он в том, как ведёт себя площадка: когда закрывается один источник маржи, она находит другой.',
             'The lesson is not that the platforms are bad. It is how a platform behaves: when one source of margin closes, it finds another.')}
        </P>
      </Block>

      <Block card title={t('Увидеть, куда уже ушли деньги: доставка и реклама', 'See where the money has already moved: delivery and ads')}>
        <P>{t('Квартальные отчёты показывают, куда переместились деньги.', 'The quarterly reports show where the money moved.')}</P>
        <P>
          {L(
            <>GoTo, материнская компания Gojek, отчиталась за 3-й квартал 2026 года в конце октября. Скорректированная EBITDA направления поездок упала на 16% год к году, до Rp159 млрд. Скорректированная EBITDA направления доставки выросла на 20%, до Rp227 млрд. Генеральный директор Hans Patuwo сказал, что это первый полный квартал с потолком 8% на GoRide и что «влияние было значительным» (<Src href={S.goto}>DealStreetAsia</Src>).</>,
            <>GoTo, Gojek's parent, reported Q3 2026 at the end of October. Adjusted EBITDA of its mobility business fell 16% year on year to Rp159 billion. Adjusted EBITDA of its delivery business rose 20% to Rp227 billion. CEO Hans Patuwo said it was the first full quarter with the 8% cap on GoRide and "the impact has been significant" (<Src href={S.goto}>DealStreetAsia</Src>).</>
          )}
        </P>
        <P>
          {L(
            <>Grab отчитался 3 ноября 2026 года. Число активных за квартал рекламодателей на его рекламной платформе самообслуживания выросло на 39% год к году, а средние расходы одного рекламодателя - на 13%. Оборот доставки (GMV) вырос на 21% (<Src href={S.grabq3}>результаты Grab за 3-й квартал 2026, отчёт в SEC</Src>).</>,
            <>Grab reported on 3 November 2026. Quarterly active advertisers on its self-serve ads platform grew 39% year on year, and average spend per advertiser grew 13%. Deliveries GMV grew 21% (<Src href={S.grabq3}>Grab Q3 2026 results, SEC filing</Src>).</>
          )}
        </P>
        <P last>
          {t('Для владельца ресторана эти цифры значат одно: поездки приносят меньше, поэтому большую часть прибыли площадок несут доставка и реклама. Больше ваших конкурентов покупают рекламу, и каждый тратит больше. Аукцион рекламы становится теснее, и та же позиция с каждым кварталом стоит дороже.',
             "For a restaurant owner these numbers mean one thing: rides earn less, so delivery and advertising carry more of the platforms' profit. More of your competitors are buying ads, and each one is spending more. The ads auction gets more crowded, and the same position costs more every quarter.")}
        </P>
      </Block>

      <Block title={t('Подготовиться к правилу о тарифах доставки еды до того, как оно выйдет', 'Prepare for the food delivery tariff rule before it lands')}>
        <p className="text-sm italic text-brand-text max-w-3xl mb-4 border-l-2 border-brand-green/60 pl-3" data-testid="komdigi-update-note">
          {t('Этот раздел обновим, когда Komdigi выпустит приказ.', 'We will update this section when Komdigi issues the regulation.')}
        </p>
        <P>
          {L(
            <>Указ касается и доставки еды и посылок, но детали он отдаёт Министерству коммуникаций и цифровых дел, Komdigi. Komdigi выпустит министерский приказ о том, как площадки устанавливают тарифы на доставку, с заявленной целью - справедливый и гарантированный доход водителей (<Src href={S.komdigi}>Katadata</Src>).</>,
            <>The Perpres also covers food and goods delivery, but it leaves the details to the Ministry of Communication and Digital Affairs, Komdigi. Komdigi will issue a ministerial regulation on how platforms set delivery tariffs, with the stated goal of fair and secure income for drivers (<Src href={S.komdigi}>Katadata</Src>).</>
          )}
        </P>
        <P>
          {L(
            <>На 26 ноября 2026 года Komdigi всё ещё работал над формулой и планировал выпустить приказ до 31 декабря 2026 года. Правительство говорит, что не будет устанавливать цены напрямую. Оно даст площадкам формулу и не станет автоматически переносить раздел 92/8 из пассажирских поездок. Среди учитываемых затрат - время ожидания, парковка и доставка с несколькими точками. Министерство также сказало, что тариф должен учитывать малый пищевой бизнес (<Src href={S.formula}>Katadata</Src>).</>,
            <>As of 26 November 2026, Komdigi was still working on the formula and aimed to issue the regulation before 31 December 2026. The government says it will not set prices directly. It will give platforms a formula, and it will not automatically copy the 92/8 split from passenger rides. Waiting time, parking and multi-point delivery are among the costs being considered. The ministry also said the tariff must take small food businesses into account (<Src href={S.formula}>Katadata</Src>).</>
          )}
        </P>
        <P last>
          {t('Пока никто не знает, как эти деньги разделят между водителем, площадкой, покупателем и рестораном. Если водитель должен зарабатывать больше на каждой доставке еды, кто-то за это заплатит: покупатель через более дорогую доставку (и меньше заказов) или ресторан через комиссию и условия промо. Мой совет - не ждать приказа, чтобы это узнать.',
             'Nobody knows yet how this money will be split between the driver, the platform, the customer and the restaurant. If drivers must earn more on every food delivery, someone pays: the customer through a higher delivery fee (and fewer orders), or the restaurant through commission and promo terms. My advice is not to wait for the regulation to find out.')}
        </P>
      </Block>

      <Block card title={t('Заранее продумать, где продавать, если Grab и Gojek сольются', 'Plan for fewer places to sell if Grab and Gojek merge')}>
        <P>
          {L(
            <>Есть ещё один сценарий, который стоит держать в голове. В ноябре 2025 года Reuters сообщил, что правительство Индонезии, сначала выступавшее против, поддержало возможное слияние Grab и GoTo, а государственный фонд Danantara ведёт переговоры о «золотой акции» в объединённой компании. Золотая акция обычно даёт право вето на ключевые решения даже при маленькой доле. По оценке Euromonitor, у объединённой компании было бы больше 91% рынка (<Src href={S.merger}>The Star со ссылкой на Reuters</Src>).</>,
            <>There is one more scenario to keep in mind. In November 2025 Reuters reported that the Indonesian government, after first opposing it, backed a possible merger of Grab and GoTo, and that the state fund Danantara was in talks to take a "golden share" in the combined company. A golden share usually gives veto rights over key decisions even with a small stake. According to Euromonitor, the combined company would hold over 91% of the market (<Src href={S.merger}>The Star, citing Reuters</Src>).</>
          )}
        </P>
        <P last>
          {t('Подписанной сделки я не видел. Но если она состоится, рестораны потеряют единственный рычаг против условий площадки: перевести свой объём на другую. Единственной реальной альтернативой останется ShopeeFood.',
             "I have not seen a signed deal. But if it happens, restaurants lose the one tool they have against a platform's terms: moving their volume to the other one. ShopeeFood would be the only real alternative left.")}
        </P>
      </Block>

      <Block title={t('Знать реальную стоимость заказа на каждой площадке', 'Know the real cost of an order on each platform')}>
        <P last>
          {t('Смотрите не на ставку комиссии в договоре, а на деньги, которые приходят на счёт после комиссии, промо, которое вы софинансируете, рекламы и отмен. Считайте на один заказ, отдельно для GrabFood и GoFood. Большинство владельцев, с которыми мы встречаемся, знают ставку комиссии, но не полную стоимость заказа. Когда условия изменятся в 2027 году, вам нужна исходная цифра для сравнения.',
             'Do not look at the commission rate on the contract. Look at the money that lands in your account after commission, promos you co-fund, ads and cancellations. Calculate it per order, separately for GrabFood and GoFood. Most owners we meet know the commission rate but not the full cost of an order. When the terms change in 2027, you need a starting number to compare with.')}
        </P>
      </Block>

      <Block title={t('Не переплачивать за рекламу, когда аукцион становится теснее', 'Stop overpaying for ads as the auction gets crowded')}>
        <P last>
          {L(
            <>Когда в аукционе больше рекламодателей, поднять ставку - простой ответ, и часто неправильный. В нашем бенчмарке 2026 года по 96 ресторанам, которые мы ведём на Бали и Пхукете (270 568 заказов, январь-август 2026), медианный ROAS был 12,1x, пока реклама оставалась ниже 6% выручки, и 8,6x выше этой границы (<a href="/benchmark" className="text-brand-green hover:underline">бенчмарк Delivery Booster</a>). Выше примерно 6% выручки дополнительный бюджет нужно покупать лучшей карточкой и лучшей конверсией, а не более высокой ставкой. Проверяйте долю рекламы в выручке каждую неделю, а не раз в квартал.</>,
            <>With more advertisers in the auction, a higher bid is the easy answer, and it is often the wrong one. In our 2026 benchmark of 96 restaurants we manage in Bali and Phuket (270,568 orders, January-August 2026), median ROAS was 12.1x while ads stayed under 6% of revenue and 8.6x above that line (<a href="/benchmark" className="text-brand-green hover:underline">Delivery Booster benchmark</a>). Above roughly 6% of revenue, extra budget has to be bought with a better menu page and a better conversion rate, not with a higher bid. Check your ad spend as a share of revenue every week, not once a quarter.</>
          )}
        </P>
      </Block>

      <Block title={t('Держать рейтинг и меню в порядке', 'Keep your rating and menu in order')}>
        <P last>
          {t('Когда реклама дорожает, органическая позиция стоит больше, а она зависит от того, что видит площадка: рейтинг, отмены, как часто вы онлайн и какая часть меню доступна. В том же бенчмарке 95% выручки, потерянной из-за простоев, стоп-листа и отмен, пришлось на выключенные позиции меню, а не на закрытый ресторан. Одно блюдо, оставленное в стоп-листе на неделю, стоит дороже, чем думает большинство владельцев.',
             'When ads get more expensive, organic ranking is worth more, and it depends on what the platform sees: rating, cancellations, how often you are online, and how much of your menu is available. In the same benchmark, 95% of the revenue lost to downtime, stock-outs and cancellations came from items switched off in the menu, not from the restaurant being closed. One dish left in the stop list for a week costs more than most owners think.')}
        </P>
      </Block>

      <Block title={t('Не зависеть от одной площадки', 'Do not depend on one platform')}>
        <P>
          {t('Если одно приложение даёт 90% ваших заказов, его следующее изменение условий - это ваше следующее изменение маржи. Держите живыми и рабочими и GrabFood, и GoFood, посмотрите на ShopeeFood там, где он силён в вашем районе, и собирайте своих клиентов: прямой канал заказов или список в WhatsApp стоят мало, и их комиссию никто не изменит.',
             'If one app brings 90% of your orders, its next change of terms is your next change of margin. Keep both GrabFood and GoFood alive and working, look at ShopeeFood where it is strong in your area, and collect your own customers: a direct ordering channel or a WhatsApp list costs little and nobody can change its commission.')}
        </P>
        <P last>
          {t('Ничего из этого не новый совет. Новое - время. Площадки уже показали в своих отчётах, на чём будут зарабатывать в 2027 году, а правила для доставки еды окажутся на столе через несколько недель.',
             'None of this is new advice. What is new is the timing. The platforms have already shown in their reports where they will earn in 2027, and the food delivery rules will be on the table within weeks.')}
        </P>
      </Block>

      <Block card title={t('Что мы находим на аккаунтах вроде вашего', 'What we find on accounts like yours')}>
        <ul className="list-disc pl-5 space-y-2 text-brand-muted max-w-3xl">
          <li>{t('Владелец знает ставку комиссии, но не полную стоимость заказа после промо, рекламы и отмен.',
                 'The owner knows the commission rate but not the full cost of an order after promos, ads and cancellations.')}</li>
          <li>{t('Реклама незаметно поднялась выше 6% выручки, где медианный ROAS в нашем бенчмарке падает с 12,1x до 8,6x.',
                 'Ad spend has crept above 6% of revenue, where median ROAS in our benchmark falls from 12.1x to 8.6x.')}</li>
          <li>{t('Позиции стоят выключенными в меню: в нашем бенчмарке на них пришлось 95% выручки, потерянной из-за простоев, стоп-листа и отмен.',
                 'Items sit switched off in the menu: in our benchmark they made up 95% of the revenue lost to downtime, stock-outs and cancellations.')}</li>
        </ul>
      </Block>

      <FaqList faq={faq} title={t('Вопросы владельцев про потолок 8%', 'Questions owners ask about the 8% cap')} />

      <Block title={t('Источники', 'Sources')}>
        <ul className="space-y-2 text-sm max-w-3xl">
          {SOURCES.map(([label, href]) => (
            <li key={href}>
              <Src href={href}>{label}</Src>
            </li>
          ))}
        </ul>
      </Block>

      <Block card title={t('Следить за своей точкой самому: Delivery Tracker', 'Track your outlet yourself: Delivery Tracker')}>
        <P>
          {t('Ещё мы сделали Delivery Tracker - собственный инструмент мониторинга ресторанов на GrabFood и GoFood. Он показывает, действительно ли ваша точка онлайн, какие позиции стоят в стоп-листе и сколько времени, ваш рейтинг и отзывы. Этим инструментом мы пользуемся на своих клиентах. Он открыт для всех.',
             'We also built Delivery Tracker, our own monitoring tool for restaurants on GrabFood and GoFood. It shows whether your outlet is actually online, which items sit in the stop list and for how long, your rating and reviews. It is the tool we use on our own clients. It is open to everyone.')}
        </P>
        <a
          href="https://app.booster.delivery/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-green hover:underline font-medium"
          data-testid="link-tracker"
        >
          app.booster.delivery →
        </a>
      </Block>

      <KeepReading currentHref={`/insights/${SLUG}`} />

      <AnswerCta />
    </AnswerLayout>
  );
}
