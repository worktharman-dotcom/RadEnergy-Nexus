import type { SVGProps } from "react";

function IconBase(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    />
  );
}

export function IconAmazon(props: SVGProps<SVGSVGElement>) {
  return (
    <IconBase {...props}>
      <path d="M4 7h16v10H4z" />
      <path d="M8 11h8M8 14h5" />
    </IconBase>
  );
}

export function IconShopify(props: SVGProps<SVGSVGElement>) {
  return (
    <IconBase {...props}>
      <path d="M8 7l-2 14h12L16 7l-4-3-4 3z" />
      <path d="M12 4v17" />
    </IconBase>
  );
}

export function IconMeta(props: SVGProps<SVGSVGElement>) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8M12 8v8" />
    </IconBase>
  );
}

export function IconKlaviyo(props: SVGProps<SVGSVGElement>) {
  return (
    <IconBase {...props}>
      <path d="M4 6h16v12H4z" />
      <path d="M8 10h8M8 14h5" />
    </IconBase>
  );
}

export function IconGorgias(props: SVGProps<SVGSVGElement>) {
  return (
    <IconBase {...props}>
      <path d="M6 8h12v9H6z" />
      <path d="M9 12h6M9 15h4" />
    </IconBase>
  );
}

const icons = {
  amazon: IconAmazon,
  shopify: IconShopify,
  meta: IconMeta,
  klaviyo: IconKlaviyo,
  gorgias: IconGorgias,
} as const;

export function PlatformIcon({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const Cmp = icons[id as keyof typeof icons] ?? IconKlaviyo;
  return <Cmp className={className} />;
}
