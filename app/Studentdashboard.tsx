import { useState } from "react";
import {
  Flame,
  Dumbbell,
  Calendar,
  TrendingUp,
  ChevronRight,
  Play,
  CheckCircle2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";

const weeklyData = [
  { day: "S", label: "Seg", treinos: 1 },
  { day: "T", label: "Ter", treinos: 1 },
  { day: "Q", label: "Qua", treinos: 0 },
  { day: "Q", label: "Qui", treinos: 1 },
  { day: "S", label: "Sex", treinos: 1 },
  { day: "S", label: "Sáb", treinos: 0 },
  { day: "D", label: "Dom", treinos: 0 },
];

const treinoDeHoje = {
  nome: "Treino B — Costas e Bíceps",
  duracao: "50 min",
  exercicios: [
    { nome: "Puxada frontal", series: "4x12", feito: true },
    { nome: "Remada curvada", series: "4x10", feito: true },
    { nome: "Rosca direta", series: "3x12", feito: false },
    { nome: "Rosca alternada", series: "3x10", feito: false },
    { nome: "Face pull", series: "3x15", feito: false },
  ],
};

const agendaSemana = [
  { dia: "Hoje", treino: "Costas e Bíceps", ativo: true },
  { dia: "Amanhã", treino: "Pernas", ativo: false },
  { dia: "Qui, 06", treino: "Ombro e Abdômen", ativo: false },
  { dia: "Sex, 07", treino: "Peito e Tríceps", ativo: false },
];

export default function StudentDashboard() {
  const [aluno] = useState({ nome: "Rafael", sequencia: 6 });
  const exerciciosFeitos = treinoDeHoje.exercicios.filter((e) => e.feito).length;
  const progresso = Math.round(
    (exerciciosFeitos / treinoDeHoje.exercicios.length) * 100
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-zinc-500 text-sm">Bem-vindo de volta,</p>
            <h1 className="text-2xl font-semibold tracking-tight">
              {aluno.nome}
            </h1>
          </div>
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-full px-3 py-1.5">
            <Flame className="w-4 h-4 text-lime-400" strokeWidth={2.5} />
            <span className="text-sm font-medium">
              {aluno.sequencia} dias seguidos
            </span>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard
            icon={<Dumbbell className="w-4 h-4" />}
            label="Treinos no mês"
            value="14"
          />
          <StatCard
            icon={<TrendingUp className="w-4 h-4" />}
            label="Frequência"
            value="86%"
          />
          <StatCard
            icon={<Calendar className="w-4 h-4" />}
            label="Semana"
            value="4/7"
          />
        </div>

        <div className="grid md:grid-cols-5 gap-4">
          {/* Treino de hoje */}
          <div className="md:col-span-3 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-col">
            <div className="flex items-start justify-between mb-1">
              <div>
                <p className="text-xs uppercase tracking-wide text-lime-400 font-medium mb-1">
                  Treino de hoje
                </p>
                <h2 className="text-lg font-semibold">{treinoDeHoje.nome}</h2>
              </div>
              <span className="text-xs text-zinc-500">
                {treinoDeHoje.duracao}
              </span>
            </div>

            {/* Progress bar */}
            <div className="mt-3 mb-4">
              <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-lime-400 rounded-full transition-all"
                  style={{ width: `${progresso}%` }}
                />
              </div>
              <p className="text-xs text-zinc-500 mt-1.5">
                {exerciciosFeitos} de {treinoDeHoje.exercicios.length} exercícios concluídos
              </p>
            </div>

            <ul className="space-y-1.5 flex-1">
              {treinoDeHoje.exercicios.map((ex) => (
                <li
                  key={ex.nome}
                  className="flex items-center justify-between py-2 px-3 rounded-lg bg-zinc-950/60"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        ex.feito ? "text-lime-400" : "text-zinc-700"
                      }`}
                      strokeWidth={2}
                    />
                    <span
                      className={`text-sm ${
                        ex.feito ? "text-zinc-500 line-through" : "text-zinc-200"
                      }`}
                    >
                      {ex.nome}
                    </span>
                  </div>
                  <span className="text-xs text-zinc-500">{ex.series}</span>
                </li>
              ))}
            </ul>

            <button className="mt-4 w-full flex items-center justify-center gap-2 bg-lime-400 hover:bg-lime-300 text-zinc-950 font-medium text-sm py-2.5 rounded-xl transition-colors">
              <Play className="w-4 h-4" fill="currentColor" />
              Continuar treino
            </button>
          </div>

          {/* Coluna direita: gráfico + agenda */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <p className="text-sm font-medium text-zinc-300 mb-3">
                Atividade da semana
              </p>
              <ResponsiveContainer width="100%" height={90}>
                <BarChart data={weeklyData}>
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#71717a", fontSize: 11 }}
                  />
                  <Bar dataKey="treinos" radius={[4, 4, 4, 4]} maxBarSize={18}>
                    {weeklyData.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={entry.treinos ? "#a3e635" : "#27272a"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex-1">
              <p className="text-sm font-medium text-zinc-300 mb-3">
                Próximos treinos
              </p>
              <ul className="space-y-1">
                {agendaSemana.map((item) => (
                  <li
                    key={item.dia}
                    className={`flex items-center justify-between py-2 px-2.5 rounded-lg ${
                      item.ativo ? "bg-lime-400/10" : ""
                    }`}
                  >
                    <div>
                      <p
                        className={`text-sm ${
                          item.ativo ? "text-lime-400 font-medium" : "text-zinc-200"
                        }`}
                      >
                        {item.dia}
                      </p>
                      <p className="text-xs text-zinc-500">{item.treino}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-600" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type StatCardProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
      <div className="flex items-center gap-1.5 text-zinc-500 mb-1.5">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <p className="text-xl font-semibold">{value}</p>
    </div>
  );
}