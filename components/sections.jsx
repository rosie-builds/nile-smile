'use client';

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useLang } from '../lib/providers';
import { clinic, img } from '../lib/content';
import { Counter, Icon, Modal, Reveal } from './ui';

/* ---------------- hero ---------------- */
export function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '9%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section className="hero" ref={ref}>
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <Reveal y={14}>
              <span className="eyebrow">{t.hero.eyebrow}</span>
            </Reveal>
            <Reveal y={22} delay={0.05}>
              <h1 className="h1 hero-title">
                {t.hero.title} <span className="accent">{t.hero.titleAccent}</span>
              </h1>
            </Reveal>
            <Reveal y={22} delay={0.12}>
              <p className="lead">{t.hero.sub}</p>
            </Reveal>
            <Reveal y={18} delay={0.18}>
              <div className="hero-ctas">
                <Link href="/book" className="btn">
                  {t.hero.ctaPrimary}
                  <Icon.Arrow />
                </Link>
                <a href="#pricing" className="btn btn--ghost">
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </Reveal>
            <Reveal y={14} delay={0.24}>
              <div className="hero-strip">
                <span>{t.hero.openToday}</span>
                <span>{t.hero.strip}</span>
              </div>
            </Reveal>
          </div>

          <Reveal y={26} delay={0.1} className="hero-media">
            <div className="hero-frame">
              <motion.img
                src={img('hero-studio.webp')}
                alt={t.hero.imageAlt}
                width={1600}
                height={900}
                style={reduce ? undefined : { y, scale }}
                fetchPriority="high"
                decoding="async"
              />
              <span className="badge-open">
                <span className="pulse" aria-hidden="true" />
                {t.hero.openToday}
              </span>
            </div>
            <div className="float-card">
              <span className="fc-label">{t.hero.nextLabel}</span>
              <span className="fc-time">{t.hero.nextTime}</span>
              <span className="fc-doc">{t.hero.nextDoc}</span>
              <Link href="/book" className="fc-cta">
                {t.hero.nextCta}
                <Icon.Arrow style={{ width: 14, height: 14 }} />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="stats">
          {t.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07} y={16} className="stat">
              <span className="stat-num">
                <Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
              </span>
              <span className="stat-label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- values ---------------- */
