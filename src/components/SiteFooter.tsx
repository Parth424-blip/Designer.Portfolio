import { ArrowUpRight } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-shell page-width">
        <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
        <h2>Let’s work together.</h2>
        <p className="footer-intro">
          Open to product design opportunities and collaborations.
        </p>
        <div className="footer-links">
          <a href="mailto:tiwariparth339@gmail.com">Email</a>
          <a
            href="https://www.linkedin.com/in/parth-tiwari-a407912ba/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="https://github.com/Parth424-blip" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Parth Tiwari</p>
          <a href="#top">
            Back to top <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
