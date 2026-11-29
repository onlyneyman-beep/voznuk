"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SiteContent, Work } from "@/lib/types";

async function uploadFile(file: File): Promise<string | null> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  if (!res.ok) return null;
  const json = await res.json();
  return json.path as string;
}

function FileUpload({
  label,
  onUploaded,
  accept,
}: {
  label: string;
  onUploaded: (path: string) => void;
  accept: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  return (
    <label className="admin-btn inline-block cursor-pointer">
      {busy ? "Uploading…" : label}
      <input
        ref={ref}
        type="file"
        accept={accept}
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          setBusy(true);
          const path = await uploadFile(file);
          setBusy(false);
          if (path) onUploaded(path);
          if (ref.current) ref.current.value = "";
        }}
      />
    </label>
  );
}

function Field({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className="admin-label">{label}</span>
      {textarea ? (
        <textarea
          className="admin-input"
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input className="admin-input" value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

export default function AdminClient() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [tab, setTab] = useState<"texts" | "intro" | "works" | "about">("texts");
  const [status, setStatus] = useState("");

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/session");
    if (res.ok) {
      const c = await fetch("/api/content", { cache: "no-store" });
      setContent(await c.json());
      setAuthed(true);
    } else {
      setAuthed(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const login = async () => {
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setPassword("");
      await load();
    } else {
      setError("Невірний пароль");
    }
  };

  const save = async () => {
    if (!content) return;
    setStatus("Збереження…");
    const res = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content),
    });
    setStatus(res.ok ? "Збережено ✓" : "Помилка збереження");
    setTimeout(() => setStatus(""), 2500);
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setContent(null);
  };

  if (authed === null) return <p className="p-10">Завантаження…</p>;

  if (!authed) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="w-full max-w-sm space-y-4 border border-black/20 p-8">
          <h1 className="h1-sm">Admin</h1>
          <input
            type="password"
            className="admin-input"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && login()}
          />
          {error && <p className="text-red-700 text-sm">{error}</p>}
          <button className="admin-btn" onClick={login}>
            Увійти
          </button>
          <p className="text-xs text-black/50">
            Пароль за замовчуванням: admin123 (змініть через змінну ADMIN_PASSWORD)
          </p>
        </div>
      </main>
    );
  }

  if (!content) return <p className="p-10">Завантаження…</p>;

  const set = (patch: Partial<SiteContent>) => setContent({ ...content, ...patch });
  const setSite = (key: keyof SiteContent["site"], v: string) =>
    set({ site: { ...content.site, [key]: v } });

  const updateWork = (index: number, patch: Partial<Work>) => {
    const works = content.works.map((w, i) => (i === index ? { ...w, ...patch } : w));
    set({ works });
  };

  const addWork = () => {
    const slug = `new-work-${content.works.length + 1}`;
    set({
      works: [
        ...content.works,
        {
          slug,
          type: "photo",
          topName: "New",
          bottomName: "Work",
          cover: "",
          videoSrc: null,
          items: [],
        },
      ],
    });
  };

  const tabs = [
    ["texts", "Тексти сайту"],
    ["intro", "Інтро"],
    ["works", "Роботи"],
    ["about", "Про мене"],
  ] as const;

  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="h1-sm">Admin</h1>
        <button className="admin-btn" onClick={logout}>
          Вийти
        </button>
      </div>

      <div className="flex gap-2 mb-8 flex-wrap">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            className={`admin-btn${tab === id ? " bg-black text-white" : ""}`}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "texts" && (
        <div className="space-y-5">
          <Field label="Назва бренду (рядок 1)" value={content.site.brandLine1} onChange={(v) => setSite("brandLine1", v)} />
          <Field label="Назва бренду (рядок 2)" value={content.site.brandLine2} onChange={(v) => setSite("brandLine2", v)} />
          <Field label="Meta title" value={content.site.metaTitle} onChange={(v) => setSite("metaTitle", v)} />
          <Field label="Meta description" value={content.site.metaDescription} onChange={(v) => setSite("metaDescription", v)} textarea />
          <Field label="Текст у футері (ліворуч)" value={content.site.footerLeft} onChange={(v) => setSite("footerLeft", v)} />
          <Field label="Футер: підпис (праворуч)" value={content.site.footerCreditLabel} onChange={(v) => setSite("footerCreditLabel", v)} />
          <Field label="Футер: посилання підпису" value={content.site.footerCreditUrl} onChange={(v) => setSite("footerCreditUrl", v)} />

          <h2 className="h1-sm pt-6">Соцмережі</h2>
          {content.socials.map((s, i) => (
            <div key={i} className="grid grid-cols-[1fr_2fr_auto] gap-2 items-end">
              <Field
                label="Назва"
                value={s.label}
                onChange={(v) => set({ socials: content.socials.map((x, j) => (j === i ? { ...x, label: v } : x)) })}
              />
              <Field
                label="URL"
                value={s.url}
                onChange={(v) => set({ socials: content.socials.map((x, j) => (j === i ? { ...x, url: v } : x)) })}
              />
              <button
                className="admin-btn admin-btn--danger"
                onClick={() => set({ socials: content.socials.filter((_, j) => j !== i) })}
              >
                ✕
              </button>
            </div>
          ))}
          <button
            className="admin-btn"
            onClick={() => set({ socials: [...content.socials, { label: "Link", url: "https://" }] })}
          >
            + Додати посилання
          </button>
        </div>
      )}

      {tab === "intro" && (
        <div className="space-y-5">
          <p className="text-sm text-black/60">
            Екран-інтро на головній: назва категорії + фонова картка. Веде на сторінку роботи.
          </p>
          {content.intro.map((item, i) => (
            <div key={i} className="border border-black/15 p-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Field
                  label="Назва"
                  value={item.label}
                  onChange={(v) => set({ intro: content.intro.map((x, j) => (j === i ? { ...x, label: v } : x)) })}
                />
                <Field
                  label="Посилання"
                  value={item.href}
                  onChange={(v) => set({ intro: content.intro.map((x, j) => (j === i ? { ...x, href: v } : x)) })}
                />
              </div>
              <div className="flex items-center gap-3">
                {item.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image} alt="" className="h-16 w-12 object-cover" />
                )}
                <FileUpload
                  label="Завантажити фон"
                  accept="image/*"
                  onUploaded={(p) => set({ intro: content.intro.map((x, j) => (j === i ? { ...x, image: p } : x)) })}
                />
                <button
                  className="admin-btn admin-btn--danger"
                  onClick={() => set({ intro: content.intro.filter((_, j) => j !== i) })}
                >
                  Видалити
                </button>
              </div>
            </div>
          ))}
          <button
            className="admin-btn"
            onClick={() => set({ intro: [...content.intro, { label: "New", href: "/", image: "" }] })}
          >
            + Додати категорію
          </button>
        </div>
      )}

      {tab === "works" && (
        <div className="space-y-8">
          <button className="admin-btn" onClick={addWork}>
            + Додати роботу
          </button>
          {content.works.map((work, wi) => (
            <div key={wi} className="border border-black/15 p-5 space-y-4">
              <div className="flex items-start justify-between">
                <h3 className="h1-sm">
                  {work.topName} {work.bottomName}
                </h3>
                <button
                  className="admin-btn admin-btn--danger"
                  onClick={() => set({ works: content.works.filter((_, j) => j !== wi) })}
                >
                  Видалити роботу
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Slug (адреса /work/…)" value={work.slug} onChange={(v) => updateWork(wi, { slug: v })} />
                <label className="block">
                  <span className="admin-label">Тип</span>
                  <select
                    className="admin-input"
                    value={work.type}
                    onChange={(e) => updateWork(wi, { type: e.target.value as Work["type"] })}
                  >
                    <option value="photo">Фото</option>
                    <option value="video">Відео</option>
                  </select>
                </label>
                <Field label="Назва (верхня)" value={work.topName} onChange={(v) => updateWork(wi, { topName: v })} />
                <Field label="Назва (нижня)" value={work.bottomName} onChange={(v) => updateWork(wi, { bottomName: v })} />
              </div>
              <div className="flex items-center gap-4">
                {work.cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={work.cover} alt="" className="h-20 w-16 object-cover" />
                )}
                <FileUpload
                  label="Обкладинка"
                  accept="image/*"
                  onUploaded={(p) => updateWork(wi, { cover: p })}
                />
                {work.type === "video" && (
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-black/60">{work.videoSrc || "немає відео"}</span>
                    <FileUpload
                      label="Відео (mp4)"
                      accept="video/*"
                      onUploaded={(p) => updateWork(wi, { videoSrc: p })}
                    />
                  </div>
                )}
              </div>

              <div>
                <p className="admin-label">Матеріали ({work.items.length})</p>
                <div className="space-y-2">
                  {work.items.map((item, ii) => (
                    <div key={ii} className="flex items-center gap-3">
                      {item.poster ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.poster} alt="" className="h-12 w-9 object-cover" />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.src} alt="" className="h-12 w-9 object-cover" />
                      )}
                      <span className="text-xs flex-1 truncate">{item.src}</span>
                      <button
                        className="admin-btn"
                        onClick={() => {
                          if (ii === 0) return;
                          const items = [...work.items];
                          [items[ii - 1], items[ii]] = [items[ii], items[ii - 1]];
                          updateWork(wi, { items });
                        }}
                      >
                        ↑
                      </button>
                      <button
                        className="admin-btn"
                        onClick={() => {
                          if (ii === work.items.length - 1) return;
                          const items = [...work.items];
                          [items[ii + 1], items[ii]] = [items[ii], items[ii + 1]];
                          updateWork(wi, { items });
                        }}
                      >
                        ↓
                      </button>
                      <button
                        className="admin-btn admin-btn--danger"
                        onClick={() => updateWork(wi, { items: work.items.filter((_, j) => j !== ii) })}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 mt-3">
                  <FileUpload
                    label="+ Фото"
                    accept="image/*"
                    onUploaded={(p) => updateWork(wi, { items: [...work.items, { src: p, poster: null }] })}
                  />
                  <FileUpload
                    label="+ Відео"
                    accept="video/*"
                    onUploaded={(p) =>
                      updateWork(wi, { items: [...work.items, { src: p, poster: work.cover || null }] })
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "about" && (
        <div className="space-y-5">
          <Field label="Головний текст" value={content.about.heading} onChange={(v) => set({ about: { ...content.about, heading: v } })} textarea />
          <Field label="Місія / слоган" value={content.about.mission} onChange={(v) => set({ about: { ...content.about, mission: v } })} textarea />
          <div className="flex items-center gap-4">
            {content.about.portrait && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={content.about.portrait} alt="" className="h-24 w-20 object-cover" />
            )}
            <FileUpload
              label="Портрет"
              accept="image/*"
              onUploaded={(p) => set({ about: { ...content.about, portrait: p } })}
            />
          </div>
          <h2 className="h1-sm pt-4">Абзаци</h2>
          {content.about.paragraphs.map((p, i) => (
            <div key={i} className="flex gap-2 items-start">
              <div className="flex-1">
                <Field
                  label={`Абзац ${i + 1}`}
                  value={p}
                  textarea
                  onChange={(v) =>
                    set({ about: { ...content.about, paragraphs: content.about.paragraphs.map((x, j) => (j === i ? v : x)) } })
                  }
                />
              </div>
              <button
                className="admin-btn admin-btn--danger mt-6"
                onClick={() =>
                  set({ about: { ...content.about, paragraphs: content.about.paragraphs.filter((_, j) => j !== i) } })
                }
              >
                ✕
              </button>
            </div>
          ))}
          <button
            className="admin-btn"
            onClick={() => set({ about: { ...content.about, paragraphs: [...content.about.paragraphs, "Новий абзац"] } })}
          >
            + Додати абзац
          </button>
        </div>
      )}

      <div className="sticky bottom-4 mt-10 flex items-center gap-4 bg-paper border border-black p-4">
        <button className="admin-btn" onClick={save}>
          Зберегти зміни
        </button>
        {status && <span className="text-sm">{status}</span>}
      </div>
    </main>
  );
}