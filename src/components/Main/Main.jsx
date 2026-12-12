import { useState } from "react";
import Popup from "../Popup/Popup";
import NewCard from "../NewCard/NewCard";
import EditProfile from "../EditProfile/EditProfile";
import EditAvatar from "../EditAvatar/EditAvatar";
import avatarImage from "../../../images/avatar.jpg";

function Main() {
  const [popup, setPopup] = useState(null);

  // Configurações dos pop-ups
  const newCardPopup = {
    title: "Novo cartão",
    children: <NewCard />,
  };

  const editProfilePopup = {
    title: "Editar perfil",
    children: <EditProfile />,
  };

  const editAvatarPopup = {
    title: "Alterar foto de perfil",
    children: <EditAvatar />,
  };

  // Abre o pop-up escolhido
  function handleOpenPopup(popup) {
    setPopup(popup);
  }

  // Fecha o pop-up
  function handleClosePopup() {
    setPopup(null);
  }

  return (
    <main className="content">
      <section className="profile page__section">
        <img
          className="profile__image"
          src={avatarImage}
          alt="Avatar"
        />

        <div className="profile__info">
          <h1 className="profile__title">Jacques Cousteau</h1>

          <button
            aria-label="Editar perfil"
            className="profile__edit-button"
            type="button"
            onClick={() => handleOpenPopup(editProfilePopup)}
          ></button>

          <p className="profile__description">Explorador</p>
        </div>

        <button
          aria-label="Adicionar cartão"
          className="profile__add-button"
          type="button"
          onClick={() => handleOpenPopup(newCardPopup)}
        ></button>
      </section>

      <section className="cards page__section">
        <ul className="cards__list">
          <li className="card">
            <img className="card__image" src="" alt="" />

            <button
              aria-label="Excluir cartão"
              className="card__delete-button"
              type="button"
            ></button>

            <div className="card__description">
              <h2 className="card__title"></h2>

              <button
                aria-label="Botão de curtir"
                className="card__like-button"
                type="button"
              ></button>
            </div>
          </li>
        </ul>
      </section>

      {/* Pop-up exibido quando um dos botões é clicado */}
      {popup && (
        <Popup
          onClose={handleClosePopup}
          title={popup.title}
        >
          {popup.children}
        </Popup>
      )}
    </main>
  );
}

export default Main;