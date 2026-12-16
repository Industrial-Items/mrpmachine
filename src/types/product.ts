export type ProductSpec = {
  value: string;
  label: string;
};

export type Product = {
  slug: string;
  model: string;
  name: string;
  series: string;
  tag: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: ProductSpec[];
  note?: string;
  technology: string;
  maxSpeed: string;
  resolution: string;
  substrates: string;
};