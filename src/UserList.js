import react , {useState, useEffect} from "react";
import axios from "axios";

function UserList(){

  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>List of Users Name and Email</h2>

      <ul>
        {listOfUser.map((user) => (
          <li key={user.id}>
           {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );

}
export default UserList;