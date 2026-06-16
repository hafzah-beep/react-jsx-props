import Welcome from "./components/Welcome";
import UserCard from "./components/UserCard";

function App() {
  return (
    <div>
      <Welcome />

      <h2>Daftar Pengguna</h2>

      <UserCard
        name="Dharam"
        email="dharam@gmail.com"
      />

      <UserCard
        name="Rahul"
        email="rahul@gmail.com"
      />
    </div>
  );
}

export default App;