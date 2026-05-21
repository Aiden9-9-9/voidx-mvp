import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  Building2,
  Check,
  CircleDollarSign,
  Handshake,
  Lightbulb,
  LineChart,
  LockKeyhole,
  Network,
  Radar,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
  WandSparkles,
} from "lucide-react";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar as RadarShape,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

type GapResult = {
  keyword: string;
  density: string;
  competition: string;
  score: number;
  growth: string;
  combinations: string[];
  industries: string[];
  companies: string[];
  ideas: string[];
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" },
} as const;

const gapResults: Record<string, Omit<GapResult, "keyword">> = {
  ai: {
    score: 87,
    density: "중간",
    competition: "보통",
    growth: "높음",
    combinations: ["AI + 재활 로봇", "AI + 제조업 안전관리", "AI + 외국인 노동자 금융지원"],
    industries: ["헬스케어", "스마트팩토리", "포용금융"],
    companies: ["스타트업", "연구소", "제조기업"],
    ideas: ["AI 재활 코치 로봇", "스마트팩토리 안전 알림 AI", "외국인 노동자 금융지원 AI"],
  },
  battery: {
    score: 82,
    density: "높음",
    competition: "높음",
    growth: "높음",
    combinations: ["배터리 + 화재 예측", "배터리 + 재활용 물류", "배터리 + 보험 리스크 분석"],
    industries: ["에너지", "전기차", "보험"],
    companies: ["배터리 제조사", "물류기업", "보험사"],
    ideas: ["배터리 화재 예측 센서", "폐배터리 회수 최적화 플랫폼", "EV 배터리 보험 리스크 엔진"],
  },
  robot: {
    score: 79,
    density: "중간",
    competition: "보통",
    growth: "높음",
    combinations: ["로봇 + 고령자 돌봄", "로봇 + 농업 자동화", "로봇 + 재난 대응"],
    industries: ["실버케어", "농업", "안전산업"],
    companies: ["로봇 스타트업", "지자체", "연구기관"],
    ideas: ["고령자 생활 보조 로봇", "작물 생육 모니터링 로봇", "재난 현장 투입형 구조 로봇"],
  },
  healthcare: {
    score: 84,
    density: "중간",
    competition: "보통",
    growth: "매우 높음",
    combinations: ["헬스케어 + 웨어러블", "헬스케어 + AI 문진", "헬스케어 + 재활 데이터"],
    industries: ["병원", "보험", "디지털 치료제"],
    companies: ["병원", "헬스케어 스타트업", "보험사"],
    ideas: ["AI 스마트 워치", "비대면 AI 문진 SaaS", "재활 데이터 기반 보험 상품"],
  },
};

const tradeCards = [
  ["AI + 재활 로봇", "₩38,000,000", "~ ₩52,000,000", "높음", "병원·재활센터·로봇 스타트업"],
  ["배터리 + 화재 예측", "₩32,000,000", "~ ₩46,000,000", "높음", "배터리 제조사·전기차 부품사"],
  ["로봇 + 고령자 돌봄", "₩40,000,000", "~ ₩60,000,000", "높음", "실버케어 기업·지자체"],
  ["AI + 제조 안전관리", "₩28,000,000", "~ ₩40,000,000", "중간", "스마트팩토리·제조기업"],
  ["디지털 헬스케어 + 웨어러블", "₩35,000,000", "~ ₩50,000,000", "높음", "보험사·디지털 치료제 기업"],
] as const;

const graphPositions = [
  { x: 50, y: 14 },
  { x: 82, y: 38 },
  { x: 70, y: 78 },
  { x: 30, y: 78 },
  { x: 18, y: 38 },
];

const growthIndustries = [
  ["AI 반도체", "+42%", "+31%", "낮음", 92],
  ["스마트 제조", "+36%", "+28%", "낮음", 88],
  ["로봇 자동화", "+39%", "+34%", "중간", 86],
  ["디지털 헬스케어", "+33%", "+25%", "낮음", 85],
  ["친환경 배터리", "+45%", "+37%", "중간", 90],
] as const;

const declineIndustries = [
  ["내연기관 부품", "-18%", "-12%", "높음", "전기차 부품/배터리 열관리"],
  ["단순 반복 제조", "-11%", "-8%", "높음", "스마트팩토리/로봇 자동화"],
  ["저부가 수작업 공정", "-9%", "-6%", "중간", "AI 품질검수/자동화 설비"],
] as const;

