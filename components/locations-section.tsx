"use client"

import { motion } from "framer-motion"
import { MapPin } from "lucide-react"

const locations = [
  {
    city: "New York",
    country: "United States",
    description: "Home studio & primary location",
    available: true,
  },
  {
    city: "Los Angeles",
    country: "United States",
    description: "Available monthly",
    available: true,
  },
  {
    city: "Paris",
    country: "France",
    description: "Destination shoots by appointment",
    available: true,
  },
  {
    city: "London",
    country: "United Kingdom",
    description: "Destination shoots by appointment",
    available: true,
  },
  {
    city: "Miami",
    country: "United States",
    description: "Available quarterly",
    available: true,
  },
  {
    city: "Worldwide",
    country: "Destination",
    description: "Travel available upon request",
    available: true,
  },
]

export function LocationsSection() {
  return (
    <section id="locations" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-accent mb-4">
            Locations
          </p>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight max-w-2xl mx-auto text-balance">
            Where I work
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Based in New York with availability for destination shoots worldwide. 
            Let&apos;s create something beautiful wherever you are.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location, index) => (
            <motion.div
              key={location.city}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-xl border border-border bg-card hover:border-accent/50 hover:bg-card/80 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-1">{location.city}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{location.country}</p>
                  <p className="text-xs text-accent">{location.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
