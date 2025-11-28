import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/index.css';

const Layout = ({ children }) => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Inicio' },
    { path: '/paso-1', label: '1. Google Business' },
    { path: '/paso-2', label: '2. Redes Sociales' },
    { path: '/paso-3', label: '3. Ventas Online' },
    { path: '/paso-4', label: '4. Reputación' },
    { path: '/paso-5', label: '5. Inteligencia Artificial' },
    { path: '/glosario', label: 'Glosario' },
    { path: '/recursos', label: 'Recursos' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar Navigation */}
      <aside style={{ 
        width: '280px', 
        backgroundColor: 'var(--bg-secondary)', 
        padding: '2rem',
        borderRight: 'var(--glass-border)',
        position: 'fixed',
        height: '100vh',
        overflowY: 'auto'
      }}>
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Restaurante<br/><span style={{ color: 'var(--accent-color)' }}>Digital</span></h2>
        </div>
        <nav>
          <ul style={{ listStyle: 'none' }}>
            {navItems.map((item) => (
              <li key={item.path} style={{ marginBottom: '0.5rem' }}>
                <Link 
                  to={item.path}
                  style={{
                    display: 'block',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.5rem',
                    backgroundColor: location.pathname === item.path ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
                    color: location.pathname === item.path ? 'var(--accent-color)' : 'var(--text-secondary)',
                    fontWeight: location.pathname === item.path ? '600' : '400'
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ 
        flex: 1, 
        marginLeft: '280px', 
        padding: '3rem',
        maxWidth: '100%'
      }}>
        <div className="container animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
