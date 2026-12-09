
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth-service";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../api/client";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (name.trim().length === 0) {
      setMessage("Lütfen adınızı giriniz.");
      return;
    }

    if (!email.includes("@")) {
      setMessage("Geçerli bir e-posta adresi giriniz.");
      return;
    }

    if (password.length < 6) {
      setMessage("Şifre en az 6 karakter olmalıdır.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Şifreler eşleşmiyor.");
      return;
    }

    setSubmitting(true);

    try {
      await register(name, email, password);
      await login(email, password);
      navigate("/admin");
        } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "response" in error &&
        error.response &&
        typeof error.response === "object" &&
        "status" in error.response &&
        error.response.status === 409
      ) {
        setMessage("Bu e-posta zaten kayıtlı.");
      } else {
        setMessage(
          error instanceof Error
            ? error.message
            : getApiErrorMessage(error)
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h2>Kayıt Ol</h2>
      {message && <p role="alert">{message}</p>}
            <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Ad Soyad</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="email">E-posta</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="password">Şifre</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="confirmPassword">Şifre Tekrar</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Kayıt yapılıyor..." : "Kayıt Ol"}
        </button>
      </form>
      <p>
        Zaten hesabın var mı? <Link to="/login">Giriş Yap</Link>
      </p>
    </section>
  );
}

export default RegisterPage;
