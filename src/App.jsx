import { useState, useEffect, createContext, useContext } from 'react'
import { Route, Routes, Link, useLocation, useNavigate } from 'react-router'
import './App.scss'

import ListPage from './pages/ListPage';
import FormPage from './pages/FormPage';
import Page404 from './pages/Page404';
import AuthorizationPage from './pages/AuthorizationPage';

import { ThemeContext } from "./contexts/ThemeContext.jsx";
import { LanguageContext } from "./contexts/LanguageContext.jsx";
import { AuthorizationContext } from "./contexts/AuthorizationContext.jsx";

import { FaSun, FaMoon } from "react-icons/fa";
import { LuLogOut } from "react-icons/lu";

function App() {
  const {theme, toggleTheme} = useContext(ThemeContext);
  const {language, toggleLanguage} = useContext(LanguageContext);
  const {isAuthorized, logout} = useContext(AuthorizationContext);

  const [contacts, setContacts] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  const handleAddNewContact = (newItem) => {
    setContacts([...contacts, {...newItem, id: crypto.randomUUID()}]);
  }

  const handleDeleteContact = (id) => {
    setContacts(contacts.filter((item) => item.id !== id));
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  }

  useEffect(() => {
    const contactsLibrary = localStorage.getItem("contacts");

    if (contactsLibrary) {
      setContacts(JSON.parse(contactsLibrary));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  console.log("isAuthorized:", isAuthorized);
  if (!isAuthorized) {
    return <AuthorizationPage />;
  }

  return (
    <div className="main-container">
      <h1>
        Homework 27

        <div className="header-buttons">
          <button onClick={toggleTheme} className="theme-switcher">
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>
          <button onClick={toggleLanguage}>
            {language === "UA" ? "EN" : "UA"}
          </button>
          <button onClick={handleLogout}>
            <LuLogOut />
          </button>
        </div>
      </h1>

      <div className="view-buttons">
        <Link to="/list" className={location.pathname === "/list" ? "active" : ""}>
          {language === "UA" ? "Список контактів" : "Contacts list"}
        </Link>
        <Link to="/form" className={location.pathname === "/form" ? "active" : ""}>
          {language === "UA" ? "Створити новий контакт" : "Create a new contact"}
        </Link>
      </div>

      <div className="view-container">
        <Routes>
          <Route path="/list" element={<ListPage contacts={contacts} handleDeleteContact={handleDeleteContact} />} />
          <Route path="/form" element={<FormPage handleAddNewContact={handleAddNewContact} />} />
          <Route path="*" element={<Page404 />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
