"use client";
import Modal from "react-bootstrap/Modal";
import '../styles/userData.css';
export default function UserData({ user, onClose}) {
  return (
    <Modal show={!!user} onHide={onClose} animation={false} centered  backdrop={false}>
      <Modal.Header closeButton>
        <Modal.Title style={{color:"#f4b63f"}}>User Details</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {user && (
          <>
            <p>Name:<span>{user.name}</span></p>
            <p>Username:<span>{user.username}</span></p>
            <p>Email: <span>{user.email}</span></p>
            <p>Phone:<span>{user.phone}</span> </p>
            <p>Website:<span>{user.website}</span></p>
            <hr />

            <h5>Address</h5>
            <span>{user.address.city}</span>
            <hr />

            <h5>Company</h5>
            <span>{user.company.name}</span>
          </>
        )}
      </Modal.Body>
    </Modal>
  );
}