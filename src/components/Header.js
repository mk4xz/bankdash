"use client";

import Image from "next/image";
import { FiBell, FiSearch, FiSettings } from "react-icons/fi";
import { usePathname } from "next/navigation";
import avatarImage from "@/images/ava.png";
import { menuItems } from "@/lib/navigation";
import styles from "./header.module.css";

export default function Header() {
  const pathname = usePathname();
  const currentPath =
    pathname && pathname !== "/" && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname || "/";
  const currentSection = menuItems.find((item) => item.path === currentPath) ?? menuItems[0];

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{currentSection.headerTitle}</h1>

      <div className={styles.controls}>
        <label className={styles.searchField} aria-label="Search">
          <FiSearch size={18} className={styles.searchIcon} />
          <input type="text" placeholder="Search for something" />
        </label>

        <button type="button" className={styles.iconButton} aria-label="Settings">
          <FiSettings size={18} />
        </button>

        <button type="button" className={styles.iconButton} aria-label="Notifications">
          <FiBell size={18} />
        </button>

        <div className={styles.avatar} aria-label="Profile">
          <Image
            src={avatarImage}
            alt="Profile avatar"
            fill
            sizes="(max-width: 980px) 44px, 50px"
            className={styles.avatarImage}
          />
        </div>
      </div>
    </header>
  );
}
