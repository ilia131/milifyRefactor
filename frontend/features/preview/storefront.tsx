"use client";

import Link from "next/link";
import { ArrowDownUp, Package, ShoppingBag, ShoppingCart } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { money, products } from "./fixtures";
import { usePreviewSession } from "./session";

export function Merch() {
  const [term, setTerm] = useState("");
  const [category, setCategory] = useState("");
  const [sorted, setSorted] = useState(false);
  const matches = products.filter(product => (!category || product.category === category)
    && product.name.includes(term.trim()));
  if (sorted) matches.sort((a, b) => a.price - b.price);

  return <>
    <div className="preview-controls">
      <label>جست‌وجوی محصولات<input type="search" value={term} onChange={event => setTerm(event.target.value)} /></label>
      <label>دسته<select value={category} onChange={event => setCategory(event.target.value)}>
        <option value="">همه</option><option>پوشاک</option><option>چاپ</option>
      </select></label>
      <button className="catalog-secondary" type="button" aria-pressed={sorted} onClick={() => setSorted(!sorted)}>
        <ArrowDownUp size={16} /> مرتب‌سازی قیمت
      </button>
    </div>
    {matches.length ? <div className="preview-grid">{matches.map(product => <article className="catalog-card preview-flow" key={product.id}>
      <div className="preview-art" aria-hidden="true"><Package size={37} /></div>
      <h2>{product.name}</h2><p>{product.description}</p><strong>{money(product.price)}</strong>
      <Link className="catalog-secondary" href={`/preview/product?id=${product.id}`}>جزئیات</Link>
    </article>)}</div> : <p role="status" className="catalog-state">محصولی پیدا نشد.</p>}
  </>;
}

export function Product() {
  const params = useSearchParams();
  const { changeQuantity } = usePreviewSession();
  const product = products.find(item => item.id === params.get("id")) ?? products[0];
  const [choice, setChoice] = useState<{ id: string; variant: string }>();
  const [added, setAdded] = useState(false);
  const variant = choice?.id === product.id ? choice.variant : product.variants[0];

  return <div className="preview-split">
    <div className="preview-art" aria-hidden="true"><ShoppingBag size={64} /></div>
    <section className="catalog-card preview-flow">
      <h2>{product.name}</h2><p>{product.description}</p><strong>{money(product.price)}</strong>
      <label>اندازه<select value={variant} onChange={event => { setChoice({ id: product.id, variant: event.target.value }); setAdded(false); }}>
        {product.variants.map(size => <option key={size}>{size}</option>)}
      </select></label>
      <div className="catalog-actions">
        <button className="catalog-primary" type="button" onClick={() => { changeQuantity(product.id, variant, 1); setAdded(true); }}>افزودن به سبد نمونه</button>
        <Link className="catalog-secondary" href="/preview/cart">مشاهده سبد</Link>
      </div>
      {added && <p role="status">محصول به سبد این پیش‌نمایش اضافه شد.</p>}
    </section>
  </div>;
}

export function Cart({ checkout = false }: { checkout?: boolean }) {
  const { cart, order, changeQuantity, submitOrder } = usePreviewSession();
  const [failure, setFailure] = useState(false);
  const [declined, setDeclined] = useState(false);
  const lines = cart.flatMap(line => {
    const product = products.find(item => item.id === line.productId);
    return product ? [{ ...line, product }] : [];
  });
  const total = lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0);
  if (!lines.length) return <section className="catalog-state preview-flow">
    <p role="status">{checkout && order ? "سفارش آزمایشی ثبت شد. هیچ مبلغی کسر نشد." : "سبد نمونه خالی است."}</p>
    <Link className="catalog-secondary" href={checkout && order ? "/preview/orders" : "/preview/merch"}>
      {checkout && order ? "مشاهده سفارش آزمایشی" : "مرور فروشگاه"}
    </Link>
  </section>;

  return <div className="preview-split">
    <section className="catalog-card preview-flow">
      <h2>اقلام سبد</h2>
      {lines.map(line => <div className="preview-row" key={`${line.productId}-${line.variant}`}>
        <div><strong>{line.product.name}</strong><p>اندازه {line.variant} · {money(line.product.price)}</p></div>
        {checkout ? <span>{line.quantity} عدد</span> : <div className="preview-quantity">
          <button className="milify-icon" type="button" aria-label={`کم کردن ${line.product.name}`}
            onClick={() => changeQuantity(line.productId, line.variant, -1)}>−</button>
          <span aria-live="polite">{line.quantity}</span>
          <button className="milify-icon" type="button" aria-label={`اضافه کردن ${line.product.name}`} disabled={line.quantity >= 9}
            onClick={() => changeQuantity(line.productId, line.variant, 1)}>+</button>
        </div>}
      </div>)}
    </section>
    <section className="catalog-card preview-flow">
      <h2>جمع نمونه</h2><strong>{money(total)}</strong>
      {checkout ? <>
        <label className="preview-check"><input type="checkbox" checked={failure} onChange={event => setFailure(event.target.checked)} /> شبیه‌سازی خطای پرداخت</label>
        <button className="catalog-primary" type="button" onClick={() => {
          setDeclined(failure);
          if (!failure) submitOrder(total);
        }}>شبیه‌سازی پرداخت</button>
        {declined && <p role="alert">پرداخت نمونه رد شد. سبد محفوظ است.</p>}
      </> : <Link className="catalog-primary" href="/preview/checkout"><ShoppingCart size={17} /> ادامهٔ تسویهٔ آزمایشی</Link>}
    </section>
  </div>;
}

export function Orders() {
  const { order } = usePreviewSession();
  if (!order) return <div className="catalog-state preview-flow">
    <p>هنوز سفارش آزمایشی ثبت نشده است.</p><Link className="catalog-secondary" href="/preview/merch">شروع نمونهٔ خرید</Link>
  </div>;
  return <section className="catalog-card preview-flow">
    <h2>سفارش آزمایشی <bdi>{order.id}</bdi></h2>
    <div className="preview-row"><span>{order.items} کالا</span><strong>{money(order.total)}</strong></div>
    <ol className="preview-list"><li>سفارش نمونه ثبت شد</li><li>آماده‌سازی و ارسال در این پیش‌نمایش انجام نمی‌شود</li></ol>
  </section>;
}
