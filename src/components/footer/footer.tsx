import "./footer.css";

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="app-footer-inner">
        <p className="app-footer-text">
          © {new Date().getFullYear()} Amadeus. Todos los derechos reservados.
        </p>
        <p className="app-footer-text">
          Proyecto de traducción de lengua de signos española con IA.
        </p>
      </div>
    </footer>
  );
}
