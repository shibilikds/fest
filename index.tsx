import React, { useState, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Search, 
  Trophy, 
  Calendar, 
  User, 
  ChevronLeft, 
  Award, 
  CheckCircle2, 
  MapPin, 
  Clock,
  Filter,
  Lock,
  LogOut,
  Edit3,
  Save,
  Check,
  MoreHorizontal
} from 'lucide-react';

// --- MOCK DATA ---

const SCHOOLS = [
  { id: 's1', name: 'St. Joseph HSS', points: 125 },
  { id: 's2', name: 'Govt Model HSS', points: 98 },
  { id: 's3', name: 'Sacred Heart HS', points: 84 },
  { id: 's4', name: 'Crescent Public School', points: 110 },
  { id: 's5', name: 'NSS Karayogam', points: 65 },
];

const INITIAL_PROGRAMS = [
  { id: 'p1', code: 'GEN-01', name: 'Light Music (Boys)', category: 'HS', status: 'Published', time: '09:00 AM', venue: 'Stage 1' },
  { id: 'p2', code: 'GEN-02', name: 'Bharatanatyam', category: 'HS', status: 'On-Stage', time: '10:30 AM', venue: 'Stage 2' },
  { id: 'p3', code: 'GEN-03', name: 'Elocution (Mal)', category: 'HSS', status: 'Scheduled', time: '11:00 AM', venue: 'Hall A' },
  { id: 'p4', code: 'GEN-04', name: 'Group Song', category: 'HS', status: 'Judged', time: '02:00 PM', venue: 'Main Stage' },
  { id: 'p5', code: 'GEN-05', name: 'Monopoly', category: 'HSS', status: 'Scheduled', time: '03:30 PM', venue: 'Hall B' },
];

const CANDIDATES = [
  {
    id: 'c1',
    chestNumber: 101,
    name: 'Arjun Krishna',
    schoolId: 's1',
    category: 'High School (HS)',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun',
    totalPoints: 18,
    rank: 1,
    participations: [
      { programId: 'p1', programName: 'Light Music (Boys)', status: 'Published', grade: 'A', position: 1, points: 10 },
      { programId: 'p2', programName: 'Bharatanatyam', status: 'Published', grade: 'A', position: 2, points: 8 },
      { programId: 'p4', programName: 'Group Song', status: 'Upcoming', grade: null, position: null, points: 0 },
    ]
  },
  {
    id: 'c2',
    chestNumber: 102,
    name: 'Fathima R',
    schoolId: 's2',
    category: 'High School (HS)',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fathima',
    totalPoints: 13,
    rank: 4,
    participations: [
      { programId: 'p1', programName: 'Light Music (Boys)', status: 'Published', grade: 'A', position: null, points: 5 },
      { programId: 'p4', programName: 'Group Song', status: 'Published', grade: 'A', position: 2, points: 8 },
    ]
  },
  {
    id: 'c3',
    chestNumber: 205,
    name: 'Rahul R',
    schoolId: 's4',
    category: 'Higher Secondary (HSS)',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
    totalPoints: 15,
    rank: 2,
    participations: [
      { programId: 'p3', programName: 'Elocution (Mal)', status: 'Published', grade: 'A', position: 1, points: 10 },
      { programId: 'p5', programName: 'Monopoly', status: 'Upcoming', grade: null, position: null, points: 0 },
    ]
  },
  {
    id: 'c4',
    chestNumber: 301,
    name: 'Sneha P',
    schoolId: 's1',
    category: 'High School (HS)',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha',
    totalPoints: 14,
    rank: 3,
    participations: [
      { programId: 'p2', programName: 'Bharatanatyam', status: 'Published', grade: 'A', position: 1, points: 10 },
      { programId: 'p1', programName: 'Light Music (Girls)', status: 'Published', grade: 'B', position: 3, points: 4 },
    ]
  }
];

// --- HELPER COMPONENTS ---

const Card = ({ children, className = "", onClick = undefined }) => (
  <div onClick={onClick} className={`bg-white rounded-xl shadow-sm border border-gray-100 p-4 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, type = 'default' }) => {
  const styles = {
    default: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-800',
    primary: 'bg-blue-100 text-blue-700',
    danger: 'bg-red-100 text-red-700',
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[type] || styles.default}`}>
      {children}
    </span>
  );
};

// --- SCREENS ---

const LoginScreen = ({ onLogin }) => (
  <div className="flex flex-col items-center justify-center h-full p-8 bg-gray-50">
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm text-center">
      <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
        <Lock className="text-white w-8 h-8" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">System Access</h2>
      <p className="text-gray-500 mb-8 text-sm">Select a role to simulate the experience</p>
      
      <div className="space-y-3">
        <button 
          onClick={() => onLogin('public')} 
          className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl transition-all flex items-center justify-center"
        >
          <User className="w-4 h-4 mr-2" /> Public Guest
        </button>
        <button 
          onClick={() => onLogin('judge')} 
          className="w-full py-3 px-4 bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold rounded-xl transition-all flex items-center justify-center border border-blue-200"
        >
          <Edit3 className="w-4 h-4 mr-2" /> Judge Panel
        </button>
        <button 
          onClick={() => onLogin('admin')} 
          className="w-full py-3 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold rounded-xl transition-all flex items-center justify-center border border-indigo-200"
        >
          <Lock className="w-4 h-4 mr-2" /> Admin Dashboard
        </button>
      </div>
    </div>
  </div>
);

const JudgeScreen = ({ programs }) => {
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [scores, setScores] = useState({});

  if (selectedProgram) {
    return (
      <div className="flex flex-col h-full bg-gray-50">
        <div className="bg-white px-4 py-3 sticky top-0 z-20 flex items-center border-b border-gray-100 shadow-sm">
          <button onClick={() => setSelectedProgram(null)} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <div className="ml-2">
            <h3 className="font-semibold text-gray-800 leading-tight">{selectedProgram.name}</h3>
            <p className="text-xs text-gray-500">Judge Entry Panel</p>
          </div>
        </div>

        <div className="p-4 space-y-4 pb-24 overflow-y-auto">
          {CANDIDATES.map((c) => (
            <Card key={c.id} className="flex flex-col space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 text-blue-800 font-bold text-lg px-3 py-1 rounded-lg">
                  {c.chestNumber}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">{c.name}</h4>
                  <p className="text-xs text-gray-500">{SCHOOLS.find(s=>s.id === c.schoolId)?.name}</p>
                </div>
                {scores[`${selectedProgram.id}-${c.id}`] ? (
                   <CheckCircle2 className="w-6 h-6 text-green-500" />
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-gray-200"></div>
                )}
              </div>
              
              <div className="bg-gray-50 p-3 rounded-lg space-y-3">
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Rhythm (10)</span>
                    <input type="number" className="w-16 p-1 border rounded text-center" placeholder="-" max="10" />
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Pitch (10)</span>
                    <input type="number" className="w-16 p-1 border rounded text-center" placeholder="-" max="10" />
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Performance (30)</span>
                    <input type="number" className="w-16 p-1 border rounded text-center" placeholder="-" max="30" />
                 </div>
                 <button 
                  onClick={() => setScores({...scores, [`${selectedProgram.id}-${c.id}`]: true})}
                  className={`w-full py-2 rounded-lg font-medium text-sm transition-colors ${
                    scores[`${selectedProgram.id}-${c.id}`] 
                    ? 'bg-green-600 text-white' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                 >
                   {scores[`${selectedProgram.id}-${c.id}`] ? 'Update Score' : 'Submit Score'}
                 </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4 pb-24">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Assigned Events</h2>
      {programs.filter(p => ['On-Stage', 'Scheduled'].includes(p.status)).map(p => (
        <Card key={p.id} onClick={() => setSelectedProgram(p)} className="cursor-pointer hover:border-blue-300 transition-colors">
          <div className="flex justify-between items-center mb-2">
            <Badge type={p.status === 'On-Stage' ? 'warning' : 'primary'}>{p.status}</Badge>
            <span className="text-xs text-gray-500 font-mono">{p.code}</span>
          </div>
          <h3 className="font-bold text-lg text-gray-800 mb-1">{p.name}</h3>
          <p className="text-sm text-gray-500 flex items-center">
            <MapPin className="w-3 h-3 mr-1" /> {p.venue}
          </p>
          <div className="mt-4 flex items-center text-blue-600 font-medium text-sm">
            Start Judging <ChevronLeft className="w-4 h-4 ml-1 rotate-180" />
          </div>
        </Card>
      ))}
    </div>
  );
};

const AdminScreen = ({ programs, updateProgramStatus }) => {
  return (
    <div className="p-4 pb-24">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Admin Console</h2>
        <div className="bg-indigo-100 text-indigo-800 p-2 rounded-full">
          <Award className="w-5 h-5" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
         <Card className="bg-indigo-50 border-indigo-100">
            <h3 className="text-2xl font-bold text-indigo-700">42</h3>
            <p className="text-xs text-indigo-600 uppercase font-semibold">Candidates</p>
         </Card>
         <Card className="bg-green-50 border-green-100">
            <h3 className="text-2xl font-bold text-green-700">12</h3>
            <p className="text-xs text-green-600 uppercase font-semibold">Completed</p>
         </Card>
      </div>

      <h3 className="font-bold text-gray-700 mb-3">Manage Programs</h3>
      <div className="space-y-3">
        {programs.map(p => (
          <Card key={p.id} className="flex flex-col space-y-3">
            <div className="flex justify-between items-start">
               <div className="flex-1">
                 <h4 className="font-semibold text-gray-800">{p.name}</h4>
                 <div className="text-xs text-gray-500 mt-1 flex space-x-2">
                    <span>{p.category}</span>
                    <span>•</span>
                    <span>{p.venue}</span>
                 </div>
               </div>
               <Badge type={
                 p.status === 'Published' ? 'success' : 
                 p.status === 'On-Stage' ? 'warning' : 
                 p.status === 'Judged' ? 'primary' : 'default'
               }>{p.status}</Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100">
               {p.status === 'Scheduled' && (
                 <button onClick={() => updateProgramStatus(p.id, 'On-Stage')} className="col-span-2 py-2 bg-yellow-50 text-yellow-700 text-sm font-medium rounded hover:bg-yellow-100">
                   Start Program
                 </button>
               )}
               {p.status === 'On-Stage' && (
                 <button onClick={() => updateProgramStatus(p.id, 'Judged')} className="col-span-2 py-2 bg-blue-50 text-blue-700 text-sm font-medium rounded hover:bg-blue-100">
                   Finish & Judge
                 </button>
               )}
               {p.status === 'Judged' && (
                 <button onClick={() => updateProgramStatus(p.id, 'Published')} className="col-span-2 py-2 bg-green-600 text-white text-sm font-medium rounded hover:bg-green-700">
                   Publish Results
                 </button>
               )}
               {p.status === 'Published' && (
                  <div className="col-span-2 text-center text-xs text-gray-400 py-2">
                    Results are live
                  </div>
               )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const SearchScreen = ({ navigateToCandidate }) => {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState('');

    const getSchoolName = (id) => SCHOOLS.find(s => s.id === id)?.name || 'Unknown School';

    const handleSearch = (val: string) => {
      setQuery(val);
      if (val.length >= 3) {
        const candidate = CANDIDATES.find(c => c.chestNumber.toString() === val);
        if (candidate) {
          setResult(candidate);
          setError('');
        } else {
          setResult(null);
          setError('No candidate found');
        }
      } else {
        setResult(null);
        setError('');
      }
    };

    return (
      <div className="p-4 space-y-6">
        <div className="text-center mt-8 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Find Results</h1>
          <p className="text-gray-500">Enter Chest Number below</p>
        </div>

        <div className="flex justify-center">
          <input 
            type="number" 
            placeholder="123" 
            className="text-center text-4xl font-bold tracking-widest w-48 border-b-2 border-blue-500 focus:outline-none bg-transparent placeholder-gray-200 py-2"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            autoFocus
          />
        </div>

        <div className="min-h-[200px] flex items-center justify-center">
          {error && <div className="text-red-500 font-medium">{error}</div>}
          
          {result && (
            <div onClick={() => navigateToCandidate(result.id)} className="w-full cursor-pointer transform transition hover:scale-105 duration-200">
              <Card className="flex items-center space-x-4 border-l-4 border-l-blue-500">
                <img src={result.image} alt={result.name} className="w-16 h-16 rounded-full bg-gray-100" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-gray-800">{result.name}</h3>
                    <Badge type="primary">#{result.chestNumber}</Badge>
                  </div>
                  <p className="text-sm text-gray-500 truncate">{getSchoolName(result.schoolId)}</p>
                  <div className="mt-2 flex space-x-3 text-sm">
                    <span className="font-semibold text-blue-600">{result.totalPoints} Pts</span>
                    <span className="text-gray-400">|</span>
                    <span>Rank {result.rank}</span>
                  </div>
                </div>
                <div className="text-gray-300">
                  <ChevronLeft className="w-6 h-6 rotate-180" />
                </div>
              </Card>
            </div>
          )}
          
          {!result && !error && (
            <div className="text-center text-gray-300">
              <Search className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Search to see details</p>
            </div>
          )}
        </div>
      </div>
    );
};

const LeaderboardScreen = ({ navigateToCandidate }) => {
    const [filter, setFilter] = useState('Overall');

    const getSchoolName = (id) => SCHOOLS.find(s => s.id === id)?.name || 'Unknown School';

    const sortedCandidates = useMemo(() => {
      return [...CANDIDATES].sort((a, b) => b.totalPoints - a.totalPoints);
    }, []);

    const sortedSchools = useMemo(() => {
      return [...SCHOOLS].sort((a, b) => b.points - a.points);
    }, []);

    return (
      <div className="flex flex-col h-full">
        {/* Sticky Header */}
        <div className="bg-white sticky top-0 z-10 border-b border-gray-200 px-4 py-3 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xl font-bold text-gray-800">Leaderboard</h2>
            <div className="bg-gray-100 p-2 rounded-full">
              <Filter className="w-4 h-4 text-gray-600" />
            </div>
          </div>
          <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
            {['Overall', 'School'].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  filter === t ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
          {filter === 'Overall' ? (
            sortedCandidates.map((c, idx) => (
              <div key={c.id} onClick={() => navigateToCandidate(c.id)} className="cursor-pointer">
                <Card className={`flex items-center space-x-3 ${idx < 3 ? 'border-yellow-400 border-2' : ''}`}>
                  <div className={`w-8 h-8 flex items-center justify-center rounded-full font-bold ${
                    idx === 0 ? 'bg-yellow-100 text-yellow-700' : 
                    idx === 1 ? 'bg-gray-200 text-gray-700' :
                    idx === 2 ? 'bg-orange-100 text-orange-800' : 'bg-gray-50 text-gray-500'
                  }`}>
                    {idx + 1}
                  </div>
                  <img src={c.image} className="w-10 h-10 rounded-full" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{c.name}</h4>
                    <p className="text-xs text-gray-500">{getSchoolName(c.schoolId)}</p>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-blue-600">{c.totalPoints}</span>
                    <span className="text-[10px] text-gray-400 uppercase">Points</span>
                  </div>
                </Card>
              </div>
            ))
          ) : (
            sortedSchools.map((s, idx) => (
              <Card key={s.id} className="flex items-center space-x-4">
                <div className="text-2xl font-bold text-gray-300 w-8">#{idx + 1}</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">{s.name}</h4>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                    <div 
                      className="bg-blue-500 h-1.5 rounded-full" 
                      style={{ width: `${(s.points / 150) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block font-bold text-gray-800">{s.points}</span>
                  <span className="text-[10px] text-gray-400">PTS</span>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    );
};

const ProgramsScreen = ({ programs }) => (
    <div className="flex flex-col h-full">
      <div className="bg-white sticky top-0 z-10 border-b border-gray-200 px-4 py-4">
        <h2 className="text-xl font-bold text-gray-800">Programs</h2>
      </div>
      <div className="p-4 space-y-4 pb-24 overflow-y-auto">
        {programs.map((p) => (
          <Card key={p.id} className="flex flex-col space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono text-gray-400 block mb-1">{p.code}</span>
                <h3 className="font-semibold text-gray-800">{p.name}</h3>
              </div>
              <Badge type={p.status === 'Published' ? 'success' : p.status === 'On-Stage' ? 'warning' : 'default'}>
                {p.status}
              </Badge>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{p.time}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{p.venue}</span>
              </div>
            </div>
            <div className="pt-2 border-t border-gray-50 flex justify-between items-center text-sm">
              <span className="text-gray-600 font-medium">{p.category} Category</span>
              <button className="text-blue-600 font-medium">View Details</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
);

const CandidateProfileScreen = ({ id, onBack }) => {
    const candidate = CANDIDATES.find(c => c.id === id);
    if (!candidate) return <div>Not Found</div>;

    const getSchoolName = (id) => SCHOOLS.find(s => s.id === id)?.name || 'Unknown School';
    const wins = candidate.participations.filter(p => p.position === 1).length;
    const participationCount = candidate.participations.length;

    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        {/* Nav */}
        <div className="bg-white px-4 py-3 sticky top-0 z-20 flex items-center border-b border-gray-100 shadow-sm">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <span className="ml-2 font-semibold text-gray-800">Candidate Profile</span>
        </div>

        {/* Hero */}
        <div className="bg-white pb-6 pt-4 px-4 flex flex-col items-center border-b border-gray-200">
          <div className="relative">
            <img src={candidate.image} alt={candidate.name} className="w-24 h-24 rounded-full border-4 border-blue-50" />
            <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-lg shadow-sm border-2 border-white">
              #{candidate.chestNumber}
            </div>
          </div>
          <h1 className="mt-4 text-xl font-bold text-gray-900">{candidate.name}</h1>
          <p className="text-gray-500 text-sm text-center max-w-[200px] leading-tight mt-1">
            {getSchoolName(candidate.schoolId)}
          </p>
          <div className="mt-2 text-xs font-semibold bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
            {candidate.category}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 p-4">
          <Card className="flex flex-col items-center justify-center py-4 bg-gradient-to-br from-blue-50 to-white border-blue-100">
            <span className="text-2xl font-bold text-blue-600">{candidate.totalPoints}</span>
            <span className="text-xs text-gray-500 uppercase font-medium mt-1">Total Points</span>
          </Card>
          <Card className="flex flex-col items-center justify-center py-4">
            <span className="text-2xl font-bold text-gray-800">#{candidate.rank}</span>
            <span className="text-xs text-gray-500 uppercase font-medium mt-1">Overall Rank</span>
          </Card>
          <Card className="flex flex-col items-center justify-center py-4">
            <span className="text-2xl font-bold text-yellow-600 flex items-center">
              {wins} <Award className="w-4 h-4 ml-1" />
            </span>
            <span className="text-xs text-gray-500 uppercase font-medium mt-1">Wins</span>
          </Card>
          <Card className="flex flex-col items-center justify-center py-4">
            <span className="text-2xl font-bold text-gray-800">{participationCount}</span>
            <span className="text-xs text-gray-500 uppercase font-medium mt-1">Programs</span>
          </Card>
        </div>

        {/* Timeline */}
        <div className="px-4 mt-2">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Participation History</h3>
          <div className="space-y-4">
            {candidate.participations.map((p, idx) => (
              <div key={idx} className="relative pl-8 pb-4 border-l-2 border-gray-200 last:border-0">
                <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-white shadow-sm ${
                  p.status === 'Published' ? 'bg-green-500' : 'bg-gray-300'
                }`}></div>
                
                <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm -mt-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold text-gray-800 text-sm">{p.programName}</h4>
                    {p.position === 1 && <Trophy className="w-4 h-4 text-yellow-500" />}
                  </div>
                  
                  {p.status === 'Published' ? (
                    <div className="flex items-center space-x-3 mt-2">
                      <div className="px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded font-medium border border-green-100">
                        Grade {p.grade}
                      </div>
                      <div className="text-xs text-gray-500">
                        {p.points} Points
                      </div>
                      {p.position && (
                         <div className="text-xs font-bold text-gray-700">
                           {p.position === 1 ? '1st Place' : p.position === 2 ? '2nd Place' : '3rd Place'}
                         </div>
                      )}
                    </div>
                  ) : (
                    <span className="text-xs text-gray-400 italic">Result Pending</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
};

// --- MAIN APPLICATION ---

const App = () => {
  const [role, setRole] = useState(null); // 'public', 'judge', 'admin', null
  const [activeTab, setActiveTab] = useState('search'); // search | leaderboard | programs
  const [view, setView] = useState('main'); // main | candidate-detail
  const [selectedCandidateId, setSelectedCandidateId] = useState(null);
  const [programs, setPrograms] = useState(INITIAL_PROGRAMS);

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    // Set default view based on role
    if (selectedRole === 'public') setActiveTab('search');
    if (selectedRole === 'judge') setActiveTab('judge-dashboard');
    if (selectedRole === 'admin') setActiveTab('admin-dashboard');
  };

  const handleLogout = () => {
    setRole(null);
    setView('main');
    setSelectedCandidateId(null);
  };

  const navigateToCandidate = (id) => {
    setSelectedCandidateId(id);
    setView('candidate-detail');
  };

  const handleBack = () => {
    setView('main');
    setSelectedCandidateId(null);
  };

  const updateProgramStatus = (id, newStatus) => {
    setPrograms(programs.map(p => p.id === id ? { ...p, status: newStatus } : p));
  };

  // If not logged in, show Login Screen
  if (!role) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // If viewing candidate detail
  if (view === 'candidate-detail' && selectedCandidateId) {
    return <CandidateProfileScreen id={selectedCandidateId} onBack={handleBack} />;
  }

  // Main Dashboard View
  return (
    <div className="w-full max-w-md mx-auto bg-gray-50 h-screen overflow-hidden relative shadow-2xl flex flex-col">
      
      {/* Dynamic Content */}
      <div className="flex-1 overflow-hidden relative">
        {/* PUBLIC VIEWS */}
        {role === 'public' && (
           <>
             {activeTab === 'search' && <SearchScreen navigateToCandidate={navigateToCandidate} />}
             {activeTab === 'leaderboard' && <LeaderboardScreen navigateToCandidate={navigateToCandidate} />}
             {activeTab === 'programs' && <ProgramsScreen programs={programs} />}
           </>
        )}

        {/* JUDGE VIEW */}
        {role === 'judge' && (
          <JudgeScreen programs={programs} />
        )}

        {/* ADMIN VIEW */}
        {role === 'admin' && (
          <AdminScreen programs={programs} updateProgramStatus={updateProgramStatus} />
        )}
      </div>

      {/* Navigation Bar */}
      <div className="bg-white border-t border-gray-200 flex justify-between items-center z-30 pb-safe">
        {role === 'public' && (
          <>
            <button 
              onClick={() => setActiveTab('search')}
              className={`flex-1 flex flex-col items-center py-3 transition-colors ${activeTab === 'search' ? 'text-blue-600' : 'text-gray-400'}`}
            >
              <Search className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">Search</span>
            </button>
            
            <button 
              onClick={() => setActiveTab('leaderboard')}
              className={`flex-1 flex flex-col items-center py-3 transition-colors ${activeTab === 'leaderboard' ? 'text-blue-600' : 'text-gray-400'}`}
            >
              <Trophy className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">Leaderboard</span>
            </button>
            
            <button 
              onClick={() => setActiveTab('programs')}
              className={`flex-1 flex flex-col items-center py-3 transition-colors ${activeTab === 'programs' ? 'text-blue-600' : 'text-gray-400'}`}
            >
              <Calendar className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">Programs</span>
            </button>
          </>
        )}

        {/* Judge/Admin Logout Button embedded in nav for prototype simplicity */}
        {(role === 'judge' || role === 'admin') && (
           <div className="flex w-full">
              <div className="flex-1 flex items-center justify-center py-3 text-gray-500 text-xs font-medium">
                {role === 'judge' ? 'Judge Panel Active' : 'Admin Console Active'}
              </div>
              <button 
                onClick={handleLogout}
                className="flex-1 flex flex-col items-center py-3 text-red-500 hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-6 h-6 mb-1" />
                <span className="text-[10px] font-medium">Logout</span>
              </button>
           </div>
        )}
        
        {role === 'public' && (
          <button 
            onClick={handleLogout}
            className="flex-none px-4 flex flex-col items-center justify-center text-gray-300 hover:text-gray-500"
          >
             <LogOut className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
