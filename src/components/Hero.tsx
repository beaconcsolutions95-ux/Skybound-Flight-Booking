// Presentational hero component.
export default function Hero() {
  return (
    <section className="relative min-h-[660px] overflow-hidden bg-[#172234] pb-36 pt-36 text-white lg:min-h-[710px] lg:pb-48 lg:pt-40">
      <img
        src="/skybound-hero.png"
        alt="Airplane wing above clouds at sunrise"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,18,32,.82)_0%,rgba(9,18,32,.38)_48%,rgba(9,18,32,.08)_100%)]" />
      <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-white/75">
            Make the world feel closer
          </p>
          <h1 className="font-display text-5xl leading-[.98] tracking-[-0.04em] sm:text-6xl lg:text-[78px]">
            Your next chapter
            <br />
            starts in the sky.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/80 lg:text-lg">
            Thoughtful journeys, warm Australian hospitality and more ways to explore the places
            you love.
          </p>
        </div>
      </div>
    </section>
  );
}
