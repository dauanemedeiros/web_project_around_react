import { useState } from "react";
import Popup from "../Popup/Popup";
import NewCard from "../NewCard/NewCard";
import EditProfile from "../EditProfile/EditProfile";
import EditAvatar from "../EditAvatar/EditAvatar";
import Card from "../Card/Card";
import ImagePopup from "../ImagePopup/ImagePopup";
import RemoveCard from "../RemoveCard/RemoveCard";
import avatarImage from "../../../images/avatar.jpg";

function Main() {
  // Dados do perfil
  const [currentUser, setCurrentUser] = useState({
    name: "Jacques Cousteau",
    description: "Explorador",
  });

  const [avatar, setAvatar] = useState(avatarImage);

  // Lista de cartões
  const [cards, setCards] = useState([
    {
      _id: "1",
      name: "Vale do Yosemite",
      link: "https://images.unsplash.com/photo-1472396961693-142e6e269027",
      isLiked: false,
    },
    {
      _id: "2",
      name: "Lago Louise",
      link: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      isLiked: false,
    },
    {
      _id: "3",
      name: "Montanhas",
      link: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
      isLiked: false,
    },
  ]);

  // Controle dos pop-ups
  const [popup, setPopup] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  // Abrir e fechar pop-ups
  function handleOpenPopup(popupData) {
    setPopup(popupData);
  }

  function handleClosePopup() {
    setPopup(null);
    setSelectedCard(null);
    setSelectedImage(null);
  }

  // Atualizar perfil
  function handleUpdateUser(userData) {
    setCurrentUser(userData);
    handleClosePopup();
  }

  // Atualizar avatar
  function handleUpdateAvatar(avatarLink) {
    setAvatar(avatarLink);
    handleClosePopup();
  }

  // Adicionar cartão
  function handleAddCard(cardData) {
    const newCard = {
      ...cardData,
      _id: Date.now().toString(),
      isLiked: false,
    };

    setCards((currentCards) => [newCard, ...currentCards]);
    handleClosePopup();
  }

  // Curtir e descurtir cartão
  function handleCardLike(cardId) {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card._id === cardId
          ? { ...card, isLiked: !card.isLiked }
          : card
      )
    );
  }

  // Abrir confirmação de exclusão
  function handleOpenDeletePopup(card) {
    setSelectedCard(card);

    handleOpenPopup({
      title: "Tem certeza?",
      children: (
        <RemoveCard
          onConfirm={() => handleDeleteCard(card._id)}
          onClose={handleClosePopup}
        />
      ),
    });
  }

  // Excluir cartão
  function handleDeleteCard(cardId) {
    setCards((currentCards) =>
      currentCards.filter((card) => card._id !== cardId)
    );

    handleClosePopup();
  }

  // Abrir imagem ampliada
  function handleCardClick(card) {
    setSelectedImage(card);
  }

  // Configuração dos pop-ups
  const newCardPopup = {
    title: "Novo cartão",
    children: <NewCard onAddCard={handleAddCard} />,
  };

  const editProfilePopup = {
    title: "Editar perfil",
    children: (
      <EditProfile
        currentUser={currentUser}
        onUpdateUser={handleUpdateUser}
      />
    ),
  };

  const editAvatarPopup = {
    title: "Alterar foto de perfil",
    children: (
      <EditAvatar onUpdateAvatar={handleUpdateAvatar} />
    ),
  };

  return (
    <main className="content">
      <section className="profile page__section">
        <img
          className="profile__image"
          src={avatar}
          alt="Avatar"
          onClick={() => handleOpenPopup(editAvatarPopup)}
        />

        <div className="profile__info">
          <h1 className="profile__title">
            {currentUser.name}
          </h1>

          <button
            aria-label="Editar perfil"
            className="profile__edit-button"
            type="button"
            onClick={() => handleOpenPopup(editProfilePopup)}
          ></button>

          <p className="profile__description">
            {currentUser.description}
          </p>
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
          {cards.map((card) => (
            <Card
              card={card}
              key={card._id}
              onCardLike={handleCardLike}
              onCardDelete={handleOpenDeletePopup}
              onCardClick={handleCardClick}
            />
          ))}
        </ul>
      </section>

      {popup && (
        <Popup
          title={popup.title}
          onClose={handleClosePopup}
        >
          {popup.children}
        </Popup>
      )}

      {selectedImage && (
        <ImagePopup
          name={selectedImage.name}
          link={selectedImage.link}
          onClose={handleClosePopup}
        />
      )}
    </main>
  );
}

export default Main;