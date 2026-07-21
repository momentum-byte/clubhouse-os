"use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowLeft, ArrowRight, BarChart3, Bell, CalendarDays, Camera,
  Check, ChevronDown, Clock3, Coffee, Crown, Dumbbell, Gift, Grid3X3,
  Home, KeyRound, Leaf, MapPin, Menu, Minus, MoreHorizontal, Plus,
  QrCode, Search, Settings, ShieldCheck, Sparkles, Star, Store,
  Trophy, Users, Utensils, WalletCards, Waves, X, Zap
} from "lucide-react";

const facilities = [
  { id: "padel", name: "Padel", meta: "3 courts", icon: Activity, color: "coral" },
  { id: "pickle", name: "Pickleball", meta: "6 courts", icon: Grid3X3, color: "lime" },
  { id: "hyrox", name: "Hyrox", meta: "Track + classes", icon: Dumbbell, color: "blue" },
  { id: "recovery", name: "Recovery", meta: "Ice bath", icon: Waves, color: "cyan" },
  { id: "studio", name: "Studio", meta: "Yoga + Pilates", icon: Leaf, color: "lavender" },
  { id: "lounge", name: "Event lounge", meta: "Private events", icon: Coffee, color: "sand" },
];

const sessions = [
  { id: 1, time: "6:30 PM", end: "8:00 PM", title: "Pickleball Social", type: "Open play", spots: 3, total: 24, level: "All levels", color: "#dfff71", host: "Coach Amir" },
  { id: 2, time: "7:00 PM", end: "8:30 PM", title: "King of the Court", type: "Padel", spots: 2, total: 16, level: "Intermediate", color: "#ff795f", host: "Maya Lim" },
  { id: 3, time: "7:30 PM", end: "8:20 PM", title: "Hyrox Engine", type: "Conditioning", spots: 6, total: 14, level: "Open", color: "#7da8ff", host: "Coach Dan" },
];

const nav = [
  ["home", "Home", Home], ["book", "Book", CalendarDays], ["play", "Play", Trophy],
  ["community", "Community", Users], ["wallet", "Wallet", WalletCards],
  ["access", "Access", KeyRound], ["club", "Club ops", BarChart3]
];

function Brand({ compact = false }) {
  return <div className="brand"><div className="brand-mark"><span>C</span></div>{!compact && <div><b>clubhouse</b><small>OS</small></div>}</div>;
}

function Pill({ children, tone = "dark" }) { return <span className={`pill ${tone}`}>{children}</span>; }

function Avatar({ name, size = "md", src }) {
  const initials = name.split(" ").map(x => x[0]).slice(0,2).join("");
  return <div className={`avatar ${size}`} style={src ? { backgroundImage: `url(${src})` } : {}}>{!src && initials}</div>;
}

