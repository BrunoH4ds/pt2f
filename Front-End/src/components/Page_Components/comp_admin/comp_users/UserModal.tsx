"use client";

import { useEffect, useState } from "react";
import { IconX } from "@tabler/icons-react";
import { UserType } from "@/types/user";

interface Props {
  isOpen: boolean;
  closeModal: () => void;
  user: UserType | null;
  isEditing: boolean;
  onSave: (form: UserFormData) => void;
  onDelete?: (id: string) => void;
}

// Tipo separado para envio ao backend, inclui password opcional
export interface UserFormData extends Partial<UserType> {
  password?: string;
}

export default function UserModal({
  isOpen,
  closeModal,
  user,
  isEditing,
  onSave,
  onDelete,
}: Props) {
  // CAMPOS DO BACKEND
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password_hash, setPasswordHash] = useState("");

  const [user_type, setUserType] = useState<"Aluno" | "Professor">("Aluno");

  const [ra, setRa] = useState("");
  const [curso, setCurso] = useState("");
  const [turma, setTurma] = useState("");

  const [rg, setRg] = useState("");
  const [materia, setMateria] = useState("");

  const [role, setRole] = useState<"user" | "admin">("user");

  const [error, setError] = useState("");

  // SE ESTIVER EDITANDO, CARREGAR OS DADOS
  useEffect(() => {
    if (user) {
      setName(user.name);
      setUsername(user.username);
      setEmail(user.email);

      setUserType(user.user_type);

      setRa(user.ra || "");
      setCurso(user.curso || "");
      setTurma(user.turma || "");

      setRg(user.rg || "");
      setMateria(user.materia || "");

      setRole(user.role);

      setPasswordHash(""); // nunca carregamos hash
    } else {
      resetForm();
    }
  }, [user]);

  const resetForm = () => {
    setName("");
    setUsername("");
    setEmail("");
    setPasswordHash("");

    setUserType("Aluno");

    setRa("");
    setCurso("");
    setTurma("");

    setRg("");
    setMateria("");

    setRole("user");

    setError("");
  };

  const validate = () => {
    if (!name.trim() || !username.trim() || !email.trim()) {
      setError("Preencha os campos obrigatórios.");
      return false;
    }

    // Criar exige senha
    if (!isEditing && !password_hash.trim()) {
      setError("Defina uma senha para o novo usuário.");
      return false;
    }

    if (user_type === "Aluno") {
      if (!ra.trim() || !turma.trim()) {
        setError("RA e Turma são obrigatórios para alunos.");
        return false;
      }
    }

    if (user_type === "Professor") {
      if (!rg.trim() || !materia.trim()) {
        setError("RG e Matéria são obrigatórios para professores.");
        return false;
      }
    }

    return true;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    // Construir o objeto para enviar ao backend
    const data: UserFormData = {
      name: name.trim(),
      username: username.trim(),
      email: email.trim(),
      user_type,
      role,
    };

    // Enviar a senha somente se foi preenchida
    if (password_hash.trim()) {
      data.password = password_hash.trim(); // backend vai gerar password_hash
    }

    // Campos específicos de Aluno
    if (user_type === "Aluno") {
      data.ra = ra.trim();
      data.turma = turma.trim();
      data.curso = curso.trim() || null; // opcional
      data.rg = null;
      data.materia = null;
    }

    // Campos específicos de Professor
    if (user_type === "Professor") {
      data.rg = rg.trim();
      data.materia = materia.trim();
      data.ra = null;
      data.turma = null;
      data.curso = null;
    }

    onSave(data);
  };

  const handleDelete = () => {
    if (!user?._id || !onDelete) return;
    onDelete(user._id);
  };

  if (!isOpen) return null;

  return (
    <div className="bg-white/50 text-black p-6 rounded-lg shadow-md animate-fadeIn">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold">
          {isEditing ? "Editar Usuário" : "Adicionar Usuário"}
        </h2>

        <button
          onClick={closeModal}
          className="text-xl cursor-pointer font-bold text-gray-500 hover:text-black"
        >
          <IconX size={30} />
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {/* Nome */}
        <label>
          <span className="font-semibold">Nome:</span>
          <input
            type="text"
            className="w-full border p-2 rounded mt-1"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        {/* Username */}
        <label>
          <span className="font-semibold">Username:</span>
          <input
            type="text"
            className="w-full border p-2 rounded mt-1"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>

        {/* Email */}
        <label>
          <span className="font-semibold">Email:</span>
          <input
            type="email"
            className="w-full border p-2 rounded mt-1"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        {/* Senha */}
        <label>
          <span className="font-semibold">
            Senha {isEditing && "(deixe vazio para não alterar)"}:
          </span>
          <input
            type="password"
            className="w-full border p-2 rounded mt-1"
            value={password_hash}
            onChange={(e) => setPasswordHash(e.target.value)}
          />
        </label>

        {/* Tipo */}
        <label>
          <span className="font-semibold">Tipo:</span>
          <select
            className="w-full border p-2 rounded mt-1"
            value={user_type}
            onChange={(e) =>
              setUserType(e.target.value as "Aluno" | "Professor")
            }
          >
            <option value="Aluno">Aluno</option>
            <option value="Professor">Professor</option>
          </select>
        </label>

        {/* Campos de Aluno */}
        {user_type === "Aluno" && (
          <>
            <label>
              <span className="font-semibold">RA:</span>
              <input
                type="text"
                className="w-full border p-2 rounded mt-1"
                value={ra}
                onChange={(e) => setRa(e.target.value)}
              />
            </label>

            <label>
              <span className="font-semibold">Turma:</span>
              <input
                type="text"
                className="w-full border p-2 rounded mt-1"
                value={turma}
                onChange={(e) => setTurma(e.target.value)}
              />
            </label>

            <label>
              <span className="font-semibold">Curso (opcional):</span>
              <input
                type="text"
                className="w-full border p-2 rounded mt-1"
                value={curso}
                onChange={(e) => setCurso(e.target.value)}
              />
            </label>
          </>
        )}

        {/* Campos de Professor */}
        {user_type === "Professor" && (
          <>
            <label>
              <span className="font-semibold">RG:</span>
              <input
                type="text"
                className="w-full border p-2 rounded mt-1"
                value={rg}
                onChange={(e) => setRg(e.target.value)}
              />
            </label>

            <label>
              <span className="font-semibold">Matéria:</span>
              <input
                type="text"
                className="w-full border p-2 rounded mt-1"
                value={materia}
                onChange={(e) => setMateria(e.target.value)}
              />
            </label>
          </>
        )}

        {/* ADMIN */}
        <label>
          <span className="font-semibold">Tipo de acesso:</span>
          <select
            className="w-full border p-2 rounded mt-1"
            value={role}
            onChange={(e) => setRole(e.target.value as "user" | "admin")}
          >
            <option value="user">Usuário</option>
            <option value="admin">Administrador</option>
          </select>
        </label>

        {/* INFO SE EDITANDO */}
        {isEditing && user && (
          <div className="text-sm text-gray-500 mt-2">
            <span className="font-semibold">ID:</span> {user._id}
            <br />
            <span className="font-semibold">Criado em:</span>{" "}
            {new Date(user.created_at).toLocaleDateString()}
          </div>
        )}

        {/* BOTÃO SALVAR */}
        <button
          onClick={handleSubmit}
          className="mt-2 bg-green-600 hover:bg-green-700 text-white py-2 rounded cursor-pointer"
        >
          {isEditing ? "Salvar Alterações" : "Adicionar Usuário"}
        </button>

        {/* BOTÃO REMOVER */}
        {isEditing && (
          <button
            onClick={handleDelete}
            className="mt-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded cursor-pointer"
          >
            Remover Usuário
          </button>
        )}

        {error && (
          <p className="text-center text-red-600 text-sm mt-1">{error}</p>
        )}
      </div>
    </div>
  );
}
