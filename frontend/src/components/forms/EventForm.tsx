
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { EventFormData } from "../../types/campus-event";
import { validateEvent } from "../../utils/validate-event";

interface EventFormProps {
  initialData?: EventFormData;
  onSubmit: (data: EventFormData) => Promise<void>;
  onCancel?: () => void;
}

const emptyForm: EventFormData = {
  title: "",
  category: "",
  date: "",
  time: "",
  location: "",
  capacity: "",
  description: "",
  image: "",
};

function EventForm({
  initialData,
  onSubmit,
  onCancel,
}: EventFormProps) {
  const [formData, setFormData] = useState<EventFormData>(
    initialData ?? emptyForm
  );
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setFormData(initialData ?? emptyForm);
  }, [initialData]);

  function handleChange(
    field: keyof EventFormData,
    value: string
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) return;

    const validationErrors = validateEvent(formData);
    setErrors(validationErrors);

    if (validationErrors.length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      await onSubmit(formData);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="title">Etkinlik Adı</label>
        <input
          id="title"
          type="text"
          value={formData.title}
          onChange={(e) => handleChange("title", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="category">Kategori</label>
        <select
          id="category"
          value={formData.category}
          onChange={(e) => handleChange("category", e.target.value)}
        >
          <option value="">Kategori seçiniz</option>
          <option value="Seminer">Seminer</option>
          <option value="Atölye">Atölye</option>
          <option value="Söyleşi">Söyleşi</option>
          <option value="Yarışma">Yarışma</option>
          <option value="Konser">Konser</option>
          <option value="Spor">Spor</option>
        </select>
      </div>

      <div>
        <label htmlFor="date">Tarih</label>
        <input
          id="date"
          type="date"
          value={formData.date}
          onChange={(e) => handleChange("date", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="time">Saat</label>
        <input
          id="time"
          type="time"
          value={formData.time}
          onChange={(e) => handleChange("time", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="location">Yer</label>
        <input
          id="location"
          type="text"
          value={formData.location}
          onChange={(e) => handleChange("location", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="capacity">Kapasite</label>
        <input
          id="capacity"
          type="number"
          value={formData.capacity}
          onChange={(e) => handleChange("capacity", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="description">Açıklama</label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="image">Görsel URL (isteğe bağlı)</label>
        <input
          id="image"
          type="text"
          value={formData.image ?? ""}
          onChange={(e) => handleChange("image", e.target.value)}
        />
      </div>

      {errors.length > 0 && (
          <ul role="alert">
          {errors.map((error, index) => (
            <li key={index}>{error}</li>
          ))}
        </ul>
      )}

      <button type="submit" disabled={submitting}>
        {submitting ? "Gönderiliyor..." : "Kaydet"}
      </button>

      {onCancel && (
        <button type="button" onClick={onCancel} disabled={submitting}>
          İptal
        </button>
      )}
    </form>
  );
}

export default EventForm;
