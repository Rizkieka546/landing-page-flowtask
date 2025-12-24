'use client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "Apakah FlowTask benar-benar gratis?",
    answer:
      "Ya! Paket Gratis kami sepenuhnya gratis selamanya untuk penggunaan pribadi. Kamu bisa mengatur hingga 50 tugas, menggunakan board Kanban, dan mengakses FlowTask dari perangkat manapun. Tanpa kartu kredit.",
  },
  {
    question: "Bisakah saya menggunakan FlowTask dengan tim saya?",
    answer:
      "Tentu saja! Paket Tim kami dirancang untuk kolaborasi. Kamu bisa berbagi workspace, menetapkan tugas, dan bekerja bersama dengan mulus. Setiap anggota tim mendapat akun sendiri dengan akses penuh ke proyek bersama.",
  },
  {
    question: "Bagaimana FlowTask dibandingkan dengan task manager lain?",
    answer:
      "FlowTask dibangun untuk kesederhanaan. Sementara tools lain menumpuk ratusan fitur, kami fokus pada yang paling penting: membantumu tetap terorganisir dan produktif. Lebih sedikit kurva belajar, lebih banyak menyelesaikan pekerjaan.",
  },
  {
    question: "Bisakah saya mengimpor tugas dari aplikasi lain?",
    answer:
      "Ya! Kami mendukung impor dari tools populer seperti Trello, Asana, dan Notion. Cukup ekspor datamu dan gunakan wizard impor kami untuk membawa semuanya ke FlowTask dalam hitungan menit.",
  },
  {
    question: "Apakah data saya aman?",
    answer:
      "Keamanan adalah prioritas utama. Kami menggunakan enkripsi standar industri, backup reguler, dan tidak pernah menjual datamu. Tugas dan informasimu adalah milikmu sendiri.",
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export function FAQSection() {
  return (
    <section id="faq" className="py-20 lg:py-32">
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
            FAQ
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Pertanyaan yang sering diajukan
          </h2>

          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Punya pertanyaan? Kami punya jawabannya.
          </p>
        </motion.div>

        {/* FAQ list */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-3xl mx-auto"
        >
          <Accordion defaultValue="item-0">
            {faqs.map((faq, index) => {
              const value = `item-${index}`;

              return (
                <motion.div key={value} variants={itemVariants}>
                  <AccordionItem value={value}>
                    <div
                      className="
                        rounded-xl border border-neutral-200 px-6
                        dark:border-neutral-800
                        transition-colors
                      "
                    >
                      <AccordionTrigger
                        value={value}
                        className="py-5 text-left font-medium"
                      >
                        {faq.question}
                      </AccordionTrigger>

                      <AccordionContent value={value}>
                        <div className="pb-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {faq.answer}
                        </div>
                      </AccordionContent>
                    </div>
                  </AccordionItem>
                </motion.div>
              );
            })}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
