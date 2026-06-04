function Skills() {

  const skills = [
    {
      name: "HTML",
      level: 95
    },
    {
      name: "CSS",
      level: 90
    },
    {
      name: "JavaScript",
      level: 85
    },
    {
      name: "React",
      level: 80
    }
  ];

  return (
    <section id="skills">

      <h2>Skills</h2>

      {skills.map((skill,index)=>(
        <div
          key={index}
          className="skill"
        >

          <p>
            {skill.name}
          </p>

          <div className="bar">

            <div
              className="progress"
              style={{
                width: `${skill.level}%`
              }}
            >
              {skill.level}%
            </div>

          </div>

        </div>
      ))}

    </section>
  );
}

export default Skills;