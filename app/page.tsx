"use client";

import { useEffect, useMemo, useState } from "react";

type Page = "home" | "learn" | "game" | "teams" | "stats";
type StatGroup = "Batting" | "Pitching" | "Fielding" | "Statcast" | "Advanced";

const paths = [
  {title:"Baseball Basics",tag:"Fundamentals",desc:"Innings, outs, scoring, counts, bases, and the rules that make each play matter.",lessons:[
    ["Objective & scoring","Score more runs than the other team. A run scores after safely touching first, second, third, and home in order."],
    ["Innings & outs","A game normally has nine innings. The visitor bats in the top and the home team in the bottom; three outs switch the teams. Ties can continue into extras."],
    ["Pitcher vs batter","Four balls award a walk and three strikes make an out. A foul usually counts as a strike, but normally cannot become strike three."],
    ["Fair, foul & reaching","A fair ball stays in play. Hits, walks, hit-by-pitch, errors, and fielder’s choices can put a batter on base—but are scored differently."],
    ["Common outs","A strikeout, caught fly, force out, or tag out records an out. A force exists when a runner must advance; otherwise the runner must be tagged off base."],
    ["Runner movement","Runners advance on hits, forced walks, steals, and some outs. After a caught fly, a runner must tag up—retouch the original base—before advancing."],
  ]},
  {title:"Roles & Strategy",tag:"Positions",desc:"Every defensive position, offensive role, substitution, and common manager decision.",lessons:[
    ["Pitcher (1) & catcher (2)","The pitcher delivers the ball. The catcher receives pitches, helps plan sequences, blocks balls, and controls the running game."],
    ["The infield","First base (3), second base (4), third base (5), and shortstop (6) field ground balls, cover bases, and turn double plays."],
    ["The outfield","Left (7), center (8), and right field (9) track fly balls, cut off extra-base hits, and throw runners out."],
    ["Batting order & DH","Players normally bat in a fixed order. A designated hitter bats without playing a defensive position."],
    ["Bench roles","A pinch hitter bats for another player, a pinch runner replaces a runner, and a defensive replacement enters to field. Replaced players normally cannot return."],
    ["Pitching staff","A starter begins. Relievers enter from the bullpen; setup pitchers protect late leads, and closers often finish save situations."],
  ]},
  {title:"Teams & Business",tag:"League + Finance",desc:"MLB’s map, postseason, rosters, trades, contracts, payroll, and player movement.",lessons:[
    ["30-club map","MLB has 30 clubs split between the American and National Leagues. Each league has East, Central, and West divisions."],
    ["Season path","Clubs play the regular season, chase division titles or Wild Cards, then advance through the postseason toward the World Series."],
    ["Roster system","The active roster supplies game players; the 40-player roster also protects and supplies depth. Minor leagues develop future MLB players."],
    ["Contracts","Salary is yearly pay; total value covers all guaranteed years. Average annual value helps compare contracts of different lengths."],
    ["Player movement","Trades exchange player rights. Arbitration sets eligible salaries, free agency opens negotiations, and options may extend or end contracts."],
    ["Payroll","MLB has no traditional hard salary cap. Payroll, revenue sharing, and the Competitive Balance Tax influence how clubs build rosters."],
  ]},
  {title:"Statistics Lab",tag:"Analytics",desc:"Read batting, pitching, fielding, Statcast, and overall value like a broadcast analyst.",lessons:[
    ["Batting line","PA is not AB. AVG measures hits per at-bat; OBP adds key ways to reach; SLG values total bases; OPS combines OBP and SLG."],
    ["Pitching line","IP counts outs—6.1 means six innings plus one out. ERA estimates earned runs per nine; WHIP tracks walks and hits per inning."],
    ["Fielding line","Putouts, assists, and errors describe recorded plays. OAA and DRS estimate impact beyond routine chances."],
    ["Tracking data","Exit velocity, launch angle, barrels, hard-hit rate, pitch velocity, and spin describe how the ball moves—not automatically whether a play succeeds."],
    ["Adjusted hitting","OPS+ and wRC+ use 100 as league average and adjust for context. A 120 score is about 20% above average."],
    ["Total value","WAR estimates wins above a readily available replacement player. It is not a Statcast metric, and providers can disagree."],
  ]},
];