const radarData = [
  { subject: "성장성", value: 92 },
  { subject: "특허 증가율", value: 84 },
  { subject: "시장성", value: 88 },
  { subject: "전환 필요성", value: 79 },
  { subject: "투자 매력도", value: 90 },
];

const pricingPlans = [
  ["Starter", "₩99,000", "월 5건 기술 분석", "기본 리포트 제공", "기업 매칭 3건"],
  ["Pro", "₩299,000", "월 20건 기술 분석", "심층 AI 리포트", "기업 매칭 무제한", "전문가 상담 포함"],
  ["Business", "₩699,000", "월 50건 기술 분석", "전용 산업 분석 대시보드", "기업 거래 우선권", "전담 컨설턴트"],
  ["Enterprise", "맞춤형 가격", "API 연동 지원", "지역 산업 분석", "기업 전용 데이터 제공", "커스텀 AI 모델 지원"],
] as const;

function normalizeKeyword(value: string) {
  const lower = value.trim().toLowerCase();
  if (!lower) return "ai";
  if (lower.includes("ai") || lower.includes("인공지능")) return "ai";
  if (lower.includes("배터리") || lower.includes("battery")) return "battery";
  if (lower.includes("로봇") || lower.includes("robot")) return "robot";
  if (lower.includes("헬스") || lower.includes("health")) return "healthcare";
  return "custom";
}

function getGapResult(value: string): GapResult {
  const key = normalizeKeyword(value);
  const displayKeyword = value.trim() || "AI";

  if (key === "custom") {
    return {
      keyword: displayKeyword,
      score: 76,
      density: "낮음",
      competition: "낮음",
      growth: "중간",
      combinations: [`${displayKeyword} + AI 분석`, `${displayKeyword} + 자동화`, `${displayKeyword} + 데이터 플랫폼`],
      industries: ["제조", "서비스", "공공"],
      companies: ["스타트업", "중소기업", "연구소"],
      ideas: [`${displayKeyword} AI 분석 서비스`, `${displayKeyword} 자동화 솔루션`, `${displayKeyword} 데이터 거래 플랫폼`],
    };
  }

  return {
    keyword: displayKeyword,
    ...gapResults[key],
  };
}

function SectionBadge({ children }: { children: string }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-100">
      <Sparkles className="h-3.5 w-3.5" />
      {children}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-cyan-300/20 bg-white/[0.04] p-4 shadow-cyan-soft">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 text-xl font-black text-white">{value}</p>
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<GapResult>(() => getGapResult("AI"));
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const graphNodes = useMemo(() => {
    return result.combinations.map((label, index) => ({
      label,
      idea: result.ideas[index] ?? "신규 사업 아이디어",
      ...graphPositions[index % graphPositions.length],
    }));
  }, [result]);

  const analyze = () => {
    setResult(getGapResult(query));
    setHasAnalyzed(true);
  };

  return (
    <main className="min-h-screen overflow-hidden text-slate-100">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-slate-950/72 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <a href="#hero" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-200/30 bg-cyan-300/10 shadow-cyan-soft">
              <BrainCircuit className="h-5 w-5 text-cyan-100" />
            </div>
            <div>
              <p className="text-sm font-black tracking-[0.24em] text-white">VOIDX</p>
              <p className="hidden text-[11px] uppercase tracking-[0.18em] text-cyan-200 sm:block">Patent Gap AI</p>
            </div>
          </a>
          <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#demo" className="hover:text-cyan-100">Demo</a>
            <a href="#graph" className="hover:text-cyan-100">Graph</a>
            <a href="#industry" className="hover:text-cyan-100">Industry Map</a>
            <a href="#pricing" className="hover:text-cyan-100">Pricing</a>
          </div>
          <a className="rounded-lg bg-cyan-300 px-4 py-2 text-sm font-black text-slate-950 hover:bg-cyan-200" href="#demo">
            공백 탐지
          </a>
        </nav>
      </header>

      <section id="hero" className="relative px-5 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="absolute inset-0 holo-grid opacity-45" />
        <div className="absolute left-1/2 top-10 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:min-h-[720px] lg:grid-cols-[1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.72 }}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100">
              AI 기반 특허 공백 탐지 및 기술 거래 MVP
            </div>
            <h1 className="keep-korean text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
              아직 아무도 선점하지 않은 기술 기회를 발견하세요
            </h1>
            <p className="mt-6 max-w-3xl keep-korean text-lg leading-8 text-slate-300">
              VOIDX는 특허 데이터를 분석해 비어 있는 기술 조합과 미래 유망 산업 기회를 찾아줍니다.
              실제 API 없이도 심사위원이 서비스 흐름을 볼 수 있는 데모형 MVP입니다.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-6 py-4 font-black text-slate-950 shadow-cyan transition hover:-translate-y-0.5 hover:bg-cyan-200"
              >
                공백 탐지 시작하기
                <ArrowRight className="h-5 w-5" />
              </a>
              <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-white/[0.035] p-2 text-center text-xs text-slate-300 sm:w-[360px]">
                <span>AI</span>
                <span>특허</span>
                <span>R&D</span>
                <span>스타트업</span>
                <span>제조</span>
                <span>로봇</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="glass-panel relative min-h-[500px] overflow-hidden rounded-3xl p-6 scanline"
          >
            <div className="absolute inset-0 bg-radial-grid opacity-70" />
            <svg className="absolute inset-0 h-full w-full opacity-80" viewBox="0 0 100 100" preserveAspectRatio="none">
              {[
                [50, 50, 50, 16],
                [50, 50, 82, 38],
                [50, 50, 70, 76],
                [50, 50, 30, 76],
                [50, 50, 18, 38],
              ].map(([x1, y1, x2, y2]) => (
                <line key={`${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(34,211,238,0.46)" strokeWidth="0.35" />
              ))}
            </svg>
            <div className="absolute left-1/2 top-1/2 z-10 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-200/40 bg-cyan-300/15 text-center font-black text-cyan-50 shadow-cyan">
              Patent
              <br />
              Gap AI
            </div>
            {["AI", "특허", "R&D", "스타트업", "제조", "로봇"].map((node, index) => {
              const positions = [
                "left-[42%] top-[10%]",
                "right-[8%] top-[34%]",
                "right-[18%] bottom-[12%]",
                "left-[18%] bottom-[14%]",
                "left-[8%] top-[36%]",
                "left-[43%] bottom-[8%]",
              ];
              return (
                <div
                  key={node}
                  className={`absolute z-10 ${positions[index]} flex h-20 w-20 items-center justify-center rounded-full border border-cyan-200/30 bg-slate-950/70 text-sm font-bold text-cyan-50 shadow-cyan-soft transition hover:scale-110 hover:border-cyan-100`}
                >
                  {node}
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["특허 데이터는 많지만 해석이 어렵다", "검색 결과가 많을수록 실제 기회를 찾는 비용이 커집니다."],
            ["기업은 새로운 R&D 방향을 찾기 어렵다", "이미 포화된 기술군과 아직 비어 있는 조합을 구분해야 합니다."],
            ["창업자는 포화된 시장에 진입하기 쉽다", "시장성 있는 공백 영역을 초기에 발견해야 합니다."],
          ].map(([title, text]) => (
            <motion.article key={title} {...fadeUp} className="glass-panel rounded-2xl p-6">
              <Target className="mb-5 h-7 w-7 text-cyan-100" />
              <h2 className="keep-korean text-xl font-black text-white">{title}</h2>
              <p className="mt-3 keep-korean leading-7 text-slate-300">{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="demo" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mb-10 max-w-3xl">
          <SectionBadge>Patent Gap Demo</SectionBadge>
          <h2 className="keep-korean text-3xl font-black tracking-tight text-white sm:text-5xl">특허 공백 탐지 데모</h2>
          <p className="mt-4 keep-korean leading-8 text-slate-300">
            키워드를 입력하면 더미 데이터 기반으로 공백 점수, 추천 기술 조합, 사업아이템 아이디어를 보여줍니다.
          </p>
        </motion.div>

        <div className="glass-panel rounded-3xl p-5 sm:p-8">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cyan-100" />
              <input
                className="h-14 w-full rounded-xl border border-cyan-200/20 bg-slate-950/70 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/60 focus:shadow-cyan-soft"
                placeholder="예: AI, 배터리, 로봇, 헬스케어"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") analyze();
                }}
              />
            </div>
            <button
              className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-cyan-300 px-7 font-black text-slate-950 shadow-cyan transition hover:bg-cyan-200"
              onClick={analyze}
            >
              AI 공백 분석하기
              <WandSparkles className="h-5 w-5" />
            </button>
          </div>

          <motion.div
            key={result.keyword + result.score}
            initial={{ opacity: 0, y: hasAnalyzed ? 18 : 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]"
          >
            <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-6">
              <p className="text-sm text-cyan-100">입력 키워드</p>
              <h3 className="mt-2 keep-korean text-4xl font-black text-white">{result.keyword}</h3>
              <div className="mt-6 flex items-end gap-4">
                <div className="text-7xl font-black text-cyan-100 drop-shadow-[0_0_22px_rgba(34,211,238,0.45)]">{result.score}</div>
                <div className="pb-3 text-sm text-slate-300">공백 점수 / 100</div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <StatCard label="특허 밀집도" value={result.density} />
                <StatCard label="경쟁 강도" value={result.competition} />
                <StatCard label="성장 가능성" value={result.growth} />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["추천 기술 조합", result.combinations],
                ["사업아이템 구상", result.ideas],
                ["예상 활용 산업", result.industries],
                ["매칭 가능 기업 유형", result.companies],
              ].map(([title, items]) => (
                <div key={title as string} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                  <h4 className="mb-4 font-black text-white">{title as string}</h4>
                  <div className="space-y-3">
                    {(items as string[]).map((item) => (
                      <div key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-100" />
                        <span className="keep-korean">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="graph" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mb-10 max-w-3xl">
          <SectionBadge>Technology Graph</SectionBadge>
          <h2 className="keep-korean text-3xl font-black tracking-tight text-white sm:text-5xl">기술 관계 그래프</h2>
        </motion.div>
        <div className="glass-panel relative min-h-[560px] overflow-hidden rounded-3xl p-6">
          <div className="absolute inset-0 bg-radial-grid opacity-60" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {graphNodes.map((node) => (
              <line key={node.label} x1="50" y1="50" x2={node.x} y2={node.y} stroke="rgba(34,211,238,0.36)" strokeWidth="0.35" />
            ))}
          </svg>
          <div className="absolute left-1/2 top-1/2 z-10 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-200/50 bg-cyan-300/15 p-3 text-center font-black text-cyan-50 shadow-cyan">
            {result.keyword}
          </div>
          {graphNodes.map((node) => (
            <div
              key={node.label}
              className="absolute z-10 flex min-h-24 w-44 -translate-x-1/2 -translate-y-1/2 flex-col justify-center rounded-2xl border border-cyan-200/30 bg-slate-950/80 p-4 text-center shadow-cyan-soft transition duration-200 hover:scale-105 hover:border-cyan-100 hover:bg-slate-900"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <p className="keep-korean text-sm font-black text-white">{node.label}</p>
              <p className="mt-2 keep-korean text-xs leading-5 text-cyan-100">{node.idea}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionBadge>Technology Marketplace</SectionBadge>
            <h2 className="keep-korean text-3xl font-black tracking-tight text-white sm:text-5xl">거래 가능 기술 카드</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <StatCard label="거래 성사 누적" value="124건" />
            <StatCard label="누적 매칭 기업" value="236개" />
            <StatCard label="플랫폼 만족도" value="4.9 / 5.0" />
          </div>
        </motion.div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {tradeCards.map(([title, price, license, market, buyer]) => (
            <motion.article key={title} {...fadeUp} className="glass-panel relative rounded-2xl p-5 transition hover:-translate-y-1 hover:shadow-cyan">
              <div className="absolute right-4 top-4 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs font-black text-emerald-100">
                거래 가능
              </div>
              <h3 className="keep-korean pr-20 text-lg font-black text-white">{title}</h3>
              <p className="mt-5 text-xs text-slate-400">예상 거래 가격</p>
              <p className="mt-1 text-2xl font-black text-cyan-100 drop-shadow-[0_0_18px_rgba(34,211,238,0.55)]">{price}</p>
              <div className="mt-5 space-y-3 text-sm">
                <p className="flex justify-between gap-4 border-t border-white/10 pt-3 text-slate-300">
                  <span>라이선스 가치</span>
                  <span className="font-bold text-white">{license}</span>
                </p>
                <p className="flex justify-between gap-4 text-slate-300">
                  <span>시장 가치</span>
                  <span className="font-bold text-cyan-100">{market}</span>
                </p>
                <p className="keep-korean text-xs leading-5 text-slate-400">{buyer}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="industry" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mb-10 max-w-4xl">
          <SectionBadge>3D Industry Map</SectionBadge>
          <h2 className="keep-korean text-3xl font-black tracking-tight text-white sm:text-5xl">AI 기반 산업 전환 지도</h2>
          <p className="mt-4 keep-korean leading-8 text-slate-300">
            특허 증가율, 시장 변화, 기술 조합 가능성을 기반으로 성장 산업과 쇠퇴 위험 산업을 시각화합니다.
          </p>
        </motion.div>

        <div className="industry-shell glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-8">
          <div className="industry-map-grid absolute inset-0 opacity-70" />
          <div className="relative grid gap-6 xl:grid-cols-[1fr_0.9fr]">
            <div className="relative min-h-[560px] overflow-hidden rounded-2xl border border-cyan-300/15 bg-slate-950/40">
              {[
                ["AI 반도체", "IT·통신", "#36a2ff", 42, 28],
                ["스마트 제조", "제조", "#ffae34", 34, 70],
                ["로봇 자동화", "로봇", "#b46cff", 64, 72],
                ["디지털 헬스케어", "바이오·헬스", "#31e68f", 22, 48],
                ["친환경 배터리", "에너지", "#e8e84a", 75, 56],
                ["우주산업", "우주·항공", "#28d4ff", 78, 30],
              ].map(([name, field, color, left, top], clusterIndex) => (
                <div
                  key={name as string}
                  className="industry-cluster absolute h-48 w-56 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${left}%`, top: `${top}%`, "--cluster-color": color } as React.CSSProperties}
                >
                  <div className="cluster-orbit absolute inset-0 rounded-[50%]" />
                  {Array.from({ length: 20 }).map((_, dotIndex) => {
                    const angle = dotIndex * 41 + clusterIndex * 11;
                    const radius = 18 + ((dotIndex * 17) % 34);
                    const x = 50 + Math.cos((angle * Math.PI) / 180) * radius;
                    const y = 50 + Math.sin((angle * Math.PI) / 180) * radius * 0.62;
                    const size = dotIndex % 5 === 0 ? 10 : 4 + (dotIndex % 4);
                    return (
                      <span
                        key={`${name}-${dotIndex}`}
                        className="cluster-dot absolute rounded-full"
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          width: size,
                          height: size,
                          background: color as string,
                          boxShadow: `0 0 18px ${color}`,
                        }}
                      />
                    );
                  })}
                  <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
                    <p className="keep-korean text-lg font-black text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.35)]">{name}</p>
                    <p className="mt-1 text-xs text-slate-300">{field}</p>
                  </div>
                </div>
              ))}
              <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-200/50 bg-cyan-300/15 shadow-cyan">
                <Radar className="h-9 w-9 text-cyan-100" />
              </div>
            </div>

            <div className="grid gap-5">
              <div className="rounded-2xl border border-cyan-300/15 bg-slate-950/45 p-5">
                <h3 className="mb-4 text-xl font-black text-white">산업 전환 지표</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="rgba(125,211,252,0.24)" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                      <RadarShape dataKey="value" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.28} />
                      <Tooltip contentStyle={{ background: "#07111f", border: "1px solid rgba(125,211,252,0.25)", borderRadius: 12 }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
                <div className="rounded-2xl border border-emerald-300/15 bg-emerald-300/10 p-5">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-black text-white">
                    <TrendingUp className="h-5 w-5 text-emerald-200" /> 성장 산업 TOP 5
                  </h3>
                  <div className="space-y-3">
                    {growthIndustries.map(([name, growth, patent, risk, score]) => (
                      <div key={name} className="rounded-xl bg-white/[0.035] p-3 text-sm">
                        <div className="flex justify-between gap-3 font-bold text-white">
                          <span>{name}</span>
                          <span className="text-cyan-100">{score}</span>
                        </div>
                        <p className="mt-1 text-slate-300">성장률 {growth} · 특허 증가율 {patent} · 위험도 {risk}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-rose-300/15 bg-rose-300/10 p-5">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-black text-white">
                    <TrendingDown className="h-5 w-5 text-rose-200" /> 쇠퇴 위험 산업
                  </h3>
                  <div className="space-y-3">
                    {declineIndustries.map(([name, growth, patent, risk, pivot]) => (
                      <div key={name} className="rounded-xl bg-white/[0.035] p-3 text-sm">
                        <div className="flex justify-between gap-3 font-bold text-white">
                          <span>{name}</span>
                          <span className="text-rose-100">{growth}</span>
                        </div>
                        <p className="mt-1 keep-korean text-slate-300">특허 증가율 {patent} · 위험도 {risk} · 전환 추천 {pivot}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [Building2, "기업용 R&D 인사이트 구독", "기업의 신규 R&D 방향과 특허 포트폴리오 전략을 리포트로 제공합니다."],
            [Lightbulb, "스타트업 아이디어 리포트 판매", "특허 공백 기반으로 창업 아이템 후보와 시장 진입 시나리오를 제공합니다."],
            [Handshake, "기술 매칭 수수료", "기술 수요 기업과 아이디어 보유자 간 거래·공동개발을 연결합니다."],
          ].map(([Icon, title, text]) => (
            <motion.article key={title as string} {...fadeUp} className="glass-panel rounded-2xl p-6">
              <Icon className="mb-5 h-7 w-7 text-cyan-100" />
              <h3 className="keep-korean text-xl font-black text-white">{title as string}</h3>
              <p className="mt-3 keep-korean leading-7 text-slate-300">{text as string}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mb-10 max-w-3xl">
          <SectionBadge>VOIDX Pricing</SectionBadge>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">VOIDX Pricing</h2>
          <p className="mt-4 keep-korean leading-8 text-slate-300">다양한 요금제로 VOIDX의 AI 기반 기술 인사이트를 활용하세요.</p>
        </motion.div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {pricingPlans.map(([name, price, ...features]) => {
            const popular = name === "Pro";
            return (
              <motion.article
                key={name}
                {...fadeUp}
                className={`relative rounded-3xl border p-6 transition hover:-translate-y-1 hover:shadow-cyan ${
                  popular ? "border-cyan-200/50 bg-cyan-300/10 shadow-cyan-soft" : "border-cyan-300/15 bg-white/[0.035]"
                }`}
              >
                {popular && (
                  <div className="absolute right-5 top-5 rounded-full bg-cyan-300 px-3 py-1 text-xs font-black text-slate-950">인기</div>
                )}
                <h3 className="text-2xl font-black text-white">{name}</h3>
                <p className="mt-4 text-3xl font-black text-cyan-100">{price}</p>
                <p className="mt-1 text-sm text-slate-400">{price === "맞춤형 가격" ? "상담 필요" : "/ 월"}</p>
                <div className="mt-6 space-y-3">
                  {features.map((feature) => (
                    <p key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-100" />
                      <span className="keep-korean">{feature}</span>
                    </p>
                  ))}
                </div>
                <button className="mt-7 w-full rounded-xl border border-cyan-200/30 bg-cyan-300/10 px-4 py-3 font-black text-cyan-50 transition hover:bg-cyan-300 hover:text-slate-950">
                  {name === "Enterprise" ? "문의하기" : "가입하기"}
                </button>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mb-10 max-w-3xl">
          <SectionBadge>Transaction Process</SectionBadge>
          <h2 className="keep-korean text-3xl font-black tracking-tight text-white sm:text-5xl">VOIDX 거래 프로세스</h2>
        </motion.div>
        <div className="grid gap-4 md:grid-cols-4">
          {[
            [Search, "기술 분석 및 탐색"],
            [Users, "기업 매칭 요청"],
            [ShieldCheck, "협의 및 계약"],
            [Rocket, "기술 거래 및 협업 시작"],
          ].map(([Icon, title], index) => (
            <motion.article key={title as string} {...fadeUp} className="relative glass-panel rounded-2xl p-6">
              {index < 3 && <div className="absolute -right-4 top-1/2 hidden h-px w-8 bg-cyan-300/60 shadow-cyan md:block" />}
              <Icon className="mb-5 h-7 w-7 text-cyan-100" />
              <p className="text-sm font-black text-cyan-100">STEP {index + 1}</p>
              <h3 className="mt-2 keep-korean text-xl font-black text-white">{title as string}</h3>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-4">
          {[
            [LockKeyhole, "안전한 거래 보호"],
            [CircleDollarSign, "AI 기반 가치 평가"],
            [LineChart, "전문 컨설팅 지원"],
            [Network, "투자 연계 지원"],
          ].map(([Icon, title]) => (
            <motion.article key={title as string} {...fadeUp} className="rounded-2xl border border-cyan-300/15 bg-white/[0.035] p-5">
              <Icon className="mb-4 h-6 w-6 text-cyan-100" />
              <h3 className="keep-korean font-black text-white">{title as string}</h3>
            </motion.article>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-400">
        PatentGap AI — AI 기반 특허 공백 탐지 및 산업 전환 인사이트 플랫폼
      </footer>
    </main>
  );
}
