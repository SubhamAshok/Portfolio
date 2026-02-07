import PageWrapper from "../components/PageWrapper";
import constants from '../constants';

const ArtworkPage = () => {
  const projects = constants.behanceProjects;

  return (
    <PageWrapper>
      <h1 className="text-4xl font-bold text-center mb-12 text-white">{constants.pageHeadingsConfig.artwork}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
        {projects.map((project, index) => (
          <div key={index} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <iframe
              src={project.iframe}
              height="500"
              width="100% "
              allowFullScreen
              loading="lazy"
              allow="clipboard-write"
              referrerPolicy="strict-origin-when-cross-origin"
              scrolling="no"
            ></iframe>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
};

export default ArtworkPage;