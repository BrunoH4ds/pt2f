interface User {
  email: string;
  ra?: string;
  rg?: string;
  curso?: string;
  materia?: string;
}

export default function UserInfoCard({ user }: { user: User }) {
  // Função para renderizar um campo condicionalmente
  const renderField = (label: string, value?: string) => {
    if (!value) return null;
    return (
      <div>
        <h2 className="text-2xl font-semibold text-gray-800">{label}:</h2>
        <p className="text-lg text-gray-700">{value}</p>
      </div>
    );
  };

  return (
    <div className="bg-white/50 p-6 rounded-lg shadow-md space-y-4">
      <h1 className="text-3xl font-bold text-gray-800 text-center">Dados Pessoais</h1>

      {renderField("Email", user.email)}
      {renderField("RA", user.ra)}
      {renderField("RG", user.rg)}
      {renderField("Curso", user.curso)}
      {renderField("Matéria", user.materia)}
    </div>
  );
}
