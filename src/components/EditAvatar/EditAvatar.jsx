import { useState } from "react";

function EditAvatar({ onUpdateAvatar }) {
  const [avatarLink, setAvatarLink] = useState("");

  function handleAvatarChange(event) {
    setAvatarLink(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    onUpdateAvatar(avatarLink);
    setAvatarLink("");
  }

  return (
    <form className="popup__form" onSubmit={handleSubmit}>
      <input
        className="popup__input"
        type="url"
        name="avatar"
        placeholder="Link da nova foto"
        value={avatarLink}
        onChange={handleAvatarChange}
        required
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

export default EditAvatar;