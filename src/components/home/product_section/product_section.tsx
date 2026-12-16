import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { SectionLabel } from "@/components/ui/SectionLabel/SectionLabel";
import { products } from "@/data/products";
import { ProductCard } from "./product_card";
import styles from "./product_section.module.css";

export function ProductSection() {
  return (
    <section
      id="products"
      className={styles.section}
      aria-labelledby="product-section-title"
    >
      <div className="container-site">
        <div className={styles.header}>
          <div className={styles.heading}>
            <SectionLabel>Machine Lineup</SectionLabel>
            <h2 id="product-section-title" className={styles.title}>
              MRP &amp; Batch Coding Printers
            </h2>
          </div>

          <p className={styles.intro}>
            Select the coding technology matched to your packaging substrate,
            line throughput, and factory environment.
          </p>
        </div>

        <ul className={styles.grid}>
          {products.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>

        <div className={styles.more}>
          <ButtonLink href="/products" variant="outline">
            Explore Products
            <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}