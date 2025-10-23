const SkillSection = ({skills}) => {
    return (
    <section className="cv-section">
        <h2>Dovednosti</h2>
        <ul>
            {skills.map((skill, index) => (
                <li key={index} className="work-item">
                    <span className="work-item-title">{skill}</span>
                </li>
            ))}
        </ul>    
    </section>
    )
}

export default SkillSection