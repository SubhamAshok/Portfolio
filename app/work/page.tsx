"use client";

import constants from "../constants";
import PageWrapper from "../components/PageWrapper";

export default function WorkPage() {
  const projects = constants.projects;

  return (
    <PageWrapper>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-12 text-center">{constants.pageHeadingsConfig.work}</h1>
      <ol className="relative border-s border-gray-700">
        {projects.map((project, idx) => (
          <li className="mb-10 ms-6" key={idx}>
            <div className="absolute flex items-center justify-center w-3 h-3 rounded-full -start-1.5 ring-4 ring-gray-900 bg-blue-500"></div>
            <time className="block mb-2 text-sm font-normal leading-none text-gray-400">{project.date}</time>
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2">{project.name}</h3>
            {project.githubUrl && (
              <p className="mb-2">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline flex items-center">
                  {constants.globalConfig.githubRepositoryLinkText}
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 ml-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </a>
              </p>
            )}
            <ul className="list-disc list-inside mb-4 text-base font-normal text-gray-300">
              {project.description.map((desc, descIdx) => (
                <li key={descIdx} className="mb-1 text-justify">{desc}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-4">
              {project.stack.map((stack, id) => (
                <span key={id} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors duration-200">
                  {stack}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </PageWrapper>
  );
}
