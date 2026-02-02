// src/components/Header.tsx
import Link from "next/link";
import "./header.css";
import Image from "next/image";

export default function Header() {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        {/* Logo + nombre */}
        <Link href="/" className="app-header-logo">
          <div className="app-header-logo-mark">
            <Image
              src="/logo_blanco.png"
              width={180}
              height={180}
              alt="Amadeus"
              className="app-header-logo-image"
            />
          </div>
        </Link>

        {/* Navegación principal */}
        <nav className="app-header-nav">
          <Link href="/" className="app-header-nav-link">
            Inicio
          </Link>
          <Link href="/quienes-somos" className="app-header-nav-link">
            Quiénes somos
          </Link>
          <Link href="/demo" className="app-header-nav-link">
            Demo
          </Link>
        </nav>

        {/* Botón login */}
        <Link href="/login" className="app-header-login-btn">
          Iniciar sesion
        </Link>
      </div>
    </header>
  );
}
