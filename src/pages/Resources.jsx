import React from 'react';

const Resources = () => {
    return (
        <div>
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h1>Recursos y Estadísticas (2024-2025)</h1>
                <p>Datos actualizados que respaldan tu estrategia digital.</p>
            </div>

            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Estadísticas Clave</h2>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <StatItem
                        stat="86%"
                        text="de los consumidores consulta Google Maps antes de elegir un restaurante (2025)."
                    />
                    <StatItem
                        stat="73%"
                        text="de los clientes busca exclusivamente online antes de decidir."
                    />
                    <StatItem
                        stat="94%"
                        text="más de visitas reciben las publicaciones con contenido visual en redes."
                    />
                    <StatItem
                        stat="300%"
                        text="aumento de productividad en comunicación al usar herramientas de IA."
                    />
                </ul>
            </div>

            <div className="glass-card">
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Herramientas Recomendadas</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    <ToolLink name="Google Business Profile" desc="Gestión de ficha en Maps" />
                    <ToolLink name="Buffer / Hootsuite" desc="Programación de redes sociales" />
                    <ToolLink name="MenuDish / ChatGPT" desc="IA para menús y textos" />
                    <ToolLink name="TripAdvisor / Yelp" desc="Gestión de reputación" />
                </div>
            </div>
        </div>
    );
};

const StatItem = ({ stat, text }) => (
    <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'baseline', gap: '1rem' }}>
        <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem', fontWeight: 'bold' }}>{stat}</span>
        <span>{text}</span>
    </li>
);

const ToolLink = ({ name, desc }) => (
    <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem' }}>
        <h4 style={{ margin: 0, color: 'var(--text-primary)' }}>{name}</h4>
        <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>{desc}</p>
    </div>
);

export default Resources;
