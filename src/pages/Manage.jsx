import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { confirmSweetAlert, successSweetAlert } from "../utils/sweetAlert";

const CATEGORIES = [
  "Spiritual",
  "Health",
  "Learning",
  "Productivity",
  "Personal",
];

const emptyForm = {
  name: "",
  category: "Spiritual",
  targetType: "weekly",
  target: "5",
};

function getTodayKey() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Manage() {
  const { habits, setHabits } = useOutletContext();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validateForm() {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Nama kebiasaan wajib diisi.";
    } else if (form.name.trim().length < 3) {
      nextErrors.name = "Nama kebiasaan minimal 3 karakter.";
    }

    const normalizedName = form.name.trim().toLocaleLowerCase();
    const duplicateHabit = habits.find(
      (habit) =>
        habit.id !== editingId &&
        habit.name.trim().toLocaleLowerCase() === normalizedName,
    );

    if (!nextErrors.name && duplicateHabit) {
      nextErrors.name = "Nama kebiasaan sudah ada. Gunakan nama yang berbeda.";
    }

    if (!CATEGORIES.includes(form.category)) {
      nextErrors.category = "Pilih kategori yang tersedia.";
    }

    if (!["daily", "weekly"].includes(form.targetType)) {
      nextErrors.targetType = "Pilih jenis target harian atau mingguan.";
    }

    const target = Number(form.target);
    if (
      form.targetType === "weekly" &&
      (!Number.isInteger(target) || target < 1 || target > 7)
    ) {
      nextErrors.target = "Target mingguan harus berupa angka dari 1 sampai 7.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    const name = form.name.trim();
    const target = form.targetType === "daily" ? 1 : Number(form.target);

    if (editingId !== null) {
      const result = await confirmSweetAlert({
        title: "Simpan perubahan?",
        text: `Perubahan untuk "${name}" akan disimpan.`,
        confirmText: "Ya, simpan",
      });

      if (!result.isConfirmed) return;

      setHabits((current) =>
        current.map((habit) =>
          habit.id === editingId
            ? { ...habit, name, category: form.category, targetType: form.targetType, target }
            : habit,
        ),
      );

      resetForm();

      await successSweetAlert({
        title: "Berhasil",
        text: "Habit berhasil diperbarui.",
      });
      return;
    }

    const nextId =
      habits.reduce((highest, habit) => Math.max(highest, habit.id), 0) + 1;
    setHabits((current) => [
      ...current,
      {
        id: nextId,
        name,
        category: form.category,
        targetType: form.targetType,
        target,
        completedDates: [],
        createdAt: getTodayKey(),
      },
    ]);

    resetForm();

    await successSweetAlert({
      title: "Berhasil",
      text: "Habit berhasil ditambahkan.",
    });
  }

  function startEdit(habit) {
    setEditingId(habit.id);
    setForm({
      name: habit.name,
      category: habit.category,
      targetType: habit.targetType ?? "weekly",
      target: String(habit.target),
    });
    setErrors({});
  }

  async function deleteHabit(habit) {
    const result = await confirmSweetAlert({
      title: "Hapus kebiasaan?",
      text: `"${habit.name}" akan dihapus permanen.`,
      icon: "warning",
      confirmText: "Ya, hapus",
      danger: true,
    });

    if (!result.isConfirmed) return;

    setHabits((current) => current.filter((item) => item.id !== habit.id));
    if (editingId === habit.id) resetForm();

    await successSweetAlert({
      title: "Terhapus",
      text: "Kebiasaan berhasil dihapus.",
    });
  }

  return (
    <section className="manage-layout">
      <div className="foundation-card manage-form-card">
        <span className="status-pill">
          {editingId === null ? "Tambah kebiasaan" : "Edit kebiasaan"}
        </span>
        <h2>{editingId === null ? "Buat Habit Baru" : "Ubah Habit"}</h2>

        <form className="habit-form" onSubmit={handleSubmit} noValidate>
          <label>
            Nama kebiasaan
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              placeholder="Contoh: Olahraga pagi"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && (
              <small className="field-error">{errors.name}</small>
            )}
          </label>

          <label>
            Kategori
            <select
              name="category"
              value={form.category}
              onChange={updateField}
              aria-invalid={Boolean(errors.category)}
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <small className="field-error">{errors.category}</small>
            )}
          </label>

          <label>
            Jenis target
            <select
              name="targetType"
              value={form.targetType}
              onChange={updateField}
              aria-invalid={Boolean(errors.targetType)}
            >
              <option value="daily">Harian — sekali selesai per hari</option>
              <option value="weekly">Mingguan — beberapa kali per minggu</option>
            </select>
            {errors.targetType && (
              <small className="field-error">{errors.targetType}</small>
            )}
          </label>

          {form.targetType === "weekly" && (
            <label>
              Target mingguan
              <input
                name="target"
                type="number"
                min="1"
                max="7"
                value={form.target}
                onChange={updateField}
                aria-invalid={Boolean(errors.target)}
              />
              {errors.target && (
                <small className="field-error">{errors.target}</small>
              )}
            </label>
          )}

          <div className="form-actions">
            <button className="primary-button" type="submit">
              {editingId === null ? "Tambah Habit" : "Simpan Perubahan"}
            </button>
            {editingId !== null && (
              <button
                className="secondary-button"
                type="button"
                onClick={resetForm}
              >
                Batal
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="foundation-card manage-list-card">
        <span className="status-pill">{habits.length} kebiasaan tersimpan</span>
        <h2>Daftar Habit</h2>

        {habits.length === 0 ? (
          <div className="manage-empty">
            <p>
              Belum ada kebiasaan. Tambahkan kebiasaan pertama melalui formulir.
            </p>
          </div>
        ) : (
          <ul className="manage-habit-list">
            {habits.map((habit) => (
              <li
                key={habit.id}
                className={editingId === habit.id ? "manage-habit-active" : ""}
              >
                <div>
                  <strong>{habit.name}</strong>
                  <small>
                    {habit.category} · {(habit.targetType ?? "weekly") === "daily"
                      ? "Target harian"
                      : `Rutinitas mingguan · Target ${habit.target}/minggu`}
                  </small>
                </div>
                <div className="habit-actions">
                  <button
                    className="edit-button"
                    type="button"
                    onClick={() => startEdit(habit)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-button"
                    type="button"
                    onClick={() => deleteHabit(habit)}
                  >
                    Hapus
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Manage;
