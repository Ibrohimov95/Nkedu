'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';
import styles from './groups.module.css';

// Mock data based on Excel structure
const mockGroups = [
    { id: '101', name: 'Ingliz tili - Elementary', teacher: 'Shahnoza Karimova', schedule: 'Dush-Chor-Juma 14:00', count: 12, status: 'Active' },
    { id: '102', name: 'Matematika - 5-sinf', teacher: 'Alisher Rahimov', schedule: 'Sesh-Pay-Shan 10:00', count: 18, status: 'Active' },
    { id: '103', name: 'Kompyuter Savodxonligi', teacher: 'Jamshid Tursunov', schedule: 'Har kuni 16:00', count: 8, status: 'New' },
];

export default function GroupsPage() {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Guruhlar</h1>
                    <p className={styles.subtitle}>Barcha faol guruhlar ro'yxati</p>
                </div>
                <Link href="/dashboard/groups/new">
                    <Button variant="primary" leftIcon="+">Yangi Guruh</Button>
                </Link>
            </div>

            <div className={styles.grid}>
                {mockGroups.map((group) => (
                    <Card key={group.id} className={styles.groupCard} glow={group.status === 'Active'}>
                        <div className={styles.cardHeader}>
                            <span className={`${styles.badge} ${styles[group.status.toLowerCase()]}`}>
                                {group.status === 'Active' ? 'Faol' : 'Yangi'}
                            </span>
                            <span className={styles.groupId}>#{group.id}</span>
                        </div>

                        <h3 className={styles.groupName}>{group.name}</h3>

                        <div className={styles.details}>
                            <div className={styles.detailRow}>
                                <span className={styles.icon}>👨‍🏫</span>
                                <span>{group.teacher}</span>
                            </div>
                            <div className={styles.detailRow}>
                                <span className={styles.icon}>🕒</span>
                                <span>{group.schedule}</span>
                            </div>
                            <div className={styles.detailRow}>
                                <span className={styles.icon}>🎓</span>
                                <span>{group.count} O'quvchi</span>
                            </div>
                        </div>

                        <div className={styles.cardActions}>
                            <Button variant="outline" size="sm" style={{ width: '100%' }}>
                                Batafsil
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
