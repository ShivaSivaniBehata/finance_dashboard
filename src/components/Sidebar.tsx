function Sidebar() {
  return (
    <nav className="w-48 bg-white border-r border-gray-200 p-4">
      <ul className="space-y-2">
        <li className="text-gray-700 font-medium cursor-pointer hover:text-blue-600">Dashboard</li>
        <li className="text-gray-500 cursor-pointer hover:text-blue-600">Transactions</li>
        <li className="text-gray-500 cursor-pointer hover:text-blue-600">Analytics</li>
      </ul>
    </nav>
  );
}

export default Sidebar;