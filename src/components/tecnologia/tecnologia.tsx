// src/components/Hero.tsx
import Link from "next/link";
import "./tecnologia.css";

const info = [
  {
    title: "Vision por computadora",
    description:
      "Amadeus toma la imagen de tu mano desde la cámara del navegador en tiempo real.",
  },
  {
    title: "Preprocesado optimizado para tiempo real",
    description:
      "La imagen se normaliza y pasa por el modelo en PyTorch entrenado para el alfabeto en LSE.",
  },
  {
    title: "Inferencia en navegador con latencia baja",
    description:
      "El modelo calcula la letra más probable y su confianza, descartando ruido.",
  },
];

export default function Tecnologia() {
  return (
    <section className="tecnologia-section">
      <div className="tecnologia-left">
        <h1 className="hero-title">Modelo entrenado en PyTorch</h1>
        <p className="hero-subtitle">
          Red neuronal convolucional entrenada en PyTorch con miles de imágenes
          de manos representando las letras del abecedario en LSE, capturadas
          desde diferentes ángulos, fondos y condiciones de luz.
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
      <div className="tecnologia-right"></div>
    </section>
  );
}
