import React, { useContext } from "react";
import { FaTrash } from "react-icons/fa";

import './styles.scss';

import { LanguageContext } from "../../contexts/LanguageContext.jsx";

export default function ContactsList({ contact, onDelete }) {
  const {language} = useContext(LanguageContext);

  return (
    <div className="contacts-list">
      <h2>
        {language === "UA" ? "Список контактів" : "Contact list"}
      </h2>

      {contact.length === 0 ? (
        <div className="contacts-list-alert">
          {language === "UA" ? "Немає жодного контакту, створіть хоча б один!" : "There is no contact, please create at least one!"}
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>
                {language === "UA" ? "Ім’я" : "Name"}
              </th>
              <th>{language === "UA" ? "Прізвище" : "Last Name"}</th>
              <th>{language === "UA" ? "Телефон" : "Phone"}</th>
              <th>{language === "UA" ? "Дії" : "Action"}</th>
            </tr>
          </thead>
          <tbody>
            {contact.map((item) => (
              <tr key={item.id}>
                <td>
                  {item.firstName}
                </td>
                <td>
                  {item.lastName}
                </td>
                <td>
                  {item.phone}
                </td>
                <td>
                  <button onClick={() => onDelete(item.id)}>
                    <FaTrash size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
