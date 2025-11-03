"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function HeroCarousel() {
  return (
    <Swiper
      spaceBetween={30}
      centeredSlides
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      modules={[Autoplay, Pagination]}
      className="hero-carousel"
    >
      {/* SLIDE 1 */}
      <SwiperSlide>
        <div className="flex items-center pt-6 sm:pt-0 flex-col-reverse sm:flex-row">
          {/* texto */}
          <div className="max-w-[394px] py-10 sm:py-15 lg:py-24.5 pl-4 sm:pl-7.5 lg:pl-12.5">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur px-3 py-1.5 rounded-lg mb-4">
              <span className="text-[#2D565B] font-semibold">ReUse</span>
              <span className="text-gray-700 text-sm">troca • compra • venda</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-semibold text-[#2D565B] leading-tight">
              Descubra novas possibilidades: troque, compre ou venda
            </h2>

            <p className="text-gray-700 mt-3 mb-5 leading-relaxed">
              Dê um novo propósito ao que você tem — compre, venda ou troque com segurança.
            </p>

            <div className="flex gap-3 mb-6">
            <Link
              href="/trocas"
                className="inline-flex items-center justify-center font-medium text-white text-sm rounded-md bg-[#2D565B] py-3 px-6 transition hover:bg-[#2D565B]"
              >
                Explorar trocas
            </Link>
            <Link
              href="/oferecer"
                className="inline-flex items-center justify-center font-medium text-[#2D565B] text-sm rounded-md border border-[#2D565B] py-3 px-6 transition hover:bg-[#f0fdf4]"
                >
                Oferecer produto
            </Link>
          </div>

          </div>

          {/* imagem */}
          <div>
            <Image src="/images/hero/hero-01.png" alt="Produto destaque" width={351} height={358} priority />
          </div>
        </div>
      </SwiperSlide>

      {/* SLIDE 2 */}
      <SwiperSlide>
        <div className="flex items-center pt-6 sm:pt-0 flex-col-reverse sm:flex-row">
          <div className="max-w-[394px] py-10 sm:py-15 lg:py-24.5 pl-4 sm:pl-7.5 lg:pl-12.5">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur px-3 py-1.5 rounded-lg mb-4">
              <span className="text-[#2D565B] font-semibold">ReUse</span>
              <span className="text-gray-700 text-sm">economia circular</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-semibold text-[#2D565B] leading-tight">
              Dê um novo destino ao que está parado
            </h2>

            <p className="text-gray-700 mt-3 mb-5 leading-relaxed">
              Publique um item e receba propostas de troca ou compra.
            </p>

            <div className="flex gap-3">
              <Link
                href="/categorias"
                className="inline-flex items-center justify-center font-medium text-white text-sm rounded-md bg-[#14AE5C] py-3 px-6 transition hover:bg-[#15803d]"
              >
                Ver categorias
              </Link>
              <Link
                href="/como-funciona"
                className="inline-flex items-center justify-center font-medium text-[#2D565B] text-sm rounded-md border border-[#14AE5C] py-3 px-6 transition hover:bg-[#f0fdf4]"
              >
                Como funciona
              </Link>
            </div>
          </div>

          <div>
            <Image src="/images/hero/hero-01.png" alt="Produto destaque" width={351} height={358} />
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
}
