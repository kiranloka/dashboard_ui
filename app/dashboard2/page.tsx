import Image from "next/image";
import { ArrowRight, Star, Hexagon } from "lucide-react";

export default function BloomFiLanding() {
  return (
    <div className="min-h-screen bg-[var(--color-bloom-bg)] font-sans text-[var(--color-bloom-text-primary)] font-[family-name:var(--font-jakarta)] selection:bg-[var(--color-bloom-primary)] selection:text-white">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* 2. Navbar */}
        <nav className="rounded-full bg-[var(--color-bloom-surface)]/80 backdrop-blur-xl border border-[var(--color-bloom-border)] pl-6 pr-2 py-2 flex items-center justify-between sticky top-6 z-50 shadow-sm transition-all duration-300 hover:shadow-md">
          <div className="flex items-center gap-2.5">
            <Hexagon className="w-5 h-5 text-[var(--color-bloom-primary)] fill-current rotate-90" />
            <span className="font-bold text-xl tracking-tight text-[var(--color-bloom-primary)]">
              BloomFi
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10 text-[15px] font-medium text-[var(--color-bloom-text-muted)]">
            <a
              href="#"
              className="hover:text-[var(--color-bloom-primary)] transition-colors"
            >
              USD bloom
            </a>
            <a
              href="#"
              className="hover:text-[var(--color-bloom-primary)] transition-colors"
            >
              Business
            </a>
            <a
              href="#"
              className="hover:text-[var(--color-bloom-primary)] transition-colors"
            >
              Treasury
            </a>
            <a
              href="#"
              className="hover:text-[var(--color-bloom-primary)] transition-colors"
            >
              Developers
            </a>
            <a
              href="#"
              className="hover:text-[var(--color-bloom-primary)] transition-colors"
            >
              Join us
            </a>
          </div>

          <button className="bg-[var(--color-bloom-primary)] text-white px-7 py-3 rounded-full text-[15px] font-semibold hover:bg-[#1E1B33] transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-pointer active:scale-95">
            Launch BETA
          </button>
        </nav>

        {/* 3. Hero Section */}
        <section className="relative rounded-[40px] overflow-hidden min-h-[85vh] flex flex-col items-center justify-start text-center">
          {/* Background Image */}
          <div className="absolute inset-0 w-full h-full z-0">
            <Image
              src="/bloomfi/hero.png"
              alt="BloomFi Hero"
              width={1920}
              height={1080}
              className="object-cover object-center w-full h-full"
              priority
              quality={100}
            />
            {/* Gradient Overlay for text readability if needed */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#E9EAF2]/80 via-transparent to-transparent h-1/3"></div>
          </div>

          <div className="relative z-10 max-w-4xl px-4 flex flex-col items-center pt-12">
            <div className="mb-6 animate-fade-in-up">
              <Star className="w-8 h-8 text-[var(--color-bloom-primary)] fill-current opacity-100 drop-shadow-sm" />
            </div>
            <h1 className="font-[family-name:var(--font-outfit)] text-6xl md:text-[80px] font-medium leading-[0.9] tracking-tight mb-6 text-[var(--color-bloom-primary)] drop-shadow-sm animate-fade-in-up delay-100">
              Where Money Grows
            </h1>
            <p className="font-[family-name:var(--font-outfit)] text-[var(--color-bloom-primary)] text-xl md:text-2xl font-light mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200 antialiased">
              A programmable, utility-driven stable token designed for native
              value accrual and seamless integration into DeFi.
            </p>
            <button className="bg-[var(--color-bloom-primary)] text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-[#1E1B33] transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer animate-fade-in-up delay-300">
              Try it now
            </button>
          </div>
        </section>

        {/* 4. "What is USD Bloom?" Section */}
        <section className="space-y-20 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="space-y-8 max-w-xl">
              <h2 className="text-6xl md:text-[64px] font-bold text-[var(--color-bloom-primary)] tracking-tight leading-[1]">
                What is <br /> USD Bloom?
              </h2>
              <button className="border border-[var(--color-bloom-border)] text-[var(--color-bloom-primary)] px-8 py-3 rounded-full font-semibold hover:bg-[var(--color-bloom-surface)] hover:border-[var(--color-bloom-primary)] transition-all cursor-pointer">
                Explore now
              </button>
            </div>
            <div className="max-w-lg pt-4">
              <p className="text-[var(--color-bloom-text-muted)] text-xl leading-relaxed font-medium">
                USD Bloom is a yield-bearing stablecoin that helps your capital
                grow while staying pegged to the U.S. dollar. It redefines
                stability by putting your money to work securely.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: Light Gradient + Image */}
            <div className="group relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#E2E5F5] to-[#F0F2FA] p-10 min-h-[520px] flex flex-col justify-between hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 cursor-default border border-[var(--color-bloom-border)]/50">
              <div className="relative z-10 max-w-[90%] space-y-3">
                <h3 className="text-[32px] font-bold mb-4 text-[var(--color-bloom-primary)] leading-tight tracking-tight">
                  Capital that grows
                </h3>
                <p className="text-[var(--color-bloom-text-muted)] text-lg leading-relaxed font-medium">
                  Earn passive income as your stablecoins are deployed into
                  high-performing DeFi protocols.
                </p>
              </div>
              <div className="absolute right-[-40px] bottom-[-40px] w-[320px] h-[320px] transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-3">
                <Image
                  src="/bloomfi/feature-flower.png"
                  alt="Flower Feature"
                  width={300}
                  height={300}
                  className="object-contain w-full h-full drop-shadow-2xl opacity-90"
                />
              </div>
            </div>

            {/* Card 2: Dark Purple */}
            <div className="group rounded-[32px] bg-[var(--color-bloom-dark-card)] p-10 flex flex-col justify-between text-white hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 min-h-[380px] cursor-default relative overflow-hidden">
              <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-[var(--color-bloom-accent)] blur-[100px] opacity-30 pointer-events-none group-hover:opacity-40 transition-opacity"></div>
              <div className="space-y-4 relative z-10 mt-auto">
                <h3 className="text-[32px] font-bold leading-tight tracking-tight">
                  Always liquid, <br /> always stable
                </h3>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed relative z-10 mt-6 mb-2 font-medium">
                Stay fully dollar-pegged with instant access to your funds — no
                lockups or delays.
              </p>
            </div>

            {/* Card 3: Dark Purple */}
            <div className="group rounded-[32px] bg-[var(--color-bloom-dark-card)] p-10 flex flex-col justify-between text-white hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 min-h-[380px] cursor-default relative overflow-hidden">
              <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-[var(--color-bloom-secondary)] blur-[100px] opacity-30 pointer-events-none group-hover:opacity-40 transition-opacity"></div>
              <div className="space-y-4 relative z-10 mt-auto">
                <h3 className="text-[32px] font-bold leading-tight tracking-tight">
                  100% <br /> hands-free
                </h3>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed relative z-10 mt-6 mb-2 font-medium">
                No need to manage strategies manually. USD Bloom works in the
                background for you.
              </p>
            </div>
          </div>

          {/* Partners Logos */}
          <div className="flex flex-wrap justify-between items-center gap-10 pt-16 px-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-bold tracking-widest text-[#2E2A47] uppercase font-serif">
              Fundamental Labs
            </span>
            <span className="text-2xl font-bold tracking-widest text-[#2E2A47] uppercase">
              KuCoin
            </span>
            <span className="text-2xl font-bold tracking-widest text-[#2E2A47] uppercase font-mono">
              NGC
            </span>
            <span className="text-2xl font-bold tracking-widest text-[#2E2A47] uppercase">
              MxGen
            </span>
            <span className="text-2xl font-bold tracking-widest text-[#2E2A47] uppercase font-serif">
              DEXTools
            </span>
          </div>
        </section>

        {/* 5. Use Cases Section */}
        <section className="pb-16">
          <div className="flex flex-col lg:flex-row gap-24">
            <div className="lg:w-1/3 space-y-10 pt-16">
              <div className="inline-block w-full">
                <span className="text-sm font-bold text-[var(--color-bloom-text-muted)] uppercase tracking-widest mb-4 block">
                  USD Bloom in Action
                </span>
                <div className="h-px w-full bg-[var(--color-bloom-border)]"></div>
              </div>
              <h2 className="text-6xl md:text-[64px] font-bold text-[var(--color-bloom-primary)] tracking-tight leading-[1]">
                Use cases
              </h2>
              <p className="text-[var(--color-bloom-text-muted)] text-xl leading-relaxed max-w-sm font-medium">
                USD Bloom offers a variety of use cases for developers,
                businesses, and treasuries seeking secure and profitable
                stablecoin integrations.
              </p>
            </div>

            <div className="lg:w-2/3">
              {/* Business Card */}
              <div className="group relative rounded-[40px] bg-white overflow-hidden shadow-sm border border-[var(--color-bloom-border)] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 h-[700px] flex flex-col">
                <div className="relative z-20 p-16 max-w-xl space-y-8">
                  <h3 className="text-5xl font-bold text-[var(--color-bloom-primary)] tracking-tight">
                    Business
                  </h3>
                  <p className="text-[var(--color-bloom-text-muted)] text-xl leading-relaxed font-medium">
                    Boost user engagement by offering USD Bloom, a secure
                    fiat-backed stablecoin with high yields, allowing your
                    customers to earn effortlessly on your platform.
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-[var(--color-bloom-primary)] font-bold text-lg hover:gap-4 transition-all group-hover:translate-x-1"
                  >
                    Learn more <ArrowRight className="w-5 h-5 ml-1" />
                  </a>
                </div>

                <div className="absolute inset-x-0 bottom-0 top-0 z-10 w-full h-full">
                  <Image
                    src="/bloomfi/business-bank.png"
                    alt="Business Use Case"
                    fill
                    className="object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Gradient Overlay for better text readability */}
                  <div className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-white via-white/80 to-transparent z-20 pointer-events-none"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-24 pb-16 flex flex-col md:flex-row justify-between items-center text-[var(--color-bloom-text-muted)] text-sm border-t border-[var(--color-bloom-border)]">
          <div className="flex items-center gap-3 mb-4 md:mb-0 opacity-80 hover:opacity-100 transition-opacity">
            <Hexagon className="w-6 h-6 text-[var(--color-bloom-primary)] fill-current rotate-90" />
            <span className="font-bold text-xl text-[var(--color-bloom-primary)]">
              BloomFi
            </span>
          </div>
          <div className="flex gap-10 font-bold text-base">
            <a
              href="#"
              className="hover:text-[var(--color-bloom-primary)] transition-colors"
            >
              Terms
            </a>
            <a
              href="#"
              className="hover:text-[var(--color-bloom-primary)] transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="hover:text-[var(--color-bloom-primary)] transition-colors"
            >
              Twitter
            </a>
            <a
              href="#"
              className="hover:text-[var(--color-bloom-primary)] transition-colors"
            >
              Discord
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
