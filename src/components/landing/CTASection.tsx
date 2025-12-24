'use client'
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function CTASection() {
  return (
    <section className="py-20 lg:py-32 bg-neutral-50 dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative max-w-4xl mx-auto text-center"
        >
          {/* Background decoration */}
          <motion.div
            animate={{ rotate: [-1, 1, -1] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute inset-0 rounded-3xl -rotate-1 bg-emerald-500/5"
          />
          <motion.div
            animate={{ rotate: [1, -1, 1] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute inset-0 rounded-3xl rotate-1 bg-emerald-500/5"
          />

          <div
            className="
              relative rounded-3xl p-8 sm:p-12 lg:p-16
              bg-white border border-neutral-200
              dark:bg-neutral-900 dark:border-neutral-800
            "
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="
                inline-flex items-center gap-2 px-3 py-1 mb-6
                rounded-full text-sm font-medium
                bg-emerald-100 text-emerald-700
                dark:bg-emerald-900/30 dark:text-emerald-400
              "
            >
              <Sparkles className="h-4 w-4" />
              <span>Mulai gratis hari ini</span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-6"
            >
              Siap mengambil kendali atas tugasmu?
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mb-8"
            >
              Bergabunglah dengan ribuan profesional yang telah
              menyederhanakan workflow mereka dengan FlowTask.
              Tanpa kartu kredit, tanpa komitmen.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg" className="gap-2 text-base px-8">
                Mulai Gratis
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button size="lg" variant="outline" className="text-base">
                Hubungi Sales
              </Button>
            </motion.div>

            {/* Trust note */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-6 text-sm text-neutral-500 dark:text-neutral-400"
            >
              Gratis selamanya untuk individu • Tanpa kartu kredit
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
