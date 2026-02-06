import { useState, useEffect, useRef } from 'react';
import { SIGNAL_GREEN_TIME, SIGNAL_YELLOW_TIME, ROTATION_ORDER, INITIAL_LIGHTS } from '../logic/signalRules';

const useSimulation = () => {
    const [lights, setLights] = useState(INITIAL_LIGHTS);
    const [activeRoad, setActiveRoad] = useState('North');
    const [nextRoad, setNextRoad] = useState(null); // Used during Yellow phase
    const [cars, setCars] = useState({ North: [], East: [], South: [], West: [] });
    const [mode, setMode] = useState('SMART'); // NORMAL, SMART, AMBULANCE_OVERRIDE
    const [stats, setStats] = useState({ carsPassed: 0, totalWaitTime: 0 });
    const [autoPlay, setAutoPlay] = useState(true); // Auto-traffic generator

    // Timer for light changes
    const lastSignalChange = useRef(Date.now());

    // Track when each road last had a green light (for starvation prevention)
    const lastGreenTimeRef = useRef({
        North: Date.now(),
        East: Date.now(),
        South: Date.now(),
        West: Date.now()
    });

    const ambulanceRef = useRef(false);

    // Constants
    const CAR_SPEED = 0.5; // % per tick
    const STOP_LINE = 40; // % position where car stops if light is red
    const SAFE_DISTANCE = 10; // % distance between cars to prevent overlap
    const MAX_WAIT_TIME = 15000; // 15 seconds max wait before forced green

    // Add a car
    const addCar = (direction, isAmbulance = false) => {
        setCars(prev => {
            const newCar = {
                id: Date.now() + Math.random(),
                position: 0, // Starts at 0%
                isAmbulance,
                stopped: false,
                entryTime: Date.now()
            };
            return { ...prev, [direction]: [...prev[direction], newCar] };
        });

        if (isAmbulance) {
            triggerAmbulance(direction);
        }
    };

    // Auto-Traffic Generator
    useEffect(() => {
        if (!autoPlay) return;

        const interval = setInterval(() => {
            // 30% chance to spawn a car every second
            if (Math.random() > 0.7) {
                const directions = ['North', 'East', 'South', 'West'];
                const randomDir = directions[Math.floor(Math.random() * directions.length)];
                addCar(randomDir);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [autoPlay]);

    // Ambulance Trigger
    const triggerAmbulance = (direction) => {
        if (mode === 'AMBULANCE_OVERRIDE' && activeRoad === direction) return;

        console.log(`AMBULANCE DETECTED AT ${direction}!`);
        ambulanceRef.current = true;
        setMode('AMBULANCE_OVERRIDE');

        // Immediately set all red except ambulance road
        setLights({
            North: direction === 'North' ? 'GREEN' : 'RED',
            East: direction === 'East' ? 'GREEN' : 'RED',
            South: direction === 'South' ? 'GREEN' : 'RED',
            West: direction === 'West' ? 'GREEN' : 'RED',
        });
        setActiveRoad(direction);
        setNextRoad(null);
    };

    // Main Simulation Loop
    useEffect(() => {
        const loop = setInterval(() => {
            const now = Date.now();

            // --- Signal Logic ---
            if (mode === 'NORMAL') {
                const currentGreenTime = SIGNAL_GREEN_TIME;

                // Check if time to switch signal
                if (nextRoad) {
                    // We are in Yellow phase for activeRoad, transitioning to nextRoad
                    if (now - lastSignalChange.current > SIGNAL_YELLOW_TIME) {
                        // Switch to Green for nextRoad
                        setLights(prev => ({ ...prev, [activeRoad]: 'RED', [nextRoad]: 'GREEN' }));
                        setActiveRoad(nextRoad);
                        lastGreenTimeRef.current[nextRoad] = now; // Update starvation tracker
                        setNextRoad(null);
                        lastSignalChange.current = now;
                    }
                } else {
                    // We are in Green phase
                    if (now - lastSignalChange.current > currentGreenTime) {
                        // Switch to Yellow
                        setLights(prev => ({ ...prev, [activeRoad]: 'YELLOW' }));
                        // Determine next road
                        const currentIndex = ROTATION_ORDER.indexOf(activeRoad);
                        const nextIndex = (currentIndex + 1) % ROTATION_ORDER.length;
                        setNextRoad(ROTATION_ORDER[nextIndex]);
                        lastSignalChange.current = now;
                    }
                }
            } else if (mode === 'SMART') {
                // Smart Logic: Prioritize longest queue, skip empty roads, prevent starvation
                if (nextRoad) {
                    // Yellow Phase Transition
                    if (now - lastSignalChange.current > SIGNAL_YELLOW_TIME) {
                        setLights(prev => ({ ...prev, [activeRoad]: 'RED', [nextRoad]: 'GREEN' }));
                        setActiveRoad(nextRoad);
                        lastGreenTimeRef.current[nextRoad] = now; // Update starvation tracker
                        setNextRoad(null);
                        lastSignalChange.current = now;
                    }
                } else {
                    // Green Phase Logic
                    let greenTime = SIGNAL_GREEN_TIME;
                    const currentQueue = cars[activeRoad].filter(c => c.position < STOP_LINE).length;

                    // Extend Green if current road is busy
                    if (currentQueue > 3) greenTime += 3000;

                    if (now - lastSignalChange.current > greenTime) {
                        // Find next best road
                        let bestNext = null;

                        // 1. Check for Starvation (Force Green if waiting too long)
                        const starvingRoad = ROTATION_ORDER.find(r =>
                            r !== activeRoad &&
                            (now - lastGreenTimeRef.current[r] > MAX_WAIT_TIME) &&
                            cars[r].filter(c => c.position < STOP_LINE).length > 0
                        );

                        if (starvingRoad) {
                            bestNext = starvingRoad;
                            console.log(`STARVATION PREVENTED: Forcing ${starvingRoad}`);
                        } else {
                            // 2. Normal Smart Logic (Longest Queue)
                            let candidates = ROTATION_ORDER.filter(r => r !== activeRoad);

                            // Sort by queue length (descending)
                            candidates.sort((a, b) => {
                                const queueA = cars[a].filter(c => c.position < STOP_LINE).length;
                                const queueB = cars[b].filter(c => c.position < STOP_LINE).length;
                                return queueB - queueA;
                            });

                            // Pick the busiest road
                            bestNext = candidates[0];
                            // If best road is empty, fall back to Round Robin
                            const bestQueue = cars[bestNext].filter(c => c.position < STOP_LINE).length;
                            if (bestQueue === 0) {
                                const currentIndex = ROTATION_ORDER.indexOf(activeRoad);
                                bestNext = ROTATION_ORDER[(currentIndex + 1) % ROTATION_ORDER.length];
                            }
                        }

                        setLights(prev => ({ ...prev, [activeRoad]: 'YELLOW' }));
                        setNextRoad(bestNext);
                        lastSignalChange.current = now;
                    }
                }
            }

            // --- Car Movement Logic ---
            setCars(prevCars => {
                const newCars = { ...prevCars };
                let passedCount = 0;

                ROTATION_ORDER.forEach(dir => {
                    // Sort cars by position (descending) so we process front cars first
                    // This is crucial for collision detection to work from front to back
                    const laneCars = [...prevCars[dir]].sort((a, b) => b.position - a.position);

                    newCars[dir] = laneCars.map((car, index) => {
                        // Check if car should move
                        let canMove = true;

                        // 1. Stop at Light
                        if (lights[dir] !== 'GREEN' && car.position >= STOP_LINE && car.position < STOP_LINE + 5) {
                            canMove = false;
                        }

                        // 2. Collision Detection (Check car ahead)
                        if (index > 0) { // If there is a car ahead (since we sorted, index-1 is ahead? No, sorted desc, so index-1 has HIGHER position, i.e., is AHEAD)
                            // Wait, if sorted by position DESC (e.g., 90, 80, 70)
                            // car at index 1 (80) looks at car at index 0 (90)
                            const carAhead = laneCars[index - 1];
                            if (carAhead.position - car.position < SAFE_DISTANCE) {
                                canMove = false;
                            }
                        }

                        if (canMove) {
                            return { ...car, position: car.position + CAR_SPEED };
                        }
                        return car;
                    }).filter(car => {
                        // Remove cars that passed (position > 110)
                        if (car.position > 110) {
                            passedCount++;
                            return false;
                        }
                        return true;
                    });
                });

                if (passedCount > 0) {
                    setStats(s => ({ ...s, carsPassed: s.carsPassed + passedCount }));
                }

                return newCars;
            });

            // Check if Ambulance Passed
            if (mode === 'AMBULANCE_OVERRIDE') {
                const ambList = cars[activeRoad].filter(c => c.isAmbulance);
                if (ambList.length === 0) {
                    // Ambulance left the intersection
                    console.log("Ambulance passed, resuming normal mode");
                    ambulanceRef.current = false;
                    setMode('NORMAL');
                    lastSignalChange.current = now; // Reset timer
                }
            }

        }, 50); // 50ms tick

        return () => clearInterval(loop);
    }, [mode, activeRoad, nextRoad, lights, cars, autoPlay]); // Dependency array careful with cars

    return { lights, cars, addCar, mode, setMode, stats, autoPlay, setAutoPlay };
};

export default useSimulation;
