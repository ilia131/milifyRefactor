"use client";

import { useState, type FormEvent } from "react";
import { demoCode, devices, invoices, money, securityEvents } from "./fixtures";

export function Otp() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "verified" | "invalid">("idle");
  function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(code === demoCode ? "verified" : "invalid");
  }
  return <form className="catalog-card preview-flow preview-narrow" onSubmit={verify}>
    <h2>تأیید کد نمونه</h2>
    <p>کد پیش‌نمایش <bdi>{demoCode}</bdi> است. شماره تلفن دریافت نمی‌شود.</p>
    <label>کد پنج‌رقمی<input dir="ltr" inputMode="numeric" maxLength={5} value={code}
      onChange={event => { setCode(event.target.value.replace(/[^0-9]/g, "")); setStatus("idle"); }} /></label>
    <button className="catalog-primary" type="submit" disabled={code.length !== 5}>بررسی کد نمونه</button>
    {status === "verified" && <p role="status">کد نمونه تأیید شد. نشست واقعی ایجاد نشد.</p>}
    {status === "invalid" && <p role="alert">کد نمونه نادرست است.</p>}
  </form>;
}

export function Security() {
  const [search, setSearch] = useState("");
  const [focused, setFocused] = useState("");
  const items = securityEvents.filter(item => (item.action + item.device).toLowerCase().includes(search.trim().toLowerCase()));
  function filter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearch(focused);
  }
  return <section className="catalog-card preview-flow">
    <form className="preview-controls" onSubmit={filter}>
      <label>جست‌وجوی رویداد<input type="search" value={focused} onChange={event => setFocused(event.target.value)} /></label>
      <button className="catalog-primary" type="submit">اعمال فیلتر</button>
    </form>
    {items.length ? items.map(item => <article className="preview-row" key={item.id}>
      <div><strong>{item.action}</strong><p>{item.device}</p></div><time>{item.date}</time>
    </article>) : <p role="status" className="catalog-state">رویدادی با این عبارت وجود ندارد.</p>}
  </section>;
}

export function Devices() {
  const [connected, setConnected] = useState(devices);
  return <section className="catalog-card preview-flow">
    {connected.map(item => <article className="preview-row" key={item.id}>
      <div><strong>{item.name}</strong><p>{item.lastSeen}</p></div>
      {item.current ? <span>فعلی</span> : <button className="catalog-secondary" type="button"
        onClick={() => setConnected(previous => previous.filter(device => device.id !== item.id))}>خروج آزمایشی</button>}
    </article>)}
    {connected.length !== devices.length && <p role="status">دستگاه از فهرست نمونه حذف شد.</p>}
  </section>;
}

export function Quality() {
  const [quality, setQuality] = useState("standard");
  const [savedQuality, setSavedQuality] = useState("");
  return <section className="catalog-card preview-flow">
    <fieldset className="preview-flow">
      <legend>کیفیت ترجیحی در پیش‌نمایش</legend>
      {[["standard", "استاندارد"], ["high", "کیفیت بالا"], ["lossless", "بدون افت"]].map(([id, label]) =>
        <label className="preview-check" key={id}><input type="radio" name="quality" value={id} checked={quality === id}
          onChange={() => setQuality(id)} /> {label}</label>)}
    </fieldset>
    <button className="catalog-primary" type="button" onClick={() => setSavedQuality(quality)}>ذخیرهٔ انتخاب نمونه</button>
    {savedQuality && savedQuality === quality && <p role="status">انتخاب نمونه ذخیره شد و کیفیت پخش فعلی را تغییر نداد.</p>}
  </section>;
}

export function Preferences() {
  const [channels, setChannels] = useState({ music: true, events: false, news: false });
  const [saved, setSaved] = useState(false);
  const labels = { music: "انتشار قطعه‌های تازه", events: "رویدادهای زنده", news: "خبرهای میلیفای" };
  return <section className="catalog-card preview-flow">
    <fieldset className="preview-flow">
      <legend>اعلان‌های نمونه</legend>
      {(Object.keys(labels) as (keyof typeof labels)[]).map(key => <label key={key} className="preview-check">
        <input type="checkbox" checked={channels[key]} onChange={event => { setChannels({ ...channels, [key]: event.target.checked }); setSaved(false); }} /> {labels[key]}
      </label>)}
    </fieldset>
    <button className="catalog-primary" type="button" onClick={() => setSaved(true)}>ثبت نمونهٔ ترجیحات</button>
    {saved && <p role="status">ترجیحات در این پیش‌نمایش ثبت شدند.</p>}
  </section>;
}

export function Invoices() {
  const [selection, setSelection] = useState<string>();
  const invoice = invoices.find(item => item.id === selection);
  return <>
    <section className="catalog-card preview-flow">
      {invoices.map(item => <article className="preview-row" key={item.id}>
        <div><strong>{item.title}</strong><p>{item.date} · {item.status}</p></div>
        <button className="catalog-secondary" type="button" onClick={() => setSelection(item.id)}>جزئیات</button>
      </article>)}
    </section>
    {invoice && <section className="catalog-state preview-flow" aria-label="جزئیات فاکتور نمونه">
      <h2>{invoice.title}</h2><p>{invoice.status} · {money(invoice.amount)}</p><bdi>{invoice.id}</bdi>
      <button type="button" onClick={() => setSelection(undefined)}>بستن جزئیات</button>
    </section>}
  </>;
}
