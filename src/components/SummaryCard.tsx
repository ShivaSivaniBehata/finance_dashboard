type SummaryCardProps = {
  title: string;
  amount: number;
  color: string;
}

function SummaryCard({ title, amount, color }: SummaryCardProps) {
  return (
    <div className={`bg-white rounded-lg shadow p-5 border-l-4 ${color}`}>
      <p className="text-sm text-gray-500 mb-1">{title}</p>
      <p className="text-2xl font-bold text-gray-800">${amount.toLocaleString()}</p>
    </div>
  );
}

export default SummaryCard;