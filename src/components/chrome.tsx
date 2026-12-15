"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUp, CalendarCheck, Home, Images, Menu, MoonStar, Phone, ShoppingBag, LayoutGrid, Trash2, X } from "lucide-react";
import { BOOKSY, INSTAGRAM, PHONE, PHONE_HREF, formatPLN, treatments } from "@/lib/data";

export type PlanItem = { name: string; price: number; duration: string };
const KEY = "dbc-plan";

export function getPlan(): PlanItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}
export function addToPlan(item: PlanItem) {
  const plan = getPlan();
  if (!plan.some((p) => p.name === item.name)) plan.push(item);
  localStorage.setItem(KEY, JSON.stringify(plan));
  window.dispatchEvent(new Event("dbc-plan"));
}

const nav = [
  ["Zabiegi", "/zabiegi"],
  ["Efekty", "/efekty"],
  ["O nas", "/o-nas"],
  ["Szkolenia", "/szkolenia"],
  ["Cennik", "/cennik"],
  ["Kontakt", "/kontakt"],
] as const;

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0">
      <span className="grid size-10 place-items-center rounded-full bg-burgundy text-goldlight">
        <MoonStar className="size-5" />
      </span>
      <span className={`leading-none ${light ? "text-ivory" : "text-espresso"}`}>
        <span className="font-display block text-[19px] font-semibold tracking-[0.18em]">DUBAI</span>
        <span className="block text-[9px] font-bold tracking-[0.34em] opacity-70">BEAUTY CENTER</span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [planCount, setPlanCount] = useState(0);
  const [planOpen, setPlanOpen] = useState(false);
  const [plan, setPlan] = useState<PlanItem[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sync = () => {
      const p = getPlan();
      setPlan(p);
      setPlanCount(p.length);
    };
    sync();
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("dbc-plan", sync);
    return () => { window.removeEventListener("dbc-plan", sync); window.removeEventListener("scroll", onScroll); };
  }, []);

  const total = plan.reduce((a, p) => a + p.price, 0);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden />
      <div className="bg-espresso text-ivory text-center text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase py-2 px-4">
        Mistrzyni świata · Jury międzynarodowe · ★ 4.9 w Booksy ·{" "}
        <a href={BOOKSY} target="_blank" rel="noreferrer" className="text-goldlight underline underline-offset-4">
          Umów wizytę
        </a>
      </div>
      <header className="sticky top-3 z-40 px-3 sm:px-6">
        <div className={`relative mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-espresso/10 pl-5 pr-2.5 backdrop-blur-xl transition-all duration-500 ${scrolled ? "bg-cream/95 py-1.5 shadow-xl shadow-espresso/15" : "bg-cream/85 py-2.5 shadow-lg shadow-espresso/10"}`}>
          <Logo />
          <nav className="hidden lg:flex items-center gap-0.5 text-[13px] font-semibold xl:gap-1 xl:text-sm" onMouseLeave={() => setMega(false)}>
            {nav.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onMouseEnter={() => setMega(label === "Zabiegi")}
                className={`nav-link rounded-full px-4 py-2.5 transition ${pathname.startsWith(href) ? "bg-espresso text-ivory" : "text-espresso/75 hover:bg-sand/70 hover:text-espresso"}`}
              >
                {label}
              </Link>
            ))}
            {mega && (
              <div className="absolute inset-x-4 top-full mt-3 grid grid-cols-3 gap-2 rounded-[28px] border border-espresso/10 bg-cream p-4 shadow-2xl shadow-espresso/20">
                {treatments.slice(0, 9).map((tr) => (
                  <Link key={tr.slug} href={`/zabiegi/${tr.slug}`} onClick={() => setMega(false)} className="rounded-2xl px-4 py-3 transition hover:bg-ivory">
                    <span className="block font-bold leading-snug">{tr.name}</span>
                    <span className="text-sm text-espresso/65">od {formatPLN(tr.price)} · {tr.duration}</span>
                  </Link>
                ))}
                <Link href="/zabiegi" onClick={() => setMega(false)} className="col-span-3 rounded-2xl bg-espresso px-4 py-3.5 text-center font-bold text-ivory transition hover:bg-burgundy">
                  Zobacz wszystkie zabiegi i pełny cennik
                </Link>
              </div>
            )}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/en" className="hidden md:block rounded-full border border-espresso/15 px-3.5 py-2 text-xs font-bold tracking-widest hover:bg-sand/70" hrefLang="en">EN</Link>
            <a href={PHONE_HREF} className="hidden xl:flex items-center gap-2 text-sm font-bold mr-1">
              <Phone className="size-4 text-burgundy" /> {PHONE}
            </a>
            <button
              onClick={() => setPlanOpen(true)}
              className="relative grid size-11 place-items-center rounded-full border border-espresso/15 bg-cream"
              aria-label="Twój plan wizyty"
            >
              <ShoppingBag className="size-5" />
              {planCount > 0 && (
                <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-burgundy text-[11px] font-bold text-white">
                  {planCount}
                </span>
              )}
            </button>
            <a
              href={BOOKSY}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-3 text-sm font-bold text-ivory hover:bg-burgundy transition"
            >
              <CalendarCheck className="size-4" /> Umów wizytę
            </a>
            <button onClick={() => setOpen(!open)} className="lg:hidden grid size-11 place-items-center rounded-full border border-espresso/15 bg-cream" aria-label="Menu">
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="fixed inset-0 z-50 flex flex-col bg-espresso text-ivory lg:hidden">
            <div className="flex items-center justify-between px-6 py-5">
              <Logo light />
              <button onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full border border-white/25" aria-label="Zamknij menu">
                <X className="size-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 px-8">
              {nav.map(([label, href], i) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-2">
                  <span className="text-sm font-bold text-goldlight">0{i + 1}</span>
                  <span className="font-display type-h2">{label}</span>
                </Link>
              ))}
            </nav>
            <div className="space-y-3 px-6 pb-10">
              <a href={BOOKSY} target="_blank" rel="noreferrer" className="btn btn-primary w-full">Umów wizytę w Booksy</a>
              <a href={PHONE_HREF} className="btn btn-outline-light w-full">Zadzwoń: {PHONE}</a>
            </div>
          </div>
        )}
      </header>

      {planOpen && (
        <div className="fixed inset-0 z-50">
          <button className="absolute inset-0 bg-espresso/60 backdrop-blur-sm" onClick={() => setPlanOpen(false)} aria-label="Zamknij" />
          <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-cream p-6 shadow-2xl overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <p className="type-eyebrow text-gold">Plan wizyty</p>
                <h2 className="font-display type-h3 mt-1">Twoje zabiegi</h2>
              </div>
              <button onClick={() => setPlanOpen(false)} className="grid size-10 place-items-center rounded-full border border-espresso/15" aria-label="Zamknij plan">
                <X className="size-5" />
              </button>
            </div>
            {plan.length === 0 ? (
              <p className="mt-8 text-espresso/70 leading-relaxed">
                Plan jest pusty. Dodaj zabiegi z kart na stronie Zabiegi, a policzymy orientacyjny koszt i czas wizyty.
              </p>
            ) : (
              <>
                <ul className="mt-6 space-y-3">
                  {plan.map((p) => (
                    <li key={p.name} className="flex items-center justify-between gap-3 rounded-2xl bg-ivory p-4">
                      <div>
                        <p className="font-bold leading-snug">{p.name}</p>
                        <p className="text-sm text-espresso/70">{p.duration}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-lg whitespace-nowrap">{formatPLN(p.price)}</span>
                        <button
                          aria-label={`Usuń ${p.name}`}
                          onClick={() => {
                            const next = plan.filter((x) => x.name !== p.name);
                            localStorage.setItem(KEY, JSON.stringify(next));
                            window.dispatchEvent(new Event("dbc-plan"));
                          }}
                          className="text-espresso/40 hover:text-burgundy"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex justify-between border-t border-espresso/10 pt-4 text-lg">
                  <span className="font-semibold">Orientacyjnie razem</span>
                  <span className="font-display type-h3">{formatPLN(total)}</span>
                </div>
                <p className="mt-2 text-sm text-espresso/70">
                  Ostateczny plan i koszt ustalamy na konsultacji. Nie każdy zabieg da się wykonać na jednej wizycie.
                </p>
                <a href={BOOKSY} target="_blank" rel="noreferrer" className="mt-6 block rounded-full bg-burgundy py-4 text-center font-bold text-white">
                  Zarezerwuj termin w Booksy
                </a>
                <a href={PHONE_HREF} className="mt-3 block rounded-full border border-espresso/20 py-4 text-center font-bold">
                  Zadzwoń: {PHONE}
                </a>
              </>
            )}
          </aside>
        </div>
      )}

      {/* Mobile app-style bottom navigation */}
      {!open && !planOpen && (
        <nav
          aria-label="Nawigacja mobilna"
          className="fixed inset-x-3 bottom-3 z-40 rounded-[28px] border border-espresso/10 bg-cream/92 shadow-2xl shadow-espresso/25 backdrop-blur-xl lg:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="grid grid-cols-5 items-end px-2 pb-2 pt-2">
            {[
              { label: "Start", href: "/", icon: Home },
              { label: "Zabiegi", href: "/zabiegi", icon: LayoutGrid },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-1 rounded-2xl py-1.5 text-[11px] font-bold ${
                  pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)) ? "text-burgundy" : "text-espresso/65"
                }`}
              >
                <item.icon className="size-6" />
                {item.label}
              </Link>
            ))}
            <a
              href={BOOKSY}
              target="_blank"
              rel="noreferrer"
              aria-label="Umów wizytę w Booksy"
              className="relative -mt-7 flex flex-col items-center gap-1 text-[11px] font-bold text-burgundy"
            >
              <span className="grid size-16 place-items-center rounded-full bg-burgundy text-white shadow-xl shadow-burgundy/40 ring-4 ring-ivory">
                <CalendarCheck className="size-7" />
              </span>
              Umów
            </a>
            <Link
              href="/efekty"
              className={`flex flex-col items-center gap-1 rounded-2xl py-1.5 text-[11px] font-bold ${
                pathname.startsWith("/efekty") ? "text-burgundy" : "text-espresso/65"
              }`}
            >
              <Images className="size-6" />
              Efekty
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="flex flex-col items-center gap-1 rounded-2xl py-1.5 text-[11px] font-bold text-espresso/65"
              aria-label="Otwórz menu"
            >
              <Menu className="size-6" />
              Menu
            </button>
          </div>
        </nav>
      )}
      {scrolled && !open && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Wróć na górę"
          className="fixed bottom-28 right-4 z-40 grid size-12 place-items-center rounded-full bg-espresso text-ivory shadow-2xl shadow-espresso/30 transition hover:bg-burgundy lg:bottom-6 lg:right-6"
        >
          <ArrowUp className="size-5" />
        </button>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory mt-0 pb-32 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-white/[0.06] px-6 py-6 ring-1 ring-white/10 sm:px-8">
          <div>
            <p className="font-display type-h3">Gotowa na swoją metamorfozę?</p>
            <p className="mt-1 text-ivory/70">Konsultacja 120 zł. Plan zabiegów dobieramy do Twojej twarzy, nie do cudzego zdjęcia.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={BOOKSY} target="_blank" rel="noreferrer" className="btn btn-light btn-sm">Umów wizytę · Booksy</a>
            <a href={PHONE_HREF} className="btn btn-outline-light btn-sm">{PHONE}</a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-md text-ivory/70 leading-relaxed">
            Medycyna estetyczna prowadzona przez mistrzynię Polski i świata. Wolumetria, usta, BTX, lifting i szkolenia
            Dubai Academy. Poznań, Wągrowiec, Miami.
          </p>
          <p className="mt-4 text-sm text-goldlight font-semibold">★ 4.9 w Booksy (Owińska) · ★ 5.0 (Wągrowiec)</p>
        </div>
        <div>
          <h3 className="type-eyebrow text-goldlight">Na skróty</h3>
          <ul className="mt-4 space-y-2.5 text-ivory/80">
            {nav.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="type-eyebrow text-goldlight">Kontakt</h3>
          <ul className="mt-4 space-y-2.5 text-ivory/80">
            <li>Owińska, ul. Stawowa 1<br />62-004, koło Poznania</li>
            <li>Wągrowiec, ul. Poznańska 4</li>
            <li><a href={PHONE_HREF} className="font-bold text-white">{PHONE}</a></li>
            <li><a href={INSTAGRAM} target="_blank" rel="noreferrer" className="hover:text-white">@dubai_beauty_center</a></li>
            <li><a href={BOOKSY} target="_blank" rel="noreferrer" className="hover:text-white">Rezerwacja Booksy</a></li>
          </ul>
        </div>
      </div>
      <div className="overflow-hidden px-4" aria-hidden>
        <p className="footer-wordmark font-display text-center text-[19vw] leading-[0.82] tracking-[0.08em] select-none">DUBAI</p>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 text-xs text-ivory/50 flex flex-wrap gap-3 justify-between">
          <span>© 2026 Dubai Beauty Center · Ewelina Rybarczyk</span>
          <span>Ceny z cennika Booksy. Efekty zabiegów są indywidualne.</span>
        </div>
      </div>
    </footer>
  );
}
