"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiBarChart2,
  FiCreditCard,
  FiDollarSign,
  FiHome,
  FiRepeat,
  FiSettings,
  FiShield,
  FiTool,
  FiUser,
} from "react-icons/fi";
import logoImage from "@/images/Logo1.png";
import { menuItems } from "@/lib/navigation";
import styles from "./sidebar.module.css";

const iconMap = {
  dashboard: FiHome,
  transactions: FiRepeat,
  accounts: FiUser,
  investments: FiBarChart2,
  "credit-cards": FiCreditCard,
  loans: FiDollarSign,
  services: FiTool,
  "my-privileges": FiShield,
  setting: FiSettings,
};

export default function Sidebar() {
  const pathname = usePathname();
  const currentPath =
    pathname && pathname !== "/" && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname || "/";

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <Image src={logoImage} alt="BankDash logo" className={styles.logoImage} priority />
      </div>

      <nav className={styles.menu}>
        {menuItems.map((item) => {
          const Icon = iconMap[item.key];
          const isActive =
            item.path === "/"
              ? currentPath === "/"
              : currentPath === item.path || currentPath.startsWith(`${item.path}/`);

          return (
            <Link
              key={item.key}
              href={item.path}
              className={`${styles.menuLink} ${isActive ? styles.active : ""}`}
            >
              <Icon size={18} />
              <span className={styles.menuLabel}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
