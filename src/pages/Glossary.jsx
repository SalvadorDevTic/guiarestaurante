import React from 'react';

const Glossary = () => {
    const terms = [
        {
            term: 'SEO Local (Search Engine Optimization)',
            def: 'Conjunto de técnicas para mejorar la visibilidad de un negocio en las búsquedas locales de Google (ej. "restaurante cerca de mí").'
        },
        {
            term: 'Google Business Profile (GBP)',
            def: 'Herramienta gratuita de Google que permite a las empresas gestionar su presencia en Google Maps y Search. Antes conocida como Google My Business.'
        },
        {
            term: 'Google Map Pack',
            def: 'Los tres primeros resultados destacados que muestra Google Maps en una búsqueda local. Aparecer aquí es el objetivo principal del SEO Local.'
        },
        {
            term: 'NAP (Name, Address, Phone)',
            def: 'Acrónimo de Nombre, Dirección y Teléfono. La consistencia de estos datos en internet es vital para el ranking en Google.'
        },
        {
            term: 'Social Commerce',
            def: 'Uso de redes sociales como canales directos de venta, permitiendo reservar o comprar sin salir de la app.'
        },
        {
            term: 'UGC (User Generated Content)',
            def: 'Contenido generado por el usuario (fotos, reseñas, vídeos). Es altamente confiable para otros consumidores.'
        },
        {
            term: 'TPV (Terminal Punto de Venta)',
            def: 'Sistema informático para gestionar el proceso de venta, cobro e inventario en el restaurante.'
        },
        {
            term: 'Engagement',
            def: 'Nivel de interacción (likes, comentarios, compartidos) que los usuarios tienen con tu contenido en redes sociales.'
        },
        {
            term: 'Mise en Place',
            def: 'Término culinario francés ("puesto en su lugar") referido a la organización y preparación previa. En digital, se refiere a tener todo listo y organizado (IA, datos) para operar eficientemente.'
        }
    ];

    return (
        <div>
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h1>Glosario Técnico</h1>
                <p>Conceptos clave para entender la digitalización de tu restaurante.</p>
            </div>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {terms.map((item, index) => (
                    <div key={index} className="glass-card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>{item.term}</h3>
                        <p style={{ margin: 0, color: 'var(--text-primary)' }}>{item.def}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Glossary;
