import { cx } from "./cx";

/** Bar and gap widths in turn, starting with a bar. */
const pattern = [
  1, 1, 5, 2, 1, 6, 2, 1, 4, 3, 1, 3, 4, 1, 2, 2, 4, 2, 1, 5, 3, 1, 1, 1, 4, 2,
  4, 3, 2, 1, 3, 4, 1, 1, 5, 2, 3, 1, 2, 5, 1, 3, 4, 1, 2, 2, 5, 3, 4,
];
const length = pattern.reduce((sum, width) => sum + width, 0);

const bars = pattern.flatMap((width, index) =>
  index % 2 === 0
    ? [{ at: pattern.slice(0, index).reduce((a, b) => a + b, 0), width }]
    : [],
);

type BarcodeProps = {
  direction?: "horizontal" | "vertical";
  /** Sets the width and height. The bars stretch to fill them. */
  className?: string;
};

/** Decoration only. It does not encode anything. */
export function Barcode({ direction = "horizontal", className }: BarcodeProps) {
  const vertical = direction === "vertical";

  return (
    <svg
      aria-hidden
      viewBox={vertical ? `0 0 10 ${length}` : `0 0 ${length} 10`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={cx("fill-barcode", className)}
    >
      {bars.map(({ at, width }) =>
        vertical ? (
          <rect key={at} x="0" y={at} width="10" height={width} />
        ) : (
          <rect key={at} x={at} y="0" width={width} height="10" />
        ),
      )}
    </svg>
  );
}
