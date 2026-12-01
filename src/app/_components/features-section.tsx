import PhoneIllustration from './phone-illustration';

const features = [
  {
    title: '[Benefit one]',
    description: 'Describe a specific, truthful benefit of [product name].',
    surface: 'bg-feature-lime',
  },
  {
    title: '[Benefit two]',
    description: 'Explain how [product name] helps [target audience].',
    surface: 'bg-feature-lilac',
  },
  {
    title: '[Benefit three]',
    description: 'Add another real product benefit or differentiator.',
    surface: 'bg-feature-coral',
  },
];

export default function FeaturesSection() {
  return (
    <section aria-labelledby="features-title" className="border-border border-y" id="features">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:px-16 lg:py-24">
        <div>
          <h2
            className="font-heading max-w-xl text-3xl leading-9 text-balance sm:text-4xl sm:leading-10"
            id="features-title"
          >
            Made for [your audience].
          </h2>
          <p className="mt-4 max-w-prose text-base leading-7 text-pretty">
            Introduce [product name] and the value it brings in one concise sentence.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {features.length === 0 ? (
              <li className="border-border col-span-full border-t py-6 text-base leading-7">
                Product features will appear here soon.
              </li>
            ) : (
              features.map((feature) => (
                <li
                  key={feature.title}
                  className={`${feature.surface} text-foreground rounded-[var(--radius-container)] p-5`}
                >
                  <h3 className="font-heading text-xl leading-7">{feature.title}</h3>
                  <p className="mt-2 text-base leading-7">{feature.description}</p>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="bg-feature-lilac grid place-items-center rounded-[var(--radius-container)] p-8 sm:p-10 lg:min-h-[520px]">
          <PhoneIllustration />
        </div>
      </div>
    </section>
  );
}
