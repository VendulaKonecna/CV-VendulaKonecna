import JobsSection from "./JobsSection";
import SkillSection from "./SkillSection";

const jobs = [
    {
        title: "Rodičovská péče (Kariérní pauza)",
        period: "09/2018 - 02/2025",
    },
    {
        title: "Tiskařka",
        period: "03/2014 - 09/2017",
    },
];

const skills = [
  "HTML, CSS, JavaScript",
  "React – základní pojmy (komponenty)",
  "Git, GitHub, VSCode",
];

const CvSection = () => {
    return (
    <section className="cv-section">
      <JobsSection jobs={jobs} />
      <SkillSection skills={skills} />
    </section>
  )
}

export default CvSection;