export function Values() {
  const { t } = useLang();
  return (
    <section className="section section--tint" id="about">
      <div className="wrap">
        <div className="section-head">
          <Reveal y={14}>
            <span className="eyebrow">{t.values.eyebrow}</span>
          </Reveal>
          <Reveal y={20} delay={0.06}>
            <h2 className="h2">{t.values.title}</h2>
          </Reveal>
        </div>
        <div className="values-grid">
          {t.values.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="value-card">
              <span className="value-idx">0{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- services ---------------- */
export function Services() {
  const { t } = useLang();
  const [openId, setOpenId] = useState(null);
  const active = t.services.items.find((s) => s.id === openId) || null;

  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div style={{ display: 'grid', gap: 16 }}>
            <Reveal y={14}>
              <span className="eyebrow">{t.services.eyebrow}</span>
            </Reveal>
            <Reveal y={20} delay={0.06}>
              <h2 className="h2">{t.services.title}</h2>
            </Reveal>
          </div>
          <Reveal y={18} delay={0.1}>
            <p className="lead">{t.services.sub}</p>
          </Reveal>
        </div>

        <div className="svc-grid">
          {t.services.items.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.08} y={22}>
              <button type="button" className="svc-card" onClick={() => setOpenId(s.id)} aria-haspopup="dialog">
                <span className="svc-media">
                  <span className="svc-tag">{s.tag}</span>
                  <img src={img(s.image)} alt="" loading="lazy" decoding="async" width={800} height={600} />
                </span>
                <span className="svc-body">
                  <h3>{s.name}</h3>
                  <p>{s.blurb}</p>
                  <span className="svc-foot">
                    <span className="svc-price">
                      <small>{t.services.fromLabel}</small>
                      {s.price}
                    </span>
                    <span className="svc-more">
                      {t.services.detailCta}
                      <Icon.Arrow style={{ width: 14, height: 14 }} />
                    </span>
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={Boolean(active)} onClose={() => setOpenId(null)} labelledBy="svc-modal-title">
        {active ? (
          <>
            <div className="modal-media">
              <img src={img(active.image)} alt="" width={1200} height={600} />
              <button type="button" className="modal-close" onClick={() => setOpenId(null)} aria-label={t.services.closeLabel}>
                <Icon.Close />
              </button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gap: 8 }}>
                <span className="eyebrow">{active.tag}</span>
                <h3 className="h2" id="svc-modal-title" style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2rem)' }}>
                  {active.name}
                </h3>
                <p className="lead" style={{ fontSize: '0.98rem' }}>
                  {active.blurb}
                </p>
              </div>

              <div className="modal-cols">
                <div>
                  <h4>{t.services.includesLabel}</h4>
                  <ul className="check-list">
                    {active.includes.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>{t.services.stepsLabel}</h4>
                  <ol className="step-list">
                    {active.steps.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="modal-foot">
                <div style={{ display: 'grid', gap: 2 }}>
                  <span className="svc-price">
                    <small>{t.services.fromLabel}</small>
                    {active.price}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-faint)' }}>{active.duration}</span>
                </div>
                <Link href={`/book?service=${active.id}`} className="btn" onClick={() => setOpenId(null)}>
                  {t.services.bookThis}
                  <Icon.Arrow />
                </Link>
              </div>
            </div>
          </>
        ) : null}
      </Modal>
    </section>
  );
}

/* ---------------- journey ---------------- */
export function Journey() {
  const { t } = useLang();
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="section section--tint" id="journey">
      <div className="wrap">
        <div className="section-head">
          <Reveal y={14}>
            <span className="eyebrow">{t.journey.eyebrow}</span>
          </Reveal>
          <Reveal y={20} delay={0.06}>
            <h2 className="h2">{t.journey.title}</h2>
          </Reveal>
          <Reveal y={18} delay={0.1}>
            <p className="lead">{t.journey.sub}</p>
          </Reveal>
        </div>

        <div className="journey" ref={ref}>
          <div className="journey-line" aria-hidden="true">
            <motion.i style={reduce ? { transform: 'scaleY(1)' } : { scaleY }} />
          </div>
          {t.journey.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.06} y={18} className="step">
              <span className="step-dot">{i + 1}</span>
              <div className="step-body">
                <div className="step-head">
                  <h3>{step.title}</h3>
                  <span className="step-meta">{step.meta}</span>
                </div>
                <p>{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- results ---------------- */
function Compare({ before, after, beforeLabel, afterLabel, hint }) {
  const [pct, setPct] = useState(52);
  const ref = useRef(null);
  const dragging = useRef(false);

  const update = (clientX) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.min(100, Math.max(0, next)));
  };

  return (
    <div
      className="compare"
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={hint}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) update(e.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setPct((p) => Math.max(0, p - 4));
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setPct((p) => Math.min(100, p + 4));
        }
      }}
    >
      <img src={img(before)} alt="" loading="lazy" decoding="async" width={900} height={900} />
      <div className="after-layer" style={{ clipPath: `inset(0 0 0 ${pct}%)`, WebkitClipPath: `inset(0 0 0 ${pct}%)` }}>
        <img src={img(after)} alt="" loading="lazy" decoding="async" width={900} height={900} />
      </div>
      <div className="compare-handle" style={{ insetInlineStart: `${pct}%` }}>
        <span className="compare-knob">
          <Icon.Drag />
        </span>
      </div>
      <span className="compare-tag before">{beforeLabel}</span>
      <span className="compare-tag after">{afterLabel}</span>
    </div>
  );
}

