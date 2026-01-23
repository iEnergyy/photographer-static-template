"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState } from "react"
import { X } from "lucide-react"

const portfolioImages = [
  { src: "/images/gallery-1.jpg", alt: "Portrait photography", category: "Portrait" },
  { src: "/images/wedding.jpg", alt: "Wedding photography", category: "Wedding" },
  { src: "/images/gallery-2.jpg", alt: "Maternity photography", category: "Maternity" },
  { src: "/images/fashion.jpg", alt: "Fashion photography", category: "Fashion" },
  { src: "/images/gallery-3.jpg", alt: "Couple photography", category: "Couples" },
  { src: "/images/gallery-4.jpg", alt: "Corporate photography", category: "Corporate" },
]

export function PortfolioSection() {
  const [selectedImage, setSelectedImage] = useState<typeof portfolioImages[0] | null>(null)

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-accent mb-4">
            Portfolio
          </p>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight max-w-2xl mx-auto text-balance">
            A glimpse into my work
          </h2>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {portfolioImages.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="break-inside-avoid group cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  width={600}
                  height={index % 2 === 0 ? 800 : 600}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-all duration-300 flex items-center justify-center">
                  <span className="text-background font-medium tracking-wide opacity-0 group-hover:opacity-100 transition-all duration-300 bg-background/10 backdrop-blur-sm px-4 py-2 rounded-full">
                    {image.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="absolute top-6 right-6 text-background hover:text-background/80 transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>
          <Image
            src={selectedImage.src || "/placeholder.svg"}
            alt={selectedImage.alt}
            width={1200}
            height={800}
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </motion.div>
      )}
    </section>
  )
}
