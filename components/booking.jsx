'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../lib/providers';
import { Icon } from './ui';

const EASE = [0.16, 1, 0.3, 1];

/* deterministic pseudo-random availability, stable per day + service */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function buildDays() {
  const out = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 14; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    out.push(d);
  }
  return out;
}

function slotTimes(day) {
  const isFriday = day.getDay() === 5;
  const startHour = isFriday ? 14 : 10;
  const endHour = isFriday ? 20 : 21;
  const times = [];
  for (let h = startHour; h < endHour; h += 1) {
    times.push([h, 0]);
    times.push([h, 30]);
  }
  return times;
}

function fmtTime(lang, h, m) {
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(d);
}

function fmtDay(lang, d, opts) {
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', opts).format(d);
}

export default function BookingClient() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const params = useSearchParams();
  const [days, setDays] = useState([]);
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState(null);
  const [dayIdx, setDayIdx] = useState(0);
  const [slot, setSlot] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '', first: true });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const liveRef = useRef(null);

  useEffect(() => {
    setDays(buildDays());
  }, []);

  useEffect(() => {
    const preset = params.get('service');
    if (preset) {
      setServiceId(preset);
      setStep(1);
    }
  }, [params]);

  const services = t.services.items;
  const service = services.find((s) => s.id === serviceId) || null;
  const day = days[dayIdx] || null;

  const slots = useMemo(() => {
    if (!day || !service) return [];
    const base = slotTimes(day);
    return base.map(([h, m], i) => {
      const seed = hash(`${day.toDateString()}-${service.id}-${h}-${m}`);
      const taken = seed % 100 < 42 || (dayIdx === 0 && h < new Date().getHours());
      return { h, m, label: fmtTime(lang, h, m), taken, key: `${h}:${m}-${i}` };
    });
  }, [day, service, dayIdx, lang]);

  const grouped = useMemo(() => {
    const groups = { morning: [], afternoon: [], evening: [] };
    slots.forEach((s) => {
      if (s.h < 12) groups.morning.push(s);
      else if (s.h < 17) groups.afternoon.push(s);
      else groups.evening.push(s);
    });
    return groups;
  }, [slots]);

  const canContinue = step === 0 ? Boolean(serviceId) : step === 1 ? Boolean(slot) : true;

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = t.booking.required;
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 8) next.phone = t.booking.requiredPhone;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const confirm = () => {
    const code = `NS-${Math.random().toString(16).slice(2, 6).toUpperCase()}`;
    setDone({ code });
  };

  const whenLabel = () => {
    if (!day || !slot) return '—';
    const datePart = fmtDay(lang, day, { weekday: 'long', day: 'numeric', month: 'long' });
    return `${datePart} · ${slot.label}`;
  };

  const downloadIcs = () => {
    if (!day || !slot || !service) return;
    const start = new Date(day);
    start.setHours(slot.h, slot.m, 0, 0);
    const end = new Date(start.getTime() + 45 * 60 * 1000);
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = (d) =>
      `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const body = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Nile Smile//Demo//EN',
      'BEGIN:VEVENT',
      `UID:${Date.now()}@nilesmile.demo`,
      `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(end)}`,
      `SUMMARY:${service.name} — Nile Smile (demo)`,
      'DESCRIPTION:Demo booking request. No clinic has been notified.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([body], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nile-smile-demo.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const stepLabels = t.booking.steps;

  return (
    <div className="wrap">
      <div className="book-hero">
        <div style={{ display: 'grid', gap: 14, maxWidth: 640 }}>
          <span className="eyebrow">{t.booking.eyebrow}</span>
          <h1 className="h2">{t.booking.title}</h1>
          <p className="lead">{t.booking.sub}</p>
        </div>
      </div>

      <div className="book-shell">
        <div className="book-card">
          {done ? (
            <motion.div className="success" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <span className="success-mark">
                <Icon.Check style={{ width: 24, height: 24 }} />
              </span>
              <h2 className="h3" style={{ fontSize: '1.5rem' }}>
                {t.booking.successTitle}
              </h2>
              <p style={{ color: 'var(--ink-soft)', maxWidth: '48ch' }}>{t.booking.successBody}</p>
              <div style={{ display: 'grid', gap: 6 }}>
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-faint)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {t.booking.reference}
                </span>
                <span className="ref-code">{done.code}</span>
              </div>
              <div className="review" style={{ width: '100%' }}>
                <div>
                  <span>{t.booking.reviewService}</span>
                  <span>{service?.name}</span>
                </div>
                <div>
                  <span>{t.booking.reviewWhen}</span>
                  <span>{whenLabel()}</span>
                </div>
                <div>
                  <span>{t.booking.reviewWho}</span>
                  <span>{form.name}</span>
                </div>
                <div>
                  <span>{t.booking.reviewPhone}</span>
                  <span dir="ltr">{form.phone}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="btn" onClick={downloadIcs}>
                  <Icon.Calendar />
                  {t.booking.addCalendar}
                </button>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    setDone(null);
                    setStep(0);
                    setServiceId(null);
                    setSlot(null);
                    setForm({ name: '', phone: '', email: '', notes: '', first: true });
                  }}
                >
                  {t.booking.startOver}
                </button>
                <Link href="/" className="btn btn--ghost">
                  {t.offline.home}
                </Link>
              </div>
            </motion.div>
          ) : (
            <>
              <div className="steps">
                {stepLabels.map((label, i) => (
                  <span key={label} className="step-pill" data-active={i === step} data-done={i < step}>
                    <i>{i < step ? '✓' : i + 1}</i>
                    {label}
                  </span>
                ))}
              </div>
              <div className="progress-track">
                <motion.div
                  className="progress-fill"
                  animate={{ width: `${((step + 1) / stepLabels.length) * 100}%` }}
                  transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                />
              </div>

              <div ref={liveRef} aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, x: -18 }}
                    transition={{ duration: 0.32, ease: EASE }}
                  >
                    {step === 0 ? (
                      <div style={{ display: 'grid', gap: 16 }}>
                        <div>
                          <h2 className="h3">{t.booking.serviceTitle}</h2>
                          <p style={{ fontSize: '0.86rem', color: 'var(--ink-faint)' }}>{t.booking.serviceHint}</p>
                        </div>
                        <div className="pick-grid">
                          {services.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              className="pick"
                              aria-pressed={serviceId === s.id}
                              onClick={() => {
                                setServiceId(s.id);
                                setSlot(null);
                              }}
                            >
                              <strong>{s.name}</strong>
                              <span>
                                {s.tag} · {s.price}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {step === 1 ? (
                      <div style={{ display: 'grid', gap: 8 }}>
                        <div>
                          <h2 className="h3">{t.booking.dateTitle}</h2>
                          <p style={{ fontSize: '0.86rem', color: 'var(--ink-faint)' }}>{t.booking.dateHint}</p>
                        </div>
                        <div className="days">
                          {days.map((d, i) => (
                            <button
                              key={d.toISOString()}
                              type="button"
                              className="day"
                              aria-pressed={dayIdx === i}
                              onClick={() => {
                                setDayIdx(i);
                                setSlot(null);
                              }}
                            >
                              <small>{fmtDay(lang, d, { weekday: 'short' })}</small>
                              <strong>{fmtDay(lang, d, { day: 'numeric' })}</strong>
                              <small>{fmtDay(lang, d, { month: 'short' })}</small>
                            </button>
                          ))}
                        </div>

                        {['morning', 'afternoon', 'evening'].map((key) => {
                          const list = grouped[key];
                          if (!list || list.length === 0) return null;
                          return (
                            <div key={key}>
                              <div className="slot-group-label">{t.booking[key]}</div>
                              <div className="slots">
                                {list.map((s) => (
                                  <button
                                    key={s.key}
                                    type="button"
                                    className="slot"
                                    disabled={s.taken}
                                    aria-pressed={slot?.key === s.key}
                                    onClick={() => setSlot(s)}
                                  >
                                    {s.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                        {slots.every((s) => s.taken) ? (
                          <p style={{ fontSize: '0.9rem', color: 'var(--clay)' }}>{t.booking.noSlots}</p>
                        ) : null}
                      </div>
                    ) : null}

                    {step === 2 ? (
                      <div style={{ display: 'grid', gap: 16 }}>
                        <h2 className="h3">{t.booking.detailsTitle}</h2>
                        <div className="fields">
                          <div className="field" data-invalid={Boolean(errors.name)}>
                            <label htmlFor="bk-name">{t.booking.name}</label>
                            <input
                              id="bk-name"
                              value={form.name}
                              placeholder={t.booking.namePlaceholder}
                              autoComplete="name"
                              onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                            {errors.name ? <span className="field-error">{errors.name}</span> : null}
                          </div>
                          <div className="field" data-invalid={Boolean(errors.phone)}>
                            <label htmlFor="bk-phone">{t.booking.phone}</label>
                            <input
                              id="bk-phone"
                              value={form.phone}
                              placeholder={t.booking.phonePlaceholder}
                              inputMode="tel"
                              autoComplete="tel"
                              dir="ltr"
                              onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            />
                            {errors.phone ? <span className="field-error">{errors.phone}</span> : null}
                          </div>
                          <div className="field field--full">
                            <label htmlFor="bk-email">{t.booking.email}</label>
                            <input
                              id="bk-email"
                              value={form.email}
                              placeholder={t.booking.emailPlaceholder}
                              inputMode="email"
                              autoComplete="email"
                              dir="ltr"
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                            />
                          </div>
                          <div className="field field--full">
                            <label htmlFor="bk-notes">{t.booking.notes}</label>
                            <textarea
                              id="bk-notes"
                              value={form.notes}
                              placeholder={t.booking.notesPlaceholder}
                              onChange={(e) => setForm({ ...form, notes: e.target.value })}
                            />
                          </div>
                          <label className="toggle field--full">
                            <input type="checkbox" checked={form.first} onChange={(e) => setForm({ ...form, first: e.target.checked })} />
                            {t.booking.firstVisit}
                          </label>
                        </div>
                      </div>
                    ) : null}

                    {step === 3 ? (
                      <div style={{ display: 'grid', gap: 16 }}>
                        <h2 className="h3">{t.booking.reviewTitle}</h2>
                        <div className="review">
                          <div>
                            <span>{t.booking.reviewService}</span>
                            <span>{service?.name}</span>
                          </div>
                          <div>
                            <span>{t.booking.reviewWhen}</span>
                            <span>{whenLabel()}</span>
                          </div>
                          <div>
                            <span>{t.booking.reviewWho}</span>
                            <span>{form.name}</span>
                          </div>
                          <div>
                            <span>{t.booking.reviewPhone}</span>
                            <span dir="ltr">{form.phone}</span>
                          </div>
                          {form.email ? (
                            <div>
                              <span>{t.booking.email}</span>
                              <span dir="ltr">{form.email}</span>
                            </div>
                          ) : null}
                          {form.notes ? (
                            <div>
                              <span>{t.booking.reviewNotes}</span>
                              <span>{form.notes}</span>
                            </div>
                          ) : null}
                          <div>
                            <span>{t.booking.firstVisit}</span>
                            <span>{form.first ? '✓' : '—'}</span>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="book-actions">
                {step > 0 ? (
                  <button type="button" className="btn btn--ghost" onClick={() => setStep((s) => Math.max(0, s - 1))}>
                    {t.booking.back}
                  </button>
                ) : (
                  <Link href="/" className="btn btn--ghost">
                    {t.booking.back}
                  </Link>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    className="btn"
                    disabled={!canContinue}
                    onClick={() => {
                      if (step === 2 && !validate()) return;
                      setStep((s) => Math.min(3, s + 1));
                    }}
                  >
                    {t.booking.next}
                    <Icon.Arrow />
                  </button>
                ) : (
                  <button type="button" className="btn" onClick={confirm}>
                    {t.booking.confirm}
                    <Icon.Check style={{ width: 16, height: 16 }} />
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        <aside className="summary-card" aria-label={t.booking.summary}>
          <h3>{t.booking.summary}</h3>
          <div className="summary-row">
            <span>{t.booking.reviewService}</span>
            <span>{service ? service.name : '—'}</span>
          </div>
          <div className="summary-row">
            <span>{t.booking.reviewWhen}</span>
            <span>{whenLabel()}</span>
          </div>
          <div className="summary-row">
            <span>{t.booking.priceFrom}</span>
            <span>{service ? service.price : '—'}</span>
          </div>
          <p className="summary-hint">{t.footer.demo}</p>
        </aside>
      </div>
    </div>
  );
}
