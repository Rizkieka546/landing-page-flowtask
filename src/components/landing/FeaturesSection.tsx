'use client';
import { CheckSquare, LayoutGrid, TrendingUp, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: CheckSquare,
    title: "Manajemen Tugas Simpel",
    description:
      "Buat, atur, dan selesaikan tugas dalam hitungan detik. Tanpa kurva belajar, tanpa kerumitan.",
  },
  {
    icon: LayoutGrid,
    title: "Workflow Gaya Kanban",
    description:
      "Visualisasikan pekerjaanmu dengan board yang intuitif. Drag and drop untuk memindahkan tugas.",
  },
  {
    icon: TrendingUp,
    title: "Pantau Progress",
    description:
      "Lihat progressmu sekilas. Rayakan pencapaian dan identifikasi hambatan sebelum memperlambatmu.",
  },
  {
    icon: Sparkles,
    title: "Bersih & Bebas Gangguan",
    description:
      "Interface yang fokus membantumu berkonsentrasi pada yang penting. Tanpa kekacauan, hanya kejelasan.",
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

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-32">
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
            FITUR
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Semua yang kamu butuhkan, tidak lebih
          </h2>

          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Kami menghilangkan kerumitan agar kamu bisa fokus menyelesaikan
            pekerjaan.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="
                group rounded-2xl p-6
                bg-white border border-neutral-200
                dark:bg-neutral-900 dark:border-neutral-800
                hover:shadow-lg transition-all duration-300
              "
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="
                  inline-flex items-center justify-center
                  w-12 h-12 rounded-xl mb-5
                  bg-emerald-100 text-emerald-600
                  dark:bg-emerald-900/30 dark:text-emerald-400
                  group-hover:bg-emerald-600 group-hover:text-white
                  dark:group-hover:bg-emerald-500 dark:group-hover:text-neutral-950
                  transition-colors
                "
              >
                <feature.icon className="h-6 w-6" />
              </motion.div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
