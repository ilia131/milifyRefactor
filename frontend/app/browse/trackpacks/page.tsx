"use client";

import Link from "next/link";
import { useState } from "react";
import { Collection, PageHeading } from "@/features/catalog/ui/catalog";
import { useAppSelector } from "@/redux/hook";
import { useGetMySubscriptionQuery, useGetSubscriptionPlansQuery, usePurchaseSubscriptionMutation, type SubscriptionPlan } from "@/redux/services/subscriptionApiSlice";
import { getApiError } from "@/utils/apiError";

export default function SubscriptionPage() {
  const authenticated = useAppSelector(state => state.auth.isAuthenticated);
  const plans = useGetSubscriptionPlansQuery();
  const membership = useGetMySubscriptionQuery(undefined, { skip: !authenticated });
  const [purchase, purchaseRequest] = usePurchaseSubscriptionMutation();
  const [notice, setNotice] = useState<{ text: string; failed: boolean }>();
  const [selected, setSelected] = useState<SubscriptionPlan>();
  const current = membership.data?.subscription;
  const price = (amount: string) => new Intl.NumberFormat("fa-IR").format(Number(amount));

  async function confirmPurchase() {
    if (!selected) return;
    setNotice(undefined);
    try {
      await purchase({ plan_id: selected.id }).unwrap();
      setSelected(undefined);
      setNotice({ text: "خرید اشتراک ثبت شد.", failed: false });
    } catch (error) {
      setNotice({ text: getApiError(error, "خرید اشتراک انجام نشد.", ["message", "detail"]), failed: true });
    }
  }

  return <div className="catalog-page">
    <section className="catalog-hero catalog-subscription"><div>
      <PageHeading title="اشتراک ویژهٔ میلیفای" description="پلن‌ها، قیمت و مدت اشتراک را مرور کن و وضعیت اشتراکت را ببین." />
      {membership.isLoading && <p className="mt-4" role="status">در حال دریافت وضعیت اشتراک…</p>}
      {membership.isError && <button className="catalog-secondary mt-4" onClick={membership.refetch}>دریافت دوباره وضعیت اشتراک</button>}
      {current?.is_active && <p className="catalog-vip">{current.plan.name} فعال است</p>}
    </div></section>
    <Collection title="پلن‌های اشتراک" pending={plans.isLoading} failed={plans.isError} empty={!plans.data?.length} retry={plans.refetch}>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {plans.data?.map(plan => <article key={plan.id} className="catalog-card catalog-subscription p-5">
          <h3 className="text-lg font-bold">{plan.name}</h3>
          <p className="catalog-plan-description">{plan.description}</p>
          <span className="catalog-price">{price(plan.price)} تومان</span>
          <p>{new Intl.NumberFormat("fa-IR").format(plan.duration_days)} روز</p>
          {authenticated ? <button className="catalog-primary mt-4" disabled={purchaseRequest.isLoading || current?.is_active || membership.isLoading || membership.isError}
            onClick={() => { setSelected(plan); setNotice(undefined); }}>انتخاب پلن</button>
            : <Link className="catalog-primary mt-4" href="/auth/login">ورود برای خرید</Link>}
        </article>)}
      </div>
    </Collection>
    {selected && <section className="catalog-card p-5" aria-label="تأیید خرید">
      <h2 className="font-bold">تأیید خرید {selected.name}</h2>
      <p>مبلغ {price(selected.price)} تومان از کیف پول کسر می‌شود.</p>
      <div className="catalog-actions">
        <button className="catalog-primary" type="button" disabled={purchaseRequest.isLoading} onClick={confirmPurchase}>تأیید خرید</button>
        <button className="catalog-secondary" type="button" disabled={purchaseRequest.isLoading} onClick={() => setSelected(undefined)}>انصراف</button>
      </div>
    </section>}
    {notice && <p className="catalog-state" role={notice.failed ? "alert" : "status"}>{notice.text}</p>}
  </div>;
}
