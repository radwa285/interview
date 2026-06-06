import '../styles/userTable.css';
export default function UserTable({ loading, isEmpty,users, onSelectUser }) {
  if (loading) {
    return <p className='spinner d-flex justify-content-center mt-5'></p>;
  }
  if (isEmpty) {
    return <p className='d-flex justify-content-center mt-5'>No users found</p>;
  }
  return (
    
    <table>
      <thead>
        <tr>
        <th>name</th>
         <th>email</th>
          <th>company</th>
           <th>city</th>
            <th>Details</th>
            </tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.company.name}</td>
            <td>{user.address.city}</td>
            <td>
              <button onClick={() => onSelectUser(user)}>
                Details
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}