'use client';

import { ArrowRight, Play, CheckCircle2, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import ColumnTask from "@/components/hero-section/ColumnTask"
import TaskCard from "../hero-section/TaskCard";

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="
                inline-flex items-center gap-2 px-3 py-1 rounded-full
                bg-emerald-50 text-emerald-700
                dark:bg-emerald-900/30 dark:text-emerald-400
                text-sm font-medium mb-6
              "
            >
              <Zap className="h-4 w-4" />
              <span>Simpel. Cepat. Fokus.</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="
                text-4xl sm:text-5xl lg:text-6xl font-bold
                text-neutral-900 dark:text-neutral-100
                leading-tight mb-6
              "
            >
              Tetap Fokus{" "}
              <span className="text-emerald-600 dark:text-emerald-400">
                Selesaikan Tugasmu.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="
                text-lg sm:text-xl
                text-neutral-600 dark:text-neutral-400
                max-w-xl mx-auto lg:mx-0 mb-8
              "
            >
              Cara paling simpel untuk mengatur tugas dan workflow. Dibuat
              untuk freelancer dan tim kecil yang menghargai kejelasan
              dibanding kompleksitas.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button size="lg" className="gap-2 text-base">
                Mulai Gratis
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="gap-2 text-base"
              >
                <Play className="h-4 w-4" />
                Lihat Demo
              </Button>
            </motion.div>

            {/* Trust */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-6 justify-center lg:justify-start mt-10"
            >
              <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Gratis selamanya</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                <Users className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>10rb+ pengguna</span>
              </div>
            </motion.div>
          </div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full scale-75" />

            {/* App Preview */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="
                relative rounded-2xl overflow-hidden
                bg-white border border-neutral-200 shadow-2xl
                dark:bg-neutral-900 dark:border-neutral-800
              "
            >
              {/* Header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-800/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                </div>
                <div className="flex-1 text-center">
                  <span className="text-xs text-neutral-500 dark:text-neutral-400">
                    FlowTask — Workspace Saya
                  </span>
                </div>
              </div>

              {/* Kanban */}
              <div className="p-4 grid grid-cols-3 gap-3">
                <ColumnTask title="To Do" count={3}>
                  <TaskCard title="Desain homepage" tag="Desain" color="purple" />
                  <TaskCard title="Tulis konten" tag="Konten" color="blue" />
                  <TaskCard title="Review specs" tag="Dev" color="emerald" />
                </ColumnTask>

                <ColumnTask title="Dikerjakan" count={2} active>
                  <TaskCard title="Buat API" tag="Dev" color="emerald" progress={60} />
                  <TaskCard title="Riset user" tag="Riset" color="orange" progress={30} />
                </ColumnTask>

                <ColumnTask title="Selesai" count={4} active>
                  <TaskCard title="Setup repo" tag="Dev" color="emerald" done />
                  <TaskCard title="Warna brand" tag="Desain" color="purple" done />
                </ColumnTask>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
