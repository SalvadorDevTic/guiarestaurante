import React from 'react';
import { Link } from 'react-router-dom';

const Step4 = () => {
    return (
        <div>
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <span style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', fontWeight: '600' }}>Paso 4</span>
                <h1>Cuidar tu Reputación Online</h1>
                <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', fontWeight: '400' }}>Gestión de Reseñas</h2>

                <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '0.5rem', borderLeft: '4px solid var(--accent-color)' }}>
                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>¿Por qué es tu mejor marketing?</h3>
                    <p style={{ margin: '0.5rem 0 0 0' }}>
                        El <strong>92%</strong> confía más en opiniones de otros que en publicidad.
                        Subir una estrella en calificación puede aumentar ingresos entre <strong>5% y 9%</strong>.
                    </p>
                </div>
            </div>

            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h2>Guía Paso a Paso</h2>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <StepItem
                        number="1"
                        title="Fomenta el UGC"
                        desc="Crea hashtags (#TuMarca) y rincones 'instagrameables' en el local."
                    />
                    <StepItem
                        number="2"
                        title="Forma a tu personal"
                        desc="Entrena al equipo para pedir reseñas amablemente a clientes satisfechos."
                    />
                    <StepItem
                        number="3"
                        title="Facilita el proceso"
                        desc="Códigos QR en mesas/cuenta directos a Google/TripAdvisor."
                    />
                    <StepItem
                        number="4"
                        title="Responde a TODAS"
                        desc="Especialmente las negativas: Reconoce, Discúlpate, Propón solución y lleva a Privado."
                    />
                </ul>
            </div>

            <div className="glass-card" style={{ borderColor: 'var(--accent-color)' }}>
                <h3 style={{ color: 'var(--accent-color)' }}>💡 Consejo de Experto: El Error a Evitar</h3>
                <p>
                    <strong>Debate Público:</strong> Nunca discutas públicamente. Daña tu imagen.
                    Mantén tono correcto y lleva la conversación a privado (email/teléfono).
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem' }}>
                <Link to="/paso-3" className="btn btn-outline">← Paso Anterior</Link>
                <Link to="/paso-5" className="btn">Siguiente Paso: Inteligencia Artificial →</Link>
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

export default Step4;
