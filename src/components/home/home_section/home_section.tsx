import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { SectionLabel } from "@/components/ui/SectionLabel/SectionLabel";
import styles from "./home_section.module.css";

export function HomeSection() {
  return (
    <section className={styles.section} aria-labelledby="home-section-title">
      <div className={`container-site ${styles.grid}`}>
        <div className={styles.content}>
          <SectionLabel>About MRPMACHINE</SectionLabel>

          <h1 id="home-section-title" className={styles.title}>
            Industrial MRP &amp; Batch Coding Specialists.
          </h1>

          <p className={styles.text}>
            MRPMACHINE engineers and supplies industrial thermal inkjet,
            continuous inkjet, fiber laser, and thermal transfer coding systems
            for continuous packaging lines. From pharmaceuticals to FMCG, we
            deliver reliable MRP, batch, and expiry printing backed by on-site
            installation and technical support.
          </p>

          <div className={styles.actions}>
            <ButtonLink href="/#quote" className="tracking-wide uppercase">
              Request a Quote
            </ButtonLink>
          </div>
        </div>

        <figure className={styles.videoCard}>
          <video
            className={styles.video}
            src="/videos/videojet printer.mp4"
            controls
            playsInline
            preload="metadata"
            aria-label="MRP coding printer printing on a running packaging line"
          >
            Your browser does not support the video tag.
          </video>

          <figcaption className={styles.caption}>
            <span className={styles.dot} aria-hidden="true" />
            Your Production Matters
          </figcaption>
        </figure>
      </div>
    </section>
  );
}