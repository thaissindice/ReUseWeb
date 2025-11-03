import React from "react";
import HeroCarousel from "./HeroCarousel";
import HeroFeature from "./HeroFeature";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="overflow-hidden pb-10 lg:pb-12.5 xl:pb-15 pt-57.5 sm:pt-45 lg:pt-30 xl:pt-51.5 bg-[#EAF5EA]">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
        <div className="flex flex-wrap gap-5">
          {/* Banner principal com carrossel (mantemos) */}
          <div className="xl:max-w-[757px] w-full">
            <div className="relative z-1 rounded-[10px] bg-white overflow-hidden">
              {/* bg shapes opcional */}
              {/*
                <Image
                src="/images/hero/hero-bg.png"
                alt="hero bg shapes"
                className="absolute right-0 bottom-0 -z-1"
                width={534}
                height={520}
                />
              */}


              <HeroCarousel />

              {/* Título/CTA sobre o carrossel (discreto e clean) */}
              <div className="absolute left-6 bottom-6 sm:left-8 sm:bottom-8 bg-white/80 backdrop-blur px-4 py-3 rounded-lg">
                <h1 className="text-2xl sm:text-3xl font-semibold text-[#2D565B]">
                  ReUse — o ciclo recomeça aqui
                </h1>
                <p className="text-sm text-gray-700 mt-1">
                  Troque, compre ou venda — tudo em um só lugar, de forma prática e confiável.
                </p>
              </div>
            </div>
          </div>

          {/* Cards laterais – adaptados para TROCA (sem preço) */}
          <div className="xl:max-w-[393px] w-full">
            <div className="flex flex-col sm:flex-row xl:flex-col gap-5">
              {/* Card 1 */}
              <div className="w-full relative rounded-[10px] bg-white p-4 sm:p-7.5">
                <div className="flex items-center gap-14">
                  <div>
                    <h2 className="max-w-[220px] font-semibold text-dark text-xl mb-3">
                      Troque seu smartphone parado
                    </h2>

                    <div>
                      <p className="font-medium text-dark-4 text-custom-sm mb-3">
                        Sem dinheiro • Match de itens • Intermediação segura
                      </p>

                      <div className="flex gap-2">
                        <Link
                          href="/trocas"
                          className="bg-[#14AE5C] text-white text-sm px-4 py-2 rounded-md hover:bg-[#15803d] transition"
                        >
                          Explorar trocas
                        </Link>
                        <Link
                          href="/oferecer"
                          className="border border-[#14AE5C] text-[#166534] text-sm px-4 py-2 rounded-md hover:bg-[#f0fdf4] transition"
                        >
                          Oferecer produto
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Image
                      src="/images/hero/hero-02.png"
                      alt="Exemplo de smartphone"
                      width={123}
                      height={161}
                    />
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="w-full relative rounded-[10px] bg-white p-4 sm:p-7.5">
                <div className="flex items-center gap-14">
                  <div>
                    <h2 className="max-w-[220px] font-semibold text-dark text-xl mb-3">
                      Fones, livros, roupas e mais
                    </h2>

                    <div>
                      <p className="font-medium text-dark-4 text-custom-sm mb-3">
                        Publique o que você tem e encontre o que precisa
                      </p>

                      <div className="flex gap-2">
                        <Link
                          href="/categorias"
                          className="bg-[#14AE5C] text-white text-sm px-4 py-2 rounded-md hover:bg-[#2D565B] transition"
                        >
                          Ver categorias
                        </Link>
                        <Link
                          href="/como-funciona"
                          className="border border-[#14AE5C] text-[#2D565B] text-sm px-4 py-2 rounded-md hover:bg-[#f0fdf4] transition"
                        >
                          Como funciona
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Image
                      src="/images/hero/hero-01.png"
                      alt="Exemplo de fones"
                      width={123}
                      height={161}
                    />
                  </div>
                </div>
              </div>
              {/* Fim cards */}
            </div>
          </div>
        </div>
      </div>

      {/* Recursos/benefícios abaixo do hero (mantemos o componente) */}
      <HeroFeature />
    </section>
  );
};

export default Hero;
