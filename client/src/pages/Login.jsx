import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/Login.css';

export default function Login() {
  const [users, setUsers] = useState([])
  const [username, setUsername] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const [horaActual, setHoraActual] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    fetch('/api/users')
      .then(r => r.json())
      .then(setUsers)
      .catch(() => setUsers([]))
  }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!username) return setError('Seleccioná un empleado')
    if (!/^\d{4}$/.test(pin)) return setError('El PIN debe tener 4 dígitos')

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, pin })
      })
      const data = await res.json()
      if (!res.ok) return setError(data.message || 'Error de login')

      navigate('/inicio', { state: { username } })
    } catch (err) {
      setError('No se pudo conectar con el servidor')
    }
  }

  useEffect(() => {
      const intervalo = setInterval(() => {
        setHoraActual(new Date().toLocaleTimeString());
      }, 1000);

      // Limpia el intervalo cuando el componente se desmonta
      return () => clearInterval(intervalo);
    }, []);


  return (
    <div className="login-container">
      <h2>Ingreso de empleados</h2>
      <p>Identificá quién está operando hoy en el sistema de la panadería.</p>
      <form onSubmit={onSubmit}>
        <label>Empleado</label>
        <select
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: '100%', padding: 8, marginBottom: 12 }}
        >
          <option value="">-- Seleccionar --</option>
          {users.map(u => (
            <option key={u.id} value={u.username}>{u.username}</option>
          ))}
        </select>
        <p>Elegí tu nombre de la lista.</p>

        <label>PIN (4 dígitos)</label>
        <input
          type="password"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          inputMode="numeric"
          maxLength={4}
          placeholder="****"
          style={{ width: '94%', padding: 8, marginBottom: 12 }}
        />
        <p>Tu PIN no es una contraseña de internet, es solo para identificarte en el local.</p>

        <button type="submit" style={{ width: '100%', padding: 10 }}>
          Ingresar
        </button>

        {error && <p style={{ color: 'red', marginTop: 10 }}>{error}</p>}
      </form>
      <div className="clock">
        <p>Hora actual: {horaActual}</p>
      </div>
    </div>
  )
}
