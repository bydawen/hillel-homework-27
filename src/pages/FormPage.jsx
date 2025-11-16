import React from 'react';
import ContactForm from '../components/ContactForm/ContactForm';

function FormPage({ handleAddNewContact }) {
  return (
    <>
      <ContactForm handleAddNewContact={handleAddNewContact} />
    </>
  );
}

export default FormPage;
