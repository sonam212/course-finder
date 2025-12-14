import SearchBar from "./SearchBar";
import CourseList from "./CourseList";
import { useState, useEffect } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [quote, setQuote] = useState("");

  const courses = [
    { name: "React Basics", category: "Frontend" },
    { name: "Web Design", category: "Design" },
    { name: "Digital Marketing", category: "Marketing" },
  ];

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(search.toLowerCase()) ||
    course.category.toLowerCase().includes(search.toLowerCase())
  );

useEffect(() => {
  fetch("https://api.adviceslip.com/advice")
    .then(res => res.json())
    .then(data => setQuote(data.slip.advice));
}, []);


  return (
    <div style={{ padding: "20px", color: "white", fontFamily: "Arial" }}>

      <h1>Course Finder</h1>

      <p style={{ opacity: 0.8, marginBottom: "20px" }}>
  <em>{quote}</em>
</p>


       <SearchBar
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <CourseList courses={filteredCourses} />
  </div>
);
}

export default App;
