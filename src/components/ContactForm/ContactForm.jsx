import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router";

import ContactInput from "../ContactInput/ContactInput";
import validateInput from "./validation";

import './style.scss';

import { LanguageContext } from "../../contexts/LanguageContext.jsx";

export default function ContactForm({ handleAddNewContact }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setError] = useState({});

  const navigate = useNavigate();
  const {language} = useContext(LanguageContext);

  useEffect(() => {
    setFirstName("");
    setLastName("");
    setPhone("");
    setError({});
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateInput({ firstName, lastName, phone });
    if (Object.keys(validationErrors).length > 0) {
      setError(validationErrors);
      return;
    }

    const newContact = {
      firstName,
      lastName,
      phone,
    };

    handleAddNewContact(newContact);

    navigate("/list");
  };

  const handleCancel = () => {
    navigate("/list");
  }

  return (
    <div className="add-contact-form">
      <h2>
        {language === "UA" ? "Додати контакт" : "Add contact"}
      </h2>

      <form onSubmit={handleSubmit}>
        <ContactInput
          label={language === "UA" ? "Імʼя:" : "Name:"}
          id="firstName"
          type="text"
          value={firstName}
          placeholder={language === "UA" ? "Введіть імʼя" : "Enter name"}
          onChange={(e) => setFirstName(e.target.value)}
          onError={errors.firstName}
        />

        <ContactInput
          label={language === "UA" ? "Прізвище:" : "Last Name:"}
          id="lastName"
          type="text"
          value={lastName}
          placeholder={language === "UA" ? "Введіть прізвище" : "Enter last name"}
          onChange={(e) => setLastName(e.target.value)}
          onError={errors.lastName}
        />

        <ContactInput
          label={language === "UA" ? "Телефон:" : "Phone:"}
          id="phone"
          type="tel"
          value={phone}
          placeholder="+380..."
          maxLength={13}
          onChange={(e) => setPhone(e.target.value)}
          onError={errors.phone}
        />

        <div className="form-actions">
          <button type="button" onClick={handleCancel}>
            {language === "UA" ? "Відміна" : "Cancel"}
          </button>
          <button type="submit">
            {language === "UA" ? "Зберегти" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
