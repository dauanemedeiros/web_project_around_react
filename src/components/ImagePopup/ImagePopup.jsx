function ImagePopup({ name, link, onClose}) {
  return (
    <div className="popup popup_is-opened">
        <div className="popup__content">
        <img src={link} alt={name} className="popup__image" />
        </div>
        <button
          aria-label="Fechar"
          className="popup__close"
          type="button"
          onClick={onClose}
        ></button>
    </div>
  );
}

export default ImagePopup;