const quizzes = [
  [
    ["What ends a half-inning?",["Three outs","Four balls","Nine pitches"],0,"Three outs switch offense and defense."],
    ["A 3–2 count means…",["3 strikes, 2 balls","3 balls, 2 strikes","3 outs, 2 runs"],1,"Counts are spoken balls first, then strikes."],
    ["Which does not count as an at-bat?",["Single","Strikeout","Walk"],2,"A walk is a plate appearance but not an at-bat."],
    ["On a force play, a fielder can record the out by…",["Touching the required base with the ball","Always tagging the runner","Catching any foul"],0,"A forced runner can be retired at the required base."],
    ["After a caught fly, a runner must…",["Walk to first","Tag up before advancing","Leave immediately"],1,"The runner must retouch the original base before advancing."],
  ],
  [
    ["Which position is number 6?",["Shortstop","Catcher","Center field"],0,"Shortstop is position 6."],
    ["Who begins the game on the mound?",["Closer","Starting pitcher","Pinch runner"],1,"The starting pitcher begins; relievers may enter later."],
    ["What does the DH do?",["Bats without a defensive position","Calls every pitch","Only runs bases"],0,"A designated hitter fills a batting role."],
    ["A pinch runner replaces…",["An umpire","A runner","A manager"],1,"A pinch runner enters to run for another player."],
    ["Which group waits in the bullpen?",["Relief pitchers","Outfielders","Umpires"],0,"Relief pitchers prepare in the bullpen."],
  ],
  [
    ["How many MLB clubs are there?",["20","30","32"],1,"MLB has 30 clubs."],
    ["How many leagues?",["Two","Three","Six"],0,"The American and National Leagues each have 15 clubs."],
    ["Does MLB use a traditional hard salary cap?",["Yes","No","Only in playoffs"],1,"MLB instead uses mechanisms including the Competitive Balance Tax."],
    ["Free agency generally lets a player…",["Negotiate with clubs","Change the score","Skip the order"],0,"Eligible free agents can negotiate contracts with clubs."],
    ["Wild Card teams compete in…",["The postseason","Spring training only","The amateur draft"],0,"Wild Cards are routes into the postseason."],
  ],
  [
    ["Which is mainly a pitching stat?",["OPS","ERA","SLG"],1,"ERA is earned runs allowed per nine innings."],
    ["What does 6.1 IP mean?",["6.1 mathematical innings","Six innings and one out","Six innings and one run"],1,"The decimal records outs: .1 is one, .2 is two."],
    ["An OPS+ of 120 is approximately…",["20% above average","20% below average","A .120 OPS"],0,"OPS+ uses 100 as league average."],
    ["Which tracking metric measures ball speed off the bat?",["Exit velocity","WHIP","Fielding percentage"],0,"Exit velocity is measured immediately off the bat."],
    ["Why may two sites show different WAR?",["WAR is an estimate with provider methods","One must be fake","WAR only counts home games"],0,"WAR is provider-dependent, not an official fact."],
  ],
] as const;

