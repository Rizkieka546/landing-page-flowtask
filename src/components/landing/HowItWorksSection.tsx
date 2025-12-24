'use client';
import { PlusCircle, FolderKanban, Trophy } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    icon: PlusCircle,
    title: "Buat",
    description:
      "Tambahkan tugas dalam hitungan detik. Cukup ketik dan tekan enter. Sesimpel itu.",
  },
  {
    number: "02",
    icon: FolderKanban,
    title: "Atur",
    description:
      "Drag and drop untuk prioritaskan. Kelompokkan tugas berdasarkan proyek atau status. Tetap terkendali.",
  },
  {
    number: "03",
    icon: Trophy,
    title: "Pantau & Rayakan",
    description:
      "Lihat progressmu bertumbuh. Selesaikan tugas dan rayakan pencapaianmu setiap hari.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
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
            CARA KERJA
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Tiga langkah menuju kejelasan
          </h2>

          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Memulai butuh kurang dari satu menit. Begini caranya.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line – desktop */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="
              hidden lg:block absolute top-24 left-1/2 -translate-x-1/2
              w-2/3 h-0.5 origin-left
              bg-neutral-200 dark:bg-neutral-800
            "
          />

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative text-center"
              >
                {/* Step number */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="
                    relative z-10 mx-auto mb-6
                    inline-flex items-center justify-center
                    w-16 h-16 rounded-full font-bold text-lg
                    bg-white border-2 border-emerald-600 text-emerald-600
                    dark:bg-neutral-900 dark:border-emerald-500 dark:text-emerald-400
                  "
                >
                  {step.number}
                </motion.div>

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="
                    mx-auto mb-5
                    inline-flex items-center justify-center
                    w-14 h-14 rounded-2xl
                    bg-emerald-100 text-emerald-600
                    dark:bg-emerald-900/30 dark:text-emerald-400
                  "
                >
                  <step.icon className="h-7 w-7" />
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="leading-relaxed max-w-xs mx-auto text-neutral-600 dark:text-neutral-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
