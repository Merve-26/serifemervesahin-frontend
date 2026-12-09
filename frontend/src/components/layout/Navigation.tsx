import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav>
      <NavLink to="/" end>
        Ana Sayfa
      </NavLink>

      <NavLink to="/events">
        Etkinlikler
      </NavLink>

      {user ? (
        <>
          <NavLink to="/admin">
            Yönetim
          </NavLink>

          <span>{user.name}</span>

          <button type="button" onClick={handleLogout}>
            Çıkış Yap
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login">
            Giriş Yap
          </NavLink>

          <NavLink to="/register">
            Kayıt Ol
          </NavLink>
        </>
      )}
    </nav>
  );
}

export default Navigation;