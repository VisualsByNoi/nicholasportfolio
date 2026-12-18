const MAIL = "nicholasfaas@outlook.com";
const PHONE = "+31 6 8148 9218";

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <p>Een project in gedachten of een vraag? Neem gerust contact op.</p>
          </div>
          <div>
            <h3 className="footer__head">E-mail</h3>
            <a className="footer__link" href={`mailto:${MAIL}`}>{MAIL}</a>
          </div>
          <div>
            <h3 className="footer__head">Telefoon</h3>
            <a className="footer__link" href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Nicholas Faas · Amsterdam</span>
          <button type="button" onClick={toTop}>Terug naar boven ↑</button>
        </div>
      </div>
    </footer>
  );
}
