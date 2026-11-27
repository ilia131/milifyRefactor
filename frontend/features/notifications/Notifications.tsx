"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Check, Trash2 } from "lucide-react";
import { PageHeading } from "@/features/catalog/ui/catalog";
import {
  useGetNotificationsQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
  useDeleteNotificationMutation,
} from "@/redux/services/notificationsApi";

const dateFormat = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "medium",
  timeStyle: "short",
});

export function NotificationList({ compact = false, onNavigate }: {
  compact?: boolean;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const { data: notifications = [], isLoading, isError, refetch } = useGetNotificationsQuery();
  const [markRead] = useMarkNotificationReadMutation();
  const [markAllRead] = useMarkAllNotificationsReadMutation();
  const [remove] = useDeleteNotificationMutation();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "visible") void refetch();
    };
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "MILIFY_NOTIFICATION_RECEIVED") void refetch();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    navigator.serviceWorker?.addEventListener("message", handleMessage);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      navigator.serviceWorker?.removeEventListener("message", handleMessage);
    };
  }, [refetch]);

  async function perform(action: () => Promise<unknown>) {
    setFailed(false);
    setPending(true);
    try {
      await action();
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  if (isLoading) return <p role="status" className="catalog-state">در حال دریافت اعلان‌ها…</p>;
  if (isError) return <div className="catalog-state" role="alert">
    <p>دریافت اعلان‌ها ممکن نشد.</p>
    <button type="button" onClick={() => void refetch()}>تلاش دوباره</button>
  </div>;
  if (!notifications.length) return <p className="catalog-state">هنوز اعلانی نداری.</p>;

  const items = compact ? notifications.slice(0, 5) : notifications;
  return <div className="grid gap-3">
    {failed && <p role="alert" className="catalog-state">تغییر اعلان ذخیره نشد. دوباره تلاش کن.</p>}
    {notifications.some(item => !item.is_read) && <button type="button" disabled={pending}
      className="catalog-secondary justify-self-start"
      onClick={() => void perform(() => markAllRead().unwrap())}>علامت‌گذاری همه به‌عنوان خوانده‌شده</button>}
    <ul className="grid gap-2">
      {items.map(item => {
        const date = new Date(item.created_at);
        const target = item.url?.startsWith("/") && !item.url.startsWith("//") && !item.url.includes("\\")
          ? item.url : null;
        return <li key={item.id} className="min-w-0 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0 flex-1 break-words">
              {target ? <button type="button" disabled={pending} className="text-start font-semibold"
                onClick={() => void perform(async () => {
                  if (!item.is_read) await markRead(item.id).unwrap();
                  onNavigate?.();
                  router.push(target);
                })}>{item.title}</button> : <p className="font-semibold">{item.title}</p>}
              {!item.is_read && <span className="ms-2 text-xs text-green-400">خوانده‌نشده</span>}
            </div>
            <div className="flex shrink-0 gap-1">
              {!item.is_read && <button type="button" className="milify-icon" aria-label="علامت‌گذاری اعلان به‌عنوان خوانده‌شده"
                disabled={pending} onClick={() => void perform(() => markRead(item.id).unwrap())}><Check size={17} /></button>}
              {!compact && <button type="button" className="milify-icon" aria-label="حذف اعلان"
                disabled={pending} onClick={() => void perform(() => remove(item.id).unwrap())}><Trash2 size={17} /></button>}
            </div>
          </div>
          <p className="mt-1 break-words text-sm text-zinc-300">{item.message}</p>
          {!Number.isNaN(date.getTime()) && <time dateTime={date.toISOString()} className="mt-2 block text-xs text-zinc-400">
            {dateFormat.format(date)}
          </time>}
        </li>;
      })}
    </ul>
  </div>;
}

export function NotificationPopover() {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (disclosure.current) disclosure.current.open = false;
  }, [pathname]);
  return <details ref={disclosure} className="milify-notification-disclosure" onKeyDown={event => {
    if (event.key === "Escape" && disclosure.current?.open) {
      disclosure.current.open = false;
      disclosure.current.querySelector("summary")?.focus();
    }
  }}>
    <summary className="milify-icon" aria-label="اعلان‌ها"><Bell size={19} /></summary>
    <div className="milify-notification-panel">
      <h2 className="mb-3 font-semibold">اعلان‌های اخیر</h2>
      <NotificationList compact onNavigate={() => {
        if (disclosure.current) disclosure.current.open = false;
      }} />
      <Link className="catalog-secondary mt-3" href="/notifications">مشاهدهٔ همهٔ اعلان‌ها</Link>
    </div>
  </details>;
}

export function NotificationCenter() {
  return <main className="catalog-page">
    <PageHeading title="اعلان‌ها" />
    <NotificationList />
  </main>;
}
