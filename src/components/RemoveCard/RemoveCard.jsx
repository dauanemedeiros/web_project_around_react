function RemoveCard({ onConfirm, onClose }) {
  function handleSubmit(event) {
    event.preventDefault();
    onConfirm();
  }

  return (
    <form className="popup__form" onSubmit={handleSubmit}>
      <p className="popup__text">
        Tem certeza de que deseja excluir este cartão?
      </p>

      <button
        className="popup__button"
        type="submit"
      >
        Sim
      </button>

      <button
        className="popup__button"
        type="button"
        onClick={onClose}
      >
        Cancelar
      </button>
    </form>
  );
}

export default RemoveCard;