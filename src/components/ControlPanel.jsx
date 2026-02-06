import React from 'react';

const ControlPanel = ({ onAddCar, mode, setMode, autoPlay, setAutoPlay }) => {
    return (
        <div className="bg-gray-900/60 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-gray-700/50 w-full max-w-sm transition-all hover:border-gray-600">
            <h3 className="text-2xl font-black text-white mb-6 tracking-tight flex items-center gap-2">
                <span className="text-blue-500">⚙️</span> Controls
            </h3>

            <div className="space-y-4 mb-6">
                <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 block">Traffic Logic Mode</label>
                    <div className="flex bg-gray-950/80 rounded-xl p-1.5 shadow-inner border border-gray-800">
                        <button
                            onClick={() => setMode('NORMAL')}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${mode === 'NORMAL' ? 'bg-gradient-to-b from-gray-700 to-gray-800 text-white shadow-lg ring-1 ring-white/10' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            Fixed Cycle
                        </button>
                        <button
                            onClick={() => setMode('SMART')}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${mode === 'SMART' ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_0_15px_rgba(124,58,237,0.5)]' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            Smart AI ✨
                        </button>
                    </div>
                </div>

                {/* Auto Traffic Toggle */}
                <div className="flex items-center justify-between bg-gray-950/50 p-3 rounded-xl border border-gray-800">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Auto Traffic</span>
                    <button
                        onClick={() => setAutoPlay(!autoPlay)}
                        className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${autoPlay ? 'bg-green-500' : 'bg-gray-700'}`}
                    >
                        <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${autoPlay ? 'translate-x-6' : 'translate-x-0'}`}></div>
                    </button>
                </div>
            </div>

            {/* Manual Actions */}
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Traffic Injection</h4>
            <div className="grid grid-cols-2 gap-3 mb-6">
                <button onClick={() => onAddCar('North')} className="bg-gray-800 hover:bg-gray-700 active:scale-95 text-gray-200 py-3 rounded-lg border border-gray-700 transition flex items-center justify-center gap-1 shadow-md font-medium group">
                    ⬆️ North
                </button>
                <button onClick={() => onAddCar('South')} className="bg-gray-800 hover:bg-gray-700 active:scale-95 text-gray-200 py-3 rounded-lg border border-gray-700 transition flex items-center justify-center gap-1 shadow-md font-medium">
                    ⬇️ South
                </button>
                <button onClick={() => onAddCar('West')} className="bg-gray-800 hover:bg-gray-700 active:scale-95 text-gray-200 py-3 rounded-lg border border-gray-700 transition flex items-center justify-center gap-1 shadow-md font-medium">
                    ⬅️ West
                </button>
                <button onClick={() => onAddCar('East')} className="bg-gray-800 hover:bg-gray-700 active:scale-95 text-gray-200 py-3 rounded-lg border border-gray-700 transition flex items-center justify-center gap-1 shadow-md font-medium">
                    ➡️ East
                </button>
            </div>

            <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                🚑 Emergency Dispatch
            </h4>
            <div className="grid grid-cols-4 gap-2">
                <button onClick={() => onAddCar('North', true)} className="bg-red-900/30 hover:bg-red-600 border border-red-900/50 hover:border-red-500 text-red-200 hover:text-white py-2 rounded-lg transition text-xs font-bold">N</button>
                <button onClick={() => onAddCar('South', true)} className="bg-red-900/30 hover:bg-red-600 border border-red-900/50 hover:border-red-500 text-red-200 hover:text-white py-2 rounded-lg transition text-xs font-bold">S</button>
                <button onClick={() => onAddCar('West', true)} className="bg-red-900/30 hover:bg-red-600 border border-red-900/50 hover:border-red-500 text-red-200 hover:text-white py-2 rounded-lg transition text-xs font-bold">W</button>
                <button onClick={() => onAddCar('East', true)} className="bg-red-900/30 hover:bg-red-600 border border-red-900/50 hover:border-red-500 text-red-200 hover:text-white py-2 rounded-lg transition text-xs font-bold">E</button>
            </div>

        </div>
    );
};

export default ControlPanel;
