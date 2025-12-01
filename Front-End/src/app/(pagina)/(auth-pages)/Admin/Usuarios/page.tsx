"use client";

import { useEffect, useState } from "react";
import { getAllUsers, createUser, updateUser, deleteUser } from "../../../../../../api/usersCrud";
import UserModal from "@/components/Page_Components/comp_admin/comp_users/UserModal";
import UserList from "@/components/Page_Components/comp_admin/comp_users/UserList";
import { UserType } from "@/types/user";

export default function UsersAdmin() {
  const [users, setUsers] = useState<UserType[]>([]);
  const [filterType, setFilterType] = useState<"Aluno" | "Professor">("Aluno");
  const [adminFilter, setAdminFilter] =
    useState<"todos" | "admin" | "naoAdmin">("todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(5);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState<UserType | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // carregar usuários da API
  const loadUsers = async () => {
    const data = await getAllUsers();
    if (data) setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // abrir modal
  const openModal = (user?: UserType) => {
    if (user) {
      setModalData(user);
      setIsEditing(true);
    } else {
      setModalData(null);
      setIsEditing(false);
    }
    setIsModalOpen(true);
  };

  // fechar modal
  const closeModal = () => {
    setModalData(null);
    setIsModalOpen(false);
    setIsEditing(false);
  };

  // salvar usuário (criar ou editar)
  const handleSaveUser = async (form: Partial<UserType>) => {
    if (isEditing && modalData?._id) {
      await updateUser(modalData._id, form);
    } else {
      await createUser(form);
    }

    await loadUsers();
    closeModal();
  };

  // deletar usuário
  const handleDelete = async (id: string) => {
    await deleteUser(id);
    await loadUsers();
    closeModal();
  };

  // filtros
  const filteredUsers = users
    .filter((user) => user.user_type === filterType)
    .filter((user) => {
      if (adminFilter === "todos") return true;
      if (adminFilter === "admin") return user.role === "admin";
      return user.role !== "admin";
    })
    .filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const usersToDisplay = filteredUsers.slice(0, visibleCount);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Gerenciar Usuários
      </h2>

      {/* SE O MODAL ESTÁ ABERTO → MOSTRA SOMENTE O MODAL */}
      {isModalOpen ? (
        <UserModal
          isOpen={true}
          closeModal={closeModal}
          user={modalData}
          isEditing={isEditing}
          onSave={handleSaveUser}
          onDelete={handleDelete}
        />
      ) : (
        <>
          <div className="bg-white/50 p-6 rounded-lg shadow-md">
            <div className="mb-6 flex flex-col gap-4 w-full">
              <div className="flex flex-wrap gap-4 w-full">
                <button
                  onClick={() => openModal()}
                  className="flex-1 cursor-pointer bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
                >
                  Adicionar
                </button>

                {/* filtros */}
                <button
                  onClick={() => setFilterType("Aluno")}
                  className={`flex-1 py-2 px-4 rounded ${
                    filterType === "Aluno"
                      ? "bg-blue-800 text-white"
                      : "bg-white/50 text-blue-800 border cursor-pointer"
                  }`}
                >
                  Alunos
                </button>

                <button
                  onClick={() => setFilterType("Professor")}
                  className={`flex-1 py-2 px-4 rounded ${
                    filterType === "Professor"
                      ? "bg-blue-800 text-white"
                      : "bg-white/50 text-blue-800 border cursor-pointer"
                  }`}
                >
                  Professores
                </button>

                <select
                  value={adminFilter}
                  onChange={(e) =>
                    setAdminFilter(
                      e.target.value as "todos" | "admin" | "naoAdmin"
                    )
                  }
                  className="flex-1 cursor-pointer p-2 rounded min-w-[140px] bg-gray-800 text-white"
                >
                  <option value="todos">Todos</option>
                  <option value="admin">Admins</option>
                  <option value="naoAdmin">Não Admins</option>
                </select>
              </div>

              {/* busca */}
              <input
                type="text"
                placeholder="Buscar por nome..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-2 border-2 border-blue-900 rounded-md bg-zinc-800/40 text-white"
              />
            </div>

            {/* lista */}
            <UserList
              usersToDisplay={usersToDisplay}
              visibleCount={visibleCount}
              setVisibleCount={setVisibleCount}
              openModal={openModal}
              allFilteredUsers={filteredUsers}
            />
          </div>
        </>
      )}
    </div>
  );
}
