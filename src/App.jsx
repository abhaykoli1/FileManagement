import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import RecentFilesPage from "./pages/RecentFilesPage";
import Register from "./pages/Auth/Register";
import Login from "./pages/Auth/login";
import AuthPage from "./pages/Auth/AuthPage";
import FoldersPage from "./pages/Folders";
import FoldersPageInner  from "./pages/FolderInner";  
import { FileLayout } from "./pages/FileManagement/FileLayout";
import UsersList from "./pages/Auth/UsersList";

function App() {
  return (
    <Routes>
      <Route path="/" element={<FileLayout />}>
        <Route path="" element={<Dashboard />} />
        <Route path="/recent-files" element={<RecentFilesPage />} />
        <Route path="/folders" element={<FoldersPage />} />
        <Route path="/users-list" element={<UsersList />} />
        <Route path="/folders/:id" element={<FoldersPageInner/>}></Route>
      </Route>

      <Route path="/" element={<AuthPage />}>
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
      </Route>
      {/* <Route path="register" element={<AuthRegister />} /> */}
    </Routes>
  );
}

export default App;
