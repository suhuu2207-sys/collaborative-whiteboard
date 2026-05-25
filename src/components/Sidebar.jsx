function Sidebar() {
    return (
      <div className="w-64 bg-slate-900 border-l border-slate-800 p-4">
  
        <h2 className="text-lg font-semibold mb-4">
          Properties
        </h2>
  
        <div className="space-y-4">
  
          <div>
            <label className="text-sm">
              Color
            </label>
  
            <input
              type="color"
              className="w-full h-10 mt-2"
            />
          </div>
  
          <div>
            <label className="text-sm">
              Brush Size
            </label>
  
            <input
              type="range"
              min="1"
              max="50"
              className="w-full"
            />
          </div>
  
        </div>
  
      </div>
    );
  }
  
  export default Sidebar;