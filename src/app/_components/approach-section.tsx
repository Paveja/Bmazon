const principles = [
  {
    title: 'Clear by design',
    description: 'A focused experience that keeps the important things in view.',
  },
  {
    title: 'Simple from the start',
    description: 'Easy to understand, with no extra steps to get in your way.',
  },
  {
    title: 'Made for everyday',
    description: 'Thoughtful details that feel natural in your daily routine.',
  },
];

export default function ApproachSection() {
  return (
    <section
      aria-labelledby="approach-title"
      className="border-border border-t py-16 sm:py-20 lg:py-24"
      id="approach"
    >
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2
            className="font-heading max-w-lg text-3xl leading-9 text-balance sm:text-4xl sm:leading-10"
            id="approach-title"
          >
            Thoughtful in the details.
          </h2>
          <p className="mt-4 max-w-prose text-base leading-7 text-pretty">
            The best experiences feel clear, useful, and easy to return to.
          </p>
        </div>
        <ul className="grid gap-8 sm:grid-cols-3 sm:gap-6">
          {principles.length === 0 ? (
            <li className="border-border col-span-full border-t py-6 text-base leading-7">
              No product details are available yet.
            </li>
          ) : (
            principles.map((principle, index) => (
              <li
                className="border-border motion-safe:animate-rise border-t pt-5"
                key={principle.title}
                style={{ animationDelay: `${(index + 1) * 80}ms` }}
              >
                <h3 className="font-heading text-xl leading-7">{principle.title}</h3>
                <p className="mt-3 text-base leading-7">{principle.description}</p>
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  );
}
