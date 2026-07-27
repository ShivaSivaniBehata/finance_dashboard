import Header from './components/header';
import Sidebar from './components/Sidebar';
import SummaryCard from './components/SummaryCard';
import ChartPlaceholder from './components/ChartPlaceholder.tsx';

function App() {
  const totalIncome = 4200;
  const totalExpenses = 2840;
  const netSavings = totalIncome - totalExpenses;

  return (
    <div className="h-screen flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-gray-100 p-6 overflow-y-auto">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Dashboard</h2>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <SummaryCard title="Total Income" amount={totalIncome} color="border-green-500" />
            <SummaryCard title="Total Expenses" amount={totalExpenses} color="border-red-500" />
            <SummaryCard title="Net Savings" amount={netSavings} color="border-blue-500" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <ChartPlaceholder title="Monthly Spending Trend" />
            <ChartPlaceholder title="Spending by Category" />
          </div>

        </main>
      </div>
    </div>
  );
}

export default App;