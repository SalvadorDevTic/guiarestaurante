import React from 'react';
import { Link } from 'react-router-dom';

const Step3 = () => {
    return (
        <div>
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <span style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', fontWeight: '600' }}>Paso 3</span>
                <h1>Convertir "Me Gusta" en Ventas</h1>
                <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', fontWeight: '400' }}>Reservas y Pedidos Online (Social Commerce)</h2>

                <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '0.5rem', borderLeft: '4px solid var(--accent-color)' }}>
                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>¿Por qué te ayuda a vender más?</h3>
                    <p style={{ margin: '0.5rem 0 0 0' }}>
                        El <strong>67%</strong> de los usuarios menores de 40 años prefiere reservar o pedir directamente desde redes sociales.
                        Rompe la barrera entre descubrimiento y acción.
                    </p>
                </div>
            </div>

            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h2>Guía Paso a Paso</h2>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <StepItem
                        number="1"
                        title="Botones de 'Reservar ahora'"
                        desc="Configura Instagram/Facebook con botones de acción directa conectados a tu sistema."
                    />
                    <StepItem
                        number="2"
                        title="Catálogos digitales"
                        desc="Optimiza menú para delivery y ofrece tarjetas regalo comprables en un clic."
                    />
                    <StepItem
                        number="3"
                        title="Automatiza respuestas"
                        desc="Chatbot básico para preguntas frecuentes (horarios, alérgenos)."
                    />
                    <StepItem
                        number="4"
                        title="Anuncios con objetivo claro"
                        desc="Publicidad pagada siempre con Call to Action: 'Reserva ahora', 'Pedir'."
                    />
                    <StepItem
                        number="5"
                        title="Mide lo importante"
                        desc="No mires solo likes. Mide reservas generadas y ventas directas."
                    />
                </ul>
            </div>

            <div className="glass-card" style={{ borderColor: 'var(--accent-color)' }}>
                <h3 style={{ color: 'var(--accent-color)' }}>💡 Consejo de Experto: El Error a Evitar</h3>
                <p>
                    <strong>Incompatibilidad TPV:</strong> Casi el 50% de sistemas antiguos no integran pedidos online.
                    Verifica tu tecnología antes de lanzarte.
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem' }}>
                <Link to="/paso-2" className="btn btn-outline">← Paso Anterior</Link>
                <Link to="/paso-4" className="btn">Siguiente Paso: Reputación →</Link>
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

export default Step3;
