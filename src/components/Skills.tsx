
import { SkillsSection } from "./sections/SkillsSection";
import { Gallery4 } from "./ui/gallery4";

const demoData = {
  title: "Skills",
  description: "My Technical Stack",
};

const Skills = () => {
  return (
    <section
      className="w-[95%] min-h-screen mx-auto flex items-center py-16"
      id="skills"
    >
      <div className="w-full lg:w-[90%] mx-auto bg-white-600 shadow-xxl text-cyan-800 rounded-lg">
        <Gallery4 data={demoData} />
        <SkillsSection />
      </div>
    </section>
  );
};

export default Skills;
