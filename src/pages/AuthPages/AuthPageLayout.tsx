import React from "react";
import { Link } from "react-router";
import ThemeTogglerTwo from "../../components/common/ThemeTogglerTwo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative p-0 bg-[#F8F5F2] z-1 dark:bg-gray-900">
      <div className="relative flex flex-col justify-center w-full min-h-screen lg:flex-row dark:bg-gray-900">
        {children}

        <div className="relative items-center hidden w-full min-h-screen overflow-hidden lg:w-1/2 bg-[#000B29] lg:flex">
          {/* Fondo principal */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#000B29] via-[#07143a] to-[#000B29]"></div>

          {/* Imagen del carro */}
          <div className="absolute inset-x-0 bottom-0 z-0 flex justify-center">
            <img
              src="/images/automarket/carro.png"
              alt="Carro AutoMarket"
              className="w-full max-w-[950px] object-contain opacity-95"
            />
          </div>

          {/* Capa suave para mejorar lectura */}
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#000B29]/90 via-[#000B29]/45 to-[#000B29]/20"></div>

          {/* Acentos de color */}
          <div className="absolute w-80 h-80 rounded-full -top-24 -right-24 bg-[#D70026]/30 blur-3xl"></div>
          <div className="absolute w-80 h-80 rounded-full -bottom-24 -left-24 bg-[#EDB83D]/20 blur-3xl"></div>

          {/* Contenido */}
          <div className="relative z-10 flex flex-col items-center justify-center w-full px-12 text-center">
            <Link to="/" className="inline-flex items-center gap-4 mb-8">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#D70026] shadow-2xl">
                <span className="text-3xl">🚗</span>
              </div>

              <div className="text-left">
                <h2 className="text-4xl font-bold tracking-wide text-white">
                  AutoMarket
                </h2>
                <p className="text-sm font-semibold text-[#EDB83D]">
                  Mercado automotriz inteligente
                </p>
              </div>
            </Link>

            <h3 className="max-w-xl mb-5 text-4xl font-bold leading-tight text-white">
              Compra, vende y administra vehículos desde un solo lugar
            </h3>

            <p className="max-w-md text-base leading-7 text-[#F8F5F2]/90">
              Gestiona publicaciones, clientes, inventario y oportunidades
              comerciales con una plataforma diseñada para el mundo automotriz.
            </p>

            <div className="grid w-full max-w-md grid-cols-3 gap-4 mt-10">
              <div className="p-4 border rounded-2xl border-white/10 bg-white/10 backdrop-blur-md">
                <p className="text-2xl font-bold text-white">+120</p>
                <p className="text-xs text-[#F8F5F2]/80">Vehículos</p>
              </div>

              <div className="p-4 border rounded-2xl border-white/10 bg-white/10 backdrop-blur-md">
                <p className="text-2xl font-bold text-white">+80</p>
                <p className="text-xs text-[#F8F5F2]/80">Clientes</p>
              </div>

              <div className="p-4 border rounded-2xl border-white/10 bg-white/10 backdrop-blur-md">
                <p className="text-2xl font-bold text-white">24/7</p>
                <p className="text-xs text-[#F8F5F2]/80">Gestión</p>
              </div>
            </div>

            <div className="flex gap-3 mt-10">
              <span className="w-12 h-2 rounded-full bg-[#000B29] border border-white/30"></span>
              <span className="w-12 h-2 rounded-full bg-[#D70026]"></span>
              <span className="w-12 h-2 rounded-full bg-[#F8F5F2]"></span>
              <span className="w-12 h-2 rounded-full bg-[#EDB83D]"></span>
            </div>
          </div>
        </div>

        <div className="fixed z-50 hidden bottom-6 right-6 sm:block">
          <ThemeTogglerTwo />
        </div>
      </div>
    </div>
  );
}