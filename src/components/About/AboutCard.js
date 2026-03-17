import React from "react";
import Card from "react-bootstrap/Card";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            I am <span className="purple">Antony Mueke</span>, a Computer Science
            student passionate about building practical, technology-driven
            solutions to real-world problems. My academic journey has strengthened
            my foundation in programming, data structures, computer architecture,
            and system design, while also fueling my curiosity about emerging
            technologies.
            <br />
            <br />
            I have a strong interest in software development, artificial
            intelligence, and modern web technologies. I actively explore how
            applications are built, deployed, and scaled using contemporary tools
            and platforms. Beyond coursework, I take initiative to research,
            experiment, and deepen my understanding of how systems function from
            both a technical and architectural perspective.
            <br />
            <br />
            I am committed to continuous learning and skill development. I value
            discipline, consistency, and reflective growth, and I approach
            challenges with a problem-solving mindset. My goal is to become a
            well-rounded software professional who combines technical expertise
            with innovation, adaptability, and long-term impact.
          </p>

          <footer className="blockquote-footer">
            Antony Mueke
          </footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;