import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Home() {
  const clientLogos = [
    { src: "/images/logos/pgkim.png", alt: "PGKiM" },
    { src: "/images/logos/hgsm.png", alt: "HGSM" },
    { src: "/images/logos/pwk.png", alt: "PWK" },
    { src: "/images/logos/pgkim.png", alt: "PGKiM" },
    { src: "/images/logos/hgsm.png", alt: "HGSM" },
    { src: "/images/logos/pwk.png", alt: "PWK" },
    { src: "/images/logos/tbs.png", alt: "TBS" },
  ];

  return (
    <div className="min-h-screen bg-white font-[family-name:var(--font-be-vietnam-pro)]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-visible bg-gradient-to-b from-[#6B7AD4] to-[#8B99E0] px-4 pb-8 pt-24">
        <div className="mx-auto max-w-6xl">
          {/* Text Content */}
          <div className="relative mx-auto max-w-5xl text-center">
            {/* ERP Badge */}
            <div className="absolute -left-16 top-0 hidden xl:block">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg">
                <Image src="/images/hero/erp.png" alt="ERP" width={28} height={28} className="object-contain" />
              </div>
            </div>

            {/* CRM Badge */}
            <div className="absolute -right-16 top-4 hidden xl:block">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg">
                <Image src="/images/hero/crm.png" alt="CRM" width={28} height={28} className="object-contain" />
              </div>
            </div>

            <h1 className="text-2xl font-semibold leading-tight text-white md:text-3xl lg:text-[38px]">
              ERP-Lösung für die Wohnungswirtschaft
              <br />
              Neue Technologien nutzen und
              <br />
              Vorhandenes sinnvoll ergänzen
            </h1>

            <p className="mt-3 text-sm text-white/90 md:text-base">
              Die umfassenden IT-Lösungen aus den Bereichen ERP, BI, BPM, CRM und Mobile Services
            </p>

            <button className="mt-4 rounded-full border-2 border-white bg-transparent px-6 py-2 text-sm font-medium text-white transition-all hover:bg-white hover:text-[#6B7AD4]">
              Mehr Erfahren
            </button>
          </div>

          {/* Mockup with Badges */}
          <div className="relative mt-6">
            {/* BPM Badge */}
            <div className="absolute left-[5%] top-4 hidden lg:block">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg">
                <Image src="/images/hero/bpm.png" alt="BPM" width={32} height={32} className="object-contain" />
              </div>
            </div>

            {/* BI Badge */}
            <div className="absolute right-[5%] top-12 hidden lg:block">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg">
                <Image src="/images/hero/bi.png" alt="BI" width={32} height={32} className="object-contain" />
              </div>
            </div>

            <div className="flex justify-center overflow-visible">
              <Image
                src="/images/hero/mockup.png"
                alt="Dashboard Mockup"
                width={1100}
                height={660}
                className="relative z-20 mb-[-120px] h-auto w-full max-w-5xl -translate-x-[12%]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative bg-white px-4 pb-16 pt-24">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-12 md:gap-20 lg:gap-32">
          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-light text-[#6B7AD4]">20</span>
            <span className="text-sm text-gray-500">
              Jahre auf dem
              <br />
              Markt
            </span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-light text-[#6B7AD4]">50</span>
            <span className="text-sm text-gray-500">
              qualifizierte
              <br />
              Fachkräfte
            </span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-light text-[#6B7AD4]">200</span>
            <span className="text-sm text-gray-500">
              durchgeführte
              <br />
              Projekte
            </span>
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="bg-[#F0F2FA] px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-center gap-10 md:gap-14">
            {clientLogos.map((logo, index) => (
              <div key={index} className="flex-shrink-0">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={100}
                  height={50}
                  className="h-10 w-auto object-contain opacity-50 grayscale"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page Content */}
      <main className="min-h-[20vh] bg-white" />
    </div>
  );
}
