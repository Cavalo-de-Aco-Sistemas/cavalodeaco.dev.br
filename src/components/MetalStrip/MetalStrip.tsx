import classes from './MetalStrip.module.css';

interface MetalStripProps {
  thin?: boolean;
}

export function MetalStrip({ thin }: MetalStripProps) {
  return (
    <div className={classes.root} aria-hidden>
      <div className={classes.metal} data-thin={thin || undefined} />
    </div>
  );
}
