// frontend/src/components/PaymentForm.js

import React, { useState, useEffect } from 'react';
import { api } from '../api';

const PaymentForm = ({ users }) => {
    const [selectedUserId, setSelectedUserId] = useState('');
    const [quarter, setQuarter] = useState('Q3-2025');
    const [loading, setLoading] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState(null);

    useEffect(() => {
        if (users && users.length > 0 && !selectedUserId) {
            setSelectedUserId(users[0].id.toString());
        }
    }, [users, selectedUserId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedUserId) {
            alert('Por favor, selecciona un usuario.');
            return;
        }

        setLoading(true);
        setPaymentStatus(null);

        try {
            const response = await api.post('/payments', { 
                userId: parseInt(selectedUserId), 
                quarter 
            }); 
            setPaymentStatus({ success: true, data: response.data });
        } catch (err) {
            const message = err.response?.data?.message || 'Error de conexión. ¿MS-B activo?';
            setPaymentStatus({ success: false, message: `⚠️ ${message}` });
        } finally {
            setLoading(false);
        }
    };

    if (!users || users.length === 0) {
        return <p style={{ color: '#dc3545', fontWeight: 'bold', padding: '0px' }}>⚠️ Crea un usuario en la sección de arriba para registrar un pago cuatrimestral.</p>;
    }

    return (
        <div style={{ 
            padding: '0px' // Eliminamos padding y border aquí ya que App.js lo maneja
        }}>
            <h2 style={{ color: '#34495e', borderBottom: '2px solid #ddd', paddingBottom: '10px', marginBottom: '20px' }}>
                💳 Registro de Pagos (Microservicio B)
            </h2>
            <p style={{ fontSize: '0.9em', color: '#6c757d', marginBottom: '20px' }}>
                * **Prueba de Arquitectura:** El Payment Service llama al User Service (vía Gateway) para validar la existencia del usuario.
            </p>
            
            <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34495e' }}>Usuario:</label>
                    <select
                        value={selectedUserId}
                        onChange={(e) => setSelectedUserId(e.target.value)}
                        required
                        style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', width: '100%' }}
                    >
                        {users.map((user) => (
                            <option key={user.id} value={user.id}>
                                ID {user.id}: {user.name}
                            </option>
                        ))}
                    </select>
                </div>
                
                <div style={{ marginBottom: '25px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#34495e' }}>Cuatrimestre:</label>
                    <input
                        type="text"
                        value={quarter}
                        onChange={(e) => setQuarter(e.target.value)}
                        required
                        style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', width: 'calc(100% - 22px)' }}
                    />
                </div>
                
                <button 
                    type="submit" 
                    disabled={loading} 
                    style={{ 
                        padding: '12px 25px', // Botón más grande
                        backgroundColor: '#1ABC9C', // Verde (Color de acento/secundario)
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '1em', // Texto más grande
                        width: '100%' // Ancho completo
                    }}>
                    {loading ? 'Procesando...' : 'Registrar Pago'}
                </button>
            </form>

            {paymentStatus && (
                <div style={{ 
                    marginTop: '30px', 
                    padding: '15px', 
                    border: `1px solid ${paymentStatus.success ? '#28a745' : '#dc3545'}`,
                    backgroundColor: paymentStatus.success ? '#e9f7ef' : '#f8d7da',
                    borderRadius: '4px'
                }}>
                    <h4 style={{ color: paymentStatus.success ? '#28a745' : '#dc3545', marginTop: 0 }}>Resultado de la Transacción:</h4>
                    {paymentStatus.success ? (
                        <pre style={{ margin: 0, overflowX: 'auto', fontSize: '0.85em' }}>{JSON.stringify(paymentStatus.data, null, 2)}</pre>
                    ) : (
                        <p style={{ color: '#dc3545', margin: 0 }}>{paymentStatus.message}</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default PaymentForm;