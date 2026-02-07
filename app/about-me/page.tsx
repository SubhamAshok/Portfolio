import PageWrapper from "../components/PageWrapper";
import constants from "../constants";

export default function AboutMePage() {
  return (
    <PageWrapper>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8">{constants.aboutMeContentConfig.title}</h1>
      <section className="max-w-4xl text-base sm:text-lg text-gray-300 leading-relaxed space-y-6 mb-16">
        {constants.aboutMeContentConfig.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
        ))}
      </section>
    </PageWrapper>
  );
}
