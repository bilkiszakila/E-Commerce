"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronRight, ChevronLeft, BadgePercent } from "lucide-react";
import type { Product } from "@/app/data";
import type { Category } from "@/lib/supabase/data";
import { ProductCard } from "@/app/components";
import {
  getProducts,
  getCategories,
  getActiveBanner,
} from "@/services/productService";

export default function Home() {
  const [promoBanner, setPromoBanner] = useState("");
  const [displayProducts, setDisplayProducts] = useState<Product[]>([]);
  const [displayCategories, setDisplayCategories] = useState<Category[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    Promise.all([getProducts(), getCategories(), getActiveBanner()]).then(
      ([items, categoryItems, banner]) => {
        setDisplayProducts(items);
        setDisplayCategories(categoryItems);
        if (banner) setPromoBanner(banner);
        setLoadingProducts(false);
      },
    );
  }, []);

  return (
    <main>
      <section id="hero-promo" className="bg-white">
        {/* Hero Section Start*/}
        <section className="mx-auto max-w-[1180px] px-4 pt-4 md:px-5">
          <div className="relative">
            <Link
              href="/promo"
              className="block aspect-[1180/290] overflow-hidden rounded-xl bg-slate-950"
            >
              <img
                src={
                  promoBanner ||
                  "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&w=1180&h=290&q=90"
                }
                alt="Promo cetak"
                className="h-full w-full object-cover"
              />
            </Link>
            <button className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white shadow">
              <ChevronLeft size={18} />
            </button>
            <button className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white shadow">
              <ChevronRight size={18} />
            </button>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-4 py-6 md:px-5 md:py-8">
          <div className="mb-3.5 flex items-end justify-between md:mb-4">
            <h2 className="text-base font-black md:text-xl">Kategori Produk</h2>
            <Link
              href="/category"
              className="text-xs font-bold text-red-500 md:text-base"
            >
              Lihat semua
            </Link>
          </div>

          <div className="hide-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 md:mx-0 md:gap-3 md:px-0">
            {displayCategories.map((category) => (
              <Link
                href={`/category?name=${encodeURIComponent(category.name)}`}
                key={category.id}
                className="group flex w-[96px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-blue-100 bg-white p-1.5 transition hover:border-blue-300 md:w-[132px] md:p-2"
              >
                {category.thumbnailUrl ? (
                  <div className="aspect-square w-full overflow-hidden rounded-[8px] bg-slate-50">
                    <img
                      src={category.thumbnailUrl}
                      alt={category.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="aspect-square w-full rounded-[8px] bg-slate-100" />
                )}
                <b className="mt-1.5 line-clamp-2 text-center text-[11px] leading-tight text-slate-950 md:mt-2 md:text-xs">
                  {category.name}
                </b>
              </Link>
            ))}
          </div>
        </section>
        {/* Hero Section End */}
      </section>

      <section className="bg-brand-secondary p-4 space-y-2">
        {/* Card Produk Start */}
        <section className="mx-auto max-w-[1180px] p-2 rounded-lg md:p-5 md:rounded-2xl bg-brand-neutral">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <g clipPath="url(#clip0_149_2401)">
                  <path
                    d="M22.9771 8.50352L20.9085 6.43493C20.7416 6.27028 20.5191 6.17414 20.2848 6.16546C20.0505 6.15679 19.8215 6.2362 19.6429 6.38805C19.3671 6.62277 19.0132 6.74533 18.6514 6.73144C18.2895 6.71755 17.9461 6.56822 17.6891 6.31305C17.4341 6.05612 17.2848 5.71278 17.271 5.35103C17.2571 4.98928 17.3795 4.6355 17.6141 4.35977C17.766 4.18115 17.8454 3.95213 17.8367 3.71785C17.828 3.48357 17.7319 3.26104 17.5672 3.09415L15.4968 1.02321C15.3218 0.84857 15.0847 0.750488 14.8375 0.750488C14.5903 0.750488 14.3532 0.84857 14.1782 1.02321L10.8805 4.3204C10.677 4.52475 10.5234 4.77342 10.4319 5.04696C10.4141 5.09955 10.3844 5.14734 10.3452 5.1866C10.3059 5.22587 10.2581 5.25556 10.2055 5.27336C9.93188 5.36485 9.68317 5.51857 9.47897 5.72243L1.02272 14.1787C0.848082 14.3536 0.75 14.5908 0.75 14.838C0.75 15.0852 0.848082 15.3223 1.02272 15.4973L3.09366 17.5659C3.26055 17.7305 3.48308 17.8266 3.71736 17.8353C3.95164 17.844 4.18067 17.7646 4.35928 17.6127C4.63438 17.3761 4.98874 17.2522 5.35135 17.2658C5.71396 17.2794 6.05803 17.4296 6.31461 17.6862C6.5712 17.9427 6.72134 18.2868 6.73495 18.6494C6.74857 19.012 6.62465 19.3664 6.38803 19.6415C6.23618 19.8201 6.15677 20.0491 6.16545 20.2834C6.17412 20.5177 6.27026 20.7402 6.43491 20.9071L8.5035 22.9757C8.67847 23.1503 8.91559 23.2484 9.1628 23.2484C9.41001 23.2484 9.64712 23.1503 9.82209 22.9757L18.2783 14.5195C18.4821 14.3154 18.6359 14.0669 18.7274 13.7934C18.7451 13.7406 18.7748 13.6927 18.8142 13.6533C18.8536 13.6139 18.9015 13.5842 18.9543 13.5665C19.2277 13.475 19.4762 13.3215 19.6804 13.1179L22.9776 9.82024C23.1516 9.64528 23.2492 9.40854 23.2491 9.16178C23.249 8.91503 23.1512 8.67835 22.9771 8.50352ZM12.2723 7.11368C12.2026 7.18334 12.1199 7.2386 12.0289 7.2763C11.9379 7.314 11.8404 7.33341 11.7419 7.33341C11.6434 7.33341 11.5458 7.314 11.4548 7.2763C11.3638 7.2386 11.2811 7.18334 11.2115 7.11368L10.6719 6.57415C10.5347 6.43278 10.4586 6.2431 10.4601 6.04609C10.4616 5.84909 10.5405 5.66057 10.6799 5.52129C10.8192 5.38202 11.0078 5.30316 11.2048 5.30176C11.4018 5.30036 11.5914 5.37654 11.7327 5.51383L12.2723 6.0529C12.3419 6.12254 12.3972 6.20523 12.4349 6.29623C12.4726 6.38724 12.492 6.48478 12.492 6.58329C12.492 6.68179 12.4726 6.77933 12.4349 6.87034C12.3972 6.96134 12.3419 7.04403 12.2723 7.11368ZM14.3348 9.17618C14.1941 9.31672 14.0034 9.39567 13.8046 9.39567C13.6058 9.39567 13.4151 9.31672 13.2744 9.17618L12.7588 8.66055C12.6181 8.51988 12.5391 8.3291 12.5391 8.13016C12.5391 7.93123 12.6181 7.74044 12.7588 7.59977C12.8995 7.4591 13.0903 7.38007 13.2892 7.38007C13.4881 7.38007 13.6789 7.4591 13.8196 7.59977L14.3352 8.1154C14.4051 8.18504 14.4606 8.26779 14.4985 8.35891C14.5363 8.45002 14.5558 8.54772 14.5559 8.64639C14.5559 8.74506 14.5365 8.84278 14.4987 8.93393C14.4609 9.02508 14.4055 9.10788 14.3357 9.17758L14.3348 9.17618ZM16.3973 11.2387C16.3276 11.3083 16.2449 11.3636 16.1539 11.4013C16.0629 11.439 15.9654 11.4584 15.8669 11.4584C15.7684 11.4584 15.6708 11.439 15.5798 11.4013C15.4888 11.3636 15.4061 11.3083 15.3365 11.2387L14.8208 10.7231C14.6836 10.5817 14.6075 10.392 14.609 10.195C14.6105 9.99799 14.6894 9.80948 14.8288 9.6702C14.9681 9.53092 15.1567 9.45206 15.3537 9.45067C15.5507 9.44927 15.7403 9.52545 15.8816 9.66274L16.3973 10.1784C16.4673 10.2479 16.523 10.3306 16.5611 10.4217C16.5992 10.5128 16.6189 10.6105 16.6191 10.7092C16.6193 10.8079 16.6 10.9057 16.5624 10.997C16.5247 11.0883 16.4694 11.1712 16.3996 11.241L16.3973 11.2387ZM18.4799 13.3265C18.4103 13.3962 18.3276 13.4514 18.2366 13.4891C18.1456 13.5268 18.048 13.5462 17.9495 13.5462C17.851 13.5462 17.7535 13.5268 17.6625 13.4891C17.5715 13.4514 17.4888 13.3962 17.4191 13.3265L16.8829 12.7874C16.8118 12.718 16.7551 12.6351 16.7163 12.5436C16.6775 12.4521 16.6573 12.3538 16.6568 12.2544C16.6563 12.155 16.6756 12.0565 16.7136 11.9646C16.7515 11.8727 16.8073 11.7893 16.8778 11.7192C16.9482 11.649 17.0319 11.5936 17.124 11.5562C17.216 11.5187 17.3146 11.4999 17.414 11.5008C17.5134 11.5018 17.6117 11.5225 17.703 11.5617C17.7943 11.601 17.8769 11.658 17.946 11.7295L18.4827 12.2681C18.5524 12.3377 18.6076 12.4204 18.6452 12.5115C18.6829 12.6025 18.7023 12.7 18.7022 12.7985C18.7022 12.897 18.6827 12.9946 18.645 13.0856C18.6072 13.1766 18.5519 13.2592 18.4823 13.3288L18.4799 13.3265Z"
                    fill="#1842D2"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_149_2401">
                    <rect width="24" height="24" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <h2 className="text-lg font-semibold md:text-xl">
                Promo Akhir Tahun
              </h2>
              <div className="hidden items-center gap-1 md:flex">
                <span className="countdown-digit">02</span>
                <b>:</b>
                <span className="countdown-digit">14</span>
                <b>:</b>
                <span className="countdown-digit">39</span>
              </div>
            </div>
            <Link href="/promo" className="text-xs font-bold text-slate-500">
              Lihat semua
            </Link>
          </div>
          <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-4 lg:grid-cols-6">
            {loadingProducts ? (
              <p className="col-span-full py-6 text-xs text-slate-400">
                Memuat produk...
              </p>
            ) : displayProducts.length ? (
              displayProducts
                .slice(0, 4)
                .map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    className="min-w-[158px] w-fit sm:min-w-0"
                  />
                ))
            ) : (
              <p className="col-span-full py-6 text-xs text-slate-400">
                Belum ada produk.
              </p>
            )}
          </div>
        </section>

        <section className="bg-white p-2 rounded-lg md:p-5 md:rounded-2xl mx-auto max-w-295 md:px-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold md:text-xl">
              Rekomendasi Untuk Anda
            </h2>
            <Link href="/category" className="text-xs font-bold text-slate-500">
              Lihat semua
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2 pb-2 md:grid md:grid-cols-4 lg:grid-cols-6">
            {loadingProducts ? (
              <p className="col-span-full py-6 text-xs text-slate-400">
                Memuat rekomendasi...
              </p>
            ) : displayProducts.length ? (
              displayProducts
                .slice(4)
                .concat(displayProducts.slice(0, 4))
                .map((p) => (
                  <ProductCard
                    key={p.id + "-rec"}
                    product={p}
                    className="min-w-[158px] w-fit sm:min-w-0"
                  />
                ))
            ) : (
              <p className="col-span-full py-6 text-xs text-slate-400">
                Belum ada rekomendasi.
              </p>
            )}
          </div>
        </section>
        {/* Card Produk End */}
      </section>

      <section className="mx-auto max-w-[1180px] px-4 pt-8 md:px-5">
        <h2 className="mb-4 text-lg font-black md:text-xl">
          Promo & Penawaran
        </h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ["Flash Sale", "Diskon hingga 50%", "bg-red-500"],
            ["Gratis Ongkir", "Area Jabodetabek", "bg-slate-800"],
            ["Paket Hemat", "Buy 1 Get 1", "bg-blue-600"],
            ["Loyalty Member", "Poin tiap belanja", "bg-amber-500"],
          ].map(([title, sub, color]) => (
            <Link
              href="/promo"
              key={title}
              className={`${color} relative min-h-[110px] overflow-hidden rounded-xl p-5 text-white`}
            >
              <BadgePercent
                className="absolute right-3 top-3 opacity-30"
                size={44}
              />
              <b>{title}</b>
              <p className="mt-2 text-xs text-white/80">{sub}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
