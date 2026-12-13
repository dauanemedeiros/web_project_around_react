function Popup({ onClose, title, children }) {
  return (
    <div className="popup popup_is-opened">
      <div className={!title ? "popup__content popup__content_content_image" : "popup__content"}>
        <button
          aria-label="Fechar"
          className="popup__close"
          type="button"
          onClick={onClose}
        ></button>

        {title && <h3 className="popup__title">{title}</h3>}

        {children}
      </div>
    </div>
  );
}

export default Popup;