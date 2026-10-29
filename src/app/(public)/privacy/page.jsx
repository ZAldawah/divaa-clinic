export const metadata = {
  title: 'Privacy & cookies | Divaa Beauty Clinic',
  description: 'How this informational website and its text links work.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return <main id="main-content" className="content-width section-space">
    <p className="eyebrow">Divaa Beauty Clinic</p>
    <h1>Privacy &amp; cookies</h1>
    <div className="privacy-copy">
      <p>This website provides information about Divaa Beauty Clinic and ways to contact the clinic. It does not take online bookings or payments.</p>
      <h2>Contact by text</h2>
      <p>Text us opens your messaging app with a draft addressed to 832-992-9606, which goes directly to the clinic injector. Nothing is sent until you choose to send it. Your message and phone number are handled by your messaging app, mobile provider, and the recipient of the clinic number. Their handling is separate from this website.</p>
      <p>Please don’t send medical records, photos, or other sensitive health information by text. Call 832-992-9606 to ask how to share sensitive information.</p>
      <h2>Site data</h2>
      <p>The website does not use optional analytics or advertising trackers. It does not ask you to accept optional cookies. Hosting provider Vercel processes technical request information, such as IP address and browser/device information, to provide its services.</p>
      <p><a href="https://vercel.com/legal/privacy-notice">Vercel Privacy Notice</a> provides information about the hosting provider and is not a substitute for a clinic policy.</p>
      <h2>Questions</h2>
      <p>For questions about this website or contacting the clinic, call 832-992-9606.</p>
    </div>
  </main>;
}
