"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useEffect, useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@/components/icons/ThemeIcons";
import styles from "./styles/SiteNavigation.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/#experience", label: "Experience" },
  { href: "/research", label: "Research" },
];

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getIsLight() {
  return document.documentElement.getAttribute("data-theme") !== "dark";
}

function getServerIsLight() {
  return true;
}

export default function SiteNavigation() {
  const pathname = usePathname();
  const hasPlainHeader = pathname === "/" || pathname.replace(/\/$/, "") === "/research";
  const isLight = useSyncExternalStore(
    subscribeToTheme,
    getIsLight,
    getServerIsLight,
  );

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      document.documentElement.setAttribute(
        "data-theme",
        savedTheme === "dark" ? "dark" : "light",
      );
    } catch {
      // Keep the default theme when browser storage is unavailable.
    }
  }, []);

  const handleToggle = () => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme") ?? "light";

    const nextTheme = currentTheme === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // The toggle still works when a browser blocks preference storage.
    }
  };

  return (
    <header className={`${styles.siteHeader} ${hasPlainHeader ? styles.plainHeader : ""}`}>
      <nav className={styles.siteNav} aria-label="Main navigation">
        <Link className={styles.siteName} href="/">
          <span className={styles.brandMark} aria-hidden="true">
            DL
          </span>
          <span className={styles.siteNameText}>Darwin Liao</span>
        </Link>

        <div className={styles.navLinks}>
          {links.map((link) => {
            const active =
              !link.href.includes("#") &&
              (link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href));

            return (
              <Link
                className={`${styles.navLink} ${
                  active ? styles.navLinkActive : ""
                }`}
                href={link.href}
                key={link.href}
                aria-current={active ? "page" : undefined}
              >
                {link.label}

                {active && !hasPlainHeader && (
                  <motion.span
                    className={styles.navMarker}
                    layoutId="active-navigation"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}

          <a
            className={styles.resumeLink}
            href="/Resume_Darwin.pdf"
          >
            Résumé
          </a>
          
          <button
            className={styles.themeToggle}
            onClick={handleToggle}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            type="button"
          >
            {isLight ? (
              <MoonIcon className={styles.themeIcon} />
            ) : (
              <SunIcon className={styles.themeIcon} />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
