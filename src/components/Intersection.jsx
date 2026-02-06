import React from 'react';
import Road from './Road';
import TrafficLight from './TrafficLight';

const Intersection = ({ lights, roads }) => {
    return (
        // Container
        <div className="relative w-full max-w-[800px] aspect-square bg-[#0B1121] rounded-xl border border-gray-800 shadow-[0_0_50px_rgba(0,0,0,0.6)] overflow-hidden p-6 mx-auto relative group">

            {/* Backgrounds */}
            <div className="absolute inset-0 z-0">
                <div className="w-full h-full bg-[linear-gradient(rgba(30,41,59,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(30,41,59,0.3)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-cyan-900/5 to-transparent animate-pulse-slow"></div>
            </div>

            {/* Center Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-[22%] h-[22%] border border-cyan-500/10 flex items-center justify-center pointer-events-none">
                <div className="absolute w-full h-[1px] bg-cyan-500/10"></div>
                <div className="absolute h-full w-[1px] bg-cyan-500/10"></div>
            </div>

            {/* Roads (Z-10) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[39%] w-[22%] z-10"><Road direction="North" cars={roads.North} /></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[39%] w-[22%] z-10"><Road direction="South" cars={roads.South} /></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[39%] h-[22%] z-10"><Road direction="West" cars={roads.West} /></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[39%] h-[22%] z-10"><Road direction="East" cars={roads.East} /></div>

            {/* Traffic Lights (Z-50) - Absolute Corners */}

            {/* North Light Label */}
            <div className="absolute top-[22%] left-[24%] z-50 text-cyan-500/80 text-[10px] font-mono font-bold tracking-widest bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm border border-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                NORTH
            </div>
            {/* North Light */}
            <div className="absolute top-[28%] left-[28%] z-50 transform scale-75 origin-bottom-right">
                <TrafficLight status={lights.North} direction="vertical" />
            </div>

            {/* South Light Label */}
            <div className="absolute bottom-[22%] right-[24%] z-50 text-cyan-500/80 text-[10px] font-mono font-bold tracking-widest bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm border border-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                SOUTH
            </div>
            {/* South Light */}
            <div className="absolute bottom-[28%] right-[28%] z-50 transform scale-75 rotate-180 origin-top-left">
                <TrafficLight status={lights.South} direction="vertical" />
            </div>

            {/* West Light Label */}
            <div className="absolute bottom-[22%] left-[24%] z-50 text-cyan-500/80 text-[10px] font-mono font-bold tracking-widest bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm border border-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                WEST
            </div>
            {/* West Light */}
            <div className="absolute bottom-[28%] left-[28%] z-50 transform scale-75 -rotate-90 origin-top-right">
                <TrafficLight status={lights.West} direction="horizontal" />
            </div>

            {/* East Light Label */}
            <div className="absolute top-[22%] right-[24%] z-50 text-cyan-500/80 text-[10px] font-mono font-bold tracking-widest bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm border border-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                EAST
            </div>
            {/* East Light */}
            <div className="absolute top-[28%] right-[28%] z-50 transform scale-75 rotate-90 origin-bottom-left">
                <TrafficLight status={lights.East} direction="horizontal" />
            </div>

            {/* Overlay UI elements */}
            <div className="absolute bottom-4 left-4 text-[10px] sm:text-xs font-mono text-cyan-500/40 z-50">
                TRAFFIC CONTROL // NODE 01
            </div>
        </div>
    );
};

export default Intersection;
