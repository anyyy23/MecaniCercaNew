"use client";

import { auth } from "@/lib/firebaseConfig";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  actualizarServicio,
  categoriasServicio,
  crearServicio,
  eliminarServicio,
  type Servicio,
} from "./servicios";

const emptyForm = {
  nombre: "",
  categoria: "",
  ubicacion: "",
  telefono: "",
  tarifaBase: "",
};

const columns = [
  "Servicio",
  "Categoría",
  "Ubicación",
  "Teléfono",
  "Tarifa base",
  "Acciones",
];

const fieldClass =
  "min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-900 focus:outline-none";

export default function Dashboard() {
  const router = useRouter();
  const userEmail = auth.currentUser?.email ?? "Administrador";
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [services, setServices] = useState<Servicio[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [updatedAt, setUpdatedAt] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [editingId, setEditingId] = useState<string>();
  const [createForm, setCreateForm] = useState(emptyForm);
  const [editForm, setEditForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string>();
  const [message, setMessage] = useState("");
  const drawer = useRef<HTMLDialogElement>(null);

  const isEditing = editingId !== undefined;
  const form = isEditing ? editForm : createForm;
  const setForm = isEditing ? setEditForm : setCreateForm;

  const visibleServices = services.filter(({ nombre, categoria, ubicacion, telefono, id }) => {
    const matchesCategory = !selectedCategory || categoria === selectedCategory;
    const matchesQuery = [nombre, categoria, ubicacion, telefono, id]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  });

  useEffect(() => {
    const controller = new AbortController();

    async function obtenerServicios() {
      try {
        const response = await fetch("/api/servicios", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("No se pudo consultar el catálogo.");
        const data: Servicio[] = await response.json();
        if (controller.signal.aborted) return;
        setServices(data);
        setUpdatedAt(new Date().toLocaleTimeString());
      } catch {
        if (!controller.signal.aborted) {
          setLoadError("No se pudieron consultar los servicios.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void obtenerServicios();
    return () => controller.abort();
  }, [refresh]);

  function openDrawer(service?: Servicio) {
    setEditingId(service?.id);
    if (service) {
      setEditForm({
        nombre: service.nombre ?? "",
        categoria: service.categoria ?? "",
        ubicacion: service.ubicacion ?? "",
        telefono: service.telefono ?? "",
        tarifaBase: service.tarifaBase !== undefined ? String(service.tarifaBase) : "",
      });
    }
    setFormError("");
    setMessage("");
    drawer.current?.showModal();
  }

  function reloadServices() {
    setLoading(true);
    setLoadError("");
    setRefresh((value) => value + 1);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    const nombre = form.nombre.trim();
    const categoria = form.categoria.trim();
    const ubicacion = form.ubicacion.trim();
    const telefono = form.telefono.trim();
    const tarifaBase = Number(form.tarifaBase);

    if (
      !nombre ||
      !ubicacion ||
      !telefono ||
      !Number.isFinite(tarifaBase) ||
      tarifaBase < 0
    ) {
      setFormError(
        "Ingresa nombre, ubicación, teléfono y una tarifa base válida (0 o mayor).",
      );
      return;
    }

    if (!categoriasServicio.includes(categoria)) {
      setFormError("Elige una categoría del catálogo.");
      return;
    }

    setFormError("");
    setSaving(true);

    try {
      const datos = { nombre, categoria, ubicacion, telefono, tarifaBase };
      if (editingId === undefined) {
        await crearServicio(datos);
        setMessage("Servicio registrado correctamente.");
      } else {
        await actualizarServicio(editingId, datos);
        setMessage("Servicio actualizado correctamente.");
      }
      setForm(emptyForm);
      drawer.current?.close();
      reloadServices();
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "No se pudo guardar el servicio.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(service: Servicio) {
    if (deletingId || saving) return;
    const confirmed = window.confirm(
      `¿Seguro que deseas eliminar "${service.nombre}"?`,
    );
    if (!confirmed) return;

    setFormError("");
    setMessage("");
    setDeletingId(service.id);

    try {
      await eliminarServicio(service.id);
      setMessage("Servicio eliminado correctamente.");
      reloadServices();
    } catch (error) {
      setLoadError(
        error instanceof Error ? error.message : "No se pudo eliminar el servicio.",
      );
    } finally {
      setDeletingId(undefined);
    }
  }

  async function handleLogout() {
    try {
      await signOut(auth);
      router.replace("/login");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
        <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/img/mecani logo.png"
                alt="MecaniCerca"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />
              <span className="text-lg font-extrabold tracking-tight">
                <span className="text-black">Mecani</span>
                <span className="text-blue-900">Cerca</span>
              </span>
            </Link>
            <span className="hidden rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-900 sm:inline-block">
              Panel de servicios
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-medium text-gray-600 md:inline">
              {userEmail}
            </span>

            <button
              type="button"
              onClick={() => openDrawer()}
              className="flex items-center gap-1.5 rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm">add</span>
              Nuevo servicio
            </button>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-semibold text-gray-800 transition hover:bg-gray-100 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm">logout</span>
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-6">
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center">
          <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
            <input
              type="search"
              aria-label="Buscar servicios"
              placeholder="Buscar por nombre, categoría o ubicación..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className={`${fieldClass} w-full sm:w-72`}
            />

            <select
              aria-label="Filtrar por categoría"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className={`${fieldClass} w-full sm:w-56`}
            >
              <option value="">Todas las categorías</option>
              {categoriasServicio.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600">
            <span>
              Mostrando: <strong>{loading || loadError ? "—" : visibleServices.length}</strong> /{" "}
              <strong>{loading || loadError ? "—" : services.length}</strong>
            </span>
            <span>
              Estado:{" "}
              <strong>
                {loading
                  ? "Consultando API..."
                  : loadError
                    ? "Error de consulta"
                    : "Actualizado"}
              </strong>
            </span>
            <span>Última consulta: {updatedAt || "—"}</span>
          </div>
        </div>

        <section
          aria-label="Catálogo de servicios"
          className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-gray-200 bg-gray-100 text-xs uppercase text-gray-600">
                <tr>
                  {columns.map((column) => (
                    <th key={column} scope="col" className="px-4 py-3 font-semibold">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {!loading &&
                  !loadError &&
                  visibleServices.map((service) => (
                    <tr key={service.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <strong className="block text-gray-900">{service.nombre}</strong>
                        <span className="text-xs text-gray-500">ID: {service.id}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{service.categoria}</td>
                      <td className="px-4 py-3 text-gray-700">{service.ubicacion}</td>
                      <td className="px-4 py-3 text-gray-700">{service.telefono}</td>
                      <td className="px-4 py-3 font-medium text-gray-900">
                        ${service.tarifaBase}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={deletingId === service.id}
                            onClick={() => openDrawer(service)}
                            className="rounded-lg border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-800 hover:bg-gray-100 disabled:opacity-50 cursor-pointer"
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === service.id}
                            onClick={() => void handleDelete(service)}
                            className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100 disabled:opacity-50 cursor-pointer"
                          >
                            {deletingId === service.id ? "Eliminando…" : "Eliminar"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {(loading || loadError || visibleServices.length === 0) && (
                  <tr>
                    <td colSpan={columns.length} className="px-4 py-6 text-gray-500">
                      {loading ? (
                        <span role="status">Cargando servicios…</span>
                      ) : loadError ? (
                        <div className="flex items-center gap-3">
                          <span role="alert" className="text-red-600">
                            {loadError}
                          </span>
                          <button
                            type="button"
                            onClick={reloadServices}
                            className="rounded-lg bg-blue-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
                          >
                            Reintentar
                          </button>
                        </div>
                      ) : services.length === 0 ? (
                        "Aún no hay servicios registrados en la colección servicios."
                      ) : (
                        "No se encontraron servicios con ese filtro."
                      )}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {message && (
          <p role="status" className="text-sm font-medium text-green-700">
            {message}
          </p>
        )}
      </main>

      <dialog
        ref={drawer}
        onCancel={(event) => {
          if (saving) event.preventDefault();
        }}
        className="m-auto w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-black/50"
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <div>
            <p className="font-mono text-xs text-blue-900">
              {isEditing ? "PUT /api/servicios/[id]" : "POST /api/servicios"}
            </p>
            <h2 className="text-lg font-bold">
              {isEditing ? "Editar servicio" : "Registrar nuevo servicio"}
            </h2>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={() => drawer.current?.close()}
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Nombre del taller o servicio
            </label>
            <input
              required
              type="text"
              readOnly={saving}
              value={form.nombre}
              onChange={(event) => setForm({ ...form, nombre: event.target.value })}
              placeholder="Ej: Taller Mecánico Toluca Centro"
              className={`${fieldClass} w-full`}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Categoría</label>
              <select
                required
                disabled={saving}
                value={form.categoria}
                onChange={(event) => setForm({ ...form, categoria: event.target.value })}
                className={`${fieldClass} w-full`}
              >
                <option value="" disabled>
                  Selecciona una categoría
                </option>
                {categoriasServicio.map((categoria) => (
                  <option key={categoria} value={categoria}>
                    {categoria}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Tarifa base (MXN)
              </label>
              <input
                required
                type="number"
                min={0}
                step="any"
                readOnly={saving}
                value={form.tarifaBase}
                onChange={(event) => setForm({ ...form, tarifaBase: event.target.value })}
                placeholder="Ej: 350"
                className={`${fieldClass} w-full`}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Ubicación</label>
              <input
                required
                type="text"
                readOnly={saving}
                value={form.ubicacion}
                onChange={(event) => setForm({ ...form, ubicacion: event.target.value })}
                placeholder="Ej: Av. Morelos, Toluca"
                className={`${fieldClass} w-full`}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Teléfono</label>
              <input
                required
                type="tel"
                readOnly={saving}
                value={form.telefono}
                onChange={(event) => setForm({ ...form, telefono: event.target.value })}
                placeholder="Ej: 7221234567"
                className={`${fieldClass} w-full`}
              />
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-sm font-medium text-red-600">
              {formError}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => drawer.current?.close()}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60 cursor-pointer"
            >
              {saving ? "Guardando…" : isEditing ? "Actualizar" : "Guardar"}
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}