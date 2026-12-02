import Hero from "./hero";

export default function Home() {
  return (
    <>
      <div className="grain" aria-hidden="true" />

      <Hero />

      <section id="contact">
        <span className="eyebrow">Contact</span>
        <h2>
          Let&apos;s talk.
          <br />
          <em>We got you.</em>
        </h2>
        <a className="mail" href="mailto:hello@orbitstudio.co">
          hello@orbitstudio.co
        </a>
      </section>
    </>
  );
}
