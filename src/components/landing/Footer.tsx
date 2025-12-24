'use client';
import { Github, Twitter, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = {
  product: [
    { name: "Fitur", href: "#features" },
    { name: "Harga", href: "#pricing" },
    { name: "Changelog", href: "#" },
    { name: "Roadmap", href: "#" },
  ],
  company: [
    { name: "Tentang Kami", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Karir", href: "#" },
    { name: "Kontak", href: "#" },
  ],
  resources: [
    { name: "Pusat Bantuan", href: "#" },
    { name: "Dokumentasi", href: "#" },
    { name: "API", href: "#" },
    { name: "Status", href: "#" },
  ],
  legal: [
    { name: "Privasi", href: "#" },
    { name: "Ketentuan", href: "#" },
    { name: "Keamanan", href: "#" },
  ],
};

const socialLinks = [
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "GitHub", icon: Github, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-2"
          >
            <a href="#" className="flex items-center gap-2 mb-4">
              <div
                className="
                  flex h-8 w-8 items-center justify-center rounded-lg
                  bg-emerald-600 text-white
                  dark:bg-emerald-500 dark:text-neutral-950
                "
              >
                <span className="text-lg font-bold">F</span>
              </div>
              <span className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                FlowTask
              </span>
            </a>

            <p className="mb-6 max-w-xs text-sm text-neutral-600 dark:text-neutral-400">
              Cara paling simpel untuk mengatur tugas dan workflow untuk
              freelancer dan tim kecil.
            </p>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  className="
                    text-neutral-500 hover:text-neutral-900
                    dark:text-neutral-400 dark:hover:text-neutral-100
                    transition-colors
                  "
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Produk */}
          <FooterColumn title="Produk" links={footerLinks.product} delay={0.1} />

          {/* Perusahaan */}
          <FooterColumn
            title="Perusahaan"
            links={footerLinks.company}
            delay={0.2}
          />

          {/* Sumber Daya */}
          <FooterColumn
            title="Sumber Daya"
            links={footerLinks.resources}
            delay={0.3}
          />

          {/* Legal */}
          <FooterColumn title="Legal" links={footerLinks.legal} delay={0.4} />
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="
            mt-12 pt-8 flex flex-col sm:flex-row
            items-center justify-between gap-4
            border-t border-neutral-200
            dark:border-neutral-800
          "
        >
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            © {new Date().getFullYear()} FlowTask. Hak cipta dilindungi.
          </p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Dibuat dengan ♥ untuk pecinta produktivitas
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

/* Helper component */
function FooterColumn({
  title,
  links,
  delay,
}: {
  title: string;
  links: { name: string; href: string }[];
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <h3 className="mb-4 font-semibold text-neutral-900 dark:text-neutral-100">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="
                text-sm text-neutral-600 hover:text-neutral-900
                dark:text-neutral-400 dark:hover:text-neutral-100
                transition-colors
              "
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