type Stat = {a:string;n:string;f:string;d:string;m:string;e:string;w:string;c:string};
const stat = (a:string,n:string,f:string,d:string,m:string,e:string,w:string,c:string):Stat=>({a,n,f,d,m,e,w,c});
const stats:Record<StatGroup,Stat[]> = {
  Batting:[
    stat("AVG","Batting Average","H ÷ AB","Higher is generally better","How often an official at-bat becomes a hit.","2-for-4 = .500","A walk does not change AVG.","Ignores walks and extra-base value."),
    stat("OBP","On-Base Percentage","(H+BB+HBP) ÷ (AB+BB+HBP+SF)","Higher is better","How often a hitter reaches through the main counted events.","2 hits + 1 walk in 5 PA = .600","Walks help OBP without helping AVG.","Reaching on error usually does not count."),
    stat("SLG","Slugging Percentage","Total bases ÷ AB","Higher is better","Power by weighting 1B/2B/3B/HR as 1/2/3/4 bases.","Single + double in 4 AB = .750","Extra-base hits move it more.","It is bases per AB, not a true percentage."),
    stat("OPS","On-base Plus Slugging","OBP + SLG","Higher is better","Quick summary of reaching base and power.",".360 + .500 = .860","Common broadcast snapshot.","Adds two differently scaled stats."),
    stat("OPS+","Adjusted OPS","League/park-adjusted index","100 = average","Compares OPS after league and park context.","120 ≈ 20% above average","Compare across parks and seasons.","Not the same scale as raw OPS."),
    stat("wRC+","Weighted Runs Created Plus","Run-value model indexed to 100","100 = average","Estimates offensive runs with park and league context.","150 ≈ 50% above average","A fuller hitting-value view.","Coefficients vary by source and season."),
  ],
  Pitching:[
    stat("ERA","Earned Run Average","9 × ER ÷ IP","Lower is generally better","Earned runs allowed per nine innings.","2 ER in 6 IP = 3.00","Errors can make later runs unearned.","Defense, park, and scoring affect it."),
    stat("WHIP","Walks + Hits per IP","(BB+H) ÷ IP","Lower is better","Walks and hits allowed per inning.","4 H + 2 BB in 6 IP = 1.00","A clean inning adds no baserunners.","Usually excludes HBP and errors."),
    stat("K/BB","Strikeout-to-Walk Ratio","K ÷ BB","Higher is better","Strikeouts recorded for every walk.","8 K and 2 BB = 4.0","Shows dominance and control.","Not the same as K/9, BB/9, K%, or BB%."),
    stat("FIP","Fielding Independent Pitching","(13HR+3(BB+HBP)−2K)÷IP + constant","Lower is better","ERA-scaled estimate focused on pitcher-controlled events.","Compare with ERA","A large ERA–FIP gap starts a discussion.","Leaves out most balls-in-play results."),
    stat("SV / HLD","Save / Hold","Rule-based relief decisions","Opportunity dependent","A save finishes a qualifying win; a hold preserves a save situation before the finish.","Protecting a one-run late lead","Describes closer and setup work.","Holds are not official and can vary by source."),
  ],
  Fielding:[
    stat("E","Error","Official scorer judgment","Fewer is generally better","A misplay on a ball judged playable with ordinary effort.","Routine grounder mishandled","Not every missed dive is an error.","Does not measure defensive range."),
    stat("FPCT","Fielding Percentage","(PO+A) ÷ (PO+A+E)","Higher is generally better","Share of recorded chances handled without error.","99 clean plays of 100 = .990","Traditional fielding line.","Cannot show difficult balls reached."),
    stat("OAA","Outs Above Average","Actual outs − expected outs","Positive is above average","Statcast estimate of defensive outs added by play difficulty.","+8 OAA","Compare similar positions and samples.","It is an estimate, not an official count."),
    stat("DRS","Defensive Runs Saved","Provider run-value model","Positive is above average","Estimated runs saved relative to an average defender.","+10 DRS","Captures more than errors.","Methodology differs by provider."),
  ],
  Statcast:[
    stat("EV","Exit Velocity","Ball speed off bat (mph)","Higher = harder contact","How fast the ball leaves the bat.","103 mph line drive","Shown after hard contact.","Angle and location still matter."),
    stat("LA","Launch Angle","Vertical angle in degrees","Context matters","Whether a ball travels downward, level, or upward.","−8° grounder; 22° airborne","Pair with exit velocity.","No one perfect angle fits every swing."),
    stat("BRL","Barrel","Qualifying EV + LA","More is better for hitters","Contact combination linked to excellent expected outcomes.","Starts at 98 mph in a qualifying angle band","Often labels a dangerous drive.","More specific than simply hard-hit."),
    stat("HH%","Hard-Hit Rate","BBE at 95+ mph ÷ all BBE","Higher is generally better","Share of batted-ball events hit at least 95 mph.","20 of 50 BBE = 40%","Quality of contact beyond results.","Denominator is BBE, not PA."),
    stat("SPIN","Spin Rate","Pitch rotation (rpm)","Context matters","How quickly a pitch rotates.","2,350 rpm fastball","Use with movement, axis, velocity, and pitch type.","More spin is not automatically better."),
  ],
  Advanced:[
    stat("WAR","Wins Above Replacement","Provider model of total value","Higher estimates more value","Estimated wins above a readily available replacement player.","5 WAR suggests an excellent season","Combines time with offense/defense/baserunning or pitching.","FanGraphs and Baseball-Reference may disagree."),
    stat("PA ≠ AB","Plate Appearance vs At-Bat","PA includes more outcomes","Know the denominator","Walks, HBP, and some sacrifices are PA but not AB.","4 AB + 1 walk = 5 PA","Explains why AVG and OBP move differently.","Do not treat the terms as interchangeable."),
    stat("IP","Innings Pitched","Whole innings + outs",".1 and .2 count outs","The decimal notation records partial innings.","6.1 = 6 innings + 1 out","Read pitching lines correctly.","It is never 6.1 mathematical innings."),
  ],
};

