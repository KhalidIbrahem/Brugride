'use-client'
export default function Hero() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      {/* Smooth entrance animation using standard Tailwind 4 classes */}
      <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <h1 className="text-5xl font-extrabold tracking-tighter md:text-8xl">
          Brug <span className="text-belgian-gold">Ride</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg opacity-80 md:text-xl">
          Luxury transport through the cobblestone streets of Belgium. Simple
          booking, fixed prices, 24/7 service.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="rounded-full bg-belgian-gold px-10 py-4 font-bold text-black hover:brightness-110 transition-all">
            Book a Ride
          </button>
          <button className="rounded-full border border-neutral-200 dark:border-neutral-800 px-10 py-4 font-medium hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all">
            Our Rates
          </button>
        </div>
      </div>
    </section>
  );
}
