import React, { useEffect, useMemo, useState } from 'react';
import { Calculator, CalendarDays, Target, Trophy, Brain, FileImage, Search, Menu, Sparkles, ArrowUpRight, Leaf, X, CheckCircle2 } from 'lucide-react';
import { supabase } from './supabase';
const tools = [
  { name: 'Smart Calculator', category: 'Everyday', description: 'Calculate percentages, discounts and everyday numbers.', icon: Calculator, tag: 'Popular' },
  { name: 'Study Planner', category: 'Learning', description: 'Organise subjects, study sessions and revision.', icon: CalendarDays, tag: 'Learning' },
  { name: 'Daily Goals Tracker', category: 'Productivity', description: 'Turn small daily actions into steady progress.', icon: Target, tag: 'Productivity' },
  { name: 'Daily Challenge', category: 'Learning', description: 'Try a fresh little challenge and build a streak.', icon: Trophy, tag: 'Daily' },
  { name: 'Quiz Maker', category: 'Learning', description: 'Create quick quizzes to test what you know.', icon: Brain, tag: 'Learning' },
  { name: 'File Format Converter', category: 'Utilities', description: 'Convert common image and document formats.', icon: FileImage, tag: 'Utility' },
];

function CalculatorTool() {
  const [amount, setAmount] = useState('');
  const [percent, setPercent] = useState('');
  const result = amount !== '' && percent !== '' && Number.isFinite(Number(amount) * Number(percent) / 100) ? Number(amount) * Number(percent) / 100 : null;
  return <div className="tool-panel"><p className="muted">Find a percentage of any number.</p><label>Amount<input inputMode="decimal" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="e.g. 500" /></label><label>Percentage (%)<input inputMode="decimal" value={percent} onChange={e=>setPercent(e.target.value)} placeholder="e.g. 20" /></label><div className="calc-result"><span>Result</span><strong>{result === null ? '—' : result.toLocaleString('en-IN', {maximumFractionDigits: 2})}</strong></div></div>
}
function StudyPlannerTool() {
  const [subjects, setSubjects] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sn-subjects')) || [];
    } catch {
      return [];
    }
  });

  const [sessions, setSessions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sn-sessions')) || [];
    } catch {
      return [];
    }
  });

  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [date, setDate] = useState(
    new Date().toLocaleDateString('en-CA')
  );
  const [duration, setDuration] = useState('60');

  useEffect(() => {
    localStorage.setItem('sn-subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('sn-sessions', JSON.stringify(sessions));
  }, [sessions]);

  const addSubject = () => {
    const name = subject.trim();
    if (!name || subjects.includes(name)) return;
    setSubjects([...subjects, name]);
    setSubject('');
  };

  const addSession = () => {
    if (!subject || !topic.trim() || !date || Number(duration) <= 0) return;

    setSessions([...sessions, {
      id: Date.now(),
      subject,
      topic: topic.trim(),
      date,
      duration: Number(duration),
      completed: false
    }]);

    setTopic('');
  };

  const completed = sessions.filter(s => s.completed).length;
  const totalMinutes = sessions
    .filter(s => s.completed)
    .reduce((sum, s) => sum + s.duration, 0);

  const today = new Date().toLocaleDateString('en-CA');
  const todaySessions = sessions.filter(s => s.date === today);
  const todayCompleted = todaySessions.filter(s => s.completed).length;

  const panel = {
    background: '#f5faf7',
    border: '1px solid #e4eee8',
    borderRadius: 14,
    padding: 16,
    marginBottom: 15
  };

  const field = {
    width: '100%',
    padding: 12,
    border: '1px solid #dce9e1',
    borderRadius: 9,
    marginTop: 6,
    fontSize: 14,
    background: '#fff'
  };

  const button = {
    background: '#102B3F',
    color: 'white',
    border: 0,
    padding: '11px 16px',
    borderRadius: 9,
    fontWeight: 700,
    cursor: 'pointer'
  };

  return (
    <div style={{maxHeight:'65vh', overflowY:'auto', paddingRight:4}}>

      <div style={{...panel, display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12}}>
        <div>
          <small style={{color:'#668078'}}>Completed sessions</small>
          <h2 style={{color:'#102B3F', margin:'5px 0'}}>{completed}</h2>
        </div>
        <div>
          <small style={{color:'#668078'}}>Study time completed</small>
          <h2 style={{color:'#C58C20', margin:'5px 0'}}>{Math.floor(totalMinutes/60)}h {totalMinutes%60}m</h2>
        </div>
        <div>
          <small style={{color:'#668078'}}>Today's sessions</small>
          <h2 style={{color:'#102B3F', margin:'5px 0'}}>{todayCompleted}/{todaySessions.length}</h2>
        </div>
        <div>
          <small style={{color:'#668078'}}>Total planned</small>
          <h2 style={{color:'#102B3F', margin:'5px 0'}}>{sessions.length}</h2>
        </div>
      </div>

      <div style={panel}>
        <h3 style={{color:'#102B3F', marginTop:0}}>My subjects</h3>

        <div style={{display:'flex', gap:8}}>
          <input
            style={field}
            value={subject}
            onChange={e=>setSubject(e.target.value)}
            placeholder="e.g. Mathematics"
          />
          <button style={button} onClick={addSubject}>Add</button>
        </div>

        <div style={{display:'flex', flexWrap:'wrap', gap:7, marginTop:12}}>
          {subjects.map(s=>(
            <span key={s} style={{
              background:'#DDF5E9',
              color:'#245D4C',
              padding:'7px 11px',
              borderRadius:20,
              fontSize:12
            }}>{s}</span>
          ))}
        </div>

        {subjects.length===0 && (
          <p style={{color:'#82939A',fontSize:12}}>Add your first subject above.</p>
        )}
      </div>

      <div style={panel}>
        <h3 style={{color:'#102B3F',marginTop:0}}>Plan a study session</h3>

        <label>Subject</label>
        <select style={field} value={subject} onChange={e=>setSubject(e.target.value)}>
          <option value="">Choose a subject</option>
          {subjects.map(s=><option key={s} value={s}>{s}</option>)}
        </select>

        <label style={{display:'block',marginTop:12}}>Topic or task</label>
        <input
          style={field}
          value={topic}
          onChange={e=>setTopic(e.target.value)}
          placeholder="e.g. Algebra revision"
        />

        <label style={{display:'block',marginTop:12}}>Date</label>
        <input style={field} type="date" value={date} onChange={e=>setDate(e.target.value)}/>

        <label style={{display:'block',marginTop:12}}>Duration (minutes)</label>
        <input style={field} type="number" min="1" value={duration} onChange={e=>setDuration(e.target.value)}/>

        <button style={{...button,background:'#E5A832',color:'#102B3F',width:'100%',marginTop:16}} onClick={addSession}>
          + Add study session
        </button>
      </div>

      <div style={panel}>
        <h3 style={{color:'#102B3F',marginTop:0}}>My study schedule</h3>

        {sessions.length===0 && (
          <p style={{color:'#82939A',fontSize:13}}>Your planned sessions will appear here.</p>
        )}

        {sessions.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(s=>(
          <div key={s.id} style={{
            background:'#fff',
            border:'1px solid #e5eee8',
            padding:12,
            borderRadius:11,
            marginBottom:10
          }}>
            <div style={{display:'flex',justifyContent:'space-between',gap:8}}>
              <strong style={{color:'#102B3F'}}>{s.topic}</strong>
              <span style={{fontSize:11,color:'#C58C20'}}>{s.duration} min</span>
            </div>
            <p style={{fontSize:12,color:'#71858C',margin:'6px 0'}}>
              {s.subject} · {s.date}
            </p>
            <div style={{display:'flex',gap:8,marginTop:10}}>
              <button
                style={{...button,background:s.completed?'#DDF5E9':'#102B3F',color:s.completed?'#245D4C':'#fff',fontSize:11}}
                onClick={()=>setSessions(sessions.map(x=>x.id===s.id?{...x,completed:!x.completed}:x))}
              >
                {s.completed?'Completed ✓':'Mark complete'}
              </button>
              <button
                style={{...button,background:'#fff0ed',color:'#b44b40',fontSize:11}}
                onClick={()=>setSessions(sessions.filter(x=>x.id!==s.id))}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DailyGoalsTool() {
  const [goals, setGoals] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sn-daily-goals')) || [];
    } catch {
      return [];
    }
  });

  const [goal, setGoal] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [date, setDate] = useState(
    new Date().toLocaleDateString('en-CA')
  );

  useEffect(() => {
    localStorage.setItem('sn-daily-goals', JSON.stringify(goals));
  }, [goals]);

  const addGoal = () => {
    if (!goal.trim() || !date) return;

    setGoals([...goals, {
      id: Date.now(),
      title: goal.trim(),
      priority,
      date,
      completed: false,
      completedAt: null
    }]);

    setGoal('');
  };

  const toggleGoal = (id) => {
    setGoals(goals.map(g =>
      g.id === id
        ? {
            ...g,
            completed: !g.completed,
            completedAt: !g.completed
              ? new Date().toISOString()
              : null
          }
        : g
    ));
  };

  const today = new Date().toLocaleDateString('en-CA');
  const todayGoals = goals.filter(g => g.date === today);
  const completed = todayGoals.filter(g => g.completed).length;
  const percentage = todayGoals.length
    ? Math.round((completed / todayGoals.length) * 100)
    : 0;

  const priorityColors = {
    High: { bg: '#FCE8E6', color: '#B4473D' },
    Medium: { bg: '#FFF3D6', color: '#A87513' },
    Low: { bg: '#DDF5E9', color: '#245D4C' }
  };

  const panel = {
    background: '#f5faf7',
    border: '1px solid #e4eee8',
    borderRadius: 14,
    padding: 16,
    marginBottom: 15
  };

  const field = {
    width: '100%',
    padding: 12,
    border: '1px solid #dce9e1',
    borderRadius: 9,
    marginTop: 7,
    fontSize: 14,
    background: '#fff',
    boxSizing: 'border-box'
  };

  const button = {
    background: '#102B3F',
    color: '#fff',
    border: 0,
    padding: '11px 16px',
    borderRadius: 9,
    fontWeight: 700,
    cursor: 'pointer'
  };

  const removeGoal = (id) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  return (
    <div style={{maxHeight:'65vh', overflowY:'auto', paddingRight:4}}>

      <div style={panel}>
        <small style={{color:'#668078'}}>Today's progress</small>
        <h2 style={{color:'#102B3F', margin:'7px 0'}}>
          {percentage}% completed
        </h2>

        <div style={{
          height:10,
          background:'#DDEBE3',
          borderRadius:20,
          overflow:'hidden',
          marginTop:12
        }}>
          <div style={{
            width:percentage+'%',
            height:'100%',
            background:'#E5A832',
            borderRadius:20,
            transition:'width .3s'
          }} />
        </div>

        <p style={{fontSize:12,color:'#71858C',marginBottom:0}}>
          {completed} of {todayGoals.length} goals completed today
        </p>
      </div>

      <div style={panel}>
        <h3 style={{color:'#102B3F',marginTop:0}}>Create a new goal</h3>

        <label>What do you want to achieve?</label>
        <input
          style={field}
          value={goal}
          onChange={e=>setGoal(e.target.value)}
          placeholder="e.g. Complete 30 maths questions"
        />

        <label style={{display:'block',marginTop:13}}>Priority</label>
        <select
          style={field}
          value={priority}
          onChange={e=>setPriority(e.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label style={{display:'block',marginTop:13}}>Goal date</label>
        <input
          style={field}
          type="date"
          value={date}
          onChange={e=>setDate(e.target.value)}
        />

        <button
          style={{
            ...button,
            background:'#E5A832',
            color:'#102B3F',
            width:'100%',
            marginTop:16
          }}
          onClick={addGoal}
        >
          + Add goal
        </button>
      </div>

      <div style={panel}>
        <h3 style={{color:'#102B3F',marginTop:0}}>Today's goals</h3>

        {todayGoals.length===0 && (
          <p style={{color:'#82939A',fontSize:13}}>
            No goals planned for today. Add your first goal!
          </p>
        )}

        {todayGoals.map(g=>(
          <div key={g.id} style={{
            background:'#fff',
            border:'1px solid #e5eee8',
            padding:13,
            borderRadius:11,
            marginBottom:10,
            opacity:g.completed?0.75:1
          }}>
            <div style={{
              display:'flex',
              justifyContent:'space-between',
              alignItems:'flex-start',
              gap:8
            }}>
              <strong style={{
                color:'#102B3F',
                textDecoration:g.completed?'line-through':'none'
              }}>
                {g.title}
              </strong>

              <span style={{
                background:priorityColors[g.priority].bg,
                color:priorityColors[g.priority].color,
                padding:'5px 8px',
                borderRadius:15,
                fontSize:10,
                fontWeight:700
              }}>
                {g.priority}
              </span>
            </div>

            <div style={{
              display:'flex',
              gap:8,
              marginTop:12,
              flexWrap:'wrap'
            }}>
              <button
                style={{
                  ...button,
                  background:g.completed?'#DDF5E9':'#102B3F',
                  color:g.completed?'#245D4C':'#fff',
                  fontSize:11
                }}
                onClick={()=>toggleGoal(g.id)}
              >
                {g.completed?'Completed ✓':'Mark complete'}
              </button>

              <button
                style={{
                  ...button,
                  background:'#FFF0ED',
                  color:'#B44B40',
                  fontSize:11
                }}
                onClick={()=>removeGoal(g.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={panel}>
        <h3 style={{color:'#102B3F',marginTop:0}}>Upcoming goals</h3>

        {goals.filter(g=>g.date>today).length===0 && (
          <p style={{color:'#82939A',fontSize:13}}>
            No upcoming goals yet.
          </p>
        )}

        {goals.filter(g=>g.date>today)
          .sort((a,b)=>a.date.localeCompare(b.date))
          .map(g=>(
            <div key={g.id} style={{
              background:'#fff',
              padding:12,
              borderRadius:10,
              marginBottom:9,
              border:'1px solid #e5eee8'
            }}>
              <strong style={{color:'#102B3F'}}>{g.title}</strong>
              <p style={{fontSize:12,color:'#71858C',margin:'5px 0'}}>
                {g.date} · {g.priority} priority
              </p>
              <button
                style={{...button,background:'#FFF0ED',color:'#B44B40',fontSize:11}}
                onClick={()=>removeGoal(g.id)}
              >
                Delete
              </button>
            </div>
          ))}
      </div>

      <div style={panel}>
        <h3 style={{color:'#102B3F',marginTop:0}}>Overall statistics</h3>
        <p style={{color:'#536D73',fontSize:13}}>
          Total goals: <strong>{goals.length}</strong>
        </p>
        <p style={{color:'#536D73',fontSize:13}}>
          Completed: <strong>{goals.filter(g=>g.completed).length}</strong>
        </p>
        <p style={{color:'#536D73',fontSize:13}}>
          Remaining: <strong>{goals.filter(g=>!g.completed).length}</strong>
        </p>
      </div>

    </div>
  );
}

function DailyChallengeTool() {
  const challenges = [
    {
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Mercury'],
      answer: 1,
      explanation: 'Mars appears reddish because of iron oxide on its surface.'
    },
    {
      question: 'What is the chemical symbol for gold?',
      options: ['Ag', 'Fe', 'Au', 'Go'],
      answer: 2,
      explanation: 'Au comes from the Latin word Aurum.'
    },
    {
      question: 'Which is the largest ocean on Earth?',
      options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
      answer: 3,
      explanation: 'The Pacific Ocean is the largest and deepest ocean.'
    },
    {
      question: 'What is the square root of 144?',
      options: ['10', '11', '12', '14'],
      answer: 2,
      explanation: '12 × 12 = 144.'
    },
    {
      question: 'Which gas do plants absorb during photosynthesis?',
      options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
      answer: 1,
      explanation: 'Plants absorb carbon dioxide and use it during photosynthesis.'
    }
  ];

  const today = new Date().toISOString().slice(0, 10);
  const dayIndex = today.split('-').join('').split('')
    .reduce((sum, digit) => sum + Number(digit), 0) % challenges.length;
  const challenge = challenges[dayIndex];

  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sn-daily-challenge')) || {
        points: 0,
        streak: 0,
        lastCompletedDate: null,
        lastSelected: null,
        lastCorrect: false
      };
    } catch {
      return {
        points: 0,
        streak: 0,
        lastCompletedDate: null,
        lastSelected: null,
        lastCorrect: false
      };
    }
  });

  const [selected, setSelected] = useState(null);

  useEffect(() => {
    localStorage.setItem('sn-daily-challenge', JSON.stringify(progress));
  }, [progress]);

  const completedToday = progress.lastCompletedDate === today;

  const submitAnswer = () => {
    if (selected === null || completedToday) return;

    const yesterday = new Date(Date.now() - 86400000)
      .toISOString().slice(0, 10);

    const correct = selected === challenge.answer;
    const newStreak = progress.lastCompletedDate === yesterday
      ? progress.streak + 1
      : 1;

    setProgress({
      points: progress.points + (correct ? 10 : 3),
      streak: newStreak,
      lastCompletedDate: today,
      lastSelected: selected,
      lastCorrect: correct
    });
  };

  const panel = {
    background: '#f5faf7',
    border: '1px solid #e4eee8',
    borderRadius: 14,
    padding: 16,
    marginBottom: 15
  };

  const button = {
    background: '#102B3F',
    color: 'white',
    border: 0,
    padding: '12px 16px',
    borderRadius: 9,
    fontWeight: 700,
    cursor: 'pointer'
  };

  return (
    <div style={{maxHeight:'65vh', overflowY:'auto', paddingRight:4}}>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(2,1fr)',
        gap:10,
        marginBottom:15
      }}>
        <div style={panel}>
          <small style={{color:'#668078'}}>Total points</small>
          <h2 style={{color:'#102B3F',margin:'6px 0'}}>
            {progress.points}
          </h2>
        </div>
        <div style={panel}>
          <small style={{color:'#668078'}}>Current streak</small>
          <h2 style={{color:'#C58C20',margin:'6px 0'}}>
            🔥 {progress.streak} days
          </h2>
        </div>
      </div>

      <div style={{
        ...panel,
        background:'#102B3F',
        color:'#fff',
        border:0
      }}>
        <small style={{color:'#A8E6CF'}}>TODAY'S CHALLENGE</small>
        <h2 style={{margin:'10px 0 5px'}}>Test your knowledge!</h2>
        <p style={{fontSize:13,color:'#D2E2E8',margin:0}}>
          One question. One opportunity. Make today count.
        </p>
      </div>

      <div style={panel}>
        <small style={{color:'#C58C20',fontWeight:700}}>
          QUESTION OF THE DAY
        </small>

        <h3 style={{color:'#102B3F',lineHeight:1.5}}>
          {challenge.question}
        </h3>

        {challenge.options.map((option,index) => {
          const isSelected = selected === index;
          const isAnswer = challenge.answer === index;

          let background = '#fff';
          let border = '1px solid #dce9e1';
          let color = '#102B3F';

          if (completedToday && isAnswer) {
            background = '#DDF5E9';
            border = '1px solid #64B98D';
          } else if (completedToday && isSelected && !isAnswer) {
            background = '#FCE8E6';
            border = '1px solid #D8897E';
          } else if (isSelected) {
            background = '#E5F5ED';
            border = '2px solid #5EAA87';
          }

          return (
            <button
              key={index}
              disabled={completedToday}
              onClick={() => setSelected(index)}
              style={{
                display:'block',
                width:'100%',
                textAlign:'left',
                padding:13,
                marginTop:9,
                borderRadius:10,
                background,
                border,
                color,
                fontSize:14,
                cursor:completedToday?'default':'pointer'
              }}
            >
              {String.fromCharCode(65+index)}. {option}
              {completedToday && isAnswer ? ' ✓' : ''}
            </button>
          );
        })}

        {!completedToday && (
          <button
            style={{...button,width:'100%',marginTop:16,opacity:selected===null?0.5:1}}
            disabled={selected===null}
            onClick={submitAnswer}
          >
            Submit answer
          </button>
        )}

        {completedToday && (
          <div style={{
            background:progress.lastCorrect?'#DDF5E9':'#FFF3D6',
            padding:13,
            borderRadius:10,
            marginTop:15
          }}>
            <strong style={{color:'#102B3F'}}>
              {progress.lastCorrect?'🎉 Correct answer!':'Good attempt!'}
            </strong>
            <p style={{fontSize:13,color:'#536D73'}}>
              {challenge.explanation}
            </p>
            <strong style={{color:'#245D4C'}}>
              +{progress.lastCorrect?10:3} points earned
            </strong>
          </div>
        )}
      </div>

      <div style={panel}>
        <h3 style={{color:'#102B3F',marginTop:0}}>Your challenge record</h3>
        <p style={{fontSize:13,color:'#536D73'}}>
          Today's status: <strong>{completedToday?'Completed':'Pending'}</strong>
        </p>
        <p style={{fontSize:13,color:'#536D73'}}>
          Total points earned: <strong>{progress.points}</strong>
        </p>
        <p style={{fontSize:13,color:'#536D73'}}>
          Current daily streak: <strong>{progress.streak} days</strong>
        </p>
      </div>

    </div>
  );
}
function AuthScreen() {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const result = mode === 'login'
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });

    setLoading(false);

    if (result.error) {
      setMessage(result.error.message);
    } else {
      setMessage(
        mode === 'login'
          ? 'Welcome back!'
          : 'Account created! Check your email to confirm your account.'
      );
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#102B3F', padding: 20 }}>
      <form onSubmit={submit} style={{ background: 'white', padding: 30, borderRadius: 20, width: '100%', maxWidth: 390 }}>
        <h1 style={{ color: '#102B3F' }}>SmartNest</h1>
        <p style={{ color: '#64748b' }}>Your smarter everyday companion.</p>

        <h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ width: '100%', padding: 13, marginBottom: 12, boxSizing: 'border-box' }}
        />

        <input
          type="password"
          placeholder="Password (minimum 6 characters)"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          minLength={6}
          style={{ width: '100%', padding: 13, marginBottom: 12, boxSizing: 'border-box' }}
        />

        <button disabled={loading} style={{ width: '100%', padding: 14, background: '#102B3F', color: 'white', border: 0, borderRadius: 10 }}>
          {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
        </button>

        {message && <p style={{ color: '#64748b' }}>{message}</p>}

        <p style={{ marginTop: 20 }}>
          {mode === 'login' ? "New to SmartNest? " : "Already registered? "}
          <button type="button" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setMessage(''); }} style={{ background: 'none', border: 0, color: '#16836B', fontWeight: 700 }}>
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </form>
    </div>
  );
}

