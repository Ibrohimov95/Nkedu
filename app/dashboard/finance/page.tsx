'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import styles from './finance.module.css';

export default function FinancePage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>Moliya va Hisobot</h1>
                    <p className={styles.subtitle}>Joriy oy uchun moliyaviy holat (Yanvar 2026)</p>
                </div>
                <div className={styles.actions}>
                    <Button variant="outline">Xarajat Qo'shish</Button>
                    <Button variant="primary" leftIcon="+">To'lov Qabul Qilish</Button>
                </div>
            </header>

            {/* Stats Overview */}
            <div className={styles.statsGrid}>
                <Card>
                    <h3 className={styles.statLabel}>Jami Tushum</h3>
                    <p className={styles.statValue}>124,500,000 so'm</p>
                    <span className={styles.trendPositive}>+12% o'tgan oyga nisbatan</span>
                </Card>
                <Card>
                    <h3 className={styles.statLabel}>Kutilayotgan (Qarzdorlik)</h3>
                    <p className={`${styles.statValue} ${styles.danger}`}>12,800,000 so'm</p>
                    <span className={styles.subtext}>18 ta o'quvchi to'lamagan</span>
                </Card>
                <Card>
                    <h3 className={styles.statLabel}>O'qituvchilar Maoshi</h3>
                    <p className={styles.statValue}>68,200,000 so'm</p>
                    <span className={styles.subtext}>Hisoblandi</span>
                </Card>
            </div>

            <div className={styles.mainGrid}>
                {/* Teacher Salary Logic Visualization */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>O'qituvchilar Oylik Hisoboti</h2>
                    <Card className={styles.tableCard}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>O'qituvchi</th>
                                    <th>Guruh</th>
                                    <th>Bosqich</th>
                                    <th>Tushum</th>
                                    <th>Foiz (%)</th>
                                    <th>Oylik (Hisoblangan)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Shahnoza Karimova</td>
                                    <td>Ingliz-101</td>
                                    <td><span className={`${styles.badge} ${styles.new}`}>1-oy (Yangi)</span></td>
                                    <td>4,500,000</td>
                                    <td><strong>50%</strong></td>
                                    <td>2,250,000</td>
                                </tr>
                                <tr>
                                    <td>Shahnoza Karimova</td>
                                    <td>Ingliz-102</td>
                                    <td><span className={`${styles.badge} ${styles.old}`}>3-oy</span></td>
                                    <td>6,000,000</td>
                                    <td><strong>60%</strong></td>
                                    <td>3,600,000</td>
                                </tr>
                                <tr>
                                    <td>Alisher Rahimov</td>
                                    <td>Matem-201</td>
                                    <td><span className={`${styles.badge} ${styles.old}`}>5-oy</span></td>
                                    <td>5,200,000</td>
                                    <td><strong>60%</strong></td>
                                    <td>3,120,000</td>
                                </tr>
                            </tbody>
                        </table>
                    </Card>
                </div>

                {/* Debtors List */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Qarzdor O'quvchilar (Bloklanish Arafasida)</h2>
                    <Card className={styles.debtorsCard}>
                        <ul className={styles.debtorsList}>
                            <li className={styles.debtorItem}>
                                <div className={styles.debtorInfo}>
                                    <p className={styles.debtorName}>Azizov Bekzod</p>
                                    <p className={styles.debtorGroup}>Ingliz-101</p>
                                </div>
                                <div className={styles.debtorStatus}>
                                    <span className={styles.daysLate}>5 kun kechikdi</span>
                                    <Button variant="danger" size="sm">Bloklash</Button>
                                </div>
                            </li>
                            <li className={styles.debtorItem}>
                                <div className={styles.debtorInfo}>
                                    <p className={styles.debtorName}>Valiyeva Sabina</p>
                                    <p className={styles.debtorGroup}>Matem-201</p>
                                </div>
                                <div className={styles.debtorStatus}>
                                    <span className={styles.daysLate}>3 kun kechikdi</span>
                                    <Button variant="outline" size="sm">SMS Yuborish</Button>
                                </div>
                            </li>
                        </ul>
                    </Card>
                </div>
            </div>
        </div>
    );
}
