import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import styles from './dashboard.module.css';

// Mock navigation items (will be dynamic based on role later)
const navItems = [
    { label: 'Bosh sahifa', href: '/dashboard', icon: '🏠' },
    { label: 'O\'quvchilar', href: '/dashboard/students', icon: '👨‍🎓' },
    { label: 'Guruhlar', href: '/dashboard/groups', icon: '👥' },
    { label: 'Moliya', href: '/dashboard/finance', icon: '💰' },
    { label: 'Sozlamalar', href: '/dashboard/settings', icon: '⚙️' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={styles.layout}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    <h2>Nkedu</h2>
                </div>

                <nav className={styles.nav}>
                    {navItems.map((item) => (
                        <Link key={item.href} href={item.href} className={styles.navItem}>
                            <span className={styles.navIcon}>{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className={styles.userProfile}>
                    <div className={styles.avatar}>A</div>
                    <div className={styles.userInfo}>
                        <p className={styles.userName}>Admin</p>
                        <p className={styles.userRole}>Direktor</p>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <header className={styles.header}>
                    <h2 className={styles.pageTitle}>Boshqaruv Paneli</h2>
                    <div className={styles.actions}>
                        <Button variant="outline" size="sm">Yordam</Button>
                        <Button variant="ghost" size="sm" className={styles.logoutBtn}>Chiqish</Button>
                    </div>
                </header>

                <div className={styles.content}>
                    {children}
                </div>
            </main>
        </div>
    );
}
