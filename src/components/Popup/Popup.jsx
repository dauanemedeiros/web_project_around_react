import { useEffect } from "react";

function Popup({ onClose, title, children }) {
  useEffect(() => {
    function handleEscClose(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEscClose);

    return () => {
      document.removeEventListener("keydown", handleEscClose);
    };
  }, [onClose]);

  return (
    <div
      className="popup popup_is-opened"
      onClick={onClose}
    >
      <div
        className={
          !title
            ? "popup__content popup__content_content_image"
            : "popup__content"
        }
        onClick={(event) => event.stopPropagation()}
      >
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