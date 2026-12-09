import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "./hooks/useLanguage";
import { ConsentBanner } from "./components/ConsentBanner";
import { trackDiagnosticClicks, trackPageView, trackTrafficSource } from "./lib/analytics";
import { useEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";
import Gate from "./pages/gate";
import CountryPage from "./pages/country";
import CasePage from "./pages/case";
import NotFound from "@/pages/not-found";
import AboutPage from "./pages/about";
import PricingPage from "./pages/pricing";
import TermsPage from "./pages/terms";
import RefundPage from "./pages/refund";
import AnswersHirePage from "./pages/answers-hire";
import AnswersVsAggregatorsPage from "./pages/answers-vs-aggregators";
import AnswersAdsNotWorkingPage from "./pages/answers-ads-not-working";
import AnswersDoingItYourselfPage from "./pages/answers-doing-it-yourself";
import AnswersInHouseVsAgencyPage from "./pages/answers-in-house-vs-agency";
import AnswersFewOrdersPage from "./pages/answers-few-orders";
import AnswersRatingAfterBadReviewsPage from "./pages/answers-rating-after-bad-reviews";
import AnswersFeesPage from "./pages/answers-fees";
import AnswersPhuketThailandPage from "./pages/answers-phuket-thailand";
import AnswersAiAssistantCheckPage from "./pages/answers-ai-assistant-check";
import AnswersHubPage from "./pages/answers-hub";
import InsightsHubPage from "./pages/insights-hub";
import InsightsGrabGojek8PercentPage from "./pages/insights-grab-gojek-8-percent";
import MethodPage from "./pages/method";
import BenchmarkPage from "./pages/benchmark";
import { COUNTRY_ORDER, pathForCountry } from "./config/countries";
import "./v2.css";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Gate} />
      {COUNTRY_ORDER.map((code) => (
        <Route key={code} path={pathForCountry(code)}>
          <CountryPage code={code} />
        </Route>
      ))}
      <Route path="/about" component={AboutPage} />
      <Route path="/pricing" component={PricingPage} />
      <Route path="/terms" component={TermsPage} />
      <Route path="/refund" component={RefundPage} />
      <Route
        path="/answers/grabfood-gofood-account-management"
        component={AnswersHirePage}
      />
      <Route
        path="/answers/delivery-agency-vs-klikit-deliverect"
        component={AnswersVsAggregatorsPage}
      />
      <Route path="/answers/grabfood-ads-not-working" component={AnswersAdsNotWorkingPage} />
      <Route path="/answers/managing-grabfood-yourself" component={AnswersDoingItYourselfPage} />
      <Route path="/answers/in-house-manager-vs-agency" component={AnswersInHouseVsAgencyPage} />
      <Route path="/answers/few-orders-grabfood-gofood" component={AnswersFewOrdersPage} />
      <Route path="/answers/grabfood-gofood-rating-after-bad-reviews" component={AnswersRatingAfterBadReviewsPage} />
      <Route path="/answers/grabfood-gofood-fees-indonesia" component={AnswersFeesPage} />
      <Route path="/answers/grabfood-phuket-thailand" component={AnswersPhuketThailandPage} />
      <Route path="/answers/ai-assistant-grabfood-check" component={AnswersAiAssistantCheckPage} />
      <Route path="/answers" component={AnswersHubPage} />
      <Route path="/insights/grab-gojek-8-percent-commission-cap" component={InsightsGrabGojek8PercentPage} />
      <Route path="/insights" component={InsightsHubPage} />
      <Route path="/method" component={MethodPage} />
      <Route path="/benchmark" component={BenchmarkPage} />
      <Route path="/cases/:slug">
        {(params) => <CasePage slug={params.slug} />}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

/**
 * Аналитика маршрутов. Umami сама ловит смену адреса в SPA, GA4 — нет, поэтому
 * page_view для неё шлём руками. Первый рендер пропускаем: его gtag уже
 * посчитал при загрузке документа, иначе главная удваивалась бы на каждом
 * заходе. Источник трафика шлём один раз за сессию.
 */
function Analytics() {
  const [location] = useLocation();
  const first = useRef(true);

  useEffect(() => {
    trackTrafficSource();
    trackDiagnosticClicks();
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    trackPageView(location);
  }, [location]);

  return null;
}

/**
 * Прокрутка при переходах внутри сайта (ТЗ 24.11.2026, раздел 9): новая страница
 * открывается сверху, а ссылка с #якорем («Все кейсы» → /th#cases) ведёт к блоку.
 * Без этого страница кейса открывалась на той высоте, где стояла предыдущая.
 */
function ScrollManager() {
  const [location] = useLocation();
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    let tries = 0;
    const go = () => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView();
      else if (tries++ < 20) setTimeout(go, 100);
    };
    go();
  }, [location]);
  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* Анимации появления на сайте - только сдвиг, без прозрачности: текст виден
          без прокрутки, без JS и в снимках для ботов (09.12.2026). При «уменьшить
          движение» в системе нет и сдвига. */}
      <MotionConfig reducedMotion="user">
      <TooltipProvider>
        <LanguageProvider>
          <Toaster />
          <Analytics />
          <ScrollManager />
          <Router />
          <ConsentBanner />
        </LanguageProvider>
      </TooltipProvider>
      </MotionConfig>
    </QueryClientProvider>
  );
}

export default App;
