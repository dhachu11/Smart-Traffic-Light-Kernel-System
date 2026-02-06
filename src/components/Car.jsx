import React from 'react';

const Car = ({ isAmbulance }) => {
    return (
        <div className={`relative w-12 h-7 rounded-[4px] shadow-lg flex items-center justify-center transform transition-transform duration-100 z-10
      ${isAmbulance ? 'bg-gradient-to-r from-red-100 via-white to-red-100 border border-red-200' : 'bg-gradient-to-r from-blue-600 to-blue-800'}`
        }>

            {/* Headlights (Front is Right) */}
            <div className="absolute right-0 top-[2px] w-8 h-3 bg-yellow-200 blur-md opacity-60 rounded-[50%] transform translate-x-4 rotate-12"></div>
            <div className="absolute right-0 bottom-[2px] w-8 h-3 bg-yellow-200 blur-md opacity-60 rounded-[50%] transform translate-x-4 -rotate-12"></div>

            {/* Car Body Details */}
            {isAmbulance ? (
                <>
                    <span className="text-xs font-bold text-red-600 z-20">🚑</span>
                    {/* Flashing Lights */}
                    <div className="absolute -top-1 w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
                    <div className="absolute -bottom-1 w-2 h-2 rounded-full bg-red-500 animate-ping delay-100"></div>
                </>
            ) : (
                <div className="w-full h-full flex justify-between px-1 relative">
                    {/* Hood and Trunk */}
                    <div className="w-2 h-full bg-blue-900/30 rounded-sm"></div>
                    <div className="w-2 h-full bg-blue-900/30 rounded-sm"></div>

                    {/* Roof */}
                    <div className="absolute top-1 left-3 right-3 bottom-1 bg-blue-900/50 rounded-sm backdrop-blur-sm"></div>
                </div>
            )}
        </div>
    );
};

export default Car;
