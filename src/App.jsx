import { useState } from "react";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="navbar">
        <div className="logo">
          <h1>RZ Impresiones 3D</h1>
        </div>
        <nav>
          <ul className="nav-links">
            <li>
              <a href="/"> Home</a>
            </li>
            <li>
              <a href="/nosotros">Nosotros</a>
            </li>
            <li>
              <a href="/contacto">Contacto</a>
            </li>
            <li>
              <a href="/promos">promos</a>
            </li>
            <li>
              <a href="/productos">Productos</a>
            </li>
            <li className="cart-icon">
              Carrito (<span>{cartCount}</span>)
            </li>
          </ul>
        </nav>
      </header>

      <section className="hero">
        <h2>Diseña con nosotros tu proximo proyecto 3D</h2>
        <p>
          En nuestra pag encontras los mejores modelos en 3D, también puedes
          hacer tus propios modelos con nosotros!!!
        </p>
      </section>

      <main className="product-container">
        <h3>Nuestros Productos Destacados</h3>
        <div className="product-grid">
          <p>Cargando productos...</p>
        </div>
      </main>

      <footer>
        <p>&copy; 2026 RZ Impresiones 3D - NuevaCba,Cordoba Argentina</p>
      </footer>
    </div>
  );
}

export default App;
