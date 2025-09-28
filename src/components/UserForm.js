// frontend/src/components/UserForm.js

import { useEffect, useState } from 'react';
import { api } from '../api';

const UserForm = ({ onUserCreated }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await api.get('/users'); // GET /api/users
            setUsers(response.data);
        } catch (err) {
            console.error('Error al cargar usuarios. ¿User Service y Gateway activos?', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/users', { name, email }); // POST /api/users
            alert('Usuario creado exitosamente!');
            setName('');
            setEmail('');
            await fetchUsers(); // Recargar la lista
            if (onUserCreated) onUserCreated(); 
        } catch (err) {
            alert('Error al crear usuario. Verifica los logs del backend.');
        }
    };

    return (
        <div style={{ 
            padding: '0px' // Eliminamos padding y border aquí ya que App.js lo maneja
        }}>
            <h2 style={{ color: '#34495e', borderBottom: '2px solid #ddd', paddingBottom: '10px', marginBottom: '20px' }}>
                👤 Gestión de Usuarios (Microservicio A)
            </h2>
            <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={{ marginRight: '10px', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', width: 'calc(100% - 22px)', marginBottom: '15px' }}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ margin: '0px 0px 20px 0', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', width: 'calc(100% - 22px)' }}
                />
                <button 
                    type="submit" 
                    style={{ 
                        padding: '12px 25px', // Botón más grande
                        backgroundColor: '#002663', // Azul Oscuro (Color principal del diseño)
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '1em', // Texto más grande
                        width: '100%' // Ancho completo
                    }}>
                    Crear Usuario
                </button>
            </form>

            <h3 style={{ borderTop: '1px solid #ddd', paddingTop: '10px', color: '#34495e', marginTop: '30px' }}>Lista de Usuarios ({users.length})</h3>
            {loading && <p>Cargando...</p>}
            {!loading && users.length === 0 && <p>No hay usuarios registrados. Crea uno arriba.</p>}
            <ul style={{ listStyleType: 'none', padding: 0 }}>
                {users.map((user) => (
                    <li key={user.id} style={{ borderBottom: '1px dotted #ccc', padding: '8px 0', fontSize: '0.9em' }}>
                        **ID {user.id}**: {user.name} ({user.email})
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UserForm;