'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import styles from './communication.module.css';

export default function CommunicationPage() {
    const [message, setMessage] = useState('');
    const [isSending, setIsSending] = useState(false);

    const handleSend = () => {
        setIsSending(true);
        // Mock sending process
        setTimeout(() => {
            setIsSending(false);
            alert('Xabarlar muvaffaqiyatli yuborildi!');
            setMessage('');
        }, 2000);
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>SMS Xabarnoma</h1>
                <p className={styles.subtitle}>Ota-onalar va o'quvchilarga xabar yuborish</p>
            </header>

            <div className={styles.grid}>
                {/* Quick Actions */}
                <div className={styles.leftColumn}>
                    <Card className={styles.card}>
                        <h3 className={styles.cardTitle}>Yangi Xabar Yozish</h3>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Kimga yuborilsin?</label>
                            <select className={styles.select}>
                                <option>Barcha Qarzdorlarga (18 kishi)</option>
                                <option>Barcha Ota-onalarga (1024 kishi)</option>
                                <option>Faqat O'qituvchilarga (42 kishi)</option>
                                <option>Ingliz tili guruhlariga</option>
                            </select>
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Xabar Matni</label>
                            <textarea
                                className={styles.textarea}
                                rows={6}
                                placeholder="Xabar matnini kiriting..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                            <p className={styles.charCount}>{message.length} belgi (1 SMS)</p>
                        </div>

                        <Button
                            variant="primary"
                            fullWidth
                            isLoading={isSending}
                            onClick={handleSend}
                            disabled={!message}
                        >
                            Yuborish
                        </Button>
                    </Card>
                </div>

                {/* Templates & History */}
                <div className={styles.rightColumn}>
                    <Card className={styles.card}>
                        <h3 className={styles.cardTitle}>Tayyor Shablonlar</h3>
                        <div className={styles.templates}>
                            <button className={styles.templateBtn} onClick={() => setMessage("Hurmatli ota-ona! Farzandingiz bugun darsga kelmadi. Iltimos, sababini ma'lum qiling.")}>
                                ❌ Darsga kelmaganlik
                            </button>
                            <button className={styles.templateBtn} onClick={() => setMessage("Hurmatli ota-ona! Sizdan ushbu oy uchun to'lovni 15-sanaga qadar amalga oshirishingizni so'raymiz.")}>
                                💸 To'lov eslatmasi
                            </button>
                            <button className={styles.templateBtn} onClick={() => setMessage("Bayram munosabati bilan ertaga, 8-mart kuni darslar bo'lmaydi.")}>
                                🎉 Bayram tabrigi
                            </button>
                        </div>
                    </Card>

                    <Card className={styles.card}>
                        <h3 className={styles.cardTitle}>So'nggi Xabarlar Tarixi</h3>
                        <ul className={styles.historyList}>
                            <li className={styles.historyItem}>
                                <div className={styles.historyHeader}>
                                    <span className={styles.recipient}>Qarzdorlarga</span>
                                    <span className={styles.date}>Bugun, 10:30</span>
                                </div>
                                <p className={styles.historyText}>To'lov muddati tugashiga 3 kun qoldi...</p>
                                <span className={`${styles.status} ${styles.success}`}>Yetkazildi (18/18)</span>
                            </li>
                            <li className={styles.historyItem}>
                                <div className={styles.historyHeader}>
                                    <span className={styles.recipient}>Guruh-101</span>
                                    <span className={styles.date}>Kecha, 16:45</span>
                                </div>
                                <p className={styles.historyText}>Ertaga ochiq dars bo'lib o'tadi...</p>
                                <span className={`${styles.status} ${styles.success}`}>Yetkazildi (12/12)</span>
                            </li>
                        </ul>
                    </Card>
                </div>
            </div>
        </div>
    );
}
