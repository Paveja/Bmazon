export default function PhoneIllustration() {
  return (
    <svg
      role="img"
      aria-labelledby="phone-title phone-description"
      className="h-auto w-full max-w-[240px]"
      viewBox="0 0 280 540"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="phone-title">iPhone-style product screen illustration</title>
      <desc id="phone-description">
        A black and white phone mockup showing colorful, simple product cards.
      </desc>
      <rect x="14" y="8" width="252" height="524" rx="38" fill="var(--color-primary)" />
      <rect x="22" y="16" width="236" height="508" rx="31" fill="var(--color-background)" />
      <rect x="103" y="26" width="74" height="17" rx="9" fill="var(--color-primary)" />
      <text
        x="42"
        y="82"
        fill="var(--color-primary)"
        fontFamily="Arial, sans-serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="1.4"
      >
        YOUR PRODUCT
      </text>
      <text
        x="42"
        y="116"
        fill="var(--color-primary)"
        fontFamily="Arial, sans-serif"
        fontSize="26"
        fontWeight="700"
      >
        Overview
      </text>
      <rect x="42" y="139" width="196" height="102" rx="14" fill="var(--color-feature-lime)" />
      <text
        x="58"
        y="179"
        fill="var(--color-primary)"
        fontFamily="Arial, sans-serif"
        fontSize="16"
        fontWeight="700"
      >
        Benefit one
      </text>
      <text x="58" y="202" fill="var(--color-primary)" fontFamily="Arial, sans-serif" fontSize="13">
        Add a short benefit
      </text>
      <rect x="42" y="258" width="92" height="102" rx="14" fill="var(--color-feature-lilac)" />
      <rect x="146" y="258" width="92" height="102" rx="14" fill="var(--color-feature-coral)" />
      <circle cx="65" cy="283" r="7" fill="var(--color-primary)" />
      <circle cx="169" cy="283" r="7" fill="var(--color-primary)" />
      <rect x="58" y="309" width="58" height="6" rx="3" fill="var(--color-primary)" />
      <rect x="58" y="325" width="43" height="5" rx="2.5" fill="var(--color-primary)" />
      <rect x="162" y="309" width="58" height="6" rx="3" fill="var(--color-primary)" />
      <rect x="162" y="325" width="43" height="5" rx="2.5" fill="var(--color-primary)" />
      <rect
        x="42"
        y="378"
        width="196"
        height="76"
        rx="14"
        fill="var(--color-background)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <circle cx="65" cy="405" r="7" fill="var(--color-primary)" />
      <rect x="83" y="400" width="115" height="6" rx="3" fill="var(--color-primary)" />
      <rect x="83" y="417" width="82" height="5" rx="2.5" fill="var(--color-primary)" />
    </svg>
  );
}
