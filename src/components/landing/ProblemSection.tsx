'use client';
import { Layers, Target, Clock } from "lucide-react";
import { motion } from "framer-motion";

const problems = [
  {
    icon: Layers,
    title: "Tugas di mana-mana",
    description:
      "Catatan tersebar, banyak aplikasi, tab browser tak berujung. Tugasmu ada di mana-mana kecuali di tempat yang kamu butuhkan.",
  },
  {
    icon: Target,
    title: "Kehilangan fokus",
    description:
      "Terlalu banyak fitur, notifikasi, dan gangguan. Kamu menghabiskan lebih banyak waktu mengatur tools daripada bekerja.",
  },
  {
    icon: Clock,
    title: "Tidak ada prioritas jelas",
    description:
      "Ketika semua terlihat mendesak, tidak ada yang dikerjakan. Kamu sibuk, tapi tidak produktif.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function ProblemSection() {
  return (
    <section className="py-20 lg:py-32 bg-neutral-50 dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Terdengar familiar?
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Kamu tidak sendirian. Ini adalah masalah sehari-hari yang membunuh
            produktivitas.
          </p>
        </motion.div>

        {/* Problems grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 lg:gap-12"
        >
          {problems.map((problem) => (
            <motion.div
              key={problem.title}
              variants={itemVariants}
              className="
                text-center p-6 rounded-2xl
                bg-white border border-neutral-200
                dark:bg-neutral-900 dark:border-neutral-800
              "
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="
                  inline-flex items-center justify-center
                  w-14 h-14 rounded-2xl mb-6
                  bg-red-100 text-red-600
                  dark:bg-red-900/30 dark:text-red-400
                "
              >
                <problem.icon className="h-7 w-7" />
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                {problem.title}
              </h3>

              {/* Description */}
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
