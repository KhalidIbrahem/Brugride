// app/page.tsx
import Image from "next/image";

import ServiceCards from "./components/ServiceCards";

export default function Home() {
  const phoneNumber = "+32 478 08 56 73";
  const email = "info@brugride.be";
  return (
    <div className="flex flex-col">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[90vh] bg-white dark:bg-black flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-in fade-in slide-in-from-left-8 duration-1000">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Ride through the{" "}
              <span className="text-amber-500">heart of Bruges</span>
            </h1>
            <p className="mt-6 text-xl text-neutral-600 dark:text-neutral-400">
              Request a ride, hop in, and explore the Venice of the North.
              Reliable transport at the tap of a button.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              {/* REQUEST NOW: Opens Phone Dialer */}
              <a
                href={`tel:${phoneNumber}`}
                className="bg-black dark:bg-white dark:text-black text-white px-8 py-4 rounded-lg font-bold hover:opacity-80 transition text-center"
              >
                Request Now
              </a>

              {/* SCHEDULE LATER: Opens Email with Subject Line */}
              <a
                href={`mailto:${email}?subject=Taxi Reservation Request&body=Hello, I would like to schedule a taxi in Bruges...`}
                className="bg-neutral-100 dark:bg-neutral-800 px-8 py-4 rounded-lg font-bold hover:bg-neutral-200 dark:hover:bg-neutral-700 transition text-center"
              >
                Schedule for later
              </a>
            </div>
          </div>

          {/* Visual Decoration */}
          <div className="hidden md:block animate-in fade-in zoom-in duration-1000">
  <div className="relative aspect-square overflow-hidden rounded-3xl border border-neutral-200 dark:border-neutral-800">
    <Image 
      src="/Uber.png" 
      alt="Taxi Service in Bruges"
      fill
      className="object-cover"
      priority // Loads the hero image faster
    />
  </div>
</div>
        </div>
      </section>

      {/* SECTION 2: SERVICES with Motion */}
      <section className="py-24 bg-neutral-50 dark:bg-neutral-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-4xl font-bold">Focused on your needs</h2>
            <div className="h-1 w-20 bg-amber-500 mt-4 rounded-full" />
          </div>

          <ServiceCards />
        </div>
      </section>

      {/* SECTION 3: REASSURANCE (The "Safety first") */}
      <section className="py-24 border-y border-neutral-100 dark:border-neutral-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1">
            <div className="h-64 w-full bg-neutral-200 dark:bg-neutral-800 rounded-2xl" />
          </div>
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl font-bold">Your safety is our priority</h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              With every safety feature we add and every standard in the
              Community Guidelines we uphold, we’re committed to helping create
              a safe environment for our riders in Belgium.
            </p>
            <button className="border-b-2 border-black dark:border-white font-bold pb-1 hover:text-amber-500 hover:border-amber-500 transition">
              Learn about our standards
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: CALL TO ACTION */}
      <section className="py-32 bg-black text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready to explore Bruges?
          </h2>

          {/* WhatsApp Integration (Highly Recommended for Taxi Services) */}
          <a
            href="https://wa.me/+32478085673?text=I'm%20interested%20in%20booking%20a%20taxi"
            target="_blank"
            className="inline-block bg-amber-500 text-black px-12 py-5 rounded-full font-black text-lg hover:scale-105 transition-transform"
          >
            Get Started via WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
