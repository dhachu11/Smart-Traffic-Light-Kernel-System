import React from 'react';

const TrafficLight = ({ status, direction }) => {
    return (
        <div className={`flex flex-col items-center bg-black p-3 rounded-xl border border-gray-800 shadow-2xl relative
      ${direction === 'horizontal' ? 'rotate-90' : ''}`
        }>
            {/* Texture wrapper */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-gray-800 to-black opacity-90 border border-gray-700"></div>

            {/* Red Light */}
            <div className="relative mb-3 group">
                <div className={`w-10 h-10 rounded-full transition-all duration-300 border-4 border-gray-900 shadow-inner
            ${status === 'RED' ? 'bg-red-500 shadow-[0_0_30px_rgba(239,68,68,1)] scale-110' : 'bg-red-950 opacity-40'}`}>
                </div>
                {/* Light Hood (Visor) */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-6 bg-black rounded-t-full border-t border-gray-700 -z-10"></div>
            </div>

            {/* Yellow Light */}
            <div className="relative mb-3 group">
                <div className={`w-10 h-10 rounded-full transition-all duration-300 border-4 border-gray-900 shadow-inner
            ${status === 'YELLOW' ? 'bg-yellow-400 shadow-[0_0_30px_rgba(250,204,21,1)] scale-110' : 'bg-yellow-950 opacity-40'}`}>
                </div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-6 bg-black rounded-t-full border-t border-gray-700 -z-10"></div>
            </div>

            {/* Green Light */}
            <div className="relative group">
                <div className={`w-10 h-10 rounded-full transition-all duration-300 border-4 border-gray-900 shadow-inner
            ${status === 'GREEN' ? 'bg-green-500 shadow-[0_0_30px_rgba(34,197,94,1)] scale-110' : 'bg-green-950 opacity-40'}`}>
                </div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-6 bg-black rounded-t-full border-t border-gray-700 -z-10"></div>
            </div>
        </div>
    );
};

export default TrafficLight;
