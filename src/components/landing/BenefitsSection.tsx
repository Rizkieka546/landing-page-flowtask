'use client';
import { Target, Zap, Heart } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: Target,
    title: "Lebih Fokus",
    description:
      "Interface yang bersih berarti lebih sedikit gangguan. Tahu persis apa yang harus dikerjakan dan tetap di zona.",
    stat: "2x",
    statLabel: "waktu fokus",
  },
  {
    icon: Zap,
    title: "Lebih Produktif",
    description:
      "Habiskan lebih sedikit waktu mengatur dan lebih banyak waktu mengerjakan. Pengguna kami menyelesaikan 40% lebih banyak tugas setiap minggu.",
    stat: "40%",
    statLabel: "lebih banyak tugas",
  },
  {
    icon: Heart,
    title: "Lebih Tenang",
    description:
      "Ketika tugasmu terorganisir, pikiranmu jernih. Merasa terkendali dan kurangi stres harian.",
    stat: "↓",
    statLabel: "lebih sedikit stres",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function BenefitsSection() {
  return (
    <section className="py-20 lg:py-32">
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
            MANFAAT
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Bekerja lebih baik, merasa lebih baik
          </h2>

          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            FlowTask bukan hanya tentang mengatur tugas. Ini tentang mengubah
            cara kamu bekerja.
          </p>
        </motion.div>

        {/* Benefits grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="
                relative overflow-hidden rounded-2xl p-8
                bg-white border border-neutral-200
                dark:bg-neutral-900 dark:border-neutral-800
                hover:shadow-lg transition-all duration-300
              "
            >
              {/* Subtle background glow */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0.05 }}
                whileHover={{ scale: 1, opacity: 0.12 }}
                className="
                  absolute -top-10 -right-10
                  w-40 h-40 rounded-full
                  bg-emerald-500
                "
              />

              <div className="relative">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="
                    inline-flex items-center justify-center
                    w-12 h-12 rounded-xl mb-6
                    bg-emerald-100 text-emerald-600
                    dark:bg-emerald-900/30 dark:text-emerald-400
                  "
                >
                  <benefit.icon className="h-6 w-6" />
                </motion.div>

                {/* Stat */}
                <div className="flex items-baseline gap-2 mb-4">
                  <motion.span
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      delay: 0.2,
                    }}
                    className="text-4xl font-bold text-emerald-600 dark:text-emerald-400"
                  >
                    {benefit.stat}
                  </motion.span>
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">
                    {benefit.statLabel}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
