import { useState } from "react";

function NewCard({ onAddCard }) {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleLinkChange(event) {
    setLink(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    onAddCard({
      name,
      link,
    });

    setName("");
    setLink("");
  }

  return (
    <form className="popup__form" onSubmit={handleSubmit}>
      <input
        className="popup__input"
        type="text"
        name="name"
        placeholder="Título"
        value={name}
        onChange={handleNameChange}
        required
        minLength="2"
        maxLength="30"
      />

      <input
        className="popup__input"
        type="url"
        name="link"
        placeholder="Link da imagem"
        value={link}
        onChange={handleLinkChange}
        required
      />

      <button
        className="popup__button"
        type="submit"
      >
        Criar
      </button>
    </form>
  );
}

export default NewCard;