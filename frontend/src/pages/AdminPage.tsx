
import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";

function AdminPage() {
  const { events, deleteEvent, loading } = useEvents();
  const { user } = useAuth();
  const [message, setMessage] = useState("");

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Bu etkinliği silmek istediğinize emin misiniz?"
    );

    if (!confirmed) return;

    setMessage("");

    try {
      await deleteEvent(id);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Bir hata oluştu."
      );
    }
  }

  if (loading) {
    return <p>Yükleniyor...</p>;
  }

  const myEvents = events.filter((event) => event.owner === user?._id);

  return (
    <section>
      <h2>Etkinlik Yönetimi</h2>

      <Link to="/admin/new" className="primary-button">
      Yeni Etkinlik Ekle
      </Link>

      {message && <p role="alert">{message}</p>}

      {myEvents.length === 0 ? (
        <p>Henüz etkinliğiniz bulunmuyor.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Etkinlik Adı</th>
              <th>Kategori</th>
              <th>Tarih</th>
              <th>İşlemler</th>
            </tr>
          </thead>

          <tbody>
            {myEvents.map((event) => (
              <tr key={event._id}>
                <td>{event.title}</td>
                <td>{event.category}</td>
                <td>{event.date}</td>
                <td>
  <div className="admin-actions">
    <Link
      to={`/admin/${event._id}/edit`}
      className="action-button edit-button"
    >
      Düzenle
    </Link>

    <button
      type="button"
      className="action-button delete-button"
      onClick={() => handleDelete(event._id)}
    >
      Sil
    </button>
  </div>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default AdminPage;