export function Results() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const current = t.results.cases[active];

  return (
    <section className="section" id="results">
      <div className="wrap">
        <div className="section-head">
          <Reveal y={14}>
            <span className="eyebrow">{t.results.eyebrow}</span>
          </Reveal>
          <Reveal y={20} delay={0.06}>
            <h2 className="h2">{t.results.title}</h2>
          </Reveal>
          <Reveal y={18} delay={0.1}>
            <p className="lead">{t.results.sub}</p>
          </Reveal>
        </div>

        <div className="compare-wrap">
          <Reveal y={24}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.995 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.995 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <Compare
                  before={current.before}
                  after={current.after}
                  beforeLabel={t.results.before}
                  afterLabel={t.results.after}
                  hint={t.results.hint}
                />
                <span className="compare-hint">
                  <Icon.Drag />
                  {t.results.hint}
                </span>
              </motion.div>
            </AnimatePresence>
          </Reveal>

          <Reveal y={18} delay={0.08}>
            <div className="case-tabs" role="tablist" aria-label={t.results.eyebrow}>
              {t.results.cases.map((c, i) => (
                <button
                  key={c.title}
                  type="button"
                  role="tab"
                  className="case-tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                >
                  <strong>{c.title}</strong>
                  <span>{c.meta}</span>
                </button>
              ))}
            </div>
            <p className="case-note">{current.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- team ---------------- */
export function Team() {
  const { t } = useLang();
  return (
    <section className="section section--tint" id="team">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div style={{ display: 'grid', gap: 16 }}>
            <Reveal y={14}>
              <span className="eyebrow">{t.team.eyebrow}</span>
            </Reveal>
            <Reveal y={20} delay={0.06}>
              <h2 className="h2">{t.team.title}</h2>
            </Reveal>
          </div>
          <Reveal y={18} delay={0.1}>
            <p className="lead">{t.team.sub}</p>
          </Reveal>
        </div>

        <div className="team-grid">
          {t.team.members.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08} className="member">
              <div className="member-media">
                <img src={img(m.image)} alt={m.name} loading="lazy" decoding="async" width={800} height={1000} />
              </div>
              <div className="member-body">
                <h3>{m.name}</h3>
                <span className="member-role">{m.role}</span>
                <p className="member-bio">{m.bio}</p>
                <span className="member-langs">
                  {t.team.languagesLabel}: {m.langs}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- pricing ---------------- */
export function Pricing() {
  const { t } = useLang();
  return (
    <section className="section" id="pricing">
      <div className="wrap">
        <div className="section-head">
          <Reveal y={14}>
            <span className="eyebrow">{t.pricing.eyebrow}</span>
          </Reveal>
          <Reveal y={20} delay={0.06}>
            <h2 className="h2">{t.pricing.title}</h2>
          </Reveal>
          <Reveal y={18} delay={0.1}>
            <p className="lead">{t.pricing.sub}</p>
          </Reveal>
        </div>

        <div className="plans">
          {t.pricing.plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08} className={`plan${i === 0 ? ' plan--featured' : ''}`}>
              {plan.badge ? <span className="plan-badge">{plan.badge}</span> : null}
              <h3>{plan.name}</h3>
              <div>
                <span className="plan-price">
                  {plan.price}
                  <small>{plan.unit}</small>
                </span>
                <div className="plan-period">{plan.period}</div>
              </div>
              <ul className="plan-feats">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link href="/book" className={i === 0 ? 'btn btn--ghost btn--block' : 'btn btn--block'}>
                {t.pricing.bookPlan}
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="price-table-wrap">
          <Reveal y={18}>
            <h3 className="h3" style={{ marginBlockEnd: 8 }}>
              {t.pricing.tableTitle}
            </h3>
            <p className="price-note">
              <Icon.Shield style={{ width: 16, height: 16, flex: 'none', marginBlockStart: 3 }} />
              {t.pricing.tableNote}
            </p>
          </Reveal>
          <Reveal y={18} delay={0.06}>
            <table className="price-table">
              <tbody>
                {t.pricing.table.map((row) => (
                  <tr key={row.name}>
                    <td>{row.name}</td>
                    <td>{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- testimonials ---------------- */
export function Testimonials() {
  const { t } = useLang();
  return (
    <section className="section section--tint" id="testimonials">
      <div className="wrap">
        <div className="section-head">
          <Reveal y={14}>
            <span className="eyebrow">{t.testimonials.eyebrow}</span>
          </Reveal>
          <Reveal y={20} delay={0.06}>
            <h2 className="h2">{t.testimonials.title}</h2>
          </Reveal>
        </div>

        <div className="tst-grid">
          {t.testimonials.items.map((item, i) => (
            <Reveal key={item.name} delay={(i % 3) * 0.09} className="tst">
              <span className="stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Icon.Star key={s} />
                ))}
              </span>
              <p className="tst-quote">{item.quote}</p>
              <div className="tst-who">
                <span className="tst-avatar" aria-hidden="true">
                  {item.name.slice(0, 1)}
                </span>
                <span>
                  <span className="tst-name">{item.name}</span>
                  <span className="tst-meta" style={{ display: 'block' }}>
                    {item.meta}
                  </span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- faq ---------------- */
export function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState(0);

  return (
    <section className="section" id="faq">
      <div className="wrap">
        <div className="section-head" style={{ marginInline: 'auto', textAlign: 'center', justifyItems: 'center' }}>
          <Reveal y={14}>
            <span className="eyebrow">{t.faq.eyebrow}</span>
          </Reveal>
          <Reveal y={20} delay={0.06}>
            <h2 className="h2">{t.faq.title}</h2>
          </Reveal>
        </div>

        <div className="faq">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} y={12} delay={Math.min(i, 4) * 0.04} className="faq-item">
                <h3 style={{ margin: 0 }}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    {item.q}
                    <span className="faq-ico" aria-hidden="true">
                      <Icon.Chevron />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`faq-panel-${i}`}
                      className="faq-a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p>{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- contact ---------------- */
export function Contact() {
  const { t, isAr } = useLang();
  return (
    <section className="section section--tight" id="contact">
      <div className="wrap">
        <div className="section-head">
          <Reveal y={14}>
            <span className="eyebrow">{t.contact.eyebrow}</span>
          </Reveal>
          <Reveal y={20} delay={0.06}>
            <h2 className="h2">{t.contact.title}</h2>
          </Reveal>
        </div>

        <div className="contact-grid">
          <Reveal y={18}>
            <dl className="contact-list">
              <div className="contact-item">
                <dt>{t.contact.addressLabel}</dt>
                <dd>
                  {t.contact.address}
                  <span className="contact-note" style={{ display: 'block' }}>
                    {t.contact.addressNote}
                  </span>
                </dd>
              </div>
              <div className="contact-item">
                <dt>{t.contact.hoursLabel}</dt>
                <dd>
                  <div className="hours">
                    {t.contact.hours.map((h) => (
                      <div key={h.day}>
                        <span>{h.day}</span>
                        <span>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </dd>
              </div>
              <div className="contact-item">
                <dt>{t.contact.phoneLabel}</dt>
                <dd>
                  <a href={clinic.phoneHref} dir="ltr" style={{ display: 'inline-block' }}>
                    {clinic.phone}
                  </a>
                </dd>
              </div>
              <div className="contact-item">
                <dt>{t.contact.emailLabel}</dt>
                <dd>
                  <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal y={18} delay={0.08}>
            <div className="map-card">
              <div className="map-pin">
                <span className="dot" />
                <span className="lbl">{isAr ? 'نايل سمايل' : 'Nile Smile'}</span>
              </div>
              <div className="map-note">
                {t.contact.mapNote}{' '}
                <a href={clinic.mapHref} target="_blank" rel="noreferrer noopener" style={{ fontWeight: 700, color: 'var(--teal-3)' }}>
                  {t.contact.mapCta}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- cta band ---------------- */
export function CtaBand() {
  const { t } = useLang();
  return (
    <section className="section section--tight">
      <div className="wrap">
        <Reveal y={20}>
          <div
            className="band"
            style={{
              backgroundImage: `linear-gradient(104deg, rgba(9,38,34,0.97) 0%, rgba(9,38,34,0.93) 42%, rgba(9,38,34,0.6) 100%), url(${img('reception.webp')})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div>
              <h2>{t.cta.title}</h2>
              <p>{t.cta.sub}</p>
            </div>
            <div className="band-actions">
              <Link href="/book" className="btn btn--clay">
                {t.cta.button}
                <Icon.Arrow />
              </Link>
              <a href={clinic.phoneHref} className="btn btn--ghost">
                <Icon.Phone />
                {t.cta.secondary}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
