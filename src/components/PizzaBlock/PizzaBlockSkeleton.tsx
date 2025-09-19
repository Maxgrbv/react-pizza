import React from "react";
import ContentLoader from "react-content-loader";

export function PizzaBlockSkeleton() {
  return (
    <ContentLoader
      className="pizza-block"
      speed={2}
      width={280}
      height={500}
      viewBox="0 0 280 500"
      backgroundColor="#f3f3f3"
      foregroundColor="#ecebeb"
    >
      <circle cx="134" cy="136" r="125" />
      <rect x="0" y="280" rx="5" ry="5" width="280" height="28" />
      <rect x="0" y="329" rx="5" ry="5" width="280" height="89" />
      <rect x="0" y="436" rx="5" ry="5" width="95" height="30" />
      <rect x="127" y="438" rx="25" ry="25" width="152" height="45" />
    </ContentLoader>
  );
}
