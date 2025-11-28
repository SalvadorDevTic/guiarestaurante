import React from 'react';
import { Link } from 'react-router-dom';

const Step2 = () => {
    return (
        <div>
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <span style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', fontWeight: '600' }}>Paso 2</span>
                <h1>Conectar con tus Clientes</h1>
                <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', fontWeight: '400' }}>Gestión de Redes Sociales</h2>

                <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '0.5rem', borderLeft: '4px solid var(--accent-color)' }}>
                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>¿Por qué no puedes ignorarlo?</h3>
                    <p style={{ margin: '0.5rem 0 0 0' }}>
                        El <strong>70%</strong> de los usuarios consultan Instagram para decidir dónde comer.
                        No es solo publicar fotos, es convertir seguidores en clientes fieles.
                    </p>
                </div>
            </div>

            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h2>Guía Paso a Paso</h2>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <StepItem
                        number="1"
                        title="Define a tu público"
                        desc="¿Familias, parejas, ejecutivos? Enfoca tu esfuerzo donde esté tu cliente ideal."
                    />
                    <StepItem
                        number="2"
                        title="Crea contenido específico"
                        desc="Instagram: Fotos de alta calidad (platos/ambiente). TikTok: Videos cortos y auténticos (cocina/equipo)."
                    />
                    <StepItem
                        number="3"
                        title="Publica en los mejores momentos"
                        desc="Usa herramientas como Buffer. ~3 posts semanales es un buen inicio."
                    />
                    <StepItem
                        number="4"
                        title="Colabora con influencers locales"
                        desc="Micro-influencers generan un 60% más de interacción a menor coste."
                    />
                </ul>
            </div>

            <div className="glass-card" style={{ borderColor: 'var(--accent-color)' }}>
                <h3 style={{ color: 'var(--accent-color)' }}>💡 Consejo de Experto: El Error a Evitar</h3>
                <p>
                    <strong>Spam y Autobombo:</strong> Abusar de contenido puramente publicitario satura.
                    Aporta valor, entretenimiento o inspiración.
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem' }}>
                <Link to="/paso-1" className="btn btn-outline">← Paso Anterior</Link>
                <Link to="/paso-3" className="btn">Siguiente Paso: Ventas Online →</Link>
            </div>
        </div>
    );
};

const StepItem = ({ number, title, desc }) => (
    <li style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
        <div style={{
            background: 'var(--bg-secondary)',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            color: 'var(--accent-color)',
            flexShrink: 0
        }}>{number}</div>
        <div>
            <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{title}</h4>
            <p style={{ margin: 0 }}>{desc}</p>
        </div>
    </li>
);

export default Step2;
