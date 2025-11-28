function Hobbies({ hobbies }) {
  return (
    <ul>
      {hobbies.map((hobby, i) => (
        <li key={i}>{hobby}</li>
      ))}
    </ul>
  );
}

export default Hobbies;