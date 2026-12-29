export default function Footer() {
  return (
    <footer className="mt-16 bg-navy-900 py-8 text-center text-sm text-white/80">
      <div className="mb-4">
        <h4 className="mb-2 font-semibold text-white">Quick Links</h4>
        <a href="/refund-cancellation-policy.pdf" target="_blank" rel="noreferrer" className="underline" style={{ color: "#fff" }}>
          Refund and Cancellation Policy
        </a>
      </div>
      <div className="container">
        © {new Date().getFullYear()} Jawaharlal Nehru Technological University Anantapur.
        All rights reserved. &nbsp;|&nbsp; Designed &amp; maintained by the JNTUA Web Team.
      </div>
    </footer>
  );
}
