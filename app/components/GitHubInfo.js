"use client";

export default function GitHubInfo() {
  return (
    <div style={{ margin: "1rem 0", maxWidth: "700px", lineHeight: 1.6 }}>
      <p>
        This project is for my CSCI 331 NextJS homework. For my final project,
        I’m planning to build a{" "}
        <strong>course planner / degree tracker web app</strong> that helps
        students see their progress toward graduation and plan future
        semesters.
      </p>

      <p>
        The app will allow a student to enter completed courses, track which
        requirements they’ve satisfied, and experiment with future schedules.
        Using NextJS on the front end and Node/Next API routes on the backend,
        I’d like to connect to our course server’s MySQL/MariaDB database (for
        example, using my <code>db41</code> database) so each user can save
        their plan and reload it later. The site will showcase features like:
      </p>

      <ul>
        <li>Dynamic React components for adding/removing planned courses</li>
        <li>Server-side logic to compute credits and requirement completion</li>
        <li>
          A clean, responsive UI to visualize degree progress across semesters
        </li>
      </ul>

      <p>
        You can view the source code for this NextJS homework assignment on
        GitHub:{" "}
        <a
          href="https://github.com/OlinLe/CSCI331-Web-Design"
          style={{ color: "blue", textDecoration: "underline" }}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub repository for this project
        </a>
        .
      </p>
    </div>
  );
}

