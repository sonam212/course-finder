function CourseList({ courses }) {
  return courses.map((course, index) => (
    <p key={index}>
      {course.name} – {course.category}
    </p>
  ));
}

export default CourseList;
