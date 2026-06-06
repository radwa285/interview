
"use client";

import { useEffect, useState } from "react";
import UserTable from "../components/userTable"
import UserData from "../components/userData";
import SearchBar from "../components/searchBar";
import CityFilter from "../components/cityFilter";
import { getUsers } from "../services/usersApi";

export default function Page() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

 
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
 fetchData();
  }, []);

  const cities = [...new Set(users.map(u => u.address.city))];
  const filteredUsers = users.filter((user) => {
    const matchSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchCity = selectedCity === "" || user.address.city === selectedCity;
    return matchSearch && matchCity;
  });
 
  if (error) return <p className=' d-flex justify-content-center mt-5'>{error}</p>;

  const isSearching =
  searchTerm.trim() !== "" || selectedCity !== "";

  const isEmpty =
  !loading &&
  isSearching &&
  filteredUsers.length === 0;

  return (
    <div>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      <CityFilter cities={cities} selectedCity={selectedCity} setSelectedCity={setSelectedCity}/>
      <UserTable users={filteredUsers} loading={loading} isEmpty={isEmpty}onSelectUser={setSelectedUser}/>
      <UserData user={selectedUser} onClose={() => setSelectedUser(null)}/>
    </div>
  );
}