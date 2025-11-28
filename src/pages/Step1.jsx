import React from 'react';
import { Link } from 'react-router-dom';

const Step1 = () => {
    return (
        <div>
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <span style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', fontWeight: '600' }}>Paso 1</span>
                <h1>Ser Encontrado en Google</h1>
                <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', fontWeight: '400' }}>Optimización de Perfil de Negocio</h2>

                <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '0.5rem', borderLeft: '4px solid var(--accent-color)' }}>
                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>¿Por qué es crucial?</h3>
                    <p style={{ margin: '0.5rem 0 0 0' }}>
                        Más del <strong>88%</strong> de los consumidores consultan Google Maps antes de elegir un restaurante.
                        Aparecer en el "Google Map Pack" (top 3) puede generar un <strong>67% más de tráfico peatonal</strong>.
                    </p>
                </div>
            </div>

            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h2>Guía Paso a Paso</h2>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <StepItem
                        number="1"
                        title="Reclama y verifica tu perfil"
                        desc="Toma el control de tu ficha. La verificación por correo postal puede tardar 5-14 días."
                    />
                    <StepItem
                        number="2"
                        title="Elige categorías correctamente"
                        desc="Principal específica (ej: 'Restaurante italiano') y 3-5 secundarias (ej: 'Pizzería', 'Terraza')."
                    />
                    <StepItem
                        number="3"
                        title="Fotos de alta calidad"
                        desc="Foto de portada atractiva, 15-20 de platos y 8-12 del interior."
                    />
                    <StepItem
                        number="4"
                        title="Configura horarios con precisión"
                        desc="Incluye descansos entre servicios. Los errores aquí causan frustración y malas reseñas."
                    />
                    <StepItem
                        number="5"
                        title="Publica ofertas y novedades"
                        desc="Usa 'Google Posts' 2 veces por semana con llamadas a la acción ('Reserva tu mesa')."
                    />
                </ul>
            </div>

            <div className="glass-card" style={{ borderColor: 'var(--accent-color)' }}>
                <h3 style={{ color: 'var(--accent-color)' }}>💡 Consejo de Experto: El Error a Evitar</h3>
                <p>
                    <strong>Inconsistencia NAP (Nombre, Dirección, Teléfono):</strong> Un error crítico que reduce visibilidad hasta un 30%.
                    Revisa que estos datos sean idénticos en Google, web, redes sociales y directorios.
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem' }}>
                <Link to="/" className="btn btn-outline">← Volver al Inicio</Link>
                <Link to="/paso-2" className="btn">Siguiente Paso: Redes Sociales →</Link>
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

export default Step1;
