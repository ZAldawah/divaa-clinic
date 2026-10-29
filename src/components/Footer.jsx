export default function Footer() {
  return <footer className="site-footer">
    <div className="content-width footer-grid">
      <div><a className="wordmark" href="/">divaa<span>BEAUTY CLINIC</span></a><p>11777 Katy Fwy<br/>Houston, TX 77079</p></div>
      <div><p className="eyebrow">Get in touch</p><a className="footer-phone" href="tel:+18329929606">832-992-9606</a><a href="sms:8329929606?body=Hi%20Divaa%20Beauty%20Clinic%2C%20I%20have%20a%20question.">Text us</a></div>
      <nav aria-label="Footer navigation"><a href="/#services">Explore services</a><a href="sms:8329929606?body=Hi%20Divaa%20Beauty%20Clinic%2C%20I%20have%20a%20question.">Text us</a><a href="/privacy">Privacy &amp; cookies</a></nav>
    </div>
    <div className="content-width footer-bottom"><span>© {new Date().getFullYear()} Divaa Beauty Clinic</span><span>Houston, Texas</span></div>
  </footer>;
}
