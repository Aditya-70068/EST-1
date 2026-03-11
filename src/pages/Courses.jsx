import { Link } from "react-router-dom";

function Courses() {

  const courses = ["DSA", "DBMS", "OS", "CN", "AI"];

  return (
    <div>
      <h2>Courses</h2>

      <ul className="courses-list">
        {courses.map((c, i) => (
          <li key={i}>
            <Link to={`/course/${c}`}>{c}</Link>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Courses;