function QuizMakerTool() {
  const [quizzes, setQuizzes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sn-quizzes') || '[]');
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [questions, setQuestions] = useState([]);
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correct, setCorrect] = useState(0);
  const [explanation, setExplanation] = useState('');
  const [timeLimit, setTimeLimit] = useState(30);

  const saveQuizzes = (updated) => {
    setQuizzes(updated);
    localStorage.setItem('sn-quizzes', JSON.stringify(updated));
  };

  const addQuestion = () => {
    if (!question.trim() || options.some(o => !o.trim())) {
      alert('Please enter the question and all four options.');
      return;
    }

    setQuestions([...questions, {
      question,
      options,
      correct,
      explanation,
      timeLimit
    }]);

    setQuestion('');
    setOptions(['', '', '', '']);
    setCorrect(0);
    setExplanation('');
    setTimeLimit(30);
  };

  const saveQuiz = () => {
    if (!title.trim() || questions.length === 0) {
      alert('Please enter a quiz title and add at least one question.');
      return;
    }

    const quiz = {
      id: Date.now(),
      title,
      subject,
      questions
    };

    saveQuizzes([...quizzes, quiz]);
    setTitle('');
    setSubject('');
    setQuestions([]);
    alert('Quiz saved successfully!');
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>My Quiz Maker</h2>
      <p>Create and save your own quizzes.</p>

      <input
        placeholder="Quiz title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ width: '100%', padding: 12, marginBottom: 10 }}
      />

      <input
        placeholder="Subject (e.g. Science)"
        value={subject}
        onChange={e => setSubject(e.target.value)}
        style={{ width: '100%', padding: 12, marginBottom: 16 }}
      />

      <h3>Add a question</h3>

      <textarea
        placeholder="Type your question here"
        value={question}
        onChange={e => setQuestion(e.target.value)}
        style={{ width: '100%', padding: 12, minHeight: 75 }}
      />

      {options.map((option, index) => (
        <div key={index} style={{ marginTop: 10 }}>
          <input
            placeholder={`Option ${index + 1}`}
            value={option}
            onChange={e => setOptions(options.map((o, i) => i === index ? e.target.value : o))}
            style={{ width: '100%', padding: 11 }}
          />
          <label style={{ display: 'block', marginTop: 5 }}>
            <input
              type="radio"
              checked={correct === index}
              onChange={() => setCorrect(index)}
            />
            {' '}Correct answer
          </label>
        </div>
      ))}

      <textarea
        placeholder="Explanation (optional)"
        value={explanation}
        onChange={e => setExplanation(e.target.value)}
        style={{ width: '100%', padding: 12, marginTop: 12 }}
      />

      <label style={{ display: 'block', margin: '12px 0' }}>
        Time limit:
        <select
          value={timeLimit}
          onChange={e => setTimeLimit(Number(e.target.value))}
          style={{ padding: 8, marginLeft: 8 }}
        >
          <option value={15}>15 seconds</option>
          <option value={30}>30 seconds</option>
          <option value={45}>45 seconds</option>
          <option value={60}>60 seconds</option>
        </select>
      </label>

      <button onClick={addQuestion}>Add Question</button>

      <p>Questions added: {questions.length}</p>

      {questions.map((q, i) => (
        <p key={i}> {i + 1}. {q.question}</p>
      ))}

      <button onClick={saveQuiz} style={{ marginTop: 12 }}>
        Save Quiz
      </button>

      <hr />

      <h3>My Saved Quizzes ({quizzes.length})</h3>

      {quizzes.map(quiz => (
        <div key={quiz.id} style={{ padding: 12, border: '1px solid #ddd', borderRadius: 10, marginTop: 10 }}>
          <strong>{quiz.title}</strong>
          <p>{quiz.subject} · {quiz.questions.length} questions</p>
          <button onClick={() => {
            if (window.confirm('Delete this quiz?')) {
              saveQuizzes(quizzes.filter(q => q.id !== quiz.id));
            }
          }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
function App() {
  const [user, setUser] = useState(null);
const [authLoading, setAuthLoading] = useState(true);

useEffect(() => {
  supabase.auth.getSession().then(({ data }) => {
    setUser(data.session?.user ?? null);
    setAuthLoading(false);
  });

  const { data: listener } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      setUser(session?.user ?? null);
      setAuthLoading(false);
    }
  );

  return () => listener.subscription.unsubscribe();
}, []);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = useMemo(()=>tools.filter(t=>(t.name+' '+t.description+' '+t.category).toLowerCase().includes(query.toLowerCase())),[query]);
  if (authLoading) return <div style={{padding:40,textAlign:'center'}}>Loading SmartNest...</div>;

return <div className="app-shell">

{currentPage === 'quiz-maker' && (
  <div style={{
    position:'fixed', inset:0, zIndex:9999,
    background:'#F5F1FF', overflowY:'auto',
    fontFamily:'inherit', color:'#30234F'
  }}>
    <div style={{
      maxWidth:1100, margin:'auto', padding:'22px 20px 50px'
    }}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12}}>
        <h1 style={{fontSize:30,fontWeight:900,color:'#7654D8',margin:0,letterSpacing:'-1px'}}>
          QUIZLAB ✦
        </h1>
        <button onClick={() => setCurrentPage('home')} style={{
          background:'#30234F',color:'white',border:0,
          padding:'11px 18px',borderRadius:30,fontWeight:700,cursor:'pointer'
        }}>
          ← Back to SmartNest
        </button>
      </div>

      <div style={{
        marginTop:28, padding:'35px 28px',
        borderRadius:28,
        background:'linear-gradient(120deg,#E6DFFF,#FFE4DC)',
        position:'relative',overflow:'hidden'
      }}>
        <div style={{position:'relative',zIndex:1,maxWidth:600}}>
          <span style={{
            background:'white',padding:'7px 13px',
            borderRadius:20,fontSize:12,fontWeight:800,color:'#7654D8'
          }}>
            YOUR CREATIVE QUIZ STUDIO
          </span>
          <h2 style={{fontSize:36,lineHeight:1.12,margin:'20px 0 10px',fontWeight:900}}>
            Make your own<br/>quiz universe.
          </h2>
          <p style={{fontSize:15,color:'#625778',lineHeight:1.6}}>
            Dream it. Create it. Play it. Challenge yourself and your friends!
          </p>
          <button onClick={() => document.getElementById('create-quiz-section')?.scrollIntoView({behavior:'smooth'})} style={{
            marginTop:12,background:'#7654D8',color:'white',
            border:0,borderRadius:13,padding:'14px 23px',
            fontWeight:800,fontSize:15,cursor:'pointer'
          }}>
            + Create your first quiz
          </button>
        </div>
        <div style={{
          position:'absolute',right:20,top:15,fontSize:100,
          transform:'rotate(12deg)',opacity:0.16
        }}>✦</div>
      </div>

      <h2 style={{fontSize:23,marginTop:35,marginBottom:15}}>
        Pick your adventure <span>✦</span>
      </h2>

      <div style={{
        display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))',
        gap:15
      }}>
        {[
          {title:'Create Quiz',desc:'Build your own quiz from scratch.',symbol:'✚',color:'#7654D8',action:()=>document.getElementById('create-quiz-section')?.scrollIntoView({behavior:'smooth'})},
          {title:'AI Quiz Maker',desc:'Turn your notes into questions.',symbol:'✧',color:'#FF936F',action:()=>alert('AI Quiz Maker is coming in a later stage!')},
          {title:'Play Quiz',desc:'Challenge yourself with your quizzes.',symbol:'▶',color:'#80D9B8',action:()=>document.getElementById('saved-quizzes-section')?.scrollIntoView({behavior:'smooth'})},
          {title:'Quiz Arena',desc:'Compete with friends in real time.',symbol:'🏆',color:'#FFD66E',action:()=>alert('Multiplayer Quiz Arena is coming in a later stage!')}
        ].map(item=>(
          <button key={item.title} onClick={item.action} style={{
            background:item.color,border:0,borderRadius:22,
            padding:22,textAlign:'left',cursor:'pointer',
            minHeight:145,color:'#30234F',
            boxShadow:'0 7px 18px rgba(48,35,79,0.08)'
          }}>
            <div style={{fontSize:30,fontWeight:900}}>{item.symbol}</div>
            <h3 style={{fontSize:19,margin:'12px 0 5px'}}>{item.title}</h3>
            <p style={{fontSize:13,margin:0,lineHeight:1.5}}>{item.desc}</p>
          </button>
        ))}
      </div>

      <div id="create-quiz-section" style={{
        background:'white',padding:23,borderRadius:23,marginTop:30
      }}>
        <h2 style={{marginTop:0}}>✏️ Create your quiz</h2>
        <p style={{color:'#777',fontSize:14}}>Start building your own collection of quizzes.</p>
        <QuizMakerTool/>
      </div>

      <div id="saved-quizzes-section" style={{marginTop:25}}>
        <h2>🌟 Your quiz corner</h2>
        <p style={{color:'#777',fontSize:14}}>
          Create and save quizzes above to build your collection.
        </p>
      </div>

      <p style={{textAlign:'center',fontSize:12,color:'#968BAA',marginTop:35}}>
        QUIZLAB ✦ A little learning, a lot of fun.
      </p>
    </div>
  </div>
)}

  <header className="topbar"><a className="brand" href="#home"><span className="brand-mark"><Leaf size={21}/></span><span>Smart<span className="mint">Nest</span><small>MAKE EVERYDAY SMARTER</small></span></a><nav className={menuOpen?'nav open':'nav'}><a href="#tools" onClick={()=>setMenuOpen(false)}>Explore tools</a><a href="#about" onClick={()=>setMenuOpen(false)}>About</a><button className="nav-cta" onClick={()=>document.getElementById('tools')?.scrollIntoView({behavior:'smooth'})}>Get started <ArrowUpRight size={16}/></button></nav><button className="menu-btn" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button></header>
    <main id="home"><section className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> YOUR EVERYDAY COMPANION</div><h1>Make everyday life<br/><span> a little smarter.</span></h1><p>Simple tools for learning, productivity and everyday decisions — all in one friendly place.</p><div className="hero-actions"><a className="primary-btn" href="#tools">Explore tools <ArrowUpRight size={17}/></a><a className="text-link" href="#about">Discover SmartNest</a></div><div className="trust-line"><span><CheckCircle2 size={15}/> Easy to use</span><span><CheckCircle2 size={15}/> Useful every day</span><span><CheckCircle2 size={15}/> Free essentials</span></div></div><div className="hero-art"><div className="orb orb-one"></div><div className="orb orb-two"></div><div className="nest-card"><div className="nest-icon"><Leaf size={35}/></div><span className="nest-label">A smarter little space</span><strong>Learn. Plan. Grow.</strong><div className="mini-bars"><i/><i/><i/><i/><i/></div></div><div className="float-chip chip-top"><Sparkles size={15}/> Small steps, big progress</div><div className="float-chip chip-bottom"><span className="dot"/> Your day, organised</div></div></section>
    <section className="tools-section" id="tools"><div className="section-heading"><div><div className="eyebrow">THE SMARTNEST TOOLKIT</div><h2>What would you like to do?</h2><p>Pick a tool and get started. No complicated setup.</p></div><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a tool..." /></div></div><div className="tool-grid">{filtered.map((tool)=>{const Icon=tool.icon;return <button className="tool-card" key={tool.name} onClick={()=>tool.name==='Quiz Maker'?setCurrentPage('quiz-maker'):setActive(tool)}><div className="tool-card-top"><span className="tool-icon"><Icon size={22}/></span><span className="tool-tag">{tool.tag}</span></div><h3>{tool.name}</h3><p>{tool.description}</p><span className="card-link">Open tool <ArrowUpRight size={15}/></span></button>})}</div>{filtered.length===0&&<p className="empty">No tools match that search. Try another word.</p>}</section>
    <section className="about-section" id="about"><div className="about-mark"><Leaf size={27}/></div><div><div className="eyebrow">A LITTLE MORE CLARITY, EVERY DAY</div><h2>One helpful place.<br/><span>Many smarter moments.</span></h2><p>SmartNest brings practical everyday utilities and learning tools together, so you can spend less time figuring things out and more time moving forward.</p></div></section></main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark"><Leaf size={18}/></span><span>Smart<span className="mint">Nest</span></span></a><span>Simple tools. Better decisions.</span><span>© {new Date().getFullYear()} SmartNest</span></footer>
{active&&<div className="modal-backdrop" onClick={()=>setActive(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close-btn" onClick={()=>setActive(null)} aria-label="Close"><X/></button><div className="eyebrow">SMARTNEST TOOL</div><h2>{active.name}</h2>{active.name==='Smart Calculator'?<CalculatorTool/>:active.name==='Study Planner'?<StudyPlannerTool/>:active.name==='Daily Goals Tracker'?<DailyGoalsTool/>:active.name==='Daily Challenge'?<DailyChallengeTool/>:active.name==='Quiz Maker'?<QuizMakerTool/>:<div className="coming-soon"><Sparkles size={23}/><strong>We're preparing this tool.</strong><p>This is part of the SmartNest launch toolkit. We'll build its working features next.</p></div>}</div></div>}  
  <button className="nesto-placeholder" title="Nesto assistant coming soon" onClick={()=>alert('Nesto is getting ready to meet you!')}><span>✦</span></button>
  </div>
}

export default App;