function Sidebar({ active, setActive, mobileOpen, setMobileOpen }) {
  return <>
    {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
    <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
      <div className="side-top"><Brand /><button className="icon-button side-close" onClick={() => setMobileOpen(false)}><X size={19}/></button></div>
      <nav>
        {nav.map(([id, label, Icon]) => <button key={id} className={active === id ? "active" : ""} onClick={() => {setActive(id); setMobileOpen(false)}}><Icon size={19}/><span>{label}</span>{id === "play" && <i>Live</i>}</button>)}
      </nav>
      <div className="membership-mini">
        <div className="mini-ring"><Crown size={16}/></div>
        <div><small>MEMBERSHIP</small><b>Founding Gold</b><span>8 guest passes left</span></div>
        <ArrowRight size={16}/>
      </div>
      <div className="side-user"><Avatar name="Sam Lee"/><div><b>Sam Lee</b><span>Member · 4.2 rating</span></div><MoreHorizontal size={18}/></div>
    </aside>
  </>;
}

function Topbar({ title, setMobileOpen, onQr }) {
  return <header className="topbar">
    <button className="icon-button menu-button" onClick={() => setMobileOpen(true)}><Menu size={21}/></button>
    <div><span>Kuala Lumpur <ChevronDown size={13}/></span><h1>{title}</h1></div>
    <div className="top-actions"><button className="search"><Search size={17}/><span>Search anything</span><kbd>⌘ K</kbd></button><button className="icon-button notify"><Bell size={19}/><i/></button><button className="qr-button" onClick={onQr}><QrCode size={18}/> My pass</button></div>
  </header>;
}

function Modal({ open, onClose, children, className="" }) {
  if (!open) return null;
  return <div className="modal-wrap"><button className="modal-backdrop" onClick={onClose}/><div className={`modal ${className}`}><button className="modal-x" onClick={onClose}><X size={19}/></button>{children}</div></div>;
}

function QrPass({ open, onClose }) {
  return <Modal open={open} onClose={onClose} className="pass-modal">
    <div className="pass-head"><Brand/><Pill tone="lime">ACTIVE</Pill></div>
    <div className="pass-person"><Avatar name="Sam Lee" size="lg"/><div><small>FOUNDING GOLD</small><h2>Sam Lee</h2><p>Member since 2026 · ID 00482</p></div></div>
    <div className="fake-qr" aria-label="Mock QR code">{Array.from({length: 121}).map((_,i)=><i key={i} className={(i*7+i%4)%5 < 2 || [0,1,2,3,4,11,22,33,44,55,66,77,88,99,110,120].includes(i) ? "on":""}/>)}</div>
    <p className="scan-copy">Scan at the club entrance, courts, studios, and participating tenants.</p>
    <div className="pass-access"><ShieldCheck size={19}/><div><b>Access is ready</b><span>Valid today · 5:30 AM – 12:00 AM</span></div></div>
  </Modal>;
}

function HomeView({ setActive, toast }) {
  const [joined, setJoined] = useState([]);
  return <div className="view home-view">
    <section className="hero">
      <div className="hero-copy"><Pill tone="lime"><Sparkles size={13}/> CURATED FOR YOU</Pill><h2>Your whole club,<br/><em>one move away.</em></h2><p>Play, recover, eat, and meet your people. Everything is connected—and your membership makes it better.</p><div className="hero-buttons"><button className="primary" onClick={()=>setActive("book")}>Book something <ArrowRight size={17}/></button><button className="secondary" onClick={()=>setActive("play")}><Trophy size={17}/> Join open play</button></div></div>
      <div className="hero-art"><div className="court-lines"><span/><span/><span/></div><div className="ball one"/><div className="ball two"/><div className="hero-stat"><small>CLUB ENERGY</small><b>86%</b><span><i/> Lively now</span></div></div>
    </section>

    <section className="today-strip"><div><span className="live-dot"/><b>At the club now</b><span>92 members</span></div><div><Users size={17}/><b>12 open spots</b><span>across 4 sessions</span></div><div><Zap size={17}/><b>Off-peak boost</b><span>2× points until 5 PM</span></div><button onClick={()=>setActive("community")}>See what’s happening <ArrowRight size={16}/></button></section>

    <section className="section-block"><div className="section-heading"><div><span>EXPLORE THE CLUB</span><h3>What are you in the mood for?</h3></div><button onClick={()=>setActive("book")}>View all <ArrowRight size={16}/></button></div><div className="facility-grid">{facilities.map(({id,name,meta,icon:Icon,color})=><button key={id} className={`facility-card ${color}`} onClick={()=>setActive("book")}><div className="facility-icon"><Icon size={23}/></div><b>{name}</b><span>{meta}</span><ArrowRight className="arrow" size={18}/></button>)}</div></section>

    <section className="split-section"><div className="sessions-panel"><div className="section-heading"><div><span>TONIGHT AT THE CLUB</span><h3>Join the energy</h3></div><button onClick={()=>setActive("play")}>All sessions <ArrowRight size={16}/></button></div>{sessions.map(s=><div className="session-row" key={s.id}><div className="session-time"><b>{s.time}</b><span>{s.end}</span></div><i style={{background:s.color}}/><div className="session-info"><div><Pill tone="soft">{s.type}</Pill><h4>{s.title}</h4><span>{s.level} · Hosted by {s.host}</span></div><div className="session-join"><div className="facepile"><Avatar name="AL" size="xs"/><Avatar name="NK" size="xs"/><Avatar name="JR" size="xs"/></div><span>{s.spots} spots left</span><button className={joined.includes(s.id)?"joined":""} onClick={()=>{setJoined(j=>j.includes(s.id)?j.filter(x=>x!==s.id):[...j,s.id]);toast(joined.includes(s.id)?"You left the session":"You’re in! Session added to your schedule.")}}>{joined.includes(s.id)?<><Check size={15}/> Joined</>:"Join"}</button></div></div></div>)}</div>
      <div className="wallet-card"><div className="wallet-top"><div><span>CLUB WALLET</span><h3>RM 486.20</h3></div><WalletCards size={25}/></div><div className="points-orbit"><div><Crown size={20}/><b>8,420</b><span>Club points</span></div></div><div className="wallet-progress"><div><span>Gold status</span><b>1,580 pts to Platinum</b></div><i><em/></i></div><div className="wallet-actions"><button onClick={()=>toast("Top-up flow opened (mock)")}><Plus size={17}/> Top up</button><button onClick={()=>setActive("wallet")}><Gift size={17}/> Rewards</button></div><div className="wallet-perk"><Sparkles size={18}/><div><b>Double points today</b><span>Earn 2× at Nourish until 5 PM</span></div><ArrowRight size={17}/></div></div>
    </section>

    <section className="bundle"><div className="bundle-icon"><Activity size={25}/><Plus size={14}/><Waves size={25}/><Plus size={14}/><Utensils size={25}/></div><div><Pill tone="coral">MEMBER BUNDLE</Pill><h3>Match. Recover. Refuel.</h3><p>90 min padel, an ice bath slot, and RM30 at Nourish—all timed back-to-back.</p></div><div className="bundle-price"><span>from</span><b>RM 128</b><small>Save RM 34</small></div><button onClick={()=>{setActive("book");toast("Match + Recovery bundle selected")}}>Build my evening <ArrowRight size={17}/></button></section>
  </div>;
}

function BookingView({ toast }) {
  const [sport, setSport] = useState("Padel"); const [day,setDay]=useState(1); const [slot,setSlot]=useState(null); const [cart,setCart]=useState(false);
  const days = ["TODAY|22","THU|23","FRI|24","SAT|25","SUN|26"];
  const slots=["7:00 AM","8:30 AM","10:00 AM","3:00 PM","4:30 PM","6:00 PM","7:30 PM","9:00 PM"];
  return <div className="view"><div className="page-intro"><div><Pill tone="lime">BOOK THE CLUB</Pill><h2>Make time for what moves you.</h2><p>Live availability across every court, class, recovery space, and room.</p></div><div className="mini-benefit"><Crown size={18}/><span><b>Gold booking window</b> · You can book 14 days ahead</span></div></div>
    <div className="booking-layout"><section className="booking-main"><div className="sport-tabs">{["Padel","Pickleball","Wellness","Classes","Spaces"].map(x=><button className={sport===x?"active":""} onClick={()=>{setSport(x);setSlot(null)}} key={x}>{x}</button>)}</div><div className="date-row">{days.map((x,i)=>{const [a,b]=x.split("|");return <button key={x} className={day===i?"active":""} onClick={()=>setDay(i)}><span>{a}</span><b>{b}</b></button>})}</div><div className="availability-head"><div><h3>{sport} availability</h3><span>Clubhouse KL · 90 minute sessions</span></div><div className="legend"><i/><span>Available</span><i/><span>Popular</span></div></div><div className="court-list">{[1,2,3].map((court,ci)=><div className="court-line" key={court}><div><div className={`court-thumb c${ci+1}`}><Activity size={21}/></div><span><b>{sport} {sport.includes("ball")?"Court":"Court"} {court}</b><small>{ci===0?"Panoramic · Show court":ci===1?"Classic · Near lounge":"Classic · Quiet side"}</small></span></div><div className="slots">{slots.map((x,si)=><button key={x} disabled={(si+ci)%5===0} className={slot===`${court}-${x}`?"selected":si>4?"peak":""} onClick={()=>setSlot(`${court}-${x}`)}>{x}<small>{si>4?"RM 96":"RM 72"}</small></button>)}</div></div>)}</div></section>
      <aside className="booking-summary"><span>YOUR BOOKING</span>{slot?<><div className="summary-visual"><Activity size={28}/><Pill tone="lime">AVAILABLE</Pill></div><h3>{sport} Court {slot.split("-")[0]}</h3><p><CalendarDays size={16}/> {days[day].replace("|"," ")}, July 2026</p><p><Clock3 size={16}/> {slot.split("-")[1]} · 90 min</p><p><MapPin size={16}/> Clubhouse KL</p><div className="summary-row"><span>Court booking</span><b>RM {Number(slot.split("-")[1].split(":")[0])>=6?"96.00":"72.00"}</b></div><button className="add-ons" onClick={()=>setCart(!cart)}><Plus size={16}/> Add recovery or dining</button>{cart&&<div className="added"><Check size={15}/> Ice bath added · RM 28</div>}<div className="summary-total"><span>Total</span><b>RM {cart?"124.00":Number(slot.split("-")[1].split(":")[0])>=6?"96.00":"72.00"}</b></div><button className="primary wide" onClick={()=>toast("Booking confirmed! Your access pass is ready.")}>Confirm with wallet <ArrowRight size={17}/></button><small className="secure"><ShieldCheck size={14}/> Free cancellation up to 12 hours before</small></>:<div className="empty-summary"><CalendarDays size={29}/><b>Choose a time</b><span>Your booking details will appear here.</span></div>}</aside></div>
  </div>
}

function PlayView({ toast }) {
  const [round,setRound]=useState(4); const [running,setRunning]=useState(true); const players=["Maya + Jake","Sam + Aina","Faris + Dylan","Chloe + Ben"];
  return <div className="view"><div className="play-header"><div><div className="eyebrow-live"><i/> LIVE SESSION</div><h2>Wednesday King of the Court</h2><p>Padel · 16 players · 3 courts · Intermediate</p></div><div className="play-actions"><button className="secondary" onClick={()=>toast("TV board link copied")}>TV board <ArrowRight size={16}/></button><button className="primary" onClick={()=>{setRunning(!running);toast(running?"Session paused":"Session resumed")}}>{running?"Pause session":"Resume session"}</button></div></div><div className="game-stats"><div><span>ROUND</span><b>{round}<small>/ 8</small></b></div><div><span>TIME LEFT</span><b>08:42</b></div><div><span>ON COURT</span><b>12<small> players</small></b></div><div><span>NEXT UP</span><b>4<small> players</small></b></div></div>
    <section className="game-layout"><div><div className="court-board-title"><h3>Live courts</h3><span>Winners move up · Losers move down</span></div><div className="live-courts">{[1,2,3].map((c,i)=><div className="live-court" key={c}><div className="court-rank"><Crown size={17}/><span>COURT {c}</span><Pill tone={i===0?"lime":"soft"}>{i===0?"KING":"LIVE"}</Pill></div><div className="team"><div><Avatar name={players[i].split(" + ")[0]} size="sm"/><Avatar name={players[i].split(" + ")[1]} size="sm"/></div><b>{players[i]}</b><strong>{i===0?8:i===1?5:7}</strong></div><div className="versus">VS</div><div className="team"><div><Avatar name={players[i+1].split(" + ")[0]} size="sm"/><Avatar name={players[i+1].split(" + ")[1]} size="sm"/></div><b>{players[i+1]}</b><strong>{i===0?5:i===1?7:4}</strong></div><button onClick={()=>toast(`Score card opened for Court ${c}`)}>Update score</button></div>)}</div></div>
      <aside className="queue-panel"><div className="queue-title"><div><span>UP NEXT</span><h3>Player queue</h3></div><Pill tone="lime">AUTO-PAIRING</Pill></div>{["Nadia Wong","Arjun Patel","Sofia Tan","Haziq Noor"].map((p,i)=><div className="queue-person" key={p}><b>{i+1}</b><Avatar name={p} size="sm"/><span><strong>{p}</strong><small>Waiting {9-i*2} min · {3.8+i/10} rating</small></span>{i<2&&<em>NEXT</em>}</div>)}<div className="fairness"><Sparkles size={18}/><div><b>Smart rotation is on</b><span>Balancing wait time, skill, and partner variety.</span></div></div><button className="secondary wide" onClick={()=>toast("Late player added to the fair queue")}><Plus size={16}/> Check in a player</button></aside></section>
    <section className="leaderboard"><div className="section-heading"><div><span>LIVE STANDINGS</span><h3>The race for the crown</h3></div><button onClick={()=>setRound(r=>Math.min(8,r+1))}>Complete round {round} <ArrowRight size={16}/></button></div><div className="leader-grid">{[["1","Maya Lim","4","3","+16"],["2","Sam Lee","4","3","+11"],["3","Jake Ho","4","2","+8"],["4","Aina Yusuf","4","2","+5"]].map((r,i)=><div className="leader-row" key={r[1]}><b className={i===0?"crown-rank":""}>{i===0?<Crown size={17}/>:r[0]}</b><Avatar name={r[1]} size="sm"/><strong>{r[1]}</strong><span>{r[2]} played</span><span>{r[3]} wins</span><em>{r[4]} pts</em></div>)}</div></section>
  </div>
}

function CommunityView({ toast }) { const [follow,setFollow]=useState(false); return <div className="view"><div className="page-intro"><div><Pill tone="coral">YOUR PEOPLE</Pill><h2>The club feels better together.</h2><p>Discover groups, recurring meets, celebrations, and everything happening around you.</p></div><button className="primary" onClick={()=>toast("Create-a-meet flow opened (mock)")}><Plus size={17}/> Create a meet</button></div><div className="community-grid"><section className="feed"><div className="feed-card featured"><div className="feed-author"><Avatar name="Pickleball Social"/><div><b>Pickleball Social</b><span>18 minutes ago</span></div><MoreHorizontal size={18}/></div><div className="feed-image"><div className="feed-court-lines"/><Pill tone="lime">FRIDAY · 7 PM</Pill></div><h3>Friday Night Stack is back 🏓</h3><p>Fast games, fresh pairings, no awkward waiting. Check in from 6:45 PM and the smart queue does the rest.</p><div className="feed-meta"><span><Users size={16}/> 19 going</span><span><Star size={16}/> All levels</span><button onClick={()=>toast("You joined Friday Night Stack")}>Join meet</button></div></div><div className="feed-card kudos"><div className="feed-author"><Avatar name="Maya Lim"/><div><b>Maya Lim</b><span>gave kudos after King of the Court</span></div></div><div className="kudos-badge"><Trophy size={24}/><div><small>GREAT SPORTSMANSHIP</small><b>Sam kept every point fun—even at 10–10.</b></div></div><div className="reaction"><button>👏 12</button><button>💚 8</button><span>Keep it up, Sam!</span></div></div></section>
      <aside><div className="club-card"><div className="club-cover"><Activity size={30}/></div><div className="club-body"><Pill tone="soft">VIRTUAL CLUB</Pill><h3>Padel After Dark</h3><p>Competitive rallies, good music, and late dinners. Intermediate and up.</p><div className="facepile big"><Avatar name="MK" size="sm"/><Avatar name="DL" size="sm"/><Avatar name="AY" size="sm"/><span>+84</span></div><button className={follow?"secondary wide":"primary wide"} onClick={()=>{setFollow(!follow);toast(follow?"Left Padel After Dark":"Joined Padel After Dark")}}>{follow?<><Check size={16}/> Joined</>:"Join club"}</button></div></div><div className="trending"><div className="section-heading"><div><span>THIS WEEK</span><h3>Clubhouse chart</h3></div></div>{[["Most active","Arjun Patel","7 sessions"],["Social MVP","Nadia Wong","24 kudos"],["Recovery king","Ben Ong","5 ice baths"]].map((x,i)=><div className="trend-row" key={x[0]}><b>{i+1}</b><Avatar name={x[1]} size="sm"/><span><small>{x[0]}</small><strong>{x[1]}</strong></span><em>{x[2]}</em></div>)}</div></aside></div></div> }

function WalletView({ toast }) { const [redeemed,setRedeemed]=useState([]); const rewards=[["Free ice bath",1800,Waves],["RM 25 at Nourish",2200,Leaf],["Off-peak court hour",3500,Activity]]; return <div className="view"><div className="wallet-hero"><div><Pill tone="lime">ONE WALLET · EVERY TENANT</Pill><span>Available balance</span><h2>RM 486.20</h2><p>8,420 points · Gold member</p><div><button className="light-button" onClick={()=>toast("Top-up flow opened (mock)")}><Plus size={17}/> Add funds</button><button className="outline-light" onClick={()=>toast("Transaction history filtered")}>View activity</button></div></div><div className="wallet-graphic"><Crown size={34}/><b>GOLD</b><span>MEMBER 00482</span></div></div><div className="wallet-columns"><section><div className="section-heading"><div><span>REDEEM YOUR POINTS</span><h3>Rewards you’ll actually use</h3></div><span className="points-balance"><Star size={15}/> 8,420 pts</span></div><div className="reward-grid">{rewards.map(([name,pts,Icon],i)=><div className="reward-card" key={name}><div><Icon size={27}/></div><Pill tone={i===0?"cyan":i===1?"lime":"coral"}>{i===0?"RECOVERY":i===1?"DINING":"SPORT"}</Pill><h4>{name}</h4><span>{pts.toLocaleString()} points</span><button disabled={redeemed.includes(i)} onClick={()=>{setRedeemed(r=>[...r,i]);toast(`${name} added to your wallet`)}}>{redeemed.includes(i)?<><Check size={15}/> Redeemed</>:"Redeem"}</button></div>)}</div></section><aside className="transactions"><div className="section-heading"><div><span>RECENT ACTIVITY</span><h3>Wallet movement</h3></div></div>{[["Padel Court 2","Today, 7:00 PM","− RM 96.00",Activity],["Nourish","Yesterday, 8:14 PM","− RM 28.50",Leaf],["Off-peak boost","Yesterday","+ 144 pts",Zap],["Monthly top-up","20 July","+ RM 300.00",Plus]].map(([a,b,c,Icon])=><div className="transaction" key={a}><div><Icon size={18}/></div><span><b>{a}</b><small>{b}</small></span><strong className={c.startsWith("+")?"positive":""}>{c}</strong></div>)}</aside></div></div> }

function AccessView({ toast, onQr }) { const [guest,setGuest]=useState(false); return <div className="view"><div className="page-intro"><div><Pill tone="cyan">SMART ACCESS</Pill><h2>Your key to the whole club.</h2><p>One secure pass for the entrance, courts, studios, lounge, and guest visits.</p></div><button className="primary" onClick={onQr}><QrCode size={17}/> Open my pass</button></div><div className="access-layout"><section className="digital-key"><div className="key-glow"><QrCode size={60}/></div><div><span>ACCESS STATUS</span><h3><i/> Ready for entry</h3><p>Founding Gold · Valid until midnight</p></div><button onClick={onQr}>Show full-screen pass <ArrowRight size={16}/></button></section><section className="access-today"><div className="section-heading"><div><span>TODAY’S ACCESS</span><h3>Doors ready for you</h3></div></div>{[["Main entrance","All day","ready"],["Padel Court 2","6:50–8:40 PM","ready"],["Recovery zone","8:35–9:20 PM","soon"]].map(([a,b,c])=><div className="access-row" key={a}><div className={c}><KeyRound size={18}/></div><span><b>{a}</b><small>{b}</small></span><Pill tone={c==="ready"?"lime":"soft"}>{c.toUpperCase()}</Pill></div>)}</section><section className="guest-card"><div><Users size={23}/><Pill tone="coral">GUEST PASS</Pill></div><h3>Bring someone into your world.</h3><p>Create a time-limited QR pass tied to your booking. You have 8 passes remaining.</p><button className={guest?"secondary":"primary"} onClick={()=>{setGuest(!guest);toast(guest?"Guest pass cancelled":"Guest pass created and ready to share")}}>{guest?<><Check size={16}/> Pass created</>:<>Create guest pass <ArrowRight size={16}/></>}</button></section></div><section className="automation-strip"><div><Zap size={20}/><span><b>Your 7 PM padel booking is automated</b><small>Entrance access at 6:40 · Court unlocks at 6:50 · Lights on at 6:55</small></span></div><div><Camera size={20}/><span><b>Highlights enabled</b><small>Your court camera will capture shareable moments</small></span></div><div><Waves size={20}/><span><b>Ice bath pre-cooling</b><small>Target 8°C for your 8:40 PM recovery slot</small></span></div></section></div> }

function OpsView({ toast }) { const [role,setRole]=useState("Operator"); return <div className="view ops-view"><div className="ops-head"><div><Pill tone="soft">CLUBHOUSE CONTROL</Pill><h2>Good evening, Sam.</h2><p>Here’s how the ecosystem is moving today.</p></div><div className="role-switch"><span>Viewing as</span><select value={role} onChange={e=>setRole(e.target.value)}><option>Operator</option><option>Tenant</option><option>Corporate admin</option></select></div></div><div className="metric-grid">{[["Revenue today","RM 18,420","+12.4%",WalletCards],["Club utilisation","78%","+6.2%",Activity],["Members on-site","92","Lively",Users],["Tenant settlements","RM 12,860","Tonight",Store]].map(([a,b,c,Icon],i)=><div className="metric" key={a}><div><Icon size={20}/></div><span>{a}</span><b>{b}</b><em className={i<2?"up":""}>{c}</em></div>)}</div><div className="ops-grid"><section className="revenue-chart"><div className="section-heading"><div><span>ECOSYSTEM REVENUE</span><h3>Spend follows the member journey</h3></div><select><option>Last 7 days</option></select></div><div className="chart"><div className="ylabels"><span>30k</span><span>20k</span><span>10k</span><span>0</span></div>{[48,66,58,82,70,93,76].map((h,i)=><div className="bar-wrap" key={i}><div className="stack" style={{height:`${h}%`}}><i/><i/><i/></div><span>{["Thu","Fri","Sat","Sun","Mon","Tue","Wed"][i]}</span></div>)}</div><div className="chart-legend"><span><i/> Sport</span><span><i/> F&B</span><span><i/> Wellness</span></div></section><aside className="ai-card"><div className="ai-icon"><Sparkles size={21}/></div><Pill tone="lime">AI INSIGHT</Pill><h3>Turn a quiet hour into a full journey.</h3><p>Padel Court 3 is under-booked tomorrow from 3–5 PM. A “Play + Nourish” 2× points offer could lift utilisation by an estimated 18%.</p><button onClick={()=>toast("Campaign draft created for review")}>Create campaign draft <ArrowRight size={16}/></button></aside></div><div className="ops-lower"><section><div className="section-heading"><div><span>LIVE OPERATIONS</span><h3>Facility pulse</h3></div><button>View all</button></div>{[["Padel courts","3 / 3 active","healthy"],["Pickleball courts","4 / 6 active","healthy"],["Recovery zone","6 / 8 occupied","healthy"],["Court 2 camera","Connection unstable","warning"]].map(([a,b,c])=><div className="facility-status" key={a}><i className={c}/><b>{a}</b><span>{b}</span><button><MoreHorizontal size={17}/></button></div>)}</section><section><div className="section-heading"><div><span>TENANT PERFORMANCE</span><h3>Today’s ecosystem</h3></div><button>Settlement report</button></div>{[["Nourish","RM 4,280","184 orders"],["Main restaurant","RM 6,120","96 covers"],["Flow Studio","RM 2,040","88% full"],["Recovery Lab","RM 1,460","64 visits"]].map(([a,b,c],i)=><div className="tenant-row" key={a}><div className={`tenant-icon t${i}`}><Store size={17}/></div><b>{a}</b><span>{c}</span><strong>{b}</strong></div>)}</section></div></div> }

export default function App() {
  const [active,setActive]=useState("home"); const [mobileOpen,setMobileOpen]=useState(false); const [qr,setQr]=useState(false); const [toast,setToast]=useState("");
  const say=(message)=>{setToast(message);setTimeout(()=>setToast(""),3000)};
  const titles={home:"Good afternoon, Sam",book:"Book",play:"Games engine",community:"Community",wallet:"Wallet & rewards",access:"Smart access",club:"Club operations"};
  const content=useMemo(()=>({home:<HomeView setActive={setActive} toast={say}/>,book:<BookingView toast={say}/>,play:<PlayView toast={say}/>,community:<CommunityView toast={say}/>,wallet:<WalletView toast={say}/>,access:<AccessView toast={say} onQr={()=>setQr(true)}/>,club:<OpsView toast={say}/>} ),[active]);
  return <main><Sidebar active={active} setActive={setActive} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/><div className="app-shell"><Topbar title={titles[active]} setMobileOpen={setMobileOpen} onQr={()=>setQr(true)}/>{content[active]}</div><QrPass open={qr} onClose={()=>setQr(false)}/>{toast&&<div className="toast"><Check size={17}/>{toast}</div>}<div className="mobile-nav">{nav.slice(0,5).map(([id,label,Icon])=><button key={id} className={active===id?"active":""} onClick={()=>setActive(id)}><Icon size={19}/><span>{label}</span></button>)}</div></main>;
}
