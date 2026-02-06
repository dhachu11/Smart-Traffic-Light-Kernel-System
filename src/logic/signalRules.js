export const SIGNAL_GREEN_TIME = 5000; // 5 seconds for demo
export const SIGNAL_YELLOW_TIME = 2000; // 2 seconds

// Order of rotation: North -> East -> South -> West
export const ROTATION_ORDER = ['North', 'East', 'South', 'West'];

export const INITIAL_LIGHTS = {
    North: 'GREEN',
    East: 'RED',
    South: 'RED',
    West: 'RED',
};

// Returns the next light state based on current active road
export const getNextState = (currentActiveRoad) => {
    const currentIndex = ROTATION_ORDER.indexOf(currentActiveRoad);
    const nextIndex = (currentIndex + 1) % ROTATION_ORDER.length;
    return ROTATION_ORDER[nextIndex];
};
