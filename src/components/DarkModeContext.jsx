// import React, { createContext, useContext, useState } from "react";

// const DarkModeContext = createContext();

// const DarkModeProvider = ({ children }) => {
//     const[darkMode, setDarkMode] = useState(false);

//     const toggleDarkMode = () => {
//         setDarkMode(!darkMode);
//     };
    
//     return (
//         <DarkModeContext.Provider value={{darkMode, toggleDarkMode}}>
//             {children}
//         </DarkModeContext.Provider>
//     );
// };

// const useDarkMode = () => {
//     const context = useContext(DarkModeContext);
//     if (!context) {
//         throw new Error("useDarkMode must be used within a DarkModeProvider");
//     }
//     return context;
// };
// export {DarkModeProvider, useDarkMode};


// DarkModeContext.js
// import React, { createContext, useContext, useState } from "react";

// const DarkModeContext = createContext();

// const DarkModeProvider = ({ children }) => {
//   const [darkMode, setDarkMode] = useState(false);

//   const toggleDarkMode = () => {
//     setDarkMode((prev) => !prev);
//   };

//   return (
//     <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
//       <div className={darkMode ? "dark" : ""}>
//         {children}
//       </div>
//     </DarkModeContext.Provider>
//   );
// };

// const useDarkMode = () => {
//   const context = useContext(DarkModeContext);
//   if (context === undefined) {
//     throw new Error("useDarkMode must be used within a DarkModeProvider");
//   }
//   return context;
// };

// export { DarkModeProvider, useDarkMode };



import React, { createContext, useContext, useEffect, useState } from "react";

const DarkModeContext = createContext();

export const DarkModeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark"); // html tag پر dark class
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

export const useDarkMode = () => useContext(DarkModeContext);
