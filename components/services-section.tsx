"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const services = [
  {
    title: "Wedding Photography",
    description: "Capturing your special day with artistic vision and emotional depth. Full-day coverage, engagement sessions, and beautifully crafted albums.",
    image: "/images/wedding.jpg",
    price: "Starting at $4,500",
  },
  {
    title: "Portrait Sessions",
    description: "Professional portraits that showcase your personality. Perfect for individuals, families, and corporate headshots.",
    image: "/images/hero-portrait.jpg",
    price: "Starting at $650",
  },
  {
    title: "Fashion & Editorial",
    description: "High-end fashion and editorial photography for brands, magazines, and creative projects. Full creative direction included.",
    image: "/images/fashion.jpg",
    price: "Starting at $2,500",
  },
  {
    title: "Lifestyle & Events",
    description: "Authentic, candid photography for special occasions, brand events, and lifestyle content creation.",
    image: "/images/lifestyle.jpg",
    price: "Starting at $1,200",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-accent mb-4">
            Services
          </p>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight max-w-2xl mx-auto text-balance">
            Tailored photography experiences for every occasion
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-accent/50 transition-all"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              </div>
              <div className="p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-serif text-2xl">{service.title}</h3>
                  <Link
                    href="/book"
                    className="shrink-0 w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                    aria-label={`Book ${service.title}`}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                <p className="text-sm text-accent font-medium tracking-wide">
                  {service.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
