import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import type { Product } from "@/types/product";
import styles from "./product_card.module.css";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageBox}>
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className={styles.image}
        />
      </div>

      <div className={styles.meta}>
        <p className={styles.series}>{product.series}</p>
        <span className={styles.tag}>{product.tag}</span>
      </div>

      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.description}>{product.description}</p>

      <dl className={styles.specs}>
        {product.specs.map((spec) => (
          <div key={spec.label} className={styles.spec}>
            <dt className={styles.specLabel}>{spec.label}</dt>
            <dd className={styles.specValue}>{spec.value}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.footer}>
        {product.note && <p className={styles.note}>{product.note}</p>}
        <ButtonLink href="/#quote" size="sm">
          Request a Quote
        </ButtonLink>
      </div>
    </article>
  );
}