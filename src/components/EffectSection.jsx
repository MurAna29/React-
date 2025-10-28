import { useCallback, useEffect, useState } from "react";
import Button from "./Button/Button";
import Modal from "./Modal/Modal";
import useInput from "../hooks/useinput";

export default function EffectSection() {
  const input = useInput();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    const response = await fetch("/api/users");
    const users = await response.json();
    setUsers(users);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <section>
      <h3>Effects</h3>
      <Button onClick={() => setIsModalOpen(true)}>Открыть информацию</Button>
      <Modal open={isModalOpen}>
        <h3>Hello from modal</h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate
          similique ea itaque recusandae? Et ducimus modi ullam impedit optio
          inventore iste suscipit iusto nobis aliquid! Mollitia soluta repellat
          voluptates vero.
        </p>
        <Button onClick={() => setIsModalOpen(false)}>Close modal</Button>
      </Modal>

      {loading && <p>Loading...</p>}
      {!loading && (
        <>
          <input type="text" className="controle" {...input} />
          <h4>{input.value}</h4>
          <ul>
            {users
              .filter((user) =>
                user.firstname.toLowerCase().includes(input.value.toLowerCase())
              )
              .map((user) => (
                <li key={user.id}>{user.firstname}</li>
              ))}
          </ul>
        </>
      )}
    </section>
  );
}
