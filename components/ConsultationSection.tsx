import ProjectTypeSelect from "./ProjectTypeSelect";

/**
 * The consultation section, lifted out of the PAGE_HTML string in app/content.ts
 * so the project-type selector can be a real React component. Markup and class
 * names are otherwise unchanged from the original static site.
 */
export default function ConsultationSection() {
  return (
    <section className="consultation" id="consultation" aria-labelledby="consultation-title">
      <div className="consultation-intro">
        <p className="section-kicker">Start a conversation</p>
        <h2 id="consultation-title">Let&#x27;s make the technology feel effortless.</h2>
        <p>
          Planning a new home, upgrading an existing system, or securing a commercial space? Tell us
          where you are starting and we will help map the right path forward.
        </p>
        <div className="contact-links">
          <a href="tel:+18186163060">
            <span>Call</span>
            <strong>(818) 616-3060</strong>
          </a>
        </div>
      </div>

      <form className="contact-form" action="https://api.web3forms.com/submit" method="POST">
        <input type="hidden" name="access_key" value="72557552-0cc6-4709-ae16-580cc799aa87" />
        <input type="hidden" name="subject" value="New consultation request — DB Telecom Inc." />
        <input type="hidden" name="from_name" value="DB Telecom Inc. Website" />

        <div className="form-row">
          <label>
            <span>Name</span>
            <input type="text" autoComplete="name" required name="name" />
          </label>
          <label>
            <span>Email</span>
            <input type="email" autoComplete="email" required name="email" />
          </label>
        </div>

        <div className="form-row">
          <label>
            <span>Phone</span>
            <input type="tel" autoComplete="tel" name="phone" />
          </label>
          <div className="form-field">
            <span id="project-type-label">Project type</span>
            <ProjectTypeSelect labelledBy="project-type-label" />
          </div>
        </div>

        <label>
          <span>Tell us about your project</span>
          <textarea name="message" rows={5} required />
        </label>

        <input
          className="form-honeypot"
          type="checkbox"
          tabIndex={-1}
          autoComplete="off"
          name="botcheck"
        />

        <div className="form-submit-row">
          <button className="button button-gold" type="submit">
            Send request
          </button>
          <p className="form-status" aria-live="polite" />
        </div>
      </form>
    </section>
  );
}
