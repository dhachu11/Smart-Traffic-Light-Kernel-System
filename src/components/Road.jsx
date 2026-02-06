import React from 'react';
import Car from './Car';

const Road = ({ direction, cars }) => {
    return (
        // REMOVED 'overflow-hidden' to allow cars to drive visually into the center
        <div className={`relative bg-[#161e32] flex items-center justify-center border-gray-800/50
      ${direction === 'North' || direction === 'South' ? 'w-full h-full border-x border-cyan-900/20' : 'w-full h-full border-y border-cyan-900/20'}
    `}>

            {/* Lane Markings */}
            <div className={`absolute bg-cyan-500/10 z-0
         ${direction === 'North' || direction === 'South' ? 'h-full w-[1px] left-1/2 -translate-x-1/2' : 'w-full h-[1px] top-1/2 -translate-y-1/2'}
      `}></div>

            {/* Stop Line */}
            <div className={`absolute bg-cyan-400/50 z-0 shadow-[0_0_10px_rgba(34,211,238,0.3)]
        ${direction === 'North' ? 'bottom-0 w-full h-[2px]' : ''}
        ${direction === 'South' ? 'top-0 w-full h-[2px]' : ''}
        ${direction === 'East' ? 'left-0 h-full w-[2px]' : ''}
        ${direction === 'West' ? 'right-0 h-full w-[2px]' : ''}
      `}></div>

            {/* Cars Container */}
            <div className="absolute inset-0">
                {cars.map((car) => (
                    <div
                        key={car.id}
                        className="absolute transition-all duration-100 ease-linear will-change-transform z-10"
                        style={{
                            [direction === 'North' || direction === 'South' ? 'top' : 'left']:
                                (direction === 'South' || direction === 'East')
                                    ? `${100 - car.position}%`
                                    : `${car.position}%`,

                            // Fixed Lane Centering
                            [direction === 'North' || direction === 'South' ? 'left' : 'top']:
                                (direction === 'North' ? '25%' :
                                    direction === 'South' ? '75%' :
                                        direction === 'West' ? '75%' :
                                            '25%'),

                            transform: `
                        translate(-50%, -50%)
                        ${direction === 'North' ? 'rotate(90deg)' :
                                    direction === 'South' ? 'rotate(-90deg)' :
                                        direction === 'East' ? 'rotate(180deg)' :
                                            'rotate(0deg)'}
                    `
                        }}
                    >
                        <div className="transform scale-90 sm:scale-100">
                            <Car isAmbulance={car.isAmbulance} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Road;
