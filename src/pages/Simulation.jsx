import React from 'react';
import useSimulation from '../hooks/useSimulation';
import Intersection from '../components/Intersection';
import ControlPanel from '../components/ControlPanel';
import AnalyticsPanel from '../components/AnalyticsPanel';

const Simulation = () => {
    const { lights, cars, addCar, mode, setMode, stats, autoPlay, setAutoPlay } = useSimulation();

    return (
        <div className="min-h-screen bg-[#060912] text-gray-200 font-sans selection:bg-cyan-500 selection:text-white flex flex-col md:flex-row overflow-hidden">

            {/* Sidebar / Control Center */}
            <aside className="w-full md:w-80 lg:w-96 bg-[#0B1121] border-b md:border-b-0 md:border-r border-gray-800 flex flex-col h-auto md:h-screen z-20">
                {/* Header Logo */}
                <div className="p-6 border-b border-gray-800">
                    <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
                            <span className="text-white text-xs">AI</span>
                        </div>
                        TRAFFIC<span className="text-cyan-500">OS</span>
                    </h1>
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 pl-11">
                        System v2.4.0
                    </div>
                </div>

                {/* Controls & Stats Container */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                    <div className="space-y-2">
                        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Settings & Controls</h2>
                        <ControlPanel
                            onAddCar={addCar}
                            mode={mode}
                            setMode={setMode}
                            autoPlay={autoPlay}
                            setAutoPlay={setAutoPlay}
                        />
                    </div>

                    <div className="w-full h-[1px] bg-gray-800"></div>

                    <div className="space-y-2">
                        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Live Telemetry</h2>
                        <AnalyticsPanel stats={stats} mode={mode} />
                    </div>
                </div>

                {/* Footer Status */}
                <div className="p-4 border-t border-gray-800 bg-[#080c17]">
                    <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono">
                        <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div> SERVER CONNECTED</span>
                        <span>LATENCY: 12ms</span>
                    </div>
                </div>
            </aside>

            {/* Main Viewport */}
            <main className="flex-1 relative flex flex-col bg-[#060912]">
                {/* Top Bar Overlay (Optional) */}
                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start pointer-events-none z-10">
                    <div className="bg-black/40 backdrop-blur-md border border-white/5 px-4 py-2 rounded-full text-xs font-mono text-gray-300 flex gap-4">
                        <span>REGION: DT-4</span>
                        <span className="text-gray-500">|</span>
                        <span>ZONE: ACTIVE</span>
                    </div>
                </div>

                {/* Intersection Visualization */}
                <div className="flex-1 flex items-center justify-center p-4 md:p-10 relative overflow-hidden">
                    {/* Ambient Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none"></div>

                    <Intersection lights={lights} roads={cars} />
                </div>
            </main>

        </div>
    );
};

export default Simulation;
