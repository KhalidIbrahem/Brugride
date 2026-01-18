"use client";

import { motion } from "framer-motion";

const services = [
  { 
    title: 'Airport Transfers', 
    desc: 'Fixed rates to Brussels and Ostend airports.',
    icon: '✈️'
  },
  { 
    title: 'City Tours', 
    desc: 'Explore the historic canals and belfry of Bruges.',
    icon: '🏰' 
  },
  { 
    title: 'Business VIP', 
    desc: 'Discreet and professional executive transport.',
    icon: '💼' 
  }
];

export default function ServiceCards() {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      {services.map((service, i) => (
        <motion.div
          key={i}
          // Entrance Animation
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2, duration: 0.5 }}
          
          // Hover Animation
          whileHover={{ 
            y: -10, 
            transition: { duration: 0.2 } 
          }}
          className="group p-8 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 hover:border-amber-500/50 shadow-sm hover:shadow-xl transition-colors cursor-pointer"
        >
          <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
            <span className="text-xl group-hover:scale-110 transition-transform">{service.icon}</span>
          </div>
          <h3 className="text-xl font-bold mb-3">{service.title}</h3>
          <p className="text-neutral-500 dark:text-neutral-400">
            {service.desc}
          </p>
        </motion.div>
      ))}
    </div>
  );
}