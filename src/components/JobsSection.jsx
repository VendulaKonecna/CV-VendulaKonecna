const JobsSection = ({jobs}) => {
    return (
    <section className="cv-section">
        <h2>Pracovní zkušenosti</h2>
        <ul>
            {jobs.map((job, index) => (
                <li key={index} className="work-item">
                    <div className="work-item-content">
                        <span className="work-item-title">
                            {job.title}
                        </span>
                        <span className="work-item-period">
                            {job.period}
                        </span>
                    </div>
                </li>
            ))}
        </ul>    
    </section>
    )
}

export default JobsSection