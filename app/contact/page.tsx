// app/contact/page.tsx
export default function Contact() {
  return (
    <div className="mx-auto max-w-xl px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-4">Get in Touch</h2>
      <p className="text-center text-neutral-500 mb-12">Need a custom quote for a long trip? Message us.</p>
      
      <form className="space-y-4">
        <input 
          type="text" 
          placeholder="Your Name" 
          className="w-full p-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 border-none focus:ring-2 focus:ring-amber-500 outline-none"
        />
        <input 
          type="email" 
          placeholder="Email Address" 
          className="w-full p-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 border-none focus:ring-2 focus:ring-amber-500 outline-none"
        />
        <textarea 
          placeholder="Your Message" 
          rows={5}
          className="w-full p-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 border-none focus:ring-2 focus:ring-amber-500 outline-none"
        />
        <button className="w-full bg-neutral-900 dark:bg-white dark:text-black text-white font-bold py-4 rounded-xl hover:opacity-90 transition">
          Send Message
        </button>
      </form>
    </div>
  );
}