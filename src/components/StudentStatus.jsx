function StudentStatus({ isStudent }) {
  return <p>{isStudent ? "Student" : "Not a Student"}</p>;
}

export default StudentStatus;