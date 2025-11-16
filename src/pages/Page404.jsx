import React, { useContext } from "react";

import { LanguageContext } from "../contexts/LanguageContext.jsx";

function Page404() {
  const {language} = useContext(LanguageContext);

  return (
    <div className="page404-holder">
      <h2>
        {language === "UA" ? "Такої сторінки не існує!!" : "Such a page does not exist!!"}
      </h2>
    </div>
  );
}

export default Page404;
