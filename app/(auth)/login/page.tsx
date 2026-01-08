'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import styles from './login.module.css';

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({ username: '', password: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Mock login logic
        setTimeout(() => {
            setIsLoading(false);
            router.push('/dashboard');
        }, 1500);
    };

    return (
        <div className={styles.container}>
            <Card glow className={styles.loginCard}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Nkedu Tizimi</h1>
                    <p className={styles.subtitle}>Kirish uchun ma'lumotlaringizni kiriting</p>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <Input
                        label="Foydalanuvchi nomi"
                        placeholder="admin"
                        value={formData.username}
                        onChange={e => setFormData({ ...formData, username: e.target.value })}
                        required
                        fullWidth
                    />
                    <Input
                        label="Parol"
                        type="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={e => setFormData({ ...formData, password: e.target.value })}
                        required
                        fullWidth
                    />

                    <Button type="submit" variant="primary" size="lg" isLoading={isLoading} className={styles.submitBtn}>
                        Tizimga kirish
                    </Button>
                </form>
            </Card>
        </div>
    );
}
