import { useState } from "react";
import Popup from "./components/Popup/Popup";
import NewCard from "./components/Popup/components/NewCard/NewCard";

function Main() {
  const [popup, setPopup] = useState(null);

    return (
    <main className="content">
        <section className="profile page__section">
          <img className="profile__image" src="./images/avatar.jpg" alt="Avatar" />
          <div className="profile__info">
            <h1 className="profile__title">Jacques Cousteau</h1>
            <button
              aria-label="Editar perfil"
              className="profile__edit-button"
              type="button"
            ></button>
            <p className="profile__description">Explorador</p>
          </div>
          <button
            aria-label="Adicionar cartão"
            className="profile__add-button"
            type="button"
          ></button>
        </section>
        <section className="cards page__section">
          <ul className="cards__list">           
             <li className="card">
              <img className="card__image" src="" alt=""/>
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
      </main>
    )
}

export default Main