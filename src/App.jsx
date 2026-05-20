import React, { useState, useEffect, useRef } from 'react';
import { 
  Dumbbell, 
  Calendar, 
  TrendingUp, 
  Plus, 
  Check, 
  Trash2, 
  Play, 
  StopCircle, 
  PlusCircle, 
  User, 
  Clock, 
  Flame, 
  Scale, 
  Activity, 
  ChevronRight, 
  Search, 
  X,
  PlusSquare,
  Sparkles,
  Info,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  RotateCcw,
  Timer,
  ChevronRightCircle,
  Award,
  BookOpen
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';

const DEFAULT_EXERCISES = [
  { id: 1, name: 'Barbell Bench Press', category: 'Chest', equipment: 'Barbell', trackingType: 'weight_reps', description: 'Lay on flat bench, grip wider than shoulder width. Lower bar to mid-chest, then push upward dynamically while keeping feet flat.' },
  { id: 2, name: 'Incline Dumbbell Fly', category: 'Chest', equipment: 'Dumbbell', trackingType: 'weight_reps', description: 'Maintain a 30-degree incline. Open arms wide in an arc, feeling stretch across pectorals, then contract to midline.' },
  { id: 3, name: 'Barbell Back Squat', category: 'Legs', equipment: 'Barbell', trackingType: 'weight_reps', description: 'Rest barbell on traps. Drive hips back and descend below parallel. Keep knees aligned with toes and drive up.' },
  { id: 4, name: 'Romanian Deadlift', category: 'Legs', equipment: 'Barbell', trackingType: 'weight_reps', description: 'Soft bend in knees, hinge backward at hips, lowering bar down shins. Keep back flat, engaging hamstrings and glutes.' },
  { id: 5, name: 'Lat Pulldown', category: 'Back', equipment: 'Cable Machine', trackingType: 'weight_reps', description: 'Sit upright, pull bar smoothly down to upper chest. Squeeze shoulder blades downward and together.' },
  { id: 6, name: 'Bent Over Row', category: 'Back', equipment: 'Barbell', trackingType: 'weight_reps', description: 'Lean torso forward to 45 degrees, hinge hips, row barbell to lower chest/abdominal line. Retract shoulder blades.' },
  { id: 7, name: 'Seated Dumbbell Shoulder Press', category: 'Shoulders', equipment: 'Dumbbell', trackingType: 'weight_reps', description: 'Press dumbbells vertically above shoulders from high-back seated position. Avoid arching your lower back.' },
  { id: 8, name: 'Cable Lateral Raise', category: 'Shoulders', equipment: 'Cable Machine', trackingType: 'weight_reps', description: 'Pull low cable diagonally outwards across body up to shoulder height. Lead movement with elbows.' },
  { id: 9, name: 'Incline Dumbbell Curl', category: 'Arms', equipment: 'Dumbbell', trackingType: 'weight_reps', description: 'Seated on incline, let arms hang, curl upwards targeting biceps in stretched state.' },
  { id: 10, name: 'Triceps Rope Pushdown', category: 'Arms', equipment: 'Cable Machine', trackingType: 'weight_reps', description: 'Push cable attachment down while locking elbows close to ribs. Squeeze triceps at total lockout.' },
  { id: 11, name: 'Treadmill Run', category: 'Cardio', equipment: 'Treadmill', trackingType: 'time_distance', description: 'Cardiovascular training monitoring tempo and endurance runs.' },
  { id: 12, name: 'Plank Hold', category: 'Core', equipment: 'Bodyweight', trackingType: 'duration', description: 'Core stabilization exercise holding static elbow-and-toe bridge. Keep body in linear alignment.' }
];

const INITIAL_WORKOUTS = [
  {
    id: 'w1',
    name: 'Push Strength Focus',
    date: '2026-05-15',
    duration: 2700,
    totalVolume: 8200,
    exercises: [
      {
        exerciseId: 1,
        exerciseName: 'Barbell Bench Press',
        trackingType: 'weight_reps',
        sets: [
          { set_id: 1, weight: 135, reps: 12, completed: true },
          { set_id: 2, weight: 185, reps: 10, completed: true },
          { set_id: 3, weight: 205, reps: 8, completed: true },
          { set_id: 4, weight: 225, reps: 5, completed: true }
        ]
      },
      {
        exerciseId: 7,
        exerciseName: 'Seated Dumbbell Shoulder Press',
        trackingType: 'weight_reps',
        sets: [
          { set_id: 5, weight: 50, reps: 10, completed: true },
          { set_id: 6, weight: 55, reps: 10, completed: true },
          { set_id: 7, weight: 60, reps: 8, completed: true }
        ]
      }
    ]
  },
  {
    id: 'w2',
    name: 'Pull Hypertrophy Routine',
    date: '2026-05-17',
    duration: 3100,
    totalVolume: 6400,
    exercises: [
      {
        exerciseId: 5,
        exerciseName: 'Lat Pulldown',
        trackingType: 'weight_reps',
        sets: [
          { set_id: 8, weight: 120, reps: 12, completed: true },
          { set_id: 9, weight: 140, reps: 10, completed: true },
          { set_id: 10, weight: 150, reps: 10, completed: true }
        ]
      },
      {
        exerciseId: 6,
        exerciseName: 'Bent Over Row',
        trackingType: 'weight_reps',
        sets: [
          { set_id: 11, weight: 135, reps: 10, completed: true },
          { set_id: 12, weight: 155, reps: 8, completed: true },
          { set_id: 13, weight: 155, reps: 8, completed: true }
        ]
      }
    ]
  }
];

const INITIAL_BIOMETRICS = [
  { date: '05/01', weight: 184.2, bodyFat: 16.5 },
  { date: '05/05', weight: 183.1, bodyFat: 16.4 },
  { date: '05/08', weight: 183.5, bodyFat: 16.2 },
  { date: '05/12', weight: 182.0, bodyFat: 16.0 },
  { date: '05/16', weight: 181.4, bodyFat: 15.9 },
  { date: '05/19', weight: 180.8, bodyFat: 15.8 }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // LocalStorage state synchronizers
  const [exercises, setExercises] = useState(() => {
    const saved = localStorage.getItem('gymflow_exercises');
    return saved ? JSON.parse(saved) : DEFAULT_EXERCISES;
  });
  
  const [workoutHistory, setWorkoutHistory] = useState(() => {
    const saved = localStorage.getItem('gymflow_history');
    return saved ? JSON.parse(saved) : INITIAL_WORKOUTS;
  });
  
  const [biometrics, setBiometrics] = useState(() => {
    const saved = localStorage.getItem('gymflow_biometrics');
    return saved ? JSON.parse(saved) : INITIAL_BIOMETRICS;
  });

  // Active training layout configs
  const [toasts, setToasts] = useState([]);
  const [showAddExerciseModal, setShowAddExerciseModal] = useState(false);
  const [showEndWorkoutModal, setShowEndWorkoutModal] = useState(false);
  const [expandedSafetyIndex, setExpandedSafetyIndex] = useState(null);
  
  // Custom checklist states for form validation quality index
  const [formChecklists, setFormChecklists] = useState({});

  // Dynamic state builders
  const [newExercise, setNewExercise] = useState({ 
    name: '', 
    category: 'Chest', 
    equipment: 'Barbell', 
    trackingType: 'weight_reps', 
    description: '' 
  });
  const [newBiometric, setNewBiometric] = useState({ weight: '', bodyFat: '' });

  useEffect(() => {
    localStorage.setItem('gymflow_exercises', JSON.stringify(exercises));
  }, [exercises]);

  useEffect(() => {
    localStorage.setItem('gymflow_history', JSON.stringify(workoutHistory));
  }, [workoutHistory]);

  useEffect(() => {
    localStorage.setItem('gymflow_biometrics', JSON.stringify(biometrics));
  }, [biometrics]);

  // Active workout states
  const [activeSession, setActiveSession] = useState(() => {
    const saved = localStorage.getItem('gymflow_active_session');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeTimer, setActiveTimer] = useState(0);
  const timerRef = useRef(null);

  const [restSecondsLeft, setRestSecondsLeft] = useState(0);
  const [isRestActive, setIsRestActive] = useState(false);
  const restTimerRef = useRef(null);
  const [configuredRestTime, setConfiguredRestTime] = useState(90); // Default rest period in seconds

  // Toast triggers
  const triggerToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  useEffect(() => {
    if (activeSession) {
      // Save active session status on changes
      localStorage.setItem('gymflow_active_session', JSON.stringify(activeSession));

      // Synchronize timer based on fixed starting absolute timestamps
      const tick = () => {
        const delta = Math.floor((Date.now() - activeSession.startTimeUnix) / 1000);
        setActiveTimer(delta >= 0 ? delta : 0);
      };

      tick(); // Immediate invocation
      timerRef.current = setInterval(tick, 250); // Fast interval loop checks offset to avoid thread-lag
    } else {
      localStorage.removeItem('gymflow_active_session');
      clearInterval(timerRef.current);
      setActiveTimer(0);
    }
    return () => clearInterval(timerRef.current);
  }, [activeSession]);

  useEffect(() => {
    if (isRestActive && restSecondsLeft > 0) {
      restTimerRef.current = setInterval(() => {
        setRestSecondsLeft(prev => {
          if (prev <= 1) {
            clearInterval(restTimerRef.current);
            setIsRestActive(false);
            triggerToast("Rest complete! Prepare for your next set.", "info");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(restTimerRef.current);
    }
    return () => clearInterval(restTimerRef.current);
  }, [isRestActive, restSecondsLeft]);

  const triggerRestTimer = () => {
    setRestSecondsLeft(configuredRestTime);
    setIsRestActive(true);
    triggerToast(`Rest timer initiated: ${configuredRestTime}s Countdown`, "info");
  };

  const adjustRestTime = (amount) => {
    setRestSecondsLeft(prev => Math.max(0, prev + amount));
  };

  const skipRest = () => {
    setIsRestActive(false);
    setRestSecondsLeft(0);
    triggerToast("Rest session skipped", "warning");
  };

  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs > 0 ? hrs + ':' : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startWorkout = (templateName = 'Custom Session') => {
    if (activeSession) {
      triggerToast('An active workout session is already running. End it first!', 'error');
      return;
    }
    const now = Date.now();
    
    // Auto populate template movements
    let templateExercises = [];
    if (templateName === 'Push Heavy Focus' || templateName === 'Push Strength Focus') {
      templateExercises = [
        {
          exerciseId: 1,
          exerciseName: 'Barbell Bench Press',
          trackingType: 'weight_reps',
          sets: [
            { set_id: Date.now() + 1, weight: 135, reps: 10, completed: false },
            { set_id: Date.now() + 2, weight: 185, reps: 8, completed: false },
            { set_id: Date.now() + 3, weight: 225, reps: 5, completed: false }
          ]
        },
        {
          exerciseId: 7,
          exerciseName: 'Seated Dumbbell Shoulder Press',
          trackingType: 'weight_reps',
          sets: [
            { set_id: Date.now() + 4, weight: 50, reps: 10, completed: false },
            { set_id: Date.now() + 5, weight: 60, reps: 8, completed: false }
          ]
        }
      ];
    } else if (templateName === 'Leg Day Hypertrophy') {
      templateExercises = [
        {
          exerciseId: 3,
          exerciseName: 'Barbell Back Squat',
          trackingType: 'weight_reps',
          sets: [
            { set_id: Date.now() + 1, weight: 135, reps: 10, completed: false },
            { set_id: Date.now() + 2, weight: 225, reps: 8, completed: false },
            { set_id: Date.now() + 3, weight: 275, reps: 6, completed: false }
          ]
        },
        {
          exerciseId: 4,
          exerciseName: 'Romanian Deadlift',
          trackingType: 'weight_reps',
          sets: [
            { set_id: Date.now() + 4, weight: 135, reps: 12, completed: false },
            { set_id: Date.now() + 5, weight: 185, reps: 10, completed: false }
          ]
        }
      ];
    }

    setActiveSession({
      name: templateName,
      startTimeUnix: now,
      exercises: templateExercises
    });
    setActiveTimer(0);
    triggerToast(`Session "${templateName}" initiated. Lift safely!`, 'success');
    setActiveTab('workout');
  };

  const cancelWorkout = () => {
    if (window.confirm("Are you sure you want to scrub this active training session? All unsaved logs will be permanently lost.")) {
      setActiveSession(null);
      setActiveTimer(0);
      setIsRestActive(false);
      setRestSecondsLeft(0);
      triggerToast('Active workout session discarded', 'error');
      setActiveTab('dashboard');
    }
  };

  const addExerciseToActiveWorkout = (exercise) => {
    if (!activeSession) {
      // Auto initiate session if none exists
      const now = Date.now();
      setActiveSession({
        name: 'Quick Session',
        startTimeUnix: now,
        exercises: [{
          exerciseId: exercise.id,
          exerciseName: exercise.name,
          trackingType: exercise.trackingType,
          sets: [getDefaultSet(exercise.trackingType)]
        }]
      });
      triggerToast(`Session initiated & added ${exercise.name}`, 'success');
      setActiveTab('workout');
      return;
    }
    
    const alreadyAdded = activeSession.exercises.some(e => e.exerciseId === exercise.id);
    if (alreadyAdded) {
      triggerToast(`${exercise.name} is already active in your workout.`, 'warning');
      return;
    }

    const updatedExercises = [...activeSession.exercises, {
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      trackingType: exercise.trackingType,
      sets: [getDefaultSet(exercise.trackingType)]
    }];

    setActiveSession({
      ...activeSession,
      exercises: updatedExercises
    });
    triggerToast(`Added ${exercise.name} to tracksheet`, 'success');
  };

  const getDefaultSet = (trackingType) => {
    let defaultSetValues = { set_id: Date.now(), completed: false };
    if (trackingType === 'time_distance') {
      defaultSetValues.minutes = 10;
      defaultSetValues.seconds = 0;
      defaultSetValues.distance = 1.0;
    } else if (trackingType === 'duration') {
      defaultSetValues.minutes = 1;
      defaultSetValues.seconds = 0;
    } else {
      defaultSetValues.weight = 135;
      defaultSetValues.reps = 10;
    }
    return defaultSetValues;
  };

  const removeExerciseFromActiveWorkout = (index) => {
    const updatedExercises = activeSession.exercises.filter((_, idx) => idx !== index);
    setActiveSession({
      ...activeSession,
      exercises: updatedExercises
    });
  };

  const addSetToExercise = (exerciseIdx) => {
    const exercise = activeSession.exercises[exerciseIdx];
    const trackingType = exercise.trackingType || 'weight_reps';
    const lastSet = exercise.sets[exercise.sets.length - 1];
    
    let newSet = {
      set_id: Date.now(),
      completed: false
    };

    if (trackingType === 'time_distance') {
      newSet.minutes = lastSet ? lastSet.minutes : 10;
      newSet.seconds = lastSet ? lastSet.seconds : 0;
      newSet.distance = lastSet ? lastSet.distance : 1.0;
    } else if (trackingType === 'duration') {
      newSet.minutes = lastSet ? lastSet.minutes : 1;
      newSet.seconds = lastSet ? lastSet.seconds : 0;
    } else {
      newSet.weight = lastSet ? lastSet.weight : 135;
      newSet.reps = lastSet ? lastSet.reps : 10;
    }

    const updatedExercises = [...activeSession.exercises];
    updatedExercises[exerciseIdx].sets.push(newSet);

    setActiveSession({
      ...activeSession,
      exercises: updatedExercises
    });
  };

  const removeSetFromExercise = (exerciseIdx, setIdx) => {
    const updatedExercises = [...activeSession.exercises];
    updatedExercises[exerciseIdx].sets = updatedExercises[exerciseIdx].sets.filter((_, idx) => idx !== setIdx);
    
    if (updatedExercises[exerciseIdx].sets.length === 0) {
      updatedExercises.splice(exerciseIdx, 1);
    }

    setActiveSession({
      ...activeSession,
      exercises: updatedExercises
    });
  };

  const updateSetValues = (exerciseIdx, setIdx, field, value) => {
    const updatedExercises = [...activeSession.exercises];
    updatedExercises[exerciseIdx].sets[setIdx][field] = Number(value) || 0;
    setActiveSession({
      ...activeSession,
      exercises: updatedExercises
    });
  };

  const toggleSetCompleted = (exerciseIdx, setIdx) => {
    const updatedExercises = [...activeSession.exercises];
    const completedState = !updatedExercises[exerciseIdx].sets[setIdx].completed;
    updatedExercises[exerciseIdx].sets[setIdx].completed = completedState;
    
    setActiveSession({
      ...activeSession,
      exercises: updatedExercises
    });

    // Auto-trigger rest period countdown only when a set is toggled completed
    if (completedState) {
      triggerRestTimer();
    }
  };

  const calculateSessionVolume = (session) => {
    if (!session || !session.exercises) return 0;
    return session.exercises.reduce((acc, ex) => {
      if (ex.trackingType && ex.trackingType !== 'weight_reps') return acc;
      return acc + ex.sets.reduce((setAcc, set) => {
        return set.completed ? setAcc + (set.weight * set.reps) : setAcc;
      }, 0);
    }, 0);
  };

  const finishWorkout = () => {
    if (!activeSession || activeSession.exercises.length === 0) {
      triggerToast('Cannot finish an empty session. Add exercises first!', 'error');
      setShowEndWorkoutModal(false);
      return;
    }

    const totalVolume = calculateSessionVolume(activeSession);
    const newWorkoutLog = {
      id: 'w_' + Date.now(),
      name: activeSession.name || 'Custom Log',
      date: new Date().toISOString().split('T')[0],
      duration: activeTimer,
      totalVolume,
      exercises: activeSession.exercises.map(ex => ({
        ...ex,
        sets: ex.sets.filter(s => s.completed)
      })).filter(ex => ex.sets.length > 0)
    };

    if (newWorkoutLog.exercises.length === 0) {
      triggerToast('You must complete at least one set to archive this workout!', 'warning');
      setShowEndWorkoutModal(false);
      return;
    }

    setWorkoutHistory([newWorkoutLog, ...workoutHistory]);
    setActiveSession(null);
    setActiveTimer(0);
    setIsRestActive(false);
    setRestSecondsLeft(0);
    setShowEndWorkoutModal(false);
    triggerToast('Workout logged to history archive. Outstanding effort!', 'success');
    setActiveTab('dashboard');
  };

  const handleCreateExercise = (e) => {
    e.preventDefault();
    if (!newExercise.name.trim()) {
      triggerToast('Exercise name is required', 'error');
      return;
    }

    const created = {
      id: exercises.length + 1,
      name: newExercise.name,
      category: newExercise.category,
      equipment: newExercise.equipment,
      trackingType: newExercise.trackingType,
      description: newExercise.description || 'Custom user created training exercise.'
    };

    setExercises([created, ...exercises]);
    setNewExercise({ name: '', category: 'Chest', equipment: 'Barbell', trackingType: 'weight_reps', description: '' });
    setShowAddExerciseModal(false);
    triggerToast(`Added ${created.name} to training library`, 'success');
  };

  const handleLogBiometrics = (e) => {
    e.preventDefault();
    if (!newBiometric.weight) {
      triggerToast('Valid bodyweight weight is required', 'error');
      return;
    }

    const today = new Date();
    const formattedDate = `${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getDate().toString().padStart(2, '0')}`;
    
    const entry = {
      date: formattedDate,
      weight: parseFloat(newBiometric.weight),
      bodyFat: newBiometric.bodyFat ? parseFloat(newBiometric.bodyFat) : null
    };

    setBiometrics([...biometrics, entry]);
    setNewBiometric({ weight: '', bodyFat: '' });
    triggerToast('Biometrics successfully stored', 'success');
  };

  const calculateEstimated1RM = (weight, reps) => {
    if (!weight || !reps) return 0;
    if (reps === 1) return weight;
    return Math.round(weight * (1 + reps / 30));
  };

  const toggleFormChecklist = (exerciseId, index) => {
    setFormChecklists(prev => {
      const currentList = prev[exerciseId] || [false, false, false];
      const updatedList = [...currentList];
      updatedList[index] = !updatedList[index];
      return { ...prev, [exerciseId]: updatedList };
    });
  };

  const getFormQualityScore = (exerciseId) => {
    const list = formChecklists[exerciseId] || [false, false, false];
    const checkedCount = list.filter(Boolean).length;
    return Math.round((checkedCount / 3) * 100);
  };

  const [exerciseSearch, setExerciseSearch] = useState('');
  const [exerciseFilterCategory, setExerciseFilterCategory] = useState('All');

  const filteredExercises = exercises.filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(exerciseSearch.toLowerCase());
    const matchesCategory = exerciseFilterCategory === 'All' || ex.category === exerciseFilterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Toast Notification Container */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map(toast => (
          <div 
            key={toast.id} 
            className={`p-4 rounded-xl border shadow-2xl flex items-center justify-between gap-3 transition-all transform translate-y-0 opacity-100 animate-slide-in pointer-events-auto ${
              toast.type === 'error' ? 'bg-rose-955 border-rose-800 text-rose-200 bg-rose-950' :
              toast.type === 'warning' ? 'bg-amber-955 border-amber-800 text-amber-200 bg-amber-955 bg-amber-955/35' :
              toast.type === 'info' ? 'bg-blue-950 border-blue-800 text-blue-200' :
              'bg-emerald-950 border-emerald-800 text-emerald-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 flex-shrink-0 text-emerald-400" />
              <span className="text-sm font-medium">{toast.message}</span>
            </div>
          </div>
        ))}
      </div>

      <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 text-slate-950 p-2 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)] animate-pulse">
              <Dumbbell className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">GYMFLOW</span>
              <span className="text-[10px] block text-slate-400 uppercase tracking-widest font-bold">Performance Tracking Engine</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => setActiveTab('dashboard')} 
              className={`text-sm font-bold tracking-wide transition-colors ${activeTab === 'dashboard' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              DASHBOARD
            </button>
            <button 
              onClick={() => setActiveTab('workout')} 
              className={`text-sm font-bold tracking-wide transition-colors flex items-center gap-1.5 ${activeTab === 'workout' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              LOGGER
              {activeSession && <span className="h-2 w-2 bg-emerald-500 rounded-full animate-ping" />}
            </button>
            <button 
              onClick={() => setActiveTab('exercises')} 
              className={`text-sm font-bold tracking-wide transition-colors ${activeTab === 'exercises' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              EXERCISES
            </button>
          </nav>

          {activeSession && activeTab !== 'workout' && (
            <button 
              onClick={() => setActiveTab('workout')}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-semibold animate-pulse animate-duration-1000"
            >
              <Clock className="h-3.5 w-3.5 animate-spin" />
              <span>Session Active ({formatTime(activeTimer)})</span>
            </button>
          )}

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-400 bg-slate-950/50 px-3 py-1.5 rounded-lg border border-slate-800">
              <User className="h-4 w-4 text-emerald-400" />
              <span>Athlete #1408</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Body Grid Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-slide-in">
            
            {/* Session rest active tracker status banner on dashboard */}
            {isRestActive && (
              <div className="bg-blue-950/30 border border-blue-500/30 rounded-2xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg animate-pulse">
                    <Timer className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Active Rest Countdown Interval</h4>
                    <p className="text-slate-400 text-xs">Keep resting to restore muscle ATP and performance output</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xl font-black text-blue-400">{restSecondsLeft}s</span>
                  <button 
                    onClick={skipRest}
                    className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-xs text-white rounded-lg transition-colors"
                  >
                    Skip
                  </button>
                </div>
              </div>
            )}

            {/* Quick Banner Alert to Start Workout */}
            <div className="relative overflow-hidden bg-gradient-to-r from-emerald-900/30 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative z-10">
                <span className="inline-block px-2.5 py-0.5 bg-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-full mb-2 uppercase tracking-wide">Ready to sweat?</span>
                <h2 className="text-2xl font-bold tracking-tight text-white">Unlock Your Full Physical Capacity</h2>
                <p className="text-slate-300 text-sm mt-1 max-w-xl">Start tracking an active training protocol today. Volume, reps, sets, and progress over time monitored accurately in one place.</p>
              </div>
              <div className="relative z-10 flex flex-wrap gap-2">
                {activeSession ? (
                  <button 
                    onClick={() => setActiveTab('workout')}
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-3 rounded-xl flex items-center gap-2 text-sm shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
                  >
                    <Activity className="h-4 w-4" />
                    Resume Active Workout
                  </button>
                ) : (
                  <>
                    <button 
                      onClick={() => startWorkout('Leg Day Hypertrophy')}
                      className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-4 py-3 rounded-xl border border-slate-700 text-sm transition-all"
                    >
                      Use Leg Template
                    </button>
                    <button 
                      onClick={() => startWorkout('Custom Session')}
                      className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-3 rounded-xl flex items-center gap-2 text-sm shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      Start Custom Workout
                    </button>
                  </>
                )}
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Completed Sessions</span>
                  <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl">
                    <Calendar className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="text-3xl font-extrabold tracking-tight text-white">{workoutHistory.length}</h3>
                <p className="text-slate-400 text-xs mt-1">Total workouts logged</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Lifted Volume</span>
                  <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl">
                    <Activity className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="text-3xl font-extrabold tracking-tight text-white">
                  {workoutHistory.reduce((acc, w) => acc + (w.totalVolume || 0), 0).toLocaleString()} <span className="text-sm font-semibold text-slate-400">lbs</span>
                </h3>
                <p className="text-slate-400 text-xs mt-1">Aggregate mechanical load</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Current Weight</span>
                  <div className="p-2 bg-purple-500/10 text-purple-400 rounded-xl">
                    <Scale className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="text-3xl font-extrabold tracking-tight text-white">
                  {biometrics.length > 0 ? biometrics[biometrics.length - 1].weight : '--'} <span className="text-sm font-semibold text-slate-400">lbs</span>
                </h3>
                <p className="text-slate-400 text-xs mt-1">Last weigh-in check</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Estimated Body Fat</span>
                  <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl">
                    <Flame className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="text-3xl font-extrabold tracking-tight text-white">
                  {biometrics.length > 0 && biometrics[biometrics.length - 1].bodyFat ? `${biometrics[biometrics.length - 1].bodyFat}%` : '--'}
                </h3>
                <p className="text-slate-400 text-xs mt-1">Subcutaneous composition</p>
              </div>
            </div>

            {/* Dashboard Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-white">Training History</h3>
                    <p className="text-slate-400 text-xs">Chronological timeline of raw physical output</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('workout')} 
                    className="text-emerald-400 hover:text-emerald-300 text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    View active logger <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  {workoutHistory.length === 0 ? (
                    <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-2xl">
                      <Dumbbell className="h-8 w-8 text-slate-600 mx-auto mb-2" />
                      <p className="text-slate-400 text-sm font-medium">No workouts logged yet.</p>
                      <button onClick={() => startWorkout()} className="text-emerald-400 hover:underline text-xs mt-1">Start a session now</button>
                    </div>
                  ) : (
                    workoutHistory.map((w) => (
                      <div key={w.id} className="bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-slate-700 p-4 rounded-xl transition-all">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                          <div>
                            <h4 className="font-bold text-white text-base">{w.name}</h4>
                            <span className="text-slate-400 text-xs flex items-center gap-1.5 mt-0.5">
                              <Calendar className="h-3 w-3" /> {w.date}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            {w.totalVolume > 0 && (
                              <span className="px-2.5 py-1 bg-slate-900 text-slate-300 border border-slate-800 rounded-lg text-xs font-mono">
                                Vol: {w.totalVolume.toLocaleString()} lbs
                              </span>
                            )}
                            <span className="px-2.5 py-1 bg-slate-900 text-slate-300 border border-slate-800 rounded-lg text-xs font-mono">
                              Time: {formatTime(w.duration)}
                            </span>
                          </div>
                        </div>

                        {/* Exercise Sets quick preview */}
                        <div className="border-t border-slate-900 pt-3">
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Completed Movements</p>
                          <div className="flex flex-wrap gap-2">
                            {w.exercises.map((ex, i) => (
                              <div key={i} className="bg-slate-900/40 px-2.5 py-1 rounded-lg text-xs text-slate-300 border border-slate-800/40">
                                <span className="font-semibold text-emerald-400">{ex.sets.length}x</span> {ex.exerciseName} 
                                {ex.trackingType === 'time_distance' && ' (Cardio)'}
                                {ex.trackingType === 'duration' && ' (Hold)'}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Biometrics side panel */}
              <div className="space-y-6">
                
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-white mb-2">Track Biometrics</h3>
                  <p className="text-slate-400 text-xs mb-4">Input scales data to calculate fitness trends</p>

                  <form onSubmit={handleLogBiometrics} className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1 font-bold">Weight (lbs)</label>
                        <input 
                          type="number" 
                          step="0.1"
                          placeholder="185.0"
                          value={newBiometric.weight}
                          onChange={(e) => setNewBiometric({...newBiometric, weight: e.target.value})}
                          className="w-full bg-slate-955 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none p-2 rounded-xl text-sm font-semibold text-white transition-all bg-slate-950"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1 font-bold">Body Fat %</label>
                        <input 
                          type="number" 
                          step="0.1"
                          placeholder="15.0"
                          value={newBiometric.bodyFat}
                          onChange={(e) => setNewBiometric({...newBiometric, bodyFat: e.target.value})}
                          className="w-full bg-slate-955 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none p-2 rounded-xl text-sm font-semibold text-white transition-all bg-slate-950"
                        />
                      </div>
                    </div>
                    <button 
                      type="submit" 
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold p-2.5 rounded-xl text-xs transition-colors shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-1.5"
                    >
                      <Plus className="h-4 w-4" /> Save New Entry
                    </button>
                  </form>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-white mb-2">Biometrics Trend</h3>
                  <p className="text-slate-400 text-xs mb-4">Tracking mass progression timeline</p>
                  
                  <div className="h-32 w-full mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={biometrics}>
                        <defs>
                          <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} />
                        <YAxis domain={['dataMin - 2', 'dataMax + 2']} hide={true} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                          labelStyle={{ color: '#94a3b8', fontSize: '11px', fontWeight: 'bold' }}
                          itemStyle={{ color: '#10b981', fontSize: '12px' }}
                        />
                        <Area type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorWeight)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ACTIVE WORKOUT LOGGER TAB */}
        {activeTab === 'workout' && (
          <div className="animate-slide-in">
            {!activeSession ? (
              <div className="max-w-2xl mx-auto text-center py-16 bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
                <Dumbbell className="h-12 w-12 text-emerald-400 mx-auto mb-4 animate-bounce" />
                <h2 className="text-2xl font-bold text-white tracking-tight">Active Training Logger</h2>
                <p className="text-slate-400 text-sm mt-2 max-w-md mx-auto">No training session is currently active. Kickstart a blank session or use pre-configured routines to initiate telemetry tracking.</p>
                
                <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                  <button 
                    onClick={() => startWorkout('Custom Session')}
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3 rounded-2xl flex items-center justify-center gap-2 text-sm shadow-xl shadow-emerald-500/10 transition-all hover:scale-[1.01]"
                  >
                    <Plus className="h-4 w-4" /> Start Custom Session
                  </button>
                  <button 
                    onClick={() => startWorkout('Push Heavy Focus')}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-6 py-3 rounded-2xl border border-slate-700 text-sm transition-all bg-slate-900"
                  >
                    Use Push Template
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left column: Active exercises panel */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Rest timer integrated top active workout status overlay */}
                  {isRestActive && (
                    <div className="bg-gradient-to-r from-blue-950 to-slate-900 border-2 border-blue-500/40 rounded-2xl p-5 shadow-2xl flex items-center justify-between gap-4 animate-slide-in">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl animate-spin">
                          <Timer className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Active Rest Interval</span>
                            <span className="px-1.5 py-0.2 bg-blue-500/20 text-[9px] text-blue-300 font-bold uppercase rounded-md">90s Target</span>
                          </div>
                          <p className="text-slate-300 text-xs mt-0.5">Let heart rate stabilize before attacking the next set.</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col items-center">
                          <span className="font-mono text-3xl font-black text-blue-400 tracking-tight leading-none">{restSecondsLeft}s</span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <button 
                            onClick={() => adjustRestTime(30)}
                            className="px-2 py-1 bg-slate-800 hover:bg-slate-750 text-[10px] font-bold text-slate-300 rounded border border-slate-700 transition-colors"
                          >
                            +30s
                          </button>
                          <button 
                            onClick={skipRest}
                            className="px-2 py-1 bg-rose-950 hover:bg-rose-900 text-[10px] font-bold text-rose-300 rounded border border-rose-900 transition-colors"
                          >
                            Skip
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Active Session Metrics Banner */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 shadow-xl">
                    <div>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Currently Running</span>
                      <h2 className="text-xl font-extrabold text-white tracking-tight">{activeSession.name}</h2>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <Clock className="text-emerald-400 h-5 w-5 flex-shrink-0 animate-pulse" />
                        <div>
                          <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-widest">Physical Stopwatch</span>
                          <span className="font-mono text-lg font-bold text-white">{formatTime(activeTimer)}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Activity className="text-blue-400 h-5 w-5 flex-shrink-0" />
                        <div>
                          <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-widest">Est. Volume</span>
                          <span className="font-mono text-lg font-bold text-white">{calculateSessionVolume(activeSession).toLocaleString()} lbs</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Added Exercises List */}
                  {activeSession.exercises.length === 0 ? (
                    <div className="bg-slate-900/40 border-2 border-dashed border-slate-800 rounded-2xl p-12 text-center">
                      <PlusSquare className="h-10 w-10 text-slate-600 mx-auto mb-3" />
                      <h4 className="font-bold text-slate-300">Workout session is empty</h4>
                      <p className="text-slate-500 text-xs mt-1 max-w-xs mx-auto">Browse the Exercise database in the sidebar to add movements into this logging terminal.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {activeSession.exercises.map((exercise, exerciseIdx) => {
                        const originalEx = exercises.find(e => e.id === exercise.exerciseId) || {};
                        const trackingType = exercise.trackingType || 'weight_reps';
                        const isExpanded = expandedSafetyIndex === exerciseIdx;

                        return (
                          <div key={exerciseIdx} className="bg-slate-900 border border-slate-800/80 hover:border-slate-800 rounded-2xl overflow-hidden shadow-lg">
                            
                            {/* Card Header */}
                            <div className="bg-slate-850/60 p-4 border-b border-slate-800/60 flex items-center justify-between gap-2 bg-slate-900/50">
                              <div className="flex items-center gap-2">
                                <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded text-xs font-bold uppercase"># {exerciseIdx + 1}</span>
                                <div>
                                  <h3 className="font-bold text-white text-base leading-snug">{exercise.exerciseName}</h3>
                                  <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider block mt-0.5">
                                    {trackingType === 'weight_reps' && 'Strength Metric'}
                                    {trackingType === 'time_distance' && 'Cardio Run / Path Metric'}
                                    {trackingType === 'duration' && 'Isolative Hold Metric'}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
                                <button 
                                  onClick={() => setExpandedSafetyIndex(isExpanded ? null : exerciseIdx)}
                                  className="text-emerald-400 hover:text-emerald-300 px-2 py-1 bg-slate-900 hover:bg-slate-950 border border-slate-800 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all"
                                >
                                  <BookOpen className="h-3.5 w-3.5" />
                                  <span>{isExpanded ? 'Hide Coach' : 'Safety Coach'}</span>
                                </button>
                                <button 
                                  onClick={() => removeExerciseFromActiveWorkout(exerciseIdx)}
                                  className="text-slate-400 hover:text-rose-450 p-2 rounded-lg hover:bg-rose-500/10 transition-all text-slate-400 hover:text-rose-400"
                                  title="Remove exercise from workout"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>

                            {/* Collapsible Instructional Checklist & 1RM Calculator */}
                            {isExpanded && (
                              <div className="bg-slate-950 p-4 border-b border-slate-850/85 animate-slide-in space-y-4">
                                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs">
                                  <span className="font-bold text-emerald-400 block mb-1 uppercase tracking-wider text-[10px]">Optimal Form Cue:</span>
                                  <p className="text-slate-300 leading-relaxed">{originalEx.description || 'Focus on slow negative contractions, steady breathing, and complete mechanical lockouts.'}</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  
                                  {/* Form Checklist Column */}
                                  <div>
                                    <div className="flex items-center justify-between mb-2">
                                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Safety Audit Check</span>
                                      <span className="px-1.5 py-0.5 bg-emerald-500/10 text-[9px] text-emerald-400 font-bold uppercase rounded">
                                        FQI: {getFormQualityScore(exercise.exerciseId)}%
                                      </span>
                                    </div>
                                    <div className="space-y-1.5">
                                      {['Maintain stable/braced core', 'Controlled negative range', 'Perfect structural posture'].map((chk, idx) => {
                                        const checklists = formChecklists[exercise.exerciseId] || [false, false, false];
                                        return (
                                          <label key={idx} className="flex items-center gap-2 p-2 bg-slate-900/60 rounded-lg border border-slate-800/40 cursor-pointer hover:bg-slate-900 transition-colors">
                                            <input 
                                              type="checkbox"
                                              checked={checklists[idx] || false}
                                              onChange={() => toggleFormChecklist(exercise.exerciseId, idx)}
                                              className="accent-emerald-500 rounded border-slate-800 bg-slate-950"
                                            />
                                            <span className="text-xs text-slate-300">{chk}</span>
                                          </label>
                                        );
                                      })}
                                    </div>
                                  </div>

                                  {/* 1RM/Metrics Column */}
                                  <div>
                                    <div className="flex items-center justify-between mb-2">
                                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Physical Telemetry</span>
                                    </div>
                                    <div className="p-3 bg-slate-900/50 border border-slate-800/50 rounded-xl h-full flex flex-col justify-center">
                                      {trackingType === 'weight_reps' ? (
                                        <div>
                                          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Est. 1-Rep Max (1RM)</div>
                                          <div className="text-2xl font-black text-emerald-400 font-mono mt-1">
                                            {(() => {
                                              const max1RM = exercise.sets.reduce((max, s) => s.completed ? Math.max(max, calculateEstimated1RM(s.weight, s.reps)) : max, 0);
                                              return max1RM > 0 ? `${max1RM} lbs` : '-- lbs';
                                            })()}
                                          </div>
                                          <p className="text-[10px] text-slate-400 mt-1">Calculated utilizing your highest completed set volume via O'Conner protocol.</p>
                                        </div>
                                      ) : (
                                        <div>
                                          <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Metric Type</div>
                                          <div className="text-lg font-black text-emerald-400 mt-1 capitalize">
                                            {trackingType.replace('_', ' ')}
                                          </div>
                                          <p className="text-[10px] text-slate-400 mt-1">Consistency metrics and temporal endurance logging active.</p>
                                        </div>
                                      )}
                                    </div>
                                  </div>

                                </div>
                              </div>
                            )}

                            {/* Sets list inside Exercise card */}
                            <div className="p-4 bg-slate-900/20">
                              <div className="grid grid-cols-12 gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 text-center items-center">
                                <div className="col-span-2 text-left">Set</div>
                                <div className="col-span-8 grid grid-cols-12 gap-2">
                                  {trackingType === 'weight_reps' && (
                                    <>
                                      <div className="col-span-6">Weight (lbs)</div>
                                      <div className="col-span-6">Reps</div>
                                    </>
                                  )}
                                  {trackingType === 'time_distance' && (
                                    <>
                                      <div className="col-span-5">Distance (mi)</div>
                                      <div className="col-span-7">Duration</div>
                                    </>
                                  )}
                                  {trackingType === 'duration' && (
                                    <div className="col-span-12">Duration</div>
                                  )}
                                </div>
                                <div className="col-span-1">Status</div>
                                <div className="col-span-1">Scrub</div>
                              </div>

                              <div className="space-y-2">
                                {exercise.sets.map((set, setIdx) => (
                                  <div key={set.set_id || setIdx} className="grid grid-cols-12 gap-2 items-center text-center">
                                    <div className="col-span-2 text-left">
                                      <span className={`inline-flex items-center justify-center h-6 w-6 rounded-full text-xs font-bold ${set.completed ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'}`}>
                                        {setIdx + 1}
                                      </span>
                                    </div>

                                    <div className="col-span-8 grid grid-cols-12 gap-2">
                                      {trackingType === 'weight_reps' && (
                                        <>
                                          <div className="col-span-6">
                                            <input 
                                              type="number"
                                              value={set.weight || ''}
                                              disabled={set.completed}
                                              onChange={(e) => updateSetValues(exerciseIdx, setIdx, 'weight', e.target.value)}
                                              className="w-full bg-slate-950/70 border border-slate-800 disabled:opacity-50 disabled:bg-slate-900/30 p-2 rounded-xl text-center text-sm font-semibold text-white outline-none focus:border-emerald-500"
                                            />
                                          </div>
                                          <div className="col-span-6">
                                            <input 
                                              type="number"
                                              value={set.reps || ''}
                                              disabled={set.completed}
                                              onChange={(e) => updateSetValues(exerciseIdx, setIdx, 'reps', e.target.value)}
                                              className="w-full bg-slate-950/70 border border-slate-800 disabled:opacity-50 disabled:bg-slate-900/30 p-2 rounded-xl text-center text-sm font-semibold text-white outline-none focus:border-emerald-500"
                                            />
                                          </div>
                                        </>
                                      )}

                                      {trackingType === 'time_distance' && (
                                        <>
                                          <div className="col-span-5">
                                            <input 
                                              type="number"
                                              step="0.01"
                                              value={set.distance || ''}
                                              disabled={set.completed}
                                              onChange={(e) => updateSetValues(exerciseIdx, setIdx, 'distance', e.target.value)}
                                              className="w-full bg-slate-950/70 border border-slate-800 disabled:opacity-50 disabled:bg-slate-900/30 p-2 rounded-xl text-center text-sm font-semibold text-white outline-none focus:border-emerald-500"
                                            />
                                          </div>
                                          <div className="col-span-7 flex items-center justify-center gap-1">
                                            <input 
                                              type="number"
                                              placeholder="Min"
                                              value={set.minutes || ''}
                                              disabled={set.completed}
                                              onChange={(e) => updateSetValues(exerciseIdx, setIdx, 'minutes', e.target.value)}
                                              className="w-full bg-slate-950/70 border border-slate-800 disabled:opacity-50 disabled:bg-slate-900/30 p-2 rounded-xl text-center text-sm font-semibold text-white outline-none focus:border-emerald-500"
                                            />
                                            <span className="text-slate-500 font-bold">:</span>
                                            <input 
                                              type="number"
                                              placeholder="Sec"
                                              value={set.seconds || ''}
                                              disabled={set.completed}
                                              onChange={(e) => updateSetValues(exerciseIdx, setIdx, 'seconds', e.target.value)}
                                              className="w-full bg-slate-950/70 border border-slate-800 disabled:opacity-50 disabled:bg-slate-900/30 p-2 rounded-xl text-center text-sm font-semibold text-white outline-none focus:border-emerald-500"
                                            />
                                          </div>
                                        </>
                                      )}

                                      {trackingType === 'duration' && (
                                        <div className="col-span-12 flex items-center justify-center gap-1">
                                          <input 
                                            type="number"
                                            placeholder="Min"
                                            value={set.minutes || ''}
                                            disabled={set.completed}
                                            onChange={(e) => updateSetValues(exerciseIdx, setIdx, 'minutes', e.target.value)}
                                            className="w-full bg-slate-950/70 border border-slate-800 disabled:opacity-50 disabled:bg-slate-900/30 p-2 rounded-xl text-center text-sm font-semibold text-white outline-none focus:border-emerald-500"
                                          />
                                          <span className="text-slate-500 font-bold">:</span>
                                          <input 
                                            type="number"
                                            placeholder="Sec"
                                            value={set.seconds || ''}
                                            disabled={set.completed}
                                            onChange={(e) => updateSetValues(exerciseIdx, setIdx, 'seconds', e.target.value)}
                                            className="w-full bg-slate-950/70 border border-slate-800 disabled:opacity-50 disabled:bg-slate-900/30 p-2 rounded-xl text-center text-sm font-semibold text-white outline-none focus:border-emerald-500"
                                          />
                                        </div>
                                      )}
                                    </div>

                                    {/* Action buttons */}
                                    <div className="col-span-1 flex justify-center">
                                      <button 
                                        onClick={() => toggleSetCompleted(exerciseIdx, setIdx)}
                                        className={`p-2 rounded-xl border transition-all ${set.completed ? 'bg-emerald-500 border-emerald-400 text-slate-950 shadow-md shadow-emerald-500/10' : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-350 hover:bg-slate-900'}`}
                                      >
                                        <Check className="h-4 w-4" />
                                      </button>
                                    </div>

                                    <div className="col-span-1 flex justify-center">
                                      <button 
                                        onClick={() => removeSetFromExercise(exerciseIdx, setIdx)}
                                        className="p-2 text-slate-650 hover:text-rose-455 rounded-lg hover:bg-rose-500/10 transition-colors text-slate-500 hover:text-rose-400"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </button>
                                    </div>

                                  </div>
                                ))}
                              </div>

                              <button 
                                onClick={() => addSetToExercise(exerciseIdx)}
                                className="w-full mt-3 py-2 bg-slate-950/60 hover:bg-slate-950 border border-slate-850 hover:border-slate-800 rounded-xl text-xs font-semibold text-slate-300 flex items-center justify-center gap-1.5 transition-colors"
                              >
                                <PlusCircle className="h-4 w-4 text-emerald-400" /> Add Set
                              </button>

                            </div>

                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Complete/End active training controls */}
                  {activeSession.exercises.length > 0 && (
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between gap-4 shadow-xl">
                      <button 
                        onClick={cancelWorkout}
                        className="bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-rose-400 border border-slate-800 hover:border-rose-500/20 px-5 py-3 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
                      >
                        <StopCircle className="h-4 w-4" /> Scrub Workout
                      </button>
                      <button 
                        onClick={() => setShowEndWorkoutModal(true)}
                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-1.5 transition-all hover:scale-[1.02] shadow-lg shadow-emerald-500/10"
                      >
                        <Check className="h-4 w-4" /> Complete Workout
                      </button>
                    </div>
                  )}

                </div>

                {/* Right column: Searchable exercise sidebar catalog */}
                <div className="space-y-6">
                  
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl sticky top-24">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-white">Exercise Selector</h3>
                        <p className="text-slate-400 text-xs">Inject training movements into tracksheet</p>
                      </div>
                      <button 
                        onClick={() => setShowAddExerciseModal(true)}
                        className="p-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500 hover:text-slate-950 rounded-xl transition-all"
                        title="Create Custom Exercise"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Search and Category filters */}
                    <div className="space-y-3 mb-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                        <input 
                          type="text" 
                          placeholder="Search exercise..."
                          value={exerciseSearch}
                          onChange={(e) => setExerciseSearch(e.target.value)}
                          className="w-full bg-slate-955 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none p-3 pl-10 rounded-xl text-xs font-semibold text-white transition-all bg-slate-950"
                        />
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {['All', 'Chest', 'Legs', 'Back', 'Shoulders', 'Arms', 'Cardio', 'Core'].map(cat => (
                          <button
                            key={cat}
                            onClick={() => setExerciseFilterCategory(cat)}
                            className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${exerciseFilterCategory === cat ? 'bg-emerald-500 text-slate-950 font-black' : 'bg-slate-955 hover:bg-slate-850 text-slate-400 border border-slate-800/40 bg-slate-950'}`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Scrollable Exercises List */}
                    <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                      {filteredExercises.map(ex => {
                        const isAdded = activeSession.exercises.some(e => e.exerciseId === ex.id);
                        return (
                          <div 
                            key={ex.id}
                            className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${isAdded ? 'bg-emerald-950/20 border-emerald-800/40' : 'bg-slate-950/50 border-slate-800/60 hover:bg-slate-950 hover:border-slate-700'}`}
                          >
                            <div>
                              <h4 className="font-bold text-white text-xs leading-snug">{ex.name}</h4>
                              <div className="flex items-center gap-1.5 mt-1">
                                <span className="text-[9px] bg-slate-900 text-slate-400 border border-slate-850 px-1.5 py-0.2 rounded font-bold uppercase">{ex.category}</span>
                                <span className="text-[9px] text-slate-500 font-semibold">{ex.equipment}</span>
                              </div>
                            </div>
                            <button
                              onClick={() => addExerciseToActiveWorkout(ex)}
                              disabled={isAdded}
                              className={`p-2 rounded-xl transition-all ${isAdded ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/5'}`}
                            >
                              {isAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                            </button>
                          </div>
                        );
                      })}
                      {filteredExercises.length === 0 && (
                        <div className="text-center py-8">
                          <p className="text-slate-500 text-xs">No movements found matching query.</p>
                        </div>
                      )}
                    </div>
                  </div>

                </div>

              </div>
            )}
          </div>
        )}

        {/* EXERCISE LIBRARY / ENCYCLOPEDIA TAB */}
        {activeTab === 'exercises' && (
          <div className="space-y-6 animate-slide-in">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                    <BookOpen className="h-6 w-6 text-emerald-400" />
                    Exercise Encyclopedia
                  </h2>
                  <p className="text-slate-400 text-sm mt-1 max-w-xl">Explore target mechanics, required equipment, and safety cueing for optimal athletic performance.</p>
                </div>
                <button
                  onClick={() => setShowAddExerciseModal(true)}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-3 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-lg shadow-emerald-500/10 hover:scale-[1.02]"
                >
                  <Plus className="h-4 w-4" /> Create Custom Exercise
                </button>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
            </div>

            {/* Filters Bar */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Search mechanics, muscle categories, equipment..."
                  value={exerciseSearch}
                  onChange={(e) => setExerciseSearch(e.target.value)}
                  className="w-full bg-slate-955 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none p-3 pl-10 rounded-xl text-xs font-semibold text-white transition-all bg-slate-950"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['All', 'Chest', 'Legs', 'Back', 'Shoulders', 'Arms', 'Cardio', 'Core'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setExerciseFilterCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${exerciseFilterCategory === cat ? 'bg-emerald-500 text-slate-950 font-black' : 'bg-slate-955 hover:bg-slate-805 text-slate-400 border border-slate-800/40 bg-slate-950'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Big Exercises Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExercises.map(ex => (
                <div key={ex.id} className="bg-slate-900 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl p-5 shadow-xl flex flex-col justify-between hover:scale-[1.01] transition-all">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wide">
                        {ex.category}
                      </span>
                      <span className="text-[10px] text-slate-550 font-bold bg-slate-950 px-2 py-0.5 rounded border border-slate-800/40 text-slate-400">
                        {ex.equipment}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-white text-lg tracking-tight mb-2">{ex.name}</h3>
                    <p className="text-slate-300 text-xs leading-relaxed mb-4">{ex.description}</p>
                  </div>

                  <div className="border-t border-slate-800/60 pt-4 flex items-center justify-between gap-2 mt-4">
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest font-black">
                      Format: {ex.trackingType.replace('_', ' ')}
                    </span>
                    <button
                      onClick={() => addExerciseToActiveWorkout(ex)}
                      className="px-3.5 py-2 bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 text-xs font-bold rounded-xl border border-emerald-500/25 transition-all flex items-center gap-1.5"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Queue Lift</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredExercises.length === 0 && (
              <div className="text-center py-16 border-2 border-dashed border-slate-800 rounded-3xl">
                <Dumbbell className="h-12 w-12 text-slate-700 mx-auto mb-3" />
                <h4 className="font-bold text-slate-400">No exercises found</h4>
                <p className="text-slate-500 text-xs max-w-xs mx-auto mt-1">Try refining your keyword query or create a custom exercise definition.</p>
              </div>
            )}

          </div>
        )}

      </main>

      {/* FOOTER TAB NAV SWITCHER FOR MOBILE */}
      <footer className="md:hidden bg-slate-900 border-t border-slate-800 sticky bottom-0 z-40">
        <div className="grid grid-cols-3 h-16 items-center">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`flex flex-col items-center justify-center gap-1 h-full text-slate-400 ${activeTab === 'dashboard' && 'text-emerald-400 font-bold'}`}
          >
            <TrendingUp className="h-5 w-5" />
            <span className="text-[9px] uppercase tracking-wider">Dashboard</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('workout')} 
            className={`flex flex-col items-center justify-center gap-1 h-full text-slate-400 relative ${activeTab === 'workout' && 'text-emerald-400 font-bold'}`}
          >
            <Dumbbell className="h-5 w-5" />
            {activeSession && <span className="absolute top-3.5 right-11 h-2.5 w-2.5 bg-emerald-500 rounded-full border-2 border-slate-900 animate-pulse" />}
            <span className="text-[9px] uppercase tracking-wider">Logger</span>
          </button>

          <button 
            onClick={() => setActiveTab('exercises')} 
            className={`flex flex-col items-center justify-center gap-1 h-full text-slate-400 ${activeTab === 'exercises' && 'text-emerald-400 font-bold'}`}
          >
            <BookOpen className="h-5 w-5" />
            <span className="text-[9px] uppercase tracking-wider">Exercises</span>
          </button>
        </div>
      </footer>

      {/* MODAL 1: CREATE CUSTOM EXERCISE MODAL */}
      {showAddExerciseModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl relative animate-slide-in">
            <button 
              onClick={() => setShowAddExerciseModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-white p-2 rounded-lg"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2 mb-2">
              <Dumbbell className="h-5.5 w-5.5 text-emerald-400" />
              Create Custom Movement
            </h3>
            <p className="text-slate-400 text-xs mb-6">Define a custom kinetic tracking card for your library catalog.</p>

            <form onSubmit={handleCreateExercise} className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1.5">Exercise Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Incline Bench Press, Deadlift"
                  value={newExercise.name}
                  onChange={(e) => setNewExercise({...newExercise, name: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none p-3 rounded-xl text-xs font-semibold text-white transition-all"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1.5">Muscle Target</label>
                  <select 
                    value={newExercise.category}
                    onChange={(e) => setNewExercise({...newExercise, category: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 outline-none p-3 rounded-xl text-xs font-semibold text-white transition-all"
                  >
                    {['Chest', 'Legs', 'Back', 'Shoulders', 'Arms', 'Cardio', 'Core'].map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1.5">Equipment</label>
                  <select 
                    value={newExercise.equipment}
                    onChange={(e) => setNewExercise({...newExercise, equipment: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 outline-none p-3 rounded-xl text-xs font-semibold text-white transition-all"
                  >
                    {['Barbell', 'Dumbbell', 'Cable Machine', 'Bodyweight', 'Kettlebell', 'Machine', 'Other'].map(eq => (
                      <option key={eq} value={eq}>{eq}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1.5">Tracking Schema</label>
                <select 
                  value={newExercise.trackingType}
                  onChange={(e) => setNewExercise({...newExercise, trackingType: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 outline-none p-3 rounded-xl text-xs font-semibold text-white transition-all"
                >
                  <option value="weight_reps">Weight and Reps (Strength focus)</option>
                  <option value="time_distance">Distance and Time (Cardio focus)</option>
                  <option value="duration">Hold Duration (Stabilization focus)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1.5">Safety coaching cue / form description</label>
                <textarea 
                  placeholder="Focus on slow negatives, shoulder contraction, bracing core..."
                  value={newExercise.description}
                  onChange={(e) => setNewExercise({...newExercise, description: e.target.value})}
                  className="w-full bg-slate-955 border border-slate-800 focus:border-emerald-500 outline-none p-3 rounded-xl text-xs font-semibold text-white transition-all h-20 resize-none bg-slate-950"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowAddExerciseModal(false)}
                  className="flex-1 bg-slate-950 hover:bg-slate-850 text-slate-400 font-semibold p-3.5 rounded-xl text-xs border border-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold p-3.5 rounded-xl text-xs transition-colors shadow-lg shadow-emerald-500/10"
                >
                  Save to Library
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: COMPLETE WORKOUT CONFIRMATION MODAL */}
      {showEndWorkoutModal && (
        <div className="fixed inset-0 z-50 bg-slate-955/80 backdrop-blur-sm flex items-center justify-center p-4 bg-slate-950/80">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl relative animate-slide-in">
            <button 
              onClick={() => setShowEndWorkoutModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-white p-2 rounded-lg"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center pb-2">
              <div className="p-3 bg-emerald-500/10 text-emerald-450 rounded-2xl w-fit mx-auto mb-3 text-emerald-400">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-extrabold text-white tracking-tight">Phenomenal Session!</h3>
              <p className="text-slate-400 text-xs mt-1 max-w-xs mx-auto">Ready to archive your telemetry data and log it in your chronological training history?</p>
            </div>

            {/* Session Stats Summary Card */}
            <div className="bg-slate-950/85 border border-slate-850 rounded-2xl p-4 my-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Total Duration:</span>
                <span className="font-mono text-white font-bold">{formatTime(activeTimer)}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Total Movements:</span>
                <span className="text-white font-bold">{activeSession.exercises.length} Exercises</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Estimated Lifted Volume:</span>
                <span className="font-mono text-emerald-400 font-extrabold">{calculateSessionVolume(activeSession).toLocaleString()} lbs</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                type="button"
                onClick={() => setShowEndWorkoutModal(false)}
                className="flex-1 bg-slate-950 hover:bg-slate-850 text-slate-400 font-semibold p-3.5 rounded-xl text-xs border border-slate-800 transition-colors"
              >
                Resume Training
              </button>
              <button 
                type="button"
                onClick={finishWorkout}
                className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold p-3.5 rounded-xl text-xs transition-colors shadow-lg shadow-emerald-500/10"
              >
                Archive & Save
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
