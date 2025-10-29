import { useLocation, useNavigate } from 'react-router-dom'
import '../styles/Inicio.css';

export default function Inicio() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const username = state?.username || 'empleado'

  return (
    <div className="inicio-page">
      <h2>Inicio</h2>
      <p>¡Hola, {username}!</p>
      <main className="wrap">
        <div class="presentacion">
          <h1>Panadería Tía Chocha</h1>
          <p>
            Pan fresco, simple y honesto.  
            Horneamos cada día con recetas artesanales y procesos cuidados.  
            Desde tu casa o local, gestioná pedidos, controlá el almacén y realizá pagos en segundos.
          </p>

          <div class="caracteristicas">
            <div class="caracteristica">Masa madre</div>
            <div class="caracteristica">Café de especialidad</div>
            <div class="caracteristica">Respuesta rápida</div>
            <div class="caracteristica">Pagos seguros</div>
          </div>
        </div>


        <section className="grid">
          <article className="card">
            <div className="card-inner">
              <h2 className="title">Pedidos</h2>
              <p className="desc">
                Cargá, revisá y seguí el estado de tus pedidos.
                Integrado con detalle de productos y fechas de entrega.
              </p>
              <div className="spacer"></div>
              <button className= "btn" onClick={() => navigate('/pedidos')}>
                <span className="chip" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6 7h12l-1 13H7L6 7z"/>
                    <path d="M9 7a3 3 0 0 1 6 0"/>
                  </svg>
                </span>
                Ir a Pedidos
              </button>
            </div>
          </article>

          <article className="card">
            <div className="card-inner">
              <h2 className="title">Almacén</h2>
              <p className="desc">
                Control de stock de harinas, levaduras, insumos y packaging.
                Alertas de reposición y lotes.
              </p>
              <div className="spacer"></div>
              <a className="btn" href="#almacen" aria-label="Ir a Almacén">
                <span className="chip" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73L13 2.27a2 2 0 0 0-2 0L4 6.27A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.73z"/>
                    <path d="M3.27 7.96 12 13l8.73-5.04"/>
                  </svg>
                </span>
                Ir a Almacén
              </a>
            </div>
          </article>

          <article className="card">
            <div className="card-inner">
              <h2 className="title">Pago</h2>
              <p className="desc">
                Generá enlaces de pago y registrá cobros.
                Soporta efectivo, QR y transferencias con comprobante.
              </p>
              <div className="spacer"></div>
              <a className="btn" href="#pago" aria-label="Ir a Pago">
                <span className="chip" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 21V3l-3 2-3-2-3 2-3-2-3 2v18l3-2 3 2 3-2 3 2 3-2z"/>
                    <path d="M8 13h8M8 9h8M8 17h5"/>
                  </svg>
                </span>
                Ir a Pago
              </a>
            </div>
          </article>
        </section>
      </main>
      <footer className="footer">
        <p>© 2025 Panadería Tía Chocha — Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}
