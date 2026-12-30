import React, { useMemo, useState } from 'react';
import { Calculator, CalendarDays, Target, Trophy, Brain, FileImage, Search, Menu, Sparkles, ArrowUpRight, Leaf, X, CheckCircle2 } from 'lucide-react';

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
function App() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = useMemo(()=>tools.filter(t=>(t.name+' '+t.description+' '+t.category).toLowerCase().includes(query.toLowerCase())),[query]);
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#home"><span className="brand-mark"><Leaf size={21}/></span><span>Smart<span className="mint">Nest</span><small>MAKE EVERYDAY SMARTER</small></span></a><nav className={menuOpen?'nav open':'nav'}><a href="#tools" onClick={()=>setMenuOpen(false)}>Explore tools</a><a href="#about" onClick={()=>setMenuOpen(false)}>About</a><button className="nav-cta" onClick={()=>document.getElementById('tools')?.scrollIntoView({behavior:'smooth'})}>Get started <ArrowUpRight size={16}/></button></nav><button className="menu-btn" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button></header>
    <main id="home"><section className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> YOUR EVERYDAY COMPANION</div><h1>Make everyday life<br/><span> a little smarter.</span></h1><p>Simple tools for learning, productivity and everyday decisions — all in one friendly place.</p><div className="hero-actions"><a className="primary-btn" href="#tools">Explore tools <ArrowUpRight size={17}/></a><a className="text-link" href="#about">Discover SmartNest</a></div><div className="trust-line"><span><CheckCircle2 size={15}/> Easy to use</span><span><CheckCircle2 size={15}/> Useful every day</span><span><CheckCircle2 size={15}/> Free essentials</span></div></div><div className="hero-art"><div className="orb orb-one"></div><div className="orb orb-two"></div><div className="nest-card"><div className="nest-icon"><Leaf size={35}/></div><span className="nest-label">A smarter little space</span><strong>Learn. Plan. Grow.</strong><div className="mini-bars"><i/><i/><i/><i/><i/></div></div><div className="float-chip chip-top"><Sparkles size={15}/> Small steps, big progress</div><div className="float-chip chip-bottom"><span className="dot"/> Your day, organised</div></div></section>
    <section className="tools-section" id="tools"><div className="section-heading"><div><div className="eyebrow">THE SMARTNEST TOOLKIT</div><h2>What would you like to do?</h2><p>Pick a tool and get started. No complicated setup.</p></div><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a tool..." /></div></div><div className="tool-grid">{filtered.map((tool)=>{const Icon=tool.icon;return <button className="tool-card" key={tool.name} onClick={()=>setActive(tool)}><div className="tool-card-top"><span className="tool-icon"><Icon size={22}/></span><span className="tool-tag">{tool.tag}</span></div><h3>{tool.name}</h3><p>{tool.description}</p><span className="card-link">Open tool <ArrowUpRight size={15}/></span></button>})}</div>{filtered.length===0&&<p className="empty">No tools match that search. Try another word.</p>}</section>
    <section className="about-section" id="about"><div className="about-mark"><Leaf size={27}/></div><div><div className="eyebrow">A LITTLE MORE CLARITY, EVERY DAY</div><h2>One helpful place.<br/><span>Many smarter moments.</span></h2><p>SmartNest brings practical everyday utilities and learning tools together, so you can spend less time figuring things out and more time moving forward.</p></div></section></main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark"><Leaf size={18}/></span><span>Smart<span className="mint">Nest</span></span></a><span>Simple tools. Better decisions.</span><span>© {new Date().getFullYear()} SmartNest</span></footer>
    {active&&<div className="modal-backdrop" onClick={()=>setActive(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close-btn" onClick={()=>setActive(null)} aria-label="Close"><X/></button><div className="eyebrow">SMARTNEST TOOL</div><h2>{active.name}</h2>{active.name==='Smart Calculator'?<CalculatorTool/>:<div className="coming-soon"><Sparkles size={23}/><strong>We're preparing this tool.</strong><p>This is part of the SmartNest launch toolkit. We'll build its working features next.</p></div>}</div></div>}
    <button className="nesto-placeholder" title="Nesto assistant coming soon" onClick={()=>alert('Nesto is getting ready to meet you!')}><span>✦</span></button>
  </div>
}

export default App;import React, { useMemo, useState } from 'react';
import { Calculator, CalendarDays, Target, Trophy, Brain, FileImage, Search, Menu, Sparkles, ArrowUpRight, Leaf, X, CheckCircle2 } from 'lucide-react';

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
function App() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = useMemo(()=>tools.filter(t=>(t.name+' '+t.description+' '+t.category).toLowerCase().includes(query.toLowerCase())),[query]);
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#home"><span className="brand-mark"><Leaf size={21}/></span><span>Smart<span className="mint">Nest</span><small>MAKE EVERYDAY SMARTER</small></span></a><nav className={menuOpen?'nav open':'nav'}><a href="#tools" onClick={()=>setMenuOpen(false)}>Explore tools</a><a href="#about" onClick={()=>setMenuOpen(false)}>About</a><button className="nav-cta" onClick={()=>document.getElementById('tools')?.scrollIntoView({behavior:'smooth'})}>Get started <ArrowUpRight size={16}/></button></nav><button className="menu-btn" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button></header>
    <main id="home"><section className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> YOUR EVERYDAY COMPANION</div><h1>Make everyday life<br/><span> a little smarter.</span></h1><p>Simple tools for learning, productivity and everyday decisions — all in one friendly place.</p><div className="hero-actions"><a className="primary-btn" href="#tools">Explore tools <ArrowUpRight size={17}/></a><a className="text-link" href="#about">Discover SmartNest</a></div><div className="trust-line"><span><CheckCircle2 size={15}/> Easy to use</span><span><CheckCircle2 size={15}/> Useful every day</span><span><CheckCircle2 size={15}/> Free essentials</span></div></div><div className="hero-art"><div className="orb orb-one"></div><div className="orb orb-two"></div><div className="nest-card"><div className="nest-icon"><Leaf size={35}/></div><span className="nest-label">A smarter little space</span><strong>Learn. Plan. Grow.</strong><div className="mini-bars"><i/><i/><i/><i/><i/></div></div><div className="float-chip chip-top"><Sparkles size={15}/> Small steps, big progress</div><div className="float-chip chip-bottom"><span className="dot"/> Your day, organised</div></div></section>
    <section className="tools-section" id="tools"><div className="section-heading"><div><div className="eyebrow">THE SMARTNEST TOOLKIT</div><h2>What would you like to do?</h2><p>Pick a tool and get started. No complicated setup.</p></div><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a tool..." /></div></div><div className="tool-grid">{filtered.map((tool)=>{const Icon=tool.icon;return <button className="tool-card" key={tool.name} onClick={()=>setActive(tool)}><div className="tool-card-top"><span className="tool-icon"><Icon size={22}/></span><span className="tool-tag">{tool.tag}</span></div><h3>{tool.name}</h3><p>{tool.description}</p><span className="card-link">Open tool <ArrowUpRight size={15}/></span></button>})}</div>{filtered.length===0&&<p className="empty">No tools match that search. Try another word.</p>}</section>
    <section className="about-section" id="about"><div className="about-mark"><Leaf size={27}/></div><div><div className="eyebrow">A LITTLE MORE CLARITY, EVERY DAY</div><h2>One helpful place.<br/><span>Many smarter moments.</span></h2><p>SmartNest brings practical everyday utilities and learning tools together, so you can spend less time figuring things out and more time moving forward.</p></div></section></main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark"><Leaf size={18}/></span><span>Smart<span className="mint">Nest</span></span></a><span>Simple tools. Better decisions.</span><span>© {new Date().getFullYear()} SmartNest</span></footer>
    {active&&<div className="modal-backdrop" onClick={()=>setActive(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close-btn" onClick={()=>setActive(null)} aria-label="Close"><X/></button><div className="eyebrow">SMARTNEST TOOL</div><h2>{active.name}</h2>{active.name==='Smart Calculator'?<CalculatorTool/>:<div className="coming-soon"><Sparkles size={23}/><strong>We're preparing this tool.</strong><p>This is part of the SmartNest launch toolkit. We'll build its working features next.</p></div>}</div></div>}
    <button className="nesto-placeholder" title="Nesto assistant coming soon" onClick={()=>alert('Nesto is getting ready to meet you!')}><span>✦</span></button>
  </div>
}

export default App;
