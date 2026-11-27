"use client";

import { useState, type FormEvent } from "react";
import { Disc3, Heart, Radio } from "lucide-react";
import { liveSessions, moods } from "./fixtures";

export function Live() {
  const [sessionId, setSessionId] = useState(liveSessions[0].id);
  const [joined, setJoined] = useState<string>();
  const [liked, setLiked] = useState(false);
  const [reaction, setReaction] = useState(0);
  const session = liveSessions.find(item => item.id === sessionId) ?? liveSessions[0];

  return <div className="preview-split">
    <section className="catalog-card preview-flow">
      <div className="preview-art" aria-hidden="true"><Radio size={64} /></div>
      <h2>{session.title}</h2><p>{session.artist} · {session.schedule}</p>
      <div className="catalog-actions">
        <button className="catalog-primary" type="button" onClick={() => setJoined(joined === sessionId ? undefined : sessionId)}>
          {joined === sessionId ? "خروج از اتاق نمونه" : "ورود به اتاق نمونه"}
        </button>
        <button className="catalog-secondary" type="button" aria-pressed={liked} onClick={() => setLiked(!liked)}><Heart size={17} /> پسندیدن</button>
      </div>
      {joined === sessionId && <div role="status" className="catalog-state">
        حضور در اتاق شبیه‌سازی شد. پخش زنده در دسترس نیست.
        <div><button type="button" onClick={() => setReaction(reaction + 1)}>ارسال واکنش نمونه ({reaction})</button></div>
      </div>}
    </section>
    <section className="catalog-card preview-flow">
      <h2>برنامهٔ نمونه</h2>
      {liveSessions.map(item => <button key={item.id} className="catalog-secondary" type="button"
        aria-pressed={sessionId === item.id} onClick={() => { setSessionId(item.id); setLiked(false); setReaction(0); }}>
        {item.title} · {item.schedule}
      </button>)}
    </section>
  </div>;
}

export function Moods() {
  const [filter, setFilter] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const genres = [...new Set(moods.map(item => item.genre))];
  return <>
    <div className="preview-controls"><label>سبک<select value={filter} onChange={event => setFilter(event.target.value)}>
      <option value="">همهٔ سبک‌ها</option>{genres.map(genre => <option key={genre}>{genre}</option>)}
    </select></label></div>
    <div className="preview-grid">{moods.filter(item => !filter || item.genre === filter).map(item => <article key={item.id} className="catalog-card preview-flow">
      <div className="preview-art" aria-hidden="true"><Disc3 size={40} /></div>
      <h2>{item.name}</h2><p>{item.description}</p><p>{item.genre} · {item.tracks} قطعهٔ نمونه</p>
      <button className="catalog-secondary" type="button" aria-pressed={saved.includes(item.id)} onClick={() =>
        setSaved(previous => previous.includes(item.id) ? previous.filter(id => id !== item.id) : [...previous, item.id])}>
        {saved.includes(item.id) ? "حذف از ذخیره‌های نمونه" : "ذخیرهٔ مجموعهٔ نمونه"}
      </button>
    </article>)}</div>
  </>;
}

export function Fanclub() {
  const [joined, setJoined] = useState(false);
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([{ id: 0, message: "منتظر کار بعدی هستیم." }]);
  function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!joined || !comment.trim()) return;
    setComments(previous => [...previous, { id: previous.length, message: comment.trim() }]);
    setComment("");
  }
  return <section className="catalog-card preview-flow">
    <h2>باشگاه هواداران گروه مدار</h2>
    <article className="catalog-state"><strong>یادداشت استودیو</strong><p>این هفته روی نسخهٔ آکوستیک مجموعه کار می‌کنیم.</p></article>
    <div className="catalog-actions">
      <button className="catalog-primary" type="button" aria-pressed={joined} onClick={() => setJoined(!joined)}>
        {joined ? "ترک باشگاه نمونه" : "عضویت آزمایشی"}
      </button>
      <button className="catalog-secondary" type="button" aria-pressed={liked} onClick={() => setLiked(!liked)}>
        <Heart size={17} /> {liked ? "پسندیده شد" : "پسندیدن"}
      </button>
    </div>
    <ul className="preview-list">{comments.map(item => <li key={item.id}>{item.message}</li>)}</ul>
    {joined && <form className="preview-flow" onSubmit={addComment}>
      <label>نظر نمونه<textarea maxLength={300} value={comment} onChange={event => setComment(event.target.value)} /></label>
      <button className="catalog-primary" type="submit" disabled={!comment.trim()}>ثبت نظر نمونه</button>
    </form>}
  </section>;
}
