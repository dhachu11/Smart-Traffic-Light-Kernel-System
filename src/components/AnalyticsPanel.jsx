import React from 'react';

const AnalyticsPanel = ({ stats, mode }) => {
    return (
        <div className="bg-gray-900/60 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-gray-700/50 w-full max-w-sm mt-4 transition-all hover:border-gray-600">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-cyan-400">📊</span> Live Metrics
            </h3>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 rounded-xl border border-gray-700 shadow-inner flex flex-col items-center justify-center group hover:border-gray-600 transition">
                    <span className="block text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 font-mono tracking-tighter">
                        {stats.carsPassed.toString().padStart(3, '0')}
                    </span>
                    <span className="text-[10px] bg-gray-800 px-2 py-0.5 rounded-full mt-2 text-gray-400 font-bold uppercase tracking-widest group-hover:text-green-400 transition">Throughput</span>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 rounded-xl border border-gray-700 shadow-inner flex flex-col items-center justify-center group hover:border-gray-600 transition">
                    <div className={`w-3 h-3 rounded-full mb-2 ${mode === 'SMART' ? 'bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)] animate-pulse' : 'bg-blue-500'}`}></div>
                    <span className={`text-sm font-bold ${mode === 'SMART' ? 'text-purple-400' : 'text-blue-400'}`}>
                        {mode === 'NORMAL' ? 'FIXED' : 'ADAPTIVE'}
                    </span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Algorithm</span>
                </div>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-700/50">
                <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">System Status</span>
                    <span className="text-green-500 font-mono">● ONLINE</span>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPanel;
