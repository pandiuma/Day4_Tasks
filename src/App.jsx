import Message from "./components/Message";
import UserInfo from "./components/UserInfo";
import Person from "./components/Person";
import StudentStatus from "./components/StudentStatus";
import Welcome from "./components/Welcome";
import Hobbies from "./components/Hobbies";
import UserCard from "./components/UserCard";
import Greeting from "./components/Greeting";
import ColoredText from "./components/ColoredText";
import AlertButton from "./components/AlertButton";
import Card from "./components/Card";
import Child from "./components/Child";




function Parent() {
  const user = {
    name: "Uma",
    email: "uma@gmail.com",
    phone: "123-456-7890",
  };

  const hobbies = ["Reading", "Coding", "Traveling"];
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Props Examples</h1>
      <Message message="Hello from Message Component!" />
      <UserInfo name="Uma" age={28} />
      <Person name="Uma" city="Cumbum" />
      <StudentStatus isStudent={true} />
      <Welcome />
      <Welcome name="Deepak" />
      <Hobbies hobbies={hobbies} />
      <UserCard user={user} />
      <Greeting name="Priya" />
      <Greeting />
      <ColoredText text="This is blue text!" color="blue" />
      <AlertButton onClick={() => alert("Button Clicked!")} />
      <Card title="My Card" description="This card is reusable!" />
      <Child text="Message to Child 1" />
      <Child text="Message to Child 2" />
    </div>
  );
}
export default Parent;

