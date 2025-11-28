import { UserType } from "@/types/user";

interface Props extends UserType {
  openModal: (user: UserType) => void;
}

export default function SingleItemUsers(props: Props) {
  return (
    <div
      onClick={() => props.openModal(props)}
      className="cursor-pointer bg-blue-900 p-4 rounded-md text-white mb-4 hover:bg-blue-800 transition-colors"
    >
      <div className="flex justify-between items-center">
        {/* Informações principais */}
        <div>
          <span className="font-semibold text-gray-200">Nome:</span> {props.name}

          <div className="text-sm text-gray-300 mt-1">
            <span className="font-semibold">Tipo:</span> {props.user_type} {" | "}

            <span className="font-semibold">Admin:</span>{" "}
            {props.role === "admin" ? "Sim" : "Não"}
          </div>

          {props.user_type === "Aluno" && props.ra && (
            <div className="text-sm text-gray-300 mt-1">
              <span className="font-semibold">RA:</span> {props.ra}
            </div>
          )}

          {props.user_type === "Professor" && props.rg && (
            <div className="text-sm text-gray-300 mt-1">
              <span className="font-semibold">RG:</span> {props.rg}
            </div>
          )}
        </div>

        {/* Data */}
        <div className="text-xs text-gray-300 text-right">
          <span className="block font-semibold">Adicionado em:</span>
          {new Date(props.created_at).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}
