function UserCard({ user }) {
  return (
    <div style={{ border: "1px solid red", padding: "10px" }}>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
}
export default UserCard;