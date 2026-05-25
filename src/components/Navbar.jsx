function Navbar() {
    return (
      <div className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6">
  
        <h1 className="text-xl font-bold">
          Whiteboard
        </h1>
  
        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition">
          Save
        </button>
  
      </div>
    );
  }
  
  export default Navbar;