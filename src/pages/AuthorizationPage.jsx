import React, { useState, useContext } from "react";
import { useNavigate } from "react-router";

import { AuthorizationContext } from "../contexts/AuthorizationContext";

export default function AuthorizationPage() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { authorize } = useContext(AuthorizationContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const isLoginValid = authorize(login, password);

    if (isLoginValid) {
      navigate("/list");
    } else {
      setError("Невірний логін або пароль \nтреба admin/admin");
    }

    if (!login.trim() || !password.trim()) {
      setError("Введіть значення! \n(admin/admin)");
    }
  }

  return (
    <div className="auth-holder add-contact-form">
      <h2>
        Форма авторизації

        <span className="auth-description">
          (логін: admin, пароль: admin)
        </span>
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Логін"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
          />
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-login">Увійти</button>
        </div>

        {error &&
          <p className="auth-error">
            {error}
          </p>
        }
      </form>
    </div>
  );
}
