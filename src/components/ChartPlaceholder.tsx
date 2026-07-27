type ChartPlaceholderProps = {
  title: string;
}

function ChartPlaceholder({ title }: ChartPlaceholderProps) {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h3 className="text-sm font-semibold text-gray-600 mb-4">{title}</h3>
      <div className="h-40 bg-gray-50 rounded flex items-center justify-center border border-dashed border-gray-200">
        <p className="text-gray-300 text-sm">Chart coming in Week 4</p>
      </div>
    </div>
  );
}

export default ChartPlaceholder;