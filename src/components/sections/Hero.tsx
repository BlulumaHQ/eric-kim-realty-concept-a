// Homepage hero — Hero工廠 H03 Kinetic Statement (EN + Korean via useI18n).
// One giant word per slide. Listings ticked "Show in Hero" in the CMS still appear as slides (max 2).
import { useMemo, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import { HeroStage, type HeroSlide, type Reveal, type TextFx } from "@/components/hero-stage";
import heroImg from "@/assets/hero-vancouver.jpg";
import presaleImg from "@/assets/listing-presale.jpg";
import { formatPrice, useListings, type Listing } from "@/lib/listings";
import { useI18n } from "@/lib/i18n";

// Hero size per device. Sticky header (not over the hero): 85px phone, 142px from md up (top bar + 104px row).
// phone max(440, min(560, 100svh − header − 120)) · tablet portrait min(70svh, 640)
// laptop/desktop min(80svh, 750, 100svh − header − 64) so the next section peeks, never below 460.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-205px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-206px)))]";

const REVEALS: Reveal[] = ["fade", "zoom", "diagonal", "shutters", "circle"];
const FX: TextFx[] = ["chars", "words", "lines", "blur", "words"];

type Cta = { to: string; params?: Record<string, string>; label: string };

function Statement({
  eyebrow,
  lead,
  word,
  body,
  primary,
  secondary,
  main = false,
  extra,
}: {
  eyebrow: string;
  lead: string;
  word: string;
  body: string;
  primary: Cta;
  secondary?: Cta;
  main?: boolean;
  extra?: ReactNode;
}) {
  const H = main ? "h1" : "h2";
  return (
    <div className="relative h-full">
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent md:bg-gradient-to-r md:from-black/55 md:via-black/15"
        aria-hidden
      />
      <div className="container-x relative flex h-full flex-col justify-end gap-4 pb-16 text-white md:justify-center md:gap-5 md:pb-16 md:pt-8">
        <p
          data-hero-in
          className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold"
        >
          <span className="h-px w-10 bg-gold" aria-hidden />
          {eyebrow}
        </p>
        <H data-hero-title className="font-display font-medium [word-break:keep-all]">
          <span className="block max-w-3xl text-[clamp(20px,2.4vw,34px)] leading-tight text-white/90">
            {lead}
          </span>
          <span className="-ml-[0.04em] block text-[clamp(52px,min(14vw,19svh),200px)] leading-[0.92] tracking-[-0.02em] text-white">
            {word}
          </span>
        </H>
        <p
          data-hero-in
          className="max-w-xl text-base leading-relaxed text-white/85 md:text-lg max-md:[@media(max-height:700px)]:hidden"
        >
          {body}
        </p>
        <div data-hero-in className="flex flex-col gap-3 sm:flex-row">
          <Link
            to={primary.to}
            params={primary.params as never}
            className="group inline-flex items-center justify-center gap-2 bg-gold px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.18em] text-gold-foreground transition hover:bg-gold/90"
          >
            {primary.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          {secondary && (
            <Link
              to={secondary.to}
              className="hidden items-center justify-center border border-white/50 px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-foreground sm:inline-flex"
            >
              {secondary.label}
            </Link>
          )}
        </div>
        {extra}
      </div>
    </div>
  );
}

export function Hero() {
  const { heroListings } = useListings();
  const { t, lang } = useI18n();
  const ko = lang === "ko";
  const heroKey = heroListings.map((l) => l.id).join("|");

  const slides = useMemo<HeroSlide[]>(() => {
    const k = (en: string, kr: string) => (ko ? kr : en);
    const lead: Omit<HeroSlide, "reveal" | "textFx"> = {
      kind: "designed",
      canvas: "flow",
      content: (
        <Statement
          main
          eyebrow={t("hero.eyebrow")}
          lead={k("Helping families find their", "Vancouver에서 우리 가족의")}
          word={k("Home.", "보금자리.")}
          body={k(
            "Across Greater Vancouver — buyers, sellers and first-time homeowners in Vancouver, Burnaby, Coquitlam, Richmond and Surrey, from first conversation to keys in hand.",
            "Vancouver, Burnaby, Coquitlam, Richmond, Surrey 전역에서 매매와 첫 내 집 마련을 도와드립니다. 첫 상담부터 열쇠를 받으실 때까지 함께합니다.",
          )}
          primary={{ to: "/contact", label: t("hero.cta.book") }}
          secondary={{ to: "/listings", label: t("hero.cta.view") }}
          extra={
            <div
              data-hero-in
              className="mt-1 hidden items-center gap-3 text-sm text-white/80 md:[@media(min-height:760px)]:flex"
            >
              <span className="font-display text-2xl text-white">5.0</span>
              <span className="flex gap-0.5" aria-label={t("hero.ratedAria")}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4" fill="#FBBC05" stroke="#FBBC05" />
                ))}
              </span>
              <span>
                {t("hero.verified")} {t("hero.reviews")}
              </span>
            </div>
          }
        />
      ),
    };
    const sell: Omit<HeroSlide, "reveal" | "textFx"> = {
      kind: "photo",
      src: heroImg,
      alt: k(
        "Modern Greater Vancouver home at golden hour",
        "해 질 녘의 Greater Vancouver 현대식 주택",
      ),
      content: (
        <Statement
          eyebrow={k("Selling a Home", "주택 판매")}
          lead={k("Pricing, marketing, negotiation —", "가격 전략, 마케팅, 협상까지")}
          word={k("Sold.", "매도 완료.")}
          body={k(
            "List with a clear plan built on recent sales in your neighbourhood, and an agent who negotiates for every dollar.",
            "우리 동네 최근 거래 데이터를 바탕으로 명확한 매도 전략을 세우고, 끝까지 협상해 드립니다.",
          )}
          primary={{ to: "/contact", label: k("Get a Home Evaluation", "무료 시세 상담") }}
          secondary={{ to: "/services", label: k("Seller Services", "매도 서비스") }}
        />
      ),
    };
    const presale: Omit<HeroSlide, "reveal" | "textFx"> = {
      kind: "photo",
      src: presaleImg,
      alt: k(
        "New presale condo towers in Metro Vancouver",
        "Metro Vancouver의 신축 분양 콘도 타워",
      ),
      content: (
        <Statement
          eyebrow={k("Presale · New Construction", "분양 · 신축")}
          lead={k("Buy before it's built —", "완공 전에 먼저 만나는")}
          word={k("Presale.", "분양.")}
          body={k(
            "Early access to new Metro Vancouver projects, with deposit structures and assignment rules explained in plain words.",
            "Metro Vancouver 신규 분양 프로젝트를 먼저 소개하고, 계약금 구조와 양도 조건까지 쉽게 설명해 드립니다.",
          )}
          primary={{ to: "/presale", label: k("Explore Presale", "분양 정보 보기") }}
          secondary={{ to: "/contact", label: t("hero.cta.book") }}
        />
      ),
    };
    const areas: Omit<HeroSlide, "reveal" | "textFx"> = {
      kind: "photo",
      src: "/images/areas/vancouver-coal-harbour-skyline.webp",
      alt: k(
        "Vancouver Coal Harbour seawall and skyline",
        "Vancouver Coal Harbour 해안 산책로와 스카이라인",
      ),
      content: (
        <Statement
          eyebrow={k("Area Expertise", "지역 전문성")}
          lead={k(
            "Vancouver · Burnaby · Coquitlam · Richmond · Surrey",
            "Vancouver · Burnaby · Coquitlam · Richmond · Surrey",
          )}
          word={k("Local.", "로컬.")}
          body={k(
            "Schools, commutes and real sale prices, street by street — so your family chooses the right neighbourhood, not just the right house.",
            "학군, 출퇴근, 실제 거래가까지 동네별로 안내해 드려, 집뿐 아니라 맞는 동네를 고르실 수 있습니다.",
          )}
          primary={{ to: "/listings", label: t("hero.cta.view") }}
          secondary={{ to: "/about", label: k("About Eric", "Eric 소개") }}
        />
      ),
    };
    const listingSlide = (l: Listing): Omit<HeroSlide, "reveal" | "textFx"> => ({
      kind: "photo",
      src: l.image || l.fallbackImage,
      alt: l.title,
      content: (
        <Statement
          eyebrow={t("hero.featured")}
          lead={`${l.title}${l.price > 0 ? ` · ${formatPrice(l.price)}` : ""}`}
          word={`${l.city || "Vancouver"}.`}
          body={[l.neighborhood, l.city].filter(Boolean).join(", ") || t("hero.priceOnRequest")}
          primary={{ to: "/listings/$id", params: { id: l.id }, label: t("hero.viewListing") }}
          secondary={{ to: "/contact", label: t("hero.bookViewing") }}
        />
      ),
    });
    const listings = heroListings.slice(0, 2).map(listingSlide);
    const base = [lead, sell, ...listings, presale, areas].slice(0, 5);
    return base.map((s, i) => ({ ...s, reveal: REVEALS[i], textFx: FX[i] }) as HeroSlide);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- t follows lang; listings tracked by id
  }, [heroKey, ko]);

  return (
    <HeroStage
      key={`${lang}-${slides.length}`}
      slides={slides}
      className={`bg-[#2B2B2B] ${HERO_H}`}
      overlay="rgba(15,15,15,0.38)"
      designedBg="radial-gradient(120% 90% at 78% 30%, #3a352b 0%, #2B2B2B 50%, #1c1c1c 100%)"
      canvasColor="#C8A96A"
      accent="#C8A96A"
    />
  );
}
