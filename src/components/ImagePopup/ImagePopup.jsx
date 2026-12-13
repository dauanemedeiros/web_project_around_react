function ImagePopup({ name, link, onClose }) {
  return (
    <div
      className="popup popup_opened"
      onClick={onClose}
    >
      <div
        className="popup__container popup__container_image"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          aria-label="Fechar imagem"
          className="popup__close"
          type="button"
          onClick={onClose}
        ></button>

        <img
          className="popup__image"
          src={link}
          alt={name}
        />

        <p className="popup__caption">{name}</p>
      </div>
    </div>
  );
}

export default ImagePopup;