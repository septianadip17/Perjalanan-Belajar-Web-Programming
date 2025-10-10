function Navbar() {
  return (
    <header className="w-full bg-gray-800 text-gray-100 flex items-center justify-between p-4">
      <h1 className="text-lg font-semibold">My Learning Platform</h1>
      <button className="bg-indigo-600 px-3 py-1 rounded-md text-sm hover:bg-indigo-500">
        Logout
      </button>
    </header>
  );
}

export default Navbar;