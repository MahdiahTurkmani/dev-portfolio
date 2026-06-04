import { useState } from "react";

function About() {

  const [emoji,setEmoji] =
    useState("😊");

  return (
    <section id="about">

      <h2>About Me</h2>

      <div
        style={{
          fontSize:"70px",
          cursor:"pointer"
        }}
        onMouseEnter={() =>
          setEmoji("😎")
        }
        onMouseLeave={() =>
          setEmoji("😊")
        }
      >
        {emoji}
      </div>

      <p>
       I am an Afghan woman with a background in Computer Science. I grew up in a large family and have always been a hardworking and determined person. I was accepted into Computer Science at Herat University in 2019, but I was unable to complete my degree due to university closure and personal circumstances.

I am currently married and a mother of a three-year-old daughter. Despite many challenges, I have never stopped learning.

I am passionate about web development and programming, and I am currently taking online courses and participating in bootcamps like CodeWeekend Cohort 6. My goal is to become a Full-Stack Developer, gain financial independence through online work, and support my family.

In the long term, I also hope to help other Afghan girls by sharing knowledge and creating learning opportunities in technology and education.

      </p>

    </section>
  );
}

export default About;