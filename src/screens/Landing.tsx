import { useEffect, useRef, useState } from "react";
import type { Screen } from "../data";
import { tutors } from "../data";
import { cafeScript } from "../content/learning";
import TutorAvatar from "../components/TutorAvatar";
import {
  BookIcon,
  BrandLogoIcon,
  CalendarIcon,
  ChartIcon,
  CheckIcon,
  MicIcon,
  PlusIcon,
  SparkleIcon,
  WaveIcon,
} from "../components/icons";

// Public front door for logged-out visitors.
//
// Before this, a first-time visitor from search, an ad or a shared link landed
// on "Welcome back" and a password box — no word about what the product is, who
// it is for, or why to sign up. The fix is to let them *use* the product before
// asking for anything: the hero is a working mini-lesson with Maya (the scripted
// café role-play, so it costs nothing per visitor and needs no API key), and the
// sign-up ask comes right after they've had a correction land.
//
// Every claim on this page is backed by shipped behaviour. Plan limits mirror
// api/chat.ts (free: 10 tutor replies/day, Pro: 40/hour) and the trial mirrors
// STRIPE_TRIAL_DAYS' default. No prices are stated — there is no public price
// to back them yet; add them here and to the JSON-LD together when there is.

type Msg = { from: "maya" | "you"; text: string; good?: boolean; tip?: string };

const maya = tutors.find((t) => t.name === "Maya") ?? tutors[0];

function Demo({ onStart }: { onStart: () => void }) {
  const [step, setStep] = useState(0);
  const [log, setLog] = useState<Msg[]>([{ from: "maya", text: cafeScript[0].maya }]);
  const [typing, setTyping] = useState(false);
  const [fixes, setFixes] = useState(0);
  const done = step >= cafeScript.length;
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [log, typing, done]);

  function choose(opt: { text: string; good: boolean; tip?: string }) {
    if (typing || done) return;
    setLog((l) => [...l, { from: "you", text: opt.text, good: opt.good, tip: opt.tip }]);
    // A wrong answer doesn't advance — the correction IS the lesson, and the
    // learner retries with it in mind. That's the product's whole pitch.
    if (!opt.good) {
      setFixes((n) => n + 1);
      return;
    }
    const next = step + 1;
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setStep(next);
      if (next < cafeScript.length) {
        setLog((l) => [...l, { from: "maya", text: cafeScript[next].maya }]);
      }
    }, 700);
  }

  function restart() {
    setStep(0);
    setFixes(0);
    setLog([{ from: "maya", text: cafeScript[0].maya }]);
  }

  return (
    <div className="overflow-hidden rounded-[22px] border border-white/10 bg-panel-deep text-white shadow-[0_30px_80px_-30px_rgba(65,39,201,.65)]">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <TutorAvatar tutor={maya} size={40} radius={12} />
        <div className="min-w-0 flex-1">
          <div className="font-display text-[15px] font-bold leading-tight">Maya</div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" /> Café role-play · try it now
          </div>
        </div>
        <div className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white/80">
          {done ? "Done" : `Turn ${step + 1} of ${cafeScript.length}`}
        </div>
      </div>

      <div
        ref={scroller}
        aria-live="polite"
        className="flex h-[300px] flex-col gap-2.5 overflow-y-auto px-4 py-4 sm:h-[330px]"
      >
        {log.map((m, i) =>
          m.from === "maya" ? (
            <div key={i} className="anim-fade max-w-[85%] self-start rounded-[16px] rounded-tl-[5px] bg-panel px-3.5 py-2.5 text-[14px] leading-[1.5]">
              {m.text}
            </div>
          ) : (
            <div key={i} className="anim-fade flex max-w-[85%] flex-col items-end gap-1.5 self-end">
              <div
                className={`rounded-[16px] rounded-tr-[5px] px-3.5 py-2.5 text-[14px] leading-[1.5] ${
                  m.good ? "grad-brand" : "bg-[#3a2a2a] text-[#ffd9cf]"
                }`}
              >
                {m.text}
              </div>
              {m.good ? (
                <div className="flex items-center gap-1 text-[11.5px] font-bold text-mint">
                  <CheckIcon size={13} sw={3} /> Natural and polite
                </div>
              ) : (
                <div className="rounded-[12px] border border-[#ff6b4a]/30 bg-[#ff6b4a]/10 px-3 py-2 text-[12.5px] leading-[1.45] text-[#ffd2c6]">
                  <span className="font-bold text-coral">Maya's tip: </span>
                  {m.tip ?? "Close — try another way."}
                </div>
              )}
            </div>
          ),
        )}
        {typing && (
          <div className="flex gap-1 self-start rounded-[16px] bg-panel px-3.5 py-3" aria-label="Maya is typing">
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="h-1.5 w-1.5 rounded-full bg-white/60 anim-pulse"
                style={{ animationDelay: `${d * 0.18}s`, animationDuration: "0.9s" }}
              />
            ))}
          </div>
        )}
        {done && (
          <div className="anim-fade mt-1 rounded-[16px] border border-brand-light/40 bg-[linear-gradient(135deg,rgba(124,108,246,.25),rgba(91,75,232,.12))] p-4">
            <div className="font-display text-[16px] font-bold">You just ordered a full meal in English.</div>
            <p className="mt-1 text-[13px] leading-[1.5] text-white/75">
              {fixes === 0
                ? "Zero corrections needed. Imagine what an open conversation does for you."
                : `${fixes} correction${fixes === 1 ? "" : "s"} along the way — that's exactly how it sticks.`}{" "}
              The real tutor listens to your voice and replies to anything you say.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={onStart}
                className="grad-brand rounded-[11px] px-4 py-2.5 text-[13.5px] font-bold text-white transition hover:brightness-110"
              >
                Keep talking with Maya — free
              </button>
              <button onClick={restart} className="rounded-[11px] px-3 py-2.5 text-[13px] font-semibold text-white/70 hover:text-white">
                Try again
              </button>
            </div>
          </div>
        )}
      </div>

      {!done && (
        <div className="border-t border-white/10 bg-black/20 px-3 py-3">
          <div className="mb-2 px-1 text-[11px] font-bold tracking-[.08em] text-white/50">PICK YOUR REPLY</div>
          <div className="flex flex-col gap-1.5">
            {cafeScript[step].options.map((o) => (
              <button
                key={o.text}
                disabled={typing}
                onClick={() => choose(o)}
                className="rounded-[12px] border border-white/12 bg-white/[.04] px-3.5 py-2.5 text-left text-[13.5px] transition hover:border-brand-light hover:bg-white/[.08] disabled:opacity-40"
              >
                {o.text}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const STEPS = [
  { icon: <MicIcon />, t: "Talk", d: "Have a real spoken conversation with an AI tutor about your day, your job or your next trip." },
  { icon: <SparkleIcon size={19} />, t: "Get corrected", d: "Mistakes are fixed in the moment, with a short reason why — not a red X." },
  { icon: <CalendarIcon />, t: "Remember it", d: "New words go into spaced-repetition review, timed for right before you'd forget them." },
];

const FEATURES = [
  { icon: <MicIcon />, t: "Voice tutor", d: "Speak out loud and hear replies. Text works too." },
  { icon: <BookIcon />, t: "Bite-size lessons", d: "Build sentences from real situations in a few minutes." },
  { icon: <CalendarIcon />, t: "Spaced review", d: "A daily deck that schedules itself around your memory." },
  { icon: <WaveIcon />, t: "Pronunciation", d: "Drill the sounds Spanish speakers find hardest in English." },
  { icon: <ChartIcon />, t: "Progress", d: "Streaks, XP and skill breakdowns that you actually earned." },
  { icon: <PlusIcon />, t: "Build your own tutor", d: "Pick the focus, personality and accent you want to practise with." },
];

export default function Landing({
  onStart,
  onSignIn,
  onNavigate,
}: {
  onStart: () => void;
  onSignIn: () => void;
  onNavigate: (s: Screen) => void;
}) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-cream text-ink">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-line/70 bg-cream/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-[10px]">
            <div className="grad-brand-3 flex h-[34px] w-[34px] items-center justify-center rounded-[10px]">
              <BrandLogoIcon size={17} />
            </div>
            <div className="leading-[1.1]">
              <div className="font-display text-[15.5px] font-extrabold">Brainfy</div>
              <div className="text-[9.5px] font-bold tracking-[.14em] text-muted">LANGUAGES AI</div>
            </div>
          </div>
          <nav className="flex items-center gap-1 sm:gap-2">
            {/* A button, not <a href="#pricing">: the global `a` colour rule
                outranks Tailwind utilities, and a hash would also leak into the URL. */}
            <button
              onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
              className="hidden px-3 py-2 text-[13.5px] font-semibold text-ink-soft hover:text-ink sm:block"
            >
              Pricing
            </button>
            <button onClick={onSignIn} className="px-3 py-2 text-[13.5px] font-semibold text-ink-soft hover:text-ink">
              Sign in
            </button>
            <button
              onClick={onStart}
              className="grad-brand rounded-[11px] px-3.5 py-2 text-[13.5px] font-bold text-white transition hover:brightness-110"
            >
              Start free
            </button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_80%_20%,rgba(124,108,246,.22),transparent_70%)]" />
        <div className="relative mx-auto grid max-w-[1160px] items-center gap-10 px-4 pb-16 pt-10 sm:px-6 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCD6FA] bg-brand-tint px-3 py-1 text-[12px] font-bold text-brand-deep">
              <SparkleIcon size={13} /> Hecho para hispanohablantes
            </div>
            <h1 className="m-0 font-display text-[38px] font-extrabold leading-[1.04] tracking-[-.035em] sm:text-[52px]">
              Stop studying English.
              <br />
              <span className="bg-[linear-gradient(135deg,#7c6cf6,#4127c9)] bg-clip-text text-transparent">Start speaking it.</span>
            </h1>
            <p className="mt-5 max-w-[520px] text-[16.5px] leading-[1.6] text-[#4b4842]">
              Brainfy is an AI tutor that talks back. Hold real conversations, get corrected the moment you slip,
              and lock in every new word with spaced review — in minutes a day.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                onClick={onStart}
                className="grad-brand rounded-[13px] px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_12px_30px_-12px_rgba(91,75,232,.8)] transition hover:brightness-110"
              >
                Start speaking — it's free
              </button>
              <span className="text-[13px] text-muted">No card needed · Lessons and review always free</span>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {tutors.map((t) => (
                  <TutorAvatar key={t.name} tutor={t} size={38} radius={999} className="ring-[3px] ring-cream" />
                ))}
              </div>
              <div className="text-[13px] leading-[1.35] text-muted">
                <span className="font-bold text-ink">5 tutors</span>, each with their own style —
                <br className="hidden sm:block" /> or build your own.
              </div>
            </div>
          </div>

          <div>
            <Demo onStart={onStart} />
            <p className="mt-3 text-center text-[12px] text-muted">
              A taste of a scripted lesson. Inside, the AI tutor replies to whatever you say.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-line bg-white/60">
        <div className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6">
          <h2 className="m-0 text-center font-display text-[28px] font-extrabold tracking-[-.025em] sm:text-[32px]">
            Fluency comes from talking. So that's what you do.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.t} className="rounded-[18px] border border-line bg-white p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-brand-tint text-brand">{s.icon}</div>
                  <span className="font-display text-[13px] font-extrabold text-muted">0{i + 1}</span>
                </div>
                <div className="font-display text-[18px] font-bold">{s.t}</div>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#4b4842]">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tutors */}
      <section className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6">
        <div className="max-w-[560px]">
          <h2 className="m-0 font-display text-[28px] font-extrabold tracking-[-.025em] sm:text-[32px]">Pick who you practise with</h2>
          <p className="mt-2 text-[15px] text-[#4b4842]">Each tutor has a focus and a personality. Switch any time.</p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {tutors.map((t) => (
            <div key={t.name} className="rounded-[18px] border border-line bg-white p-4">
              <TutorAvatar tutor={t} size={64} radius={16} />
              <div className="mt-3 font-display text-[16px] font-bold">{t.name}</div>
              <div className="text-[12px] font-bold text-brand">{t.role}</div>
              <p className="mt-1.5 text-[12.5px] leading-[1.45] text-muted">{t.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-sidebar text-white">
        <div className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6">
          <h2 className="m-0 font-display text-[28px] font-extrabold tracking-[-.025em] sm:text-[32px]">Everything around the conversation</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.t} className="rounded-[16px] border border-white/10 bg-panel p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-[10px] bg-white/10 [&_path]:stroke-white [&_rect]:stroke-white">
                  {f.icon}
                </div>
                <div className="font-display text-[16px] font-bold">{f.t}</div>
                <p className="mt-1 text-[13.5px] leading-[1.5] text-white/65">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-[1160px] scroll-mt-20 px-4 py-16 sm:px-6">
        <h2 className="m-0 text-center font-display text-[28px] font-extrabold tracking-[-.025em] sm:text-[32px]">Start free. Go Pro when you're hooked.</h2>
        <div className="mx-auto mt-9 grid max-w-[820px] gap-4 md:grid-cols-2">
          <div className="rounded-[20px] border border-line bg-white p-6">
            <div className="font-display text-[20px] font-extrabold">Free</div>
            <p className="mt-1 text-[13.5px] text-muted">Everything you need to build the habit.</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-[14px]">
              {["10 AI tutor replies every day", "All lessons and spaced review", "Pronunciation practice", "Progress, streaks and XP"].map((x) => (
                <li key={x} className="flex gap-2.5">
                  <span className="mt-0.5 text-green"><CheckIcon size={16} sw={2.6} /></span>
                  {x}
                </li>
              ))}
            </ul>
            <button onClick={onStart} className="mt-6 w-full rounded-[12px] border border-line-2 bg-cream py-3 text-[14px] font-bold transition hover:border-brand hover:text-brand">
              Create free account
            </button>
          </div>
          <div className="relative rounded-[20px] border-2 border-brand bg-white p-6 shadow-[0_20px_50px_-25px_rgba(91,75,232,.6)]">
            <div className="absolute -top-3 right-5 rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold text-white">14-day free trial</div>
            <div className="font-display text-[20px] font-extrabold">Pro</div>
            <p className="mt-1 text-[13.5px] text-muted">For people who want to actually get fluent.</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-[14px]">
              {["Up to 40 AI tutor replies an hour", "Long sessions, no daily cap","Everything in Free", "Monthly or annual — cancel any time"].map((x) => (
                <li key={x} className="flex gap-2.5">
                  <span className="mt-0.5 text-brand"><CheckIcon size={16} sw={2.6} /></span>
                  {x}
                </li>
              ))}
            </ul>
            <button onClick={onStart} className="grad-brand mt-6 w-full rounded-[12px] py-3 text-[14px] font-bold text-white transition hover:brightness-110">
              Start free, upgrade inside
            </button>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-4 pb-16 sm:px-6">
        <div className="grad-brand-3 mx-auto max-w-[1160px] rounded-[26px] px-6 py-12 text-center text-white sm:py-14">
          <h2 className="m-0 font-display text-[28px] font-extrabold tracking-[-.025em] sm:text-[36px]">Your first conversation takes two minutes.</h2>
          <p className="mx-auto mt-3 max-w-[480px] text-[15px] text-white/80">Create an account, pick a tutor, say hello. That's the whole setup.</p>
          <button onClick={onStart} className="mt-7 rounded-[13px] bg-white px-6 py-3.5 text-[15px] font-bold text-brand-deep transition hover:bg-brand-tint">
            Start speaking — it's free
          </button>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-3 px-4 py-6 text-[12.5px] text-muted sm:flex-row sm:px-6">
          <div>© {new Date().getFullYear()} Brainfy AI Inc.</div>
          <div className="flex gap-4">
            <button onClick={() => onNavigate("privacy")} className="hover:text-ink">Privacy</button>
            <button onClick={() => onNavigate("terms")} className="hover:text-ink">Terms</button>
            <button onClick={onSignIn} className="hover:text-ink">Sign in</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
