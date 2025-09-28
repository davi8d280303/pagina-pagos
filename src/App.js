// frontend/src/App.js

import { useEffect, useState } from 'react';
import { api } from './api';
import PaymentForm from './components/PaymentForm';
import UserForm from './components/UserForm';

function App() {
    const [users, setUsers] = useState([]);
    const [loadingInitial, setLoadingInitial] = useState(true);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/users');
            setUsers(response.data);
        } catch (err) {
            console.error('Error al cargar usuarios iniciales. ¿Backend activo?', err);
        } finally {
            setLoadingInitial(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const cardStyle = {
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        padding: '30px',
        flex: '1 1 calc(50% - 40px)',
        minWidth: '350px',
        maxWidth: '550px'
    };

    return (
        <div style={{ 
            fontFamily: 'Roboto, Arial, sans-serif',
            backgroundColor: '#F7F9FC',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column'
        }}>
            
            {/* Header / Navbar Integrado */}
            <header style={{ 
                backgroundColor: '#002663', 
                color: 'white', 
                padding: '15px 40px', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center' 
            }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <img 
                        src="/logo_2020p.png" 
                        alt="Logo Universidad" 
                        style={{ height: '35px', filter: 'brightness(0) invert(1)', marginRight: '15px' }} 
                    />
                    <span style={{ fontSize: '1.3em', fontWeight: 'bold' }}>U | Microservicios Demo</span>
                </div>
                <nav style={{ display: 'flex', gap: '25px' }}>
                    <a href="javascript:void(0)" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Inicio</a>
                    <a href="javascript:void(0)" style={{ color: 'white', textDecoration: 'none' }}>Servicios</a>
                    <a href="javascript:void(0)" style={{ color: 'white', textDecoration: 'none' }}>Contacto</a>
                </nav>
            </header>

            {/* Hero Section (Fondo Azul Marino y Contraste) */}
            <section style={{ 
                backgroundColor: '#002663',
                // Se ha eliminado backgroundImage: 'url(/hero-students.jpg)' de aquí
                color: 'white', 
                padding: '100px 40px', 
                textAlign: 'left',
                position: 'relative',
                marginBottom: '40px',
                overflow: 'hidden' // Es importante para contener la imagen flotante
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ maxWidth: '50%' }}>
                        <h2 style={{ fontSize: '3.5em', margin: '0 0 10px 0', lineHeight: '1.1' }}>
                            Futuro Brillante. <br />¡Empieza Hoy!
                        </h2>
                        <p style={{ fontSize: '1.4em', margin: '0 0 30px 0', color: '#B0C4DE' }}>
                            Descubre el potencial de la arquitectura de Microservicios REST en este prototipo.
                        </p>
                        <button style={{ 
                            padding: '15px 35px', 
                            backgroundColor: '#1ABC9C', // Turquesa/Verde como acento
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '5px', 
                            fontSize: '1.1em', 
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}>
                            Más Información
                        </button>
                    </div>
                    {/* ////////////////////////////////////////////////////// */}
                    {/* CÓDIGO ACTUALIZADO: Imagen de Estudiantes Flotante */}
                    {/* ////////////////////////////////////////////////////// */}
                    <img 
                        src="/foto1.jpg" 
                        alt="Estudiantes" 
                        style={{ 
                            height: '380px', 
                            width: '550px', // Ajusta el tamaño de la imagen
                            transform: 'translateY(10px)' // Mueve ligeramente hacia abajo para simular el diseño
                        }} 
                    />
                    {/* ////////////////////////////////////////////////////// */}
                </div>
            </section>

            {/* Main Content Area (Formularios de Prueba) */}
            <main style={{ maxWidth: '1200px', margin: '0px auto 60px auto', padding: '0 20px', flexGrow: 1 }}>
                
                {loadingInitial && <p style={{ textAlign: 'center', fontSize: '1.2em' }}>Cargando datos iniciales...</p>}
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center' }}>
                    {/* Card 1: Gestión de Usuarios (MS-A) */}
                    <div style={cardStyle}>
                        <h3 style={{ textAlign: 'center', color: '#34495e', marginBottom: '20px' }}>
                            Servicio A: Gestión de Usuarios
                        </h3>
                        <UserForm onUserCreated={fetchUsers} />
                    </div>

                    {/* Card 2: Registro de Pagos (MS-B) */}
                    <div style={cardStyle}>
                         <h3 style={{ textAlign: 'center', color: '#34495e', marginBottom: '20px' }}>
                            Servicio B: Registro de Pagos
                        </h3>
                        <PaymentForm users={users} />
                    </div>
                </div>
                
                {/* Simulación de la sección "Conoce nuestro Campus" */}
                <div style={{ 
                    display: 'flex', 
                    gap: '40px', 
                    alignItems: 'center', 
                    marginTop: '60px', 
                    backgroundColor: 'white', 
                    padding: '30px', 
                    borderRadius: '8px', 
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)' 
                }}>
                    {/* Imagen del Campus */}
                    <img 
                        src="/campus-building.jpg" 
                        alt="Edificio del Campus" 
                        style={{ width: '40%', height: 'auto', borderRadius: '6px' }} 
                    />
                    <div style={{ width: '60%' }}>
                        <h3 style={{ color: '#002663' }}>Descubre nuestro Campus (Solo Demo)</h3>
                        <p>Esta sección simula un área de contenido adicional en la plantilla web.</p>
                    </div>
                </div>
                
                <p style={{ textAlign: 'center', color: '#666', marginTop: '40px' }}>
                    *Nota: Las llamadas a `/api/users` y `/api/payments` requieren que el backend y el Gateway estén activos.
                </p>
            </main>

            {/* Footer */}
            <footer style={{ 
                backgroundColor: '#002663', 
                color: 'white', 
                padding: '20px 40px', 
                textAlign: 'center', 
                borderTop: '5px solid #1ABC9C'
            }}>
                <p style={{ margin: 0 }}>&copy; 2024 Prototipo de Microservicios. Hecho con React.</p>
            </footer>
        </div>
    );
}

export default App;