import ServiceImage from "@/components/ServiceImage";
import EditorialPortrait from "@/components/EditorialPortrait";
import { services } from "@/lib/services.mjs";
import styles from "./page.module.css";

export const metadata = { alternates: { canonical: "/" } };

const cardPricing = {
  botox: { name: "Botox & Dysport", price: "$12 per unit" },
  filler: { price: "$600" },
  radiesse: { price: "$700" },
  sculptra: { price: "$700" },
  prp: { price: "$400" },
  rrf: { name: "Radiofrequency Facial", price: "$150" },
  facials: { name: "Facials & Hydrofacials", price: "$120" },
  microneedling: { price: "$200" },
  collagen: { name: "Collagen Induction & Biostimulators", price: "$700" },
};

const selectedReviews = [
  {
    name: "Ikhlas N.",
    excerpt: "I am extremely satisfied with my experience! Super clean and service was amazing",
  },
  {
    name: "Naba A.",
    excerpt: "Everything from the consultation to the treatment was smooth and stress-free.",
  },
  { name: "Noor A.", excerpt: "They are the best!!!" },
];

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="home-hero content-width editorial-hero">
        <div className="hero-copy">
          <p className="eyebrow">Houston, Texas · Divaa Beauty</p>
          <h1>
            Divaa Beauty
            <br />
            <em>Clinic</em>
          </h1>
          <p className="hero-intro">
            Explore our services. Text us for help booking, understanding your
            options, or asking a question.
          </p>
          <div className="action-row">
            <a
              className="button"
              href="sms:8329929606?body=Hi%20Divaa%20Beauty%20Clinic%2C%20I%20have%20a%20question."
            >
              Text us <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#services">
              Explore services <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <EditorialPortrait priority />
      </section>
      <section
        className="services-section section-space editorial-section"
        id="services"
        aria-labelledby="services-heading"
      >
        <div className="content-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Our services</p>
              <h2 id="services-heading">Explore the possibilities.</h2>
            </div>
            <p>
              Have questions?{" "}
              <a
                className="text-link"
                href="sms:8329929606?body=Hi%20Divaa%20Beauty%20Clinic%2C%20I%20have%20a%20question."
              >
                Text us
              </a>
            </p>
          </div>
          <div className="service-directory">
            <div className="service-grid">
              {services.map(({ id, name }) => {
                const pricing = cardPricing[id];
                return (
                  <a
                    className="service-card service-card-image"
                    href={"/" + id}
                    key={id}
                  >
                    <ServiceImage serviceId={id} card />
                    <div className={`service-card-label ${styles.cardLabel}`}>
                      <h3>{pricing?.name ?? name}</h3>
                      {pricing && (
                        <span className={styles.price}>{pricing.price}</span>
                      )}
                      <span className="card-action" aria-hidden="true">
                        ↗
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section
        className={`editorial-section ${styles.reviews}`}
        aria-labelledby="reviews-heading"
      >
        <div className={`content-width ${styles.reviewGrid}`}>
          <h2 className={styles.reviewHeading} id="reviews-heading">
            Kind words from guests.
          </h2>
          {selectedReviews.map(({ name, excerpt }) => (
            <figure key={name}>
              <blockquote>&ldquo;{excerpt}&rdquo;</blockquote>
              <figcaption>
                {name}
                <span role="img" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
              </figcaption>
            </figure>
          ))}
          <a
            className={`text-link ${styles.reviewLink}`}
            href="https://search.google.com/local/reviews?placeid=ChIJX6mZQpzFQIYRDs1N23DyVGY"
            target="_blank"
            rel="noopener noreferrer"
          >
            View all Google reviews <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      <section className="content-width consultation-section section-space editorial-section">
        <p className="eyebrow">A place to begin</p>
        <h2>
          Have questions?
          <br />
          <em>Text us.</em>
        </h2>
        <p>Text us for answers and general inquiries.</p>
        <p className="privacy-safety-note">
          Please do not text sensitive health information, photos, or records.
        </p>
        <a
          className="button"
          href="sms:8329929606?body=Hi%20Divaa%20Beauty%20Clinic%2C%20I%20have%20a%20question."
        >
          Text us <span aria-hidden="true">↗</span>
        </a>
      </section>
      <section className="contact-section" id="contact">
        <div className="content-width contact-grid">
          <div>
            <p className="eyebrow">Find Divaa</p>
            <h2>Here in Houston.</h2>
          </div>
          <address>
            Divaa Beauty Clinic
            <br />
            11777 Katy Fwy
            <br />
            Houston, TX 77079
          </address>
          <div>
            <a className="contact-phone" href="tel:+18329929606">
              832-992-9606
            </a>
            <a
              className="text-link"
              href="sms:8329929606?body=Hi%20Divaa%20Beauty%20Clinic%2C%20I%20have%20a%20question."
            >
              Text the clinic <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
