import React from 'react';
import { Link } from 'react-router-dom';

const Step5 = () => {
    return (
        <div>
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <span style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', fontWeight: '600' }}>Paso 5</span>
                <h1>Trabajar de Forma más Inteligente</h1>
                <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', fontWeight: '400' }}>Uso de Inteligencia Artificial (IA)</h2>

                <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '0.5rem', borderLeft: '4px solid var(--accent-color)' }}>
                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>¿Cómo puede ser tu asistente?</h3>
                    <p style={{ margin: '0.5rem 0 0 0' }}>
                        Aumenta productividad en comunicación hasta un <strong>300%</strong>.
                        Reduce tiempo de creación de contenido a 30-60 min diarios.
                    </p>
                </div>
            </div>

            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h2>Guía Paso a Paso</h2>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <StepItem
                        number="1"
                        title="Define tu marca"
                        desc="Entrena a la IA: Tipo de cocina, público y tono de voz (formal, cercano, divertido)."
                    />
                    <StepItem
                        number="2"
                        title="Descripciones de platos"
                        desc="Usa herramientas (ej. MenuDish, ChatGPT) para crear textos sensoriales y persuasivos."
                    />
                    <StepItem
                        number="3"
                        title="Contenido para blog"
                        desc="Genera ideas y borradores sobre historia de recetas o eventos para mejorar SEO."
                    />
                    <StepItem
                        number="4"
                        title="Planifica redes sociales"
                        desc="Analiza tendencias y crea calendarios de publicación y hashtags."
                    />
                    <StepItem
                        number="5"
                        title="Toque personal"
                        desc="La IA es asistente, no sustituto. Revisa y añade tu voz auténtica."
                    />
                </ul>
            </div>

            <div className="glass-card" style={{ borderColor: 'var(--accent-color)' }}>
                <h3 style={{ color: 'var(--accent-color)' }}>💡 Consejo de Experto: El Error a Evitar</h3>
                <p>
                    <strong>Miedo a la tecnología:</strong> No te intimides. Empieza con herramientas intuitivas.
                    La barrera es mental, no técnica.
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem' }}>
                <Link to="/paso-4" className="btn btn-outline">← Paso Anterior</Link>
                <Link to="/glosario" className="btn">Ver Glosario Técnico →</Link>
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

export default Step5;
