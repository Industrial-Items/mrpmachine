import { SectionLabel } from "@/components/ui/SectionLabel/SectionLabel";
import { products } from "@/data/products";
import styles from "./comparison_section.module.css";

const columns = [
  "Model",
  "Technology",
  "Max Speed",
  "Resolution",
  "Primary Substrates",
];

export function ComparisonSection() {
  return (
    <section
      id="comparison"
      className={styles.section}
      aria-labelledby="comparison-section-title"
    >
      <div className="container-site">
        <div className={styles.heading}>
          <SectionLabel>Engineering Matrix</SectionLabel>
          <h2 id="comparison-section-title" className={styles.title}>
            Quick Model Comparison
          </h2>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption className="sr-only">
              Comparison of MRPMACHINE coding printer models
            </caption>

            <thead className={styles.head}>
              <tr>
                {columns.map((column) => (
                  <th key={column} scope="col" className={styles.headCell}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.slug} className={styles.row}>
                  <th scope="row" className={styles.model}>
                    {product.model}
                  </th>
                  <td data-label="Technology" className={styles.cell}>
                    {product.technology}
                  </td>
                  <td
                    data-label="Max Speed"
                    className={`${styles.cell} ${styles.mono}`}
                  >
                    {product.maxSpeed}
                  </td>
                  <td
                    data-label="Resolution"
                    className={`${styles.cell} ${styles.mono} ${styles.highlight}`}
                  >
                    {product.resolution}
                  </td>
                  <td data-label="Primary Substrates" className={styles.cell}>
                    {product.substrates}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}