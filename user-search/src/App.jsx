import { users } from "./data/users";
import useSearch from "./hooks/useSearch";
import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";

function App() {
  const { searchTerm, setSearchTerm, filteredData } = useSearch(users);

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Directory</h1>

      <SearchBar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
      />

      <p>Showing Products: {filteredData.length}</p>

      <UserList users={filteredData} />
    </div>
  );
}

export default App;
