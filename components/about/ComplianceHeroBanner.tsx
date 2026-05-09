export default function ComplianceHeroBanner() {
  return (
    <section className="relative h-[280px] sm:h-[380px] md:h-[480px] lg:h-[520px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/compliance.webp')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
      <div className="absolute bottom-8 left-6 sm:bottom-10 sm:left-8 md:left-16 flex items-center gap-4">
        <div className="w-1 h-10 sm:h-14 bg-[#6abf4b] rounded-full" />
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tight">
          Compliance & Certification
        </h1>
      </div>
    </section>
  );
}