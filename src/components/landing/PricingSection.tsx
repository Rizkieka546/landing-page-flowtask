'use client';
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Gratis",
    price: "Rp0",
    period: "selamanya",
    description: "Sempurna untuk penggunaan pribadi",
    features: [
      "Hingga 50 tugas",
      "Board Kanban dasar",
      "Akses mobile",
      "Dukungan email",
    ],
    cta: "Mulai Gratis",
    popular: false,
  },
  {
    name: "Pro",
    price: "Rp99rb",
    period: "/bulan",
    description: "Untuk power user",
    features: [
      "Tugas tak terbatas",
      "Workflow lanjutan",
      "Dukungan prioritas",
      "Analitik & laporan",
      "Label kustom",
      "Tampilan kalender",
    ],
    cta: "Coba Gratis",
    popular: true,
  },
  {
    name: "Tim",
    price: "Rp199rb",
    period: "/user/bulan",
    description: "Untuk tim kecil",
    features: [
      "Semua di Pro",
      "Kolaborasi tim",
      "Workspace bersama",
      "Kontrol admin",
      "Akses API",
      "Dukungan khusus",
    ],
    cta: "Hubungi Sales",
    popular: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-20 lg:py-32 bg-neutral-50 dark:bg-neutral-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-emerald-600 dark:text-emerald-400 font-medium text-sm mb-4">
            HARGA
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Harga simpel dan transparan
          </h2>

          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Mulai gratis, upgrade saat butuh lebih. Tanpa biaya tersembunyi,
            tanpa kejutan.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className={`
                relative rounded-2xl p-8
                bg-white border
                dark:bg-neutral-900
                ${
                  plan.popular
                    ? "border-emerald-600 dark:border-emerald-500 shadow-lg scale-105 z-10"
                    : "border-neutral-200 dark:border-neutral-800"
                }
              `}
            >
              {/* Popular badge */}
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-4 left-1/2 -translate-x-1/2"
                >
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-600 text-white dark:bg-emerald-500 dark:text-neutral-950">
                    Paling Populer
                  </span>
                </motion.div>
              )}

              {/* Header */}
              <div className="text-center mb-8">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  {plan.name}
                </h3>

                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-neutral-900 dark:text-neutral-100">
                    {plan.price}
                  </span>
                  <span className="text-neutral-500 dark:text-neutral-400">
                    {plan.period}
                  </span>
                </div>

                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                  {plan.description}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <Check className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                    <span className="text-sm text-neutral-700 dark:text-neutral-300">
                      {feature}
                    </span>
                  </motion.li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                className="w-full"
                variant={plan.popular ? "default" : "outline"}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
