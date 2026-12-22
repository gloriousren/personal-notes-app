import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import ArchivePage from './pages/ArchivePage';
import AddNotePage from './pages/AddNotePage';
import DetailPage from './pages/DetailPage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';

export default function App() {
  return <AuthProvider><ThemeProvider><LanguageProvider><BrowserRouter><Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route element={<ProtectedRoute />}>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/archives" element={<ArchivePage />} />
        <Route path="/notes/new" element={<AddNotePage />} />
        <Route path="/notes/:id" element={<DetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Route>
  </Routes></BrowserRouter></LanguageProvider></ThemeProvider></AuthProvider>;
}



// import React, { useState } from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';

// import Layout from './components/Layout';
// import HomePage from './pages/HomePage';
// import ArchivePage from './pages/ArchivePage';
// import AddNotePage from './pages/AddNotePage';
// import DetailPage from './pages/DetailPage';
// import NotFoundPage from './pages/NotFoundPage';

// function App() {
//   const [refresh, setRefresh] = useState(false);

//   const refreshNotes = () => {
//     setRefresh((previous) => !previous);
//   };

//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route element={<Layout />}>
//           <Route
//             path="/"
//             element={
//               <HomePage
//                 refresh={refresh}
//                 onRefresh={refreshNotes}
//               />
//             }
//           />

//           <Route
//             path="/archives"
//             element={
//               <ArchivePage
//                 refresh={refresh}
//                 onRefresh={refreshNotes}
//               />
//             }
//           />

//           <Route
//             path="/notes/new"
//             element={
//               <AddNotePage
//                 onRefresh={refreshNotes}
//               />
//             }
//           />

//           <Route
//             path="/notes/:id"
//             element={
//               <DetailPage
//                 refresh={refresh}
//                 onRefresh={refreshNotes}
//               />
//             }
//           />

//           <Route
//             path="*"
//             element={<NotFoundPage />}
//           />
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;