"use client";
import Image from "next/image";
import PageWrapper from "../components/PageWrapper";
import constants from "../constants";

export default function SkillsPage() {
  return (
    <PageWrapper>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 text-center">{constants.pageHeadingsConfig.proficiencies}</h1>
      <div className="flex flex-wrap justify-center items-center gap-6 max-w-4xl">
        {constants.proficiencies.map((skill, index) => (
          <div
            key={index}
            className="group z-10 relative flex flex-col items-center justify-center p-2 rounded-lg m-3"
          >
            <Image
              src={skill.src}
              alt={skill.name}
              width={100}
              height={100}
              className="object-contain transition-all duration-200 filter brightness-75 saturate-50
                         group-hover:scale-110 group-hover:brightness-100 group-hover:saturate-100"
            />
            <span className="absolute bottom-[-2.5rem] left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-white text-sm bg-gray-700 px-2 py-1 rounded-md whitespace-nowrap text-center">
              {skill.name}
            </span>
          </div>
        ))}
      </div>

      <section className="mt-16 max-w-4xl w-full">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-16 mb-8 text-center">{constants.pageHeadingsConfig.certifications}</h2>
        <div className="flex flex-wrap gap-6 justify-center">
          {constants.certifications.map((cert, index) => (
            cert.link ? (
              <a
                key={index}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-6 rounded-lg shadow-lg text-center w-full sm:w-64 cursor-pointer transition-transform duration-200 hover:scale-105 hover:shadow-xl"
              >
                <h3 className="text-xl font-semibold mb-2 text-white">{cert.name}</h3>
                <p className="text-blue-400 text-lg">{cert.issuer}</p>
                <p className="text-gray-400 text-sm mt-1">{cert.date}</p>
              </a>
            ) : (
              <div key={index} className="bg-gray-800 p-6 rounded-lg shadow-lg text-center w-full sm:w-64">
                <h3 className="text-xl font-semibold mb-2 text-white">{cert.name}</h3>
                <p className="text-blue-400 text-lg">{cert.issuer}</p>
                <p className="text-gray-400 text-sm mt-1">{cert.date}</p>
              </div>
            )
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
