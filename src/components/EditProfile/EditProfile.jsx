import { useState } from "react";

function EditProfile({ currentUser, onUpdateUser }) {
  const [name, setName] = useState(currentUser.name);
  const [description, setDescription] = useState(
    currentUser.description
  );

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    onUpdateUser({
      name,
      description,
    });
  }

  return (
    <form className="popup__form" onSubmit={handleSubmit}>
      <input
        className="popup__input"
        type="text"
        name="name"
        placeholder="Nome"
        value={name}
        onChange={handleNameChange}
        required
        minLength="2"
        maxLength="40"
      />

      <input
        className="popup__input"
        type="text"
        name="description"
        placeholder="Sobre mim"
        value={description}
        onChange={handleDescriptionChange}
        required
        minLength="2"
        maxLength="200"
      />

      <button
        className="popup__button"
        type="submit"
      >
        Salvar
      </button>
    </form>
  );
}

export default EditProfile;