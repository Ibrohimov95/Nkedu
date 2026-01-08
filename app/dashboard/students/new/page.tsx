'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import styles from './new-student.module.css';

export default function NewStudentPage() {
    const [isLoading, setIsLoading] = useState(false);

    // Minimal state for demo; in real app use a full form library or robust state
    const [formData, setFormData] = useState({
        fullName: '',
        birthDate: '',
        address: '',
        passportSerial: '',
        parentName: '',
        parentPhone: '',
        course: '',
        group: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // TODO: Server Action to save student to DB
        console.log('Saving student:', formData);
        setTimeout(() => {
            setIsLoading(false);
            alert("O'quvchi muvaffaqiyatli qo'shildi!");
            // Reset form or redirect
        }, 1500);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Yangi O'quvchi Ro'yxatdan O'tkazish</h1>
                <p className={styles.subtitle}>Qabul bo'limi uchun maxsus oyna</p>
            </div>

            <form onSubmit={handleSubmit} className={styles.formGrid}>
                {/* Student Info */}
                <Card className={styles.sectionCard}>
                    <h3 className={styles.sectionTitle}>O'quvchi Ma'lumotlari</h3>
                    <div className={styles.grid}>
                        <Input
                            label="F.I.SH (To'liq)"
                            name="fullName"
                            placeholder="Abdullayev Sardor..."
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            fullWidth
                        />
                        <Input
                            label="Tug'ilgan sana"
                            name="birthDate"
                            type="date"
                            value={formData.birthDate}
                            onChange={handleChange}
                            required
                            fullWidth
                        />
                        <Input
                            label="Manzil"
                            name="address"
                            placeholder="Toshkent sh..."
                            value={formData.address}
                            onChange={handleChange}
                            fullWidth
                        />
                        <Input
                            label="Metrika / Pasport Seriya"
                            name="passportSerial"
                            placeholder="AA 1234567"
                            value={formData.passportSerial}
                            onChange={handleChange}
                            fullWidth
                        />
                    </div>
                </Card>

                {/* Parent Info */}
                <Card className={styles.sectionCard}>
                    <h3 className={styles.sectionTitle}>Ota-ona Ma'lumotlari</h3>
                    <div className={styles.grid}>
                        <Input
                            label="Ota-ona F.I.SH"
                            name="parentName"
                            placeholder="Abdullayev Karim..."
                            value={formData.parentName}
                            onChange={handleChange}
                            fullWidth
                        />
                        <Input
                            label="Telefon Raqam"
                            name="parentPhone"
                            placeholder="+998 90 123 45 67"
                            value={formData.parentPhone}
                            onChange={handleChange}
                            required
                            fullWidth
                        />
                    </div>
                </Card>

                {/* Course Info */}
                <Card className={styles.sectionCard}>
                    <h3 className={styles.sectionTitle}>Kurs va Guruh</h3>
                    <div className={styles.grid}>
                        {/* Note: Ideally these would be Select components populated from DB */}
                        <div className={styles.selectGroup}>
                            <label className={styles.label}>Kursni Tanlang</label>
                            <select
                                name="course"
                                className={styles.select}
                                onChange={handleChange}
                            >
                                <option value="">Tanlang...</option>
                                <option value="english">Ingliz Tili</option>
                                <option value="math">Matematika</option>
                                <option value="it">Dasturlash (IT)</option>
                            </select>
                        </div>

                        <div className={styles.selectGroup}>
                            <label className={styles.label}>Guruh</label>
                            <select
                                name="group"
                                className={styles.select}
                                onChange={handleChange}
                            >
                                <option value="">Tanlang...</option>
                                <option value="101">Guruh-101 (Elem)</option>
                                <option value="102">Guruh-102 (Pre-Int)</option>
                            </select>
                        </div>
                    </div>
                </Card>

                <div className={styles.actions}>
                    <Button type="button" variant="outline" size="lg">Bekor qilish</Button>
                    <Button type="submit" variant="primary" size="lg" isLoading={isLoading}>
                        Saqlash va Karta Ochish
                    </Button>
                </div>
            </form>
        </div>
    );
}
