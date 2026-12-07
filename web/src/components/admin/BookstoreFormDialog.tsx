"use client";

// 관리자 "책방 추가 · 수정" 창. 같은 부품을 함께 씁니다(spot 이 있으면 수정).
// 무엇을 보낼지는 lib/bookstoreForm.ts(순수 함수)가 정하고, 여기서는 입력만 받습니다.
import { useState, type FormEvent, type ReactNode } from "react";
import { errorMessage } from "@/lib/api";
import { ADMIN } from "@/lib/brand";
import {
  createBody,
  emptyForm,
  formFromBookstore,
  formProblem,
  patchBody,
  toggleTag,
  type BookstoreForm,
} from "@/lib/bookstoreForm";
import type { AdminBookstore, BookstoreBody, BookstoreMeta } from "@/lib/types";
import { btnOutline, btnPrimary, chip, inputClass, textareaClass } from "../ui";

type Props = {
  meta: BookstoreMeta;
  bookstore: AdminBookstore | null; // null 이면 새로 추가
  onSave: (body: BookstoreBody) => Promise<void>;
  onClose: () => void;
};

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="space-y-1">
      <label htmlFor={htmlFor} className="text-sm font-semibold">{label}</label>
      {children}
    </div>
  );
}

const TEXT_FIELDS = ["address", "one_liner", "instagram_url", "image_url", "image_credit", "image_source_url"] as const;

export function BookstoreFormDialog({ meta, bookstore, onSave, onClose }: Props) {
  const [before] = useState<BookstoreForm>(() => (bookstore ? formFromBookstore(bookstore) : emptyForm(meta)));
  const [form, setForm] = useState<BookstoreForm>(before);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = <K extends keyof BookstoreForm>(key: K, value: BookstoreForm[K]) => setForm((f) => ({ ...f, [key]: value }));

  async function submit(event: FormEvent) {
    event.preventDefault();
    const problem = formProblem(form);
    if (problem) return setError(problem);
    const body = bookstore ? patchBody(before, form) : createBody(form);
    if (Object.keys(body).length === 0) return setError(ADMIN.noChange);
    setBusy(true);
    setError(null);
    try {
      await onSave(body);
      onClose(); // 성공하면 닫습니다. 목록의 그 줄은 useAdminBookstores 가 이미 바꿔 두었습니다.
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 md:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bookstore-form-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-card bg-surface p-6 md:rounded-card"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={submit} className="space-y-4">
          <h2 id="bookstore-form-title" className="text-xl font-bold">
            {bookstore ? ADMIN.formEditTitle : ADMIN.formAddTitle}
          </h2>

          <Field label={ADMIN.fields.title} htmlFor="f-title">
            <input id="f-title" className={inputClass} value={form.title} maxLength={60} onChange={(e) => set("title", e.target.value)} />
          </Field>

          <div className="grid gap-4 md:grid-cols-2">
            <Field label={ADMIN.fields.category} htmlFor="f-category">
              <select id="f-category" className={inputClass} value={form.category} onChange={(e) => set("category", e.target.value)}>
                {meta.categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label={ADMIN.fields.area} htmlFor="f-area">
              <select id="f-area" className={inputClass} value={form.area} onChange={(e) => set("area", e.target.value)}>
                {meta.areas.map((a) => <option key={a}>{a}</option>)}
              </select>
            </Field>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold">{ADMIN.fields.theme_tags}</legend>
            <div className="flex flex-wrap gap-2">
              {meta.themes.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={form.theme_tags.includes(t)}
                  className={chip(form.theme_tags.includes(t))}
                  onClick={() => set("theme_tags", toggleTag(form.theme_tags, t))}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" checked={form.indoor} onChange={(e) => set("indoor", e.target.checked)} />
            {ADMIN.fields.indoor}
          </label>

          <Field label={ADMIN.fields.overview} htmlFor="f-overview">
            <textarea id="f-overview" rows={4} maxLength={2000} className={textareaClass} value={form.overview} onChange={(e) => set("overview", e.target.value)} />
          </Field>

          {TEXT_FIELDS.map((key) => (
            <Field key={key} label={ADMIN.fields[key]} htmlFor={`f-${key}`}>
              <input id={`f-${key}`} className={inputClass} value={form[key]} onChange={(e) => set(key, e.target.value)} />
            </Field>
          ))}
          <p className="text-xs text-muted">{ADMIN.photoRule}</p>

          {error && <p role="alert" className="rounded-card bg-primary/10 p-3 text-sm text-primary-dark">{error}</p>}

          <div className="flex justify-end gap-2">
            <button type="button" className={btnOutline} onClick={onClose}>{ADMIN.cancel}</button>
            <button type="submit" className={btnPrimary} disabled={busy}>{busy ? ADMIN.saving : ADMIN.save}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
