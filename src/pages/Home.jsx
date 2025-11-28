import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h1 style={{ marginBottom: '2rem' }}>Digitaliza tu Restaurante<br />en 5 Pasos Esenciales</h1>

            <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto 2rem auto' }}>
                En el competitivo mercado actual, la visibilidad de su restaurante ya no se decide en la calle,
                sino en la pantalla de un móvil. Esta guía es un plan de negocio para transformar su presencia
                online en clientes reales y mayor rentabilidad.
            </p>

            <div style={{ margin: '3rem 0' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', textAlign: 'left' }}>
                    <FeatureCard
                        number="1"
                        title="Ser Encontrado"
                        desc="Domina Google Maps y el SEO local."
                    />
                    <FeatureCard
                        number="2"
                        title="Conectar"
                        desc="Estrategias efectivas en Redes Sociales."
                    />
                    <FeatureCard
                        number="3"
                        title="Vender"
                        desc="Convierte likes en reservas y pedidos."
                    />
                    <FeatureCard
                        number="4"
                        title="Reputación"
                        desc="Gestiona reseñas y fideliza clientes."
                    />
                    <FeatureCard
                        number="5"
                        title="IA"
                        desc="Trabaja inteligente con Inteligencia Artificial."
                    />
                </div>
            </div>

            <Link to="/paso-1" className="btn" style={{ fontSize: '1.2rem', padding: '1rem 2.5rem' }}>
                Comenzar la Guía →
            </Link>
        </div>
    );
};

const FeatureCard = ({ number, title, desc }) => (
    <div style={{
        padding: '1.5rem',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '0.5rem',
        border: '1px solid rgba(255,255,255,0.05)'
    }}>
        <span style={{
            color: 'var(--accent-color)',
            fontWeight: '800',
            fontSize: '2rem',
            display: 'block',
            marginBottom: '0.5rem'
        }}>{number}</span>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{title}</h3>
        <p style={{ fontSize: '0.9rem', margin: 0 }}>{desc}</p>
    </div>
);

export default Home;
