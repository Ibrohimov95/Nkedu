import { Card } from '@/components/ui/Card';

export default function DashboardPage() {
    return (
        <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                <Card>
                    <h3 style={{ color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>Jami O'quvchilar</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>1,024</p>
                </Card>
                <Card>
                    <h3 style={{ color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>O'qituvchilar</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>42</p>
                </Card>
                <Card>
                    <h3 style={{ color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>Bi oylik tushum</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'hsl(var(--success))' }}>+124 mln</p>
                </Card>
                <Card>
                    <h3 style={{ color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>Qarzdorlar</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'hsl(var(--danger))' }}>18</p>
                </Card>
            </div>
        </div>
    );
}
