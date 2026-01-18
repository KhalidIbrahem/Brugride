export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <h2 className="text-4xl font-bold mb-8">Our Heritage in Bruges</h2>
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-4 opacity-90">
          <p>Founded in the heart of West Flanders, we provide more than just a ride. We offer an experience that respects the history of our city.</p>
          <p>Our fleet consists of high-end electric vehicles, ensuring your trip through the historic center is quiet and eco-friendly.</p>
        </div>
        <div className="bg-neutral-100 dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800">
          <h3 className="text-xl font-bold text-amber-500">Why Us?</h3>
          <ul className="mt-4 space-y-2">
            <li>• Professional Multilingual Drivers</li>
            <li>• Fixed Pricing (No Surprises)</li>
            <li>• 24/7 Availability</li>
          </ul>
        </div>
      </div>
    </div>
  );
}