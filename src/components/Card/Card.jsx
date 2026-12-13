function Card({ card, onCardLike, onCardDelete, onCardClick }) {
  return (
    <li className="card">
      <img
        className="card__image"
        src={card.link}
        alt={card.name}
        onClick={() => onCardClick(card)}
      />

      <button
        aria-label="Excluir cartão"
        className="card__delete-button"
        type="button"
        onClick={() => onCardDelete(card)}
      ></button>

      <div className="card__description">
        <h2 className="card__title">{card.name}</h2>

        <button
          aria-label="Botão de curtir"
          className={`card__like-button ${
            card.isLiked ? "card__like-button_is-active" : ""
          }`}
          type="button"
          onClick={() => onCardLike(card._id)}
        ></button>
      </div>
    </li>
  );
}

export default Card;