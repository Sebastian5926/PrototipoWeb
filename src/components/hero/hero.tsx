// src/components/Hero.tsx
import Link from "next/link";
import Modelo3D from "./modelo3D";
import "./hero.css";

export default function Hero() {
  return (
    <section className="hero-section">
      {/* Columna izquierda: texto */}
      <div className="hero-left">
        <p className="hero-tagline">Amadeus . Traductor LSE</p>
        <h1 className="hero-title">
          Traduce lengua de signos española en tiempo real desde tu navegador.
        </h1>
        <p className="hero-subtitle">
          Amadeus combina visión por computadora y un modelo entrenado en
          PyTorch para entender el abecedario en LSE mediante la cámara y
          mostrar el texto reconocido al instante.
        </p>

        <div className="hero-actions">
          <Link href="/demo" className="hero-primary-btn">
            Probar demo
          </Link>
          <Link href="/quienes-somos" className="hero-secondary-btn">
            Saber más
          </Link>
        </div>
      </div>

      {/* Columna derecha: aquí irá Spline */}
      <div className="hero-right">
        <div className="hero-3d-wrapper">
          <div className="hero-3d-inner">
            <Modelo3D />
            <div className="hero-3d-fade" />
          </div>
        </div>
      </div>
    </section>
  );
}