const teams = [[110,"Baltimore Orioles","AL East"],[111,"Boston Red Sox","AL East"],[147,"New York Yankees","AL East"],[139,"Tampa Bay Rays","AL East"],[141,"Toronto Blue Jays","AL East"],[145,"Chicago White Sox","AL Central"],[114,"Cleveland Guardians","AL Central"],[116,"Detroit Tigers","AL Central"],[118,"Kansas City Royals","AL Central"],[142,"Minnesota Twins","AL Central"],[117,"Houston Astros","AL West"],[108,"Los Angeles Angels","AL West"],[133,"Athletics","AL West"],[136,"Seattle Mariners","AL West"],[140,"Texas Rangers","AL West"],[144,"Atlanta Braves","NL East"],[146,"Miami Marlins","NL East"],[121,"New York Mets","NL East"],[143,"Philadelphia Phillies","NL East"],[120,"Washington Nationals","NL East"],[112,"Chicago Cubs","NL Central"],[113,"Cincinnati Reds","NL Central"],[158,"Milwaukee Brewers","NL Central"],[134,"Pittsburgh Pirates","NL Central"],[138,"St. Louis Cardinals","NL Central"],[109,"Arizona Diamondbacks","NL West"],[115,"Colorado Rockies","NL West"],[119,"Los Angeles Dodgers","NL West"],[135,"San Diego Padres","NL West"],[137,"San Francisco Giants","NL West"]] as const;

const positions = [["8","Center field","Covers the most outfield ground and backs up both corner outfielders."],["7","Left field","Tracks fly balls and protects the left-field line."],["9","Right field","Tracks fly balls and often makes long throws to third base."],["6","Shortstop","Fields the left side, covers second, and starts many double plays."],["4","Second base","Fields the right side and turns double plays near second."],["5","Third base","Handles hard grounders and bunts near the third-base line."],["3","First base","Receives throws for force outs and fields the right side."],["1","Pitcher","Throws pitches and fields the middle of the diamond."],["2","Catcher","Receives pitches, blocks balls, and directs the defense."]] as const;
const playEvents = {
  Walk:["PA and BB rise; AB and H do not.","BB allowed rises and WHIP may rise.","Batter takes first; forced runners advance."],
  Single:["PA, AB, H, and total bases rise.","A hit allowed is added and WHIP may rise.","Batter reaches first; runners may advance."],
  Strikeout:["PA, AB, and K rise; no hit.","Pitcher records a strikeout and an out.","One out is added in the usual case."],
  Error:["Usually an AB but no hit; OBP usually does not rise.","A runner reaches; later runs may be unearned.","Scorer judged a playable ball was misplayed."],
  "Sacrifice fly":["PA and often RBI rise, but AB does not.","Pitcher records an out; a run may be earned.","Runner tags after a catch and scores."],
  "Stolen base":["No batting-stat change for the hitter.","No hit or walk is charged for the steal itself.","A runner advances without a hit, walk, force, or error."],
} as const;

const gameFlow = [
  {n:"01",title:"Take your turn hitting",text:"One team bats while the other team fields. The batter tries to reach base safely; the defense tries to record an out."},
  {n:"02",title:"Reach and advance",text:"A hit, walk, hit-by-pitch, or defensive mistake can put a batter on base. Runners then try to move from first to second to third."},
  {n:"03",title:"Cross home to score",text:"A run counts when a runner safely touches first, second, third, and then home plate in that order."},
  {n:"04",title:"Three outs switch sides",text:"After the defense records three outs, the teams swap jobs. When both teams have batted, one full inning is complete."},
  {n:"05",title:"Win after nine innings",text:"A regulation game normally lasts nine innings. The team with more runs after the final inning wins; a tie can continue into extra innings."},
] as const;

function Diamond({onPick,picked}:{onPick:(i:number)=>void;picked:number}){return <div className="diamond" aria-label="Interactive defensive position map"><img src="/baseball-field.png" alt="Overhead view of a baseball field from home plate to center field"/>{positions.map((p,i)=><button className={`p p${i} ${picked===i?"active":""}`} key={p[0]} onClick={()=>onPick(i)} aria-pressed={picked===i} aria-label={`Position ${p[0]}, ${p[1]}`}><b>{p[0]}</b><span>{p[1]}</span></button>)}</div>}

