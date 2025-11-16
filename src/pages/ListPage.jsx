import React from 'react';
import ContactsList from '../components/ContactList/ContactsList';

function ListPage({ contacts, handleDeleteContact }) {
  return (
    <>
      <ContactsList contact={contacts} onDelete={handleDeleteContact} />
    </>
  );
}

export default ListPage;
