"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Award, Camera, Heart, Users } from "lucide-react"

const stats = [
  { icon: Camera, value: "12+", label: "Years Experience" },
  { icon: Users, value: "500+", label: "Happy Clients" },
  { icon: Award, value: "25+", label: "Awards Won" },
  { icon: Heart, value: "1000+", label: "Sessions" },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/photographer.jpg"
                alt="Elena Voss - Professional Photographer"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-accent/30 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-accent mb-4">
              About Me
            </p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6">
              The story behind the lens
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I&apos;m Elena Voss, an award-winning photographer based in New York 
                with over 12 years of experience capturing life&apos;s most beautiful 
                moments. My journey began with a simple passion for storytelling 
                through imagery.
              </p>
              <p>
                Every photograph I take is a piece of art, carefully composed to 
                evoke emotion and preserve memories for generations. I believe in 
                creating authentic, timeless images that reflect the true essence 
                of my subjects.
              </p>
              <p>
                My work has been featured in Vogue, Harper&apos;s Bazaar, and Elle, 
                and I&apos;ve had the honor of working with clients from around the 
                world. Whether it&apos;s a intimate wedding or a high-fashion editorial, 
                I bring the same level of dedication and artistry to every project.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 pt-10 border-t border-border">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-6 h-6 mx-auto mb-2 text-accent" />
                  <p className="font-serif text-3xl text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground tracking-wide">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