export default function Home(){
  const [page,setPage]=useState<Page>("home"),[done,setDone]=useState<number[]>([]),[track,setTrack]=useState(0),[quiz,setQuiz]=useState<number|null>(null),[answers,setAnswers]=useState<Record<number,number>>({}),[message,setMessage]=useState("");
  const [group,setGroup]=useState<StatGroup>("Batting"),[filter,setFilter]=useState("All"),[event,setEvent]=useState<keyof typeof playEvents>("Walk"),[picked,setPicked]=useState(0),[flow,setFlow]=useState(0),[eventMessage,setEventMessage]=useState("Choose a play, then apply it to the scoreboard.");
  const [game,setGame]=useState({balls:2,strikes:1,outs:1,inning:5,half:"Top" as "Top"|"Bottom",away:3,home:2}),[bases,setBases]=useState([true,false,true]);
  useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem("baseball-academy-progress")||"[]");setTimeout(()=>setDone(saved),0)}catch{}},[]);
  useEffect(()=>localStorage.setItem("baseball-academy-progress",JSON.stringify(done)),[done]);
  const unlocked=(i:number)=>i===0||done.includes(i-1), progress=done.length*25;
  const go=(p:Page)=>{setPage(p);window.scrollTo({top:0,behavior:"smooth"})};
  const filtered=useMemo(()=>teams.filter(t=>filter==="All"||t[2]===filter||t[2].startsWith(filter)),[filter]);
  const switchHalf=()=>{setGame(g=>({...g,half:g.half==="Top"?"Bottom":"Top",inning:g.half==="Bottom"?g.inning+1:g.inning,balls:0,strikes:0,outs:0}));setBases([false,false,false])};
  const addOut=()=>{if(game.outs===2)switchHalf();else setGame(g=>({...g,outs:g.outs+1,balls:0,strikes:0}))};
  const addStrike=()=>{if(game.strikes===2)addOut();else setGame(g=>({...g,strikes:g.strikes+1}))};
  const addBall=()=>{if(game.balls<3){setGame(g=>({...g,balls:g.balls+1}));return}const run=bases[0]&&bases[1]&&bases[2];setBases(b=>[true,b[1]||b[0],b[2]||(b[1]&&b[0])]);setGame(g=>({...g,balls:0,strikes:0,away:g.away+(run&&g.half==="Top"?1:0),home:g.home+(run&&g.half==="Bottom"?1:0)}))};
  const scoreRuns=(runs:number)=>setGame(g=>({...g,away:g.away+(g.half==="Top"?runs:0),home:g.home+(g.half==="Bottom"?runs:0),balls:0,strikes:0}));
  const applyEvent=()=>{
    if(event==="Strikeout"){addOut();setEventMessage("Strike three: one out is recorded and the count resets.");return}
    if(event==="Walk"){const run=bases.every(Boolean);setBases([true,bases[1]||bases[0],bases[2]||(bases[1]&&bases[0])]);scoreRuns(run?1:0);setEventMessage(run?"Ball four with the bases loaded forces in one run.":"Ball four sends the batter to first; forced runners move up.");return}
    if(event==="Single"||event==="Error"){const run=bases[2]?1:0;setBases([true,bases[0],bases[1]]);scoreRuns(run);setEventMessage(`${event}: the batter reaches first and each runner advances one base${run?", scoring one run":""}.`);return}
    if(event==="Sacrifice fly"){if(game.outs<2&&bases[2]){setBases([bases[0],bases[1],false]);scoreRuns(1);setEventMessage("The catch records an out, then the runner tags from third and scores.")}else setEventMessage(game.outs===2?"With two outs, the catch ends the half-inning before a run can score.":"No runner is on third to tag and score.");addOut();return}
    if(bases[1]&&!bases[2]){setBases([bases[0],false,true]);setEventMessage("The runner steals third. The hitter’s batting line does not change.")}else if(bases[0]&&!bases[1]){setBases([false,true,bases[2]]);setEventMessage("The runner steals second. The hitter’s batting line does not change.")}else setEventMessage("There is no open next base for this simplified steal example. Change the runners and try again.")
  };
  const resetGame=()=>{setGame({balls:2,strikes:1,outs:1,inning:5,half:"Top",away:3,home:2});setBases([true,false,true]);setEventMessage("Situation reset. Choose another play to see what changes.")};
  const openPath=(i:number)=>{if(unlocked(i)){setTrack(i);go("learn")}};
  const submit=()=>{if(quiz===null)return;if(Object.keys(answers).length<5){setMessage("Answer all five questions first.");return}const score=quizzes[quiz].filter((q,i)=>answers[i]===q[2]).length;if(score>=4){setDone(d=>[...new Set([...d,quiz])]);setMessage(score+"/5 — Mastered! "+(quiz<3?"The next path is unlocked.":"You completed the full academy path."))}else setMessage(score+"/5 — Review the explanations and retry. There is no penalty.")};

  return <main>
    <header><button className="brand" onClick={()=>go("home")}><i>BASEBALL</i> ACADEMY</button><nav>{(["home","learn","game","teams","stats"] as Page[]).map(p=><button className={page===p?"active":""} onClick={()=>go(p)} key={p}>{p==="game"?"Game Companion":p}</button>)}</nav><span className="meter"><b>{progress}%</b> trained</span></header>

    {page==="home"&&<>
      <section className="hero"><div className="heroText"><span className="kicker">● Rookie-to-analyst learning path</span><div className="road"><b>{done.length}</b> of 4 complete<i><em style={{width:progress+"%"}}/></i></div><h1>LEARN THE GAME.<strong>READ EVERY PLAY.</strong></h1><p>Master baseball fundamentals, strategy, teams, finances, and the numbers you hear during an actual game.</p><div className="actions"><button className="cta" onClick={()=>openPath(Math.min(done.length,3))}>{done.length?"Continue your path":"Start Rookie Camp"} →</button><button onClick={()=>go("game")}>Decode a game</button></div></div><div className="heroArt"><img src="/hero-batter.png" alt="Anonymous batter preparing to hit under stadium lights"/><div className="metric m1">EXIT VELO <b>94.7</b> MPH</div><div className="metric m2">LAUNCH ANGLE <b>23.4°</b> LINE DRIVE</div><div className="metric m3">COUNT <b>2–1</b> 1 OUT</div></div></section>
      <section className="objective"><div className="objectiveIntro"><span className="kicker">Baseball in 60 seconds</span><h2>WHAT IS THE POINT OF THE GAME?</h2><p><strong>Score more runs than the other team.</strong> Your team scores by getting a runner all the way around the bases and back to home plate. When your team is fielding, you try to stop that by making three outs.</p><div className="runPath" aria-label="A run travels from home to first, second, third, and back home"><span className="home">HOME<small>start</small></span><i>→</i><span>1ST</span><i>→</i><span>2ND</span><i>→</i><span>3RD</span><i>→</i><span className="score">HOME<small>+1 run</small></span></div></div><div className="flowCard"><nav aria-label="How baseball works">{gameFlow.map((s,i)=><button key={s.n} className={flow===i?"active":""} aria-pressed={flow===i} onClick={()=>setFlow(i)}><b>{s.n}</b><span>{s.title}</span></button>)}</nav><article><span className="kicker">Step {flow+1} of {gameFlow.length}</span><h3>{gameFlow[flow].title}</h3><p>{gameFlow[flow].text}</p><div className="flowActions"><button onClick={()=>setFlow(Math.max(0,flow-1))} disabled={flow===0}>← Back</button><button className="cta" onClick={()=>setFlow(Math.min(gameFlow.length-1,flow+1))} disabled={flow===gameFlow.length-1}>Next step →</button></div></article></div></section>
      <section className="paths"><h2>YOUR LEARNING PATH</h2><div>{paths.map((p,i)=><button key={p.title} onClick={()=>openPath(i)} className={`${done.includes(i)?"done":""} ${!unlocked(i)?"locked":""}`}><span>0{i+1}</span><i>{done.includes(i)?"✓":unlocked(i)?"→":"🔒"}</i><small>{p.tag}</small><h3>{p.title}</h3><p>{p.desc}</p><em>{!unlocked(i)?`Complete ${paths[i-1].title} to unlock`:done.includes(i)?"Mastered":"Ready to learn"}</em></button>)}</div></section>
      <section className="numbers"><div><b>9</b> defensive positions</div><div><b>30</b> MLB clubs</div><div><b>23+</b> stats decoded</div><div><b>5</b> distinct stats labs</div></section>
    </>}

    {page==="learn"&&<section className="shell"><div className="heading"><div><span className="kicker">Structured academy</span><h1>LEARN THE WHOLE GAME</h1><p>Complete each path with 80% mastery. Retry anytime—there are no timers or penalties.</p></div><b className="big">{progress}%<small>overall mastery</small></b></div><div className="learn"><aside>{paths.map((p,i)=><button disabled={!unlocked(i)} className={track===i?"active":""} onClick={()=>setTrack(i)} key={p.title}><b>0{i+1}</b><span>{p.title}<small>{done.includes(i)?"Mastered":unlocked(i)?"Available":`Complete path ${i}`}</small></span></button>)}</aside><article className="lesson"><span className="tag">{paths[track].tag}</span><h2>{paths[track].title}</h2><p>{paths[track].desc}</p><div className="lessonGrid">{paths[track].lessons.map((l,i)=><div key={l[0]}><span>0{i+1}</span><h3>{l[0]}</h3><p>{l[1]}</p><small>REAL GAME USE</small><b>{i%2?"Translate a call or box-score line.":"Watch for this during the next inning."}</b></div>)}</div><div className="master"><div><b>Ready for the check?</b><small>5 questions · 4 correct needed · unlimited retries</small></div><button className="cta" onClick={()=>{setQuiz(track);setAnswers({});setMessage("")}}>Take mastery quiz →</button></div></article></div></section>}

    {page==="game"&&<section className="shell"><div className="heading"><div><span className="kicker">Always unlocked</span><h1>GAME COMPANION</h1><p>Keep this beside a real game. Change the situation or pick an event to understand the broadcast and stat effects.</p></div></div><div className="companion">
      <article className="score"><div className="scoreTop"><b>{game.half} {game.inning}</b><span>R&nbsp;&nbsp;H&nbsp;&nbsp;E</span></div><div><b>AWAY</b><strong>{game.away}</strong><span>7&nbsp;&nbsp;0</span></div><div><b>HOME</b><strong>{game.home}</strong><span>6&nbsp;&nbsp;1</span></div><section><label>COUNT<b>{game.balls}–{game.strikes}</b></label><label>OUTS<b>{game.outs}</b></label><div className="miniBases">{bases.map((on,i)=><button key={i} className={on?"on":""} onClick={()=>setBases(b=>b.map((v,j)=>j===i?!v:v))} aria-label={`${["First","Second","Third"][i]} base ${on?"occupied":"empty"}`}/>)}</div></section><nav><button onClick={addBall}>+ Ball</button><button onClick={addStrike}>+ Strike</button><button onClick={addOut}>+ Out</button><button onClick={switchHalf}>End half</button></nav><p className="read"><b>READ IT:</b> The {game.half==="Top"?"visiting":"home"} team bats in inning {game.inning}. It is {game.balls} ball{game.balls===1?"":"s"}, {game.strikes} strike{game.strikes===1?"":"s"}, and {game.outs} out{game.outs===1?"":"s"}. {bases.filter(Boolean).length?`${bases.filter(Boolean).length} base${bases.filter(Boolean).length>1?"s are":" is"} occupied.`:"Bases empty."}</p></article>
      <article><span className="kicker">What just happened?</span><h2>PLAY DECODER</h2><div className="pills">{Object.keys(playEvents).map(e=><button className={event===e?"active":""} onClick={()=>{setEvent(e as keyof typeof playEvents);setEventMessage(`Ready to apply: ${e}.`)}} key={e}>{e}</button>)}</div><div className="perspective"><div><small>AT THE PLATE</small>{playEvents[event][0]}</div><div><small>ON THE MOUND</small>{playEvents[event][1]}</div><div><small>IN THE GAME</small>{playEvents[event][2]}</div></div><div className="applyPlay"><button className="cta" onClick={applyEvent}>Apply {event} to scoreboard →</button><button onClick={resetGame}>Reset</button></div><p className="eventMessage" aria-live="polite">{eventMessage}</p></article>
      <article className="fieldCard"><span className="kicker">Tap a player marker</span><h2>WHO STANDS WHERE?</h2><p className="fieldLead">Explore all nine defensive positions on a real field view. The number is the position’s official scorekeeping number.</p><Diamond onPick={setPicked} picked={picked}/><div className="positionInfo"><b>{positions[picked][0]} · {positions[picked][1]}</b><p>{positions[picked][2]}</p><small>Tap another marker to compare roles.</small></div></article>
      <article><span className="kicker">Box-score decoder</span><h2>COMMON ABBREVIATIONS</h2><div className="abbr">{[["PA","Plate appearances"],["AB","At-bats"],["R","Runs"],["H","Hits"],["HR","Home runs"],["RBI","Runs batted in"],["BB","Walks"],["HBP","Hit by pitch"],["K","Strikeouts"],["SB/CS","Steals/caught"],["IP","Innings pitched"],["BF","Batters faced"],["ER","Earned runs"],["W/L","Pitcher decision"],["SV","Save"]].map(x=><div key={x[0]}><b>{x[0]}</b>{x[1]}</div>)}</div><p className="warning"><b>Important:</b> 6.1 IP means six innings plus one out—not 6.1 mathematical innings.</p></article>
    </div></section>}

    {page==="teams"&&<section className="shell"><div className="heading"><div><span className="kicker">30 clubs · 6 divisions</span><h1>TEAM EXPLORER</h1><p>Learn MLB’s map. Memorizing every club is never required to keep learning.</p></div></div><div className="filters">{["All","AL","NL","AL East","AL Central","AL West","NL East","NL Central","NL West"].map(f=><button className={filter===f?"active":""} onClick={()=>setFilter(f)} key={f}>{f}</button>)}</div><div className="teamGrid">{filtered.map(t=><article key={t[0]}><div className="logo"><span>{t[1].split(" ").map(w=>w[0]).join("").slice(-3)}</span><img src={`https://www.mlbstatic.com/team-logos/${t[0]}.svg`} alt={`${t[1]} official team logo`} loading="lazy" onError={e=>e.currentTarget.style.display="none"}/></div><div><small>{t[2]}</small><h2>{t[1]}</h2><p>{t[2].startsWith("AL")?"American":"National"} League · {t[2].split(" ")[1]}</p></div></article>)}</div><div className="league"><div><b>AL + NL</b><p>Two 15-club leagues.</p></div><div><b>EAST · CENTRAL · WEST</b><p>Three five-team divisions per league.</p></div><div><b>OCTOBER</b><p>Division winners and Wild Cards enter the postseason.</p></div></div></section>}

    {page==="stats"&&<section className="shell"><div className="heading"><div><span className="kicker">Broadcast-to-box-score lab</span><h1>STATS, SEPARATED</h1><p>Batting and pitching answer different questions. Every card connects a formula to a real game and warns what the number cannot tell you.</p></div>{!unlocked(3)&&<span className="notice">Lessons unlock later; glossary stays open</span>}</div><div className="statTabs">{(Object.keys(stats) as StatGroup[]).map(g=><button className={group===g?"active":""} onClick={()=>setGroup(g)} key={g}><b>{g==="Batting"?"↗":g==="Pitching"?"↘":g==="Fielding"?"◇":g==="Statcast"?"◎":"Σ"}</b>{g}<small>{stats[g].length} metrics</small></button>)}</div><div className="statGrid">{stats[group].map(s=><article key={s.a}><header><b>{s.a}</b><div><h2>{s.n}</h2><span>{s.d}</span></div></header><p>{s.m}</p><code><small>CALCULATION</small>{s.f}</code><section><div><small>EXAMPLE</small>{s.e}</div><div><small>WATCH FOR IT</small>{s.w}</div><div><small>DON’T MISREAD IT</small>{s.c}</div></section></article>)}</div><div className="example"><div><span className="kicker">One line, four answers</span><h2>2-FOR-4: SINGLE + DOUBLE + WALK</h2><p>The walk is a PA but not an AB. Total bases are 3.</p></div>{[["AVG",".500"],["OBP",".600"],["SLG",".750"],["OPS","1.350"]].map(x=><div key={x[0]}><small>{x[0]}</small><b>{x[1]}</b></div>)}</div></section>}

    {quiz!==null&&<div className="backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setQuiz(null)}}><section className="quiz" role="dialog" aria-modal="true" aria-labelledby="quizTitle"><button className="close" onClick={()=>setQuiz(null)}>×</button><span className="kicker">Mastery check</span><h2 id="quizTitle">{paths[quiz].title}</h2><p>Score 4 of 5 (80%) to unlock the next path.</p>{quizzes[quiz].map((q,i)=><fieldset key={q[0]}><legend>{i+1}. {q[0]}</legend>{q[1].map((a,j)=><label className={answers[i]===j?"selected":""} key={a}><input type="radio" name={`q${i}`} checked={answers[i]===j} onChange={()=>setAnswers(x=>({...x,[i]:j}))}/>{a}</label>)}{answers[i]!==undefined&&<p className={answers[i]===q[2]?"correct":"review"}>{answers[i]===q[2]?"Correct — ":"Review — "}{q[3]}</p>}</fieldset>)}<button className="cta full" onClick={submit}>Submit quiz →</button>{message&&<div className="feedback" aria-live="polite">{message}</div>}</section></div>}

    <footer><div><b>BASEBALL ACADEMY</b> Learn the game. Read every play.</div><div>Built with Next.js · React · TypeScript · responsive CSS <a href="https://www.mlb.com/glossary" target="_blank" rel="noreferrer">Official MLB glossary ↗</a> <a href="https://www.mlb.com/team" target="_blank" rel="noreferrer">Team directory ↗</a></div></footer>
    <nav className="mobile">{(["home","learn","game","teams","stats"] as Page[]).map(p=><button className={page===p?"active":""} onClick={()=>go(p)} key={p}><b>{p==="home"?"⌂":p==="learn"?"▤":p==="game"?"◉":p==="teams"?"◆":"▥"}</b>{p}</button>)}</nav>
  </main>
}
