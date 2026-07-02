import { useState } from "react";

const accent = "#F97316";
const green = "#22C55E";
const red = "#EF4444";
const blue = "#3B82F6";
const yellow = "#EAB308";
const purple = "#A855F7";

const Section = ({ title, icon, color = accent, children, id }) => {
  const [open, setOpen] = useState(true);
  return (
    <div id={id} style={{ marginBottom: 32, borderRadius: 16, overflow: "hidden", border: `1px solid #1e1e1e`, background: "#111" }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: "100%", display: "flex", alignItems: "center", gap: 12,
          background: `linear-gradient(90deg, #1a1a1a, #141414)`,
          border: "none", padding: "18px 24px", cursor: "pointer",
          borderLeft: `4px solid ${color}`, textAlign: "left"
        }}
      >
        <span style={{ fontSize: 22 }}>{icon}</span>
        <span style={{ color: "#fff", fontFamily: "'Bebas Neue', cursive", fontSize: 20, letterSpacing: 1.5, flex: 1 }}>{title}</span>
        <span style={{ color: color, fontSize: 18, fontWeight: 700 }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && <div style={{ padding: "20px 24px", color: "#ccc", fontFamily: "'Inter', sans-serif", fontSize: 14.5, lineHeight: 1.75 }}>{children}</div>}
    </div>
  );
};

const Macro = ({ label, value, unit, color, pct }) => (
  <div style={{ flex: 1, background: "#1a1a1a", borderRadius: 12, padding: "16px 20px", textAlign: "center", border: `1px solid #2a2a2a` }}>
    <div style={{ color, fontSize: 28, fontFamily: "'Bebas Neue', cursive", letterSpacing: 1 }}>{value}{unit}</div>
    <div style={{ color: "#888", fontSize: 12, marginTop: 4 }}>{label}</div>
    <div style={{ marginTop: 8, background: "#2a2a2a", borderRadius: 99, height: 6 }}>
      <div style={{ width: `${pct}%`, background: color, height: 6, borderRadius: 99, transition: "width 1s" }} />
    </div>
    <div style={{ color: "#555", fontSize: 11, marginTop: 4 }}>{pct}% of calories</div>
  </div>
);

const MealCard = ({ time, name, icon, foods, calories, protein, note, color = "#1e1e1e" }) => (
  <div style={{ background: "#161616", border: `1px solid #222`, borderRadius: 12, padding: "16px 20px", marginBottom: 14, borderLeft: `3px solid ${accent}` }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
      <div>
        <div style={{ color: "#888", fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5 }}>{time}</div>
        <div style={{ color: "#fff", fontFamily: "'Bebas Neue', cursive", fontSize: 19, letterSpacing: 1 }}>{icon} {name}</div>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <span style={{ background: "#1e1e1e", color: accent, borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 700 }}>~{calories} kcal</span>
        <span style={{ background: "#1e1e1e", color: green, borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 700 }}>~{protein}g protein</span>
      </div>
    </div>
    <ul style={{ margin: "12px 0 0 0", paddingLeft: 18 }}>
      {foods.map((f, i) => <li key={i} style={{ color: "#bbb", fontSize: 13.5, marginBottom: 4 }}>{f}</li>)}
    </ul>
    {note && <div style={{ marginTop: 10, background: "#1a1a1a", borderRadius: 8, padding: "8px 12px", color: "#888", fontSize: 12, borderLeft: `2px solid ${yellow}` }}>💡 {note}</div>}
  </div>
);

const Chip = ({ text, color }) => (
  <span style={{ display: "inline-block", background: `${color}22`, color, borderRadius: 99, padding: "4px 12px", fontSize: 12, fontWeight: 600, margin: "3px 4px 3px 0", border: `1px solid ${color}44` }}>{text}</span>
);

const WorkoutDay = ({ day, type, exercises, color }) => (
  <div style={{ background: "#161616", borderRadius: 12, padding: "16px 20px", marginBottom: 12, borderTop: `3px solid ${color}` }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
      <span style={{ color: "#fff", fontFamily: "'Bebas Neue', cursive", fontSize: 18, letterSpacing: 1 }}>{day}</span>
      <Chip text={type} color={color} />
    </div>
    <ul style={{ margin: 0, paddingLeft: 18 }}>
      {exercises.map((e, i) => <li key={i} style={{ color: "#bbb", fontSize: 13, marginBottom: 5 }}>{e}</li>)}
    </ul>
  </div>
);

export default function FitnessPlan() {
  const [activeTab, setActiveTab] = useState("diet");
  const tabs = [
    { id: "diet", label: "🥗 Diet Plan" },
    { id: "workout", label: "💪 Workout" },
    { id: "lifestyle", label: "🌙 Lifestyle" },
    { id: "mindset", label: "🧠 Mindset" },
  ];

  return (
    <div style={{
      minHeight: "100vh", background: "#0a0a0a",
      fontFamily: "'Inter', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, #0f0f0f 0%, #1a0a00 50%, #0f0f0f 100%)`,
        borderBottom: `1px solid #1e1e1e`, padding: "48px 24px 36px", textAlign: "center",
        position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: `radial-gradient(ellipse at 50% 0%, ${accent}15 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ display: "inline-block", background: `${accent}22`, color: accent, borderRadius: 99, padding: "6px 18px", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16, border: `1px solid ${accent}44` }}>
          🔬 Science-Based Personalized Plan
        </div>
        <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(36px, 8vw, 64px)", color: "#fff", margin: "0 0 8px", letterSpacing: 2, lineHeight: 1 }}>
          LOKESH'S <span style={{ color: accent }}>FAT LOSS</span> PLAN
        </h1>
        <p style={{ color: "#888", fontSize: 14, margin: "0 0 24px" }}>21 yrs • 82kg • 5'8" • Gym Beginner-Intermediate • South Indian Diet</p>

        {/* Stats Row */}
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          {[
            { label: "Maintenance", val: "2,650 kcal", color: blue },
            { label: "Fat Loss Target", val: "2,150 kcal", color: accent },
            { label: "Deficit", val: "~500 kcal/day", color: green },
            { label: "Weekly Loss Goal", val: "0.5–0.75 kg", color: purple },
          ].map((s, i) => (
            <div key={i} style={{ background: "#111", borderRadius: 10, padding: "10px 18px", border: `1px solid #222`, textAlign: "center", minWidth: 120 }}>
              <div style={{ color: s.color, fontFamily: "'Bebas Neue', cursive", fontSize: 20, letterSpacing: 1 }}>{s.val}</div>
              <div style={{ color: "#666", fontSize: 11, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #1e1e1e", background: "#0d0d0d", overflowX: "auto" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            flex: "0 0 auto", padding: "14px 20px", border: "none", cursor: "pointer",
            background: "transparent", color: activeTab === t.id ? accent : "#666",
            borderBottom: activeTab === t.id ? `2px solid ${accent}` : "2px solid transparent",
            fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 13, whiteSpace: "nowrap",
            transition: "color 0.2s"
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "28px 16px" }}>

        {/* ===== DIET TAB ===== */}
        {activeTab === "diet" && <>

          <Section title="CALORIE & MACRO SCIENCE" icon="🔬" color={blue}>
            <p style={{ marginTop: 0 }}>
              Using the <strong style={{ color: "#fff" }}>Mifflin-St Jeor equation</strong> for your stats:<br />
              BMR = (10 × 82) + (6.25 × 172.7) − (5 × 21) + 5 = <strong style={{ color: blue }}>~1,887 kcal</strong><br />
              With moderate gym activity (1.4 TDEE multiplier): Maintenance = <strong style={{ color: blue }}>~2,650 kcal</strong><br />
              Fat loss target (500 kcal deficit) = <strong style={{ color: accent }}>2,150 kcal/day</strong>
            </p>
            <div style={{ background: "#1a1a1a", borderRadius: 10, padding: "12px 16px", marginBottom: 16, borderLeft: `3px solid ${yellow}` }}>
              ⚠️ Never go below 1,800 kcal as a beginner — muscle loss risk skyrockets. The goal is fat loss, not starvation.
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Macro label="Protein (high — muscle preservation)" value="160" unit="g" color={green} pct={30} />
              <Macro label="Carbohydrates (energy + performance)" value="215" unit="g" color={blue} pct={40} />
              <Macro label="Fats (hormones + satiety)" value="55" unit="g" color={yellow} pct={23} />
            </div>
            <p style={{ marginBottom: 0, marginTop: 16, color: "#888", fontSize: 13 }}>
              📌 At 21, testosterone is high — this is your <strong style={{ color: "#fff" }}>golden window</strong> for body recomposition. You CAN lose fat and build muscle simultaneously as a beginner if you eat right and train hard.
            </p>
          </Section>

          <Section title="FULL DAILY MEAL PLAN" icon="🍽️" color={accent}>
            <div style={{ background: "#1a1a1a", borderRadius: 10, padding: "10px 16px", marginBottom: 20, fontSize: 13, color: "#888" }}>
              Total: ~2,150 kcal | ~160g protein | ~215g carbs | ~55g fat
            </div>

            <MealCard
              time="7:00 – 7:30 AM"
              name="Breakfast"
              icon="🌅"
              calories={450}
              protein={35}
              foods={[
                "4 whole eggs scrambled / omelette cooked in ½ tsp ghee with onion, tomato, green chili",
                "2 medium-sized idlis OR 1 medium chapati (multigrain preferred)",
                "1 cup low-fat curd (200g)",
                "1 small banana OR 5 soaked almonds + 2 walnuts",
              ]}
              note="Eggs are your best friend — cheap, complete protein (6g each), and filling. The yolk has Vitamin D and healthy fats that support testosterone."
            />

            <MealCard
              time="10:30 AM"
              name="Mid-Morning Snack"
              icon="🥤"
              calories={200}
              protein={20}
              foods={[
                "1 scoop whey protein in water (skip if not using supplements) OR",
                "Option B: 1 cup boiled chana (chickpeas) with lemon + salt (25g carbs, 10g protein)",
                "1 seasonal fruit — guava, papaya, orange, or apple",
              ]}
              note="This prevents muscle breakdown between breakfast and lunch. Don't skip — hunger between meals leads to overeating at lunch."
            />

            <MealCard
              time="1:00 – 1:30 PM"
              name="Lunch"
              icon="🍛"
              calories={600}
              protein={45}
              foods={[
                "150g cooked chicken (grilled/curry — no creamy gravies) OR 200g paneer (for veg days)",
                "1.5 cups cooked rice (prefer boiled rice cooled for 30 min — this increases resistant starch, lowering glycemic impact)",
                "2 cups mixed sabzi (palak, methi, cauliflower, beans — any) with minimal oil",
                "1 bowl sambar (lentil-based — dal is high in protein + fiber)",
                "Salad: cucumber, tomato, onion with lemon — unlimited",
              ]}
              note="South Indian rice + sambar combo is actually very balanced. The dal gives protein, rice gives energy. The issue is portion size — stick to 1.5 cups cooked rice maximum."
            />

            <MealCard
              time="4:00 PM (45–60 min pre-workout)"
              name="Pre-Workout Meal"
              icon="⚡"
              calories={300}
              protein={20}
              foods={[
                "1 cup oats cooked with water + 1 tsp honey + 1 banana sliced in",
                "OR 2 chapatis + 1 cup curd",
                "1 black coffee (NO sugar) — natural fat-burning + performance enhancer",
              ]}
              note="This is your fuel tank. Carbs here power your workout. Don't train fasted as a beginner — you'll underperform and burn muscle."
            />

            <MealCard
              time="6:30–7:00 PM (within 45 min post-workout)"
              name="Post-Workout Meal"
              icon="💪"
              calories={380}
              protein={40}
              foods={[
                "Whey protein shake (30g) in 250ml skim milk OR",
                "Option B (no whey): 4 egg whites + 1 whole egg scrambled + 1 chapati",
                "Option C: 200g low-fat paneer with 1 small bowl rice",
                "½ banana or 1 small fruit for glycogen replenishment",
              ]}
              note="The post-workout window is real — muscle protein synthesis peaks here. High protein, moderate carbs, minimal fat to speed digestion."
            />

            <MealCard
              time="9:00 – 9:30 PM"
              name="Dinner"
              icon="🌙"
              calories={420}
              protein={35}
              foods={[
                "100–120g grilled/baked chicken OR 150g fish (rohu, tilapia — cheap in India) OR 3 eggs",
                "2 chapatis (multigrain/wheat) OR 1 cup cooked rice (reduce rice at dinner)",
                "Large bowl cooked vegetables — palak dal, rasam, mixed sabzi",
                "1 cup curd (probiotic — improves gut health + sleep quality)",
              ]}
              note="Keep dinner lighter on carbs. The body is less insulin sensitive at night. More protein, more vegetables, fewer carbs = better fat burning while you sleep."
            />

            <div style={{ background: "#1a1a1a", borderRadius: 12, padding: "16px 20px", marginTop: 8, borderLeft: `3px solid purple` }}>
              <div style={{ color: "#fff", fontWeight: 700, marginBottom: 8 }}>🌙 Before Bed (optional but recommended)</div>
              <p style={{ margin: 0, color: "#bbb", fontSize: 13 }}>1 cup warm low-fat milk + a pinch of turmeric. Milk contains casein protein — slow-digesting, it feeds your muscles through the night. This is why your grandma recommended haldi doodh and she was scientifically right.</p>
            </div>
          </Section>

          <Section title="FOODS TO AVOID" icon="🚫" color={red}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
              {[
                "Maida (white flour)", "Samosas / Kachori", "Sugary chai (3x/day)", "Cold drinks / Coke / Pepsi",
                "Fried snacks", "Biscuits / Parle-G", "Maggi / Instant noodles", "Butter naan", "Sweets / Mithai",
                "Chips / Namkeen", "Juice packets", "White bread", "Alcohol", "Excessive ghee"
              ].map((f, i) => <Chip key={i} text={`✗ ${f}`} color={red} />)}
            </div>
            <div style={{ background: "#1a1a1a", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "#888" }}>
              <strong style={{ color: "#fff" }}>Why these specifically?</strong> These foods are calorie-dense with almost zero protein or fiber — they spike insulin hard, promote fat storage in the belly area specifically, and leave you hungry again in 1 hour. One samosa = 250+ calories and zero satiety. One 200g Maggi = 350 empty calories.
            </div>
          </Section>

          <Section title="HEALTHY ALTERNATIVES FOR JUNK CRAVINGS" icon="🔄" color={green}>
            {[
              { craving: "Chips craving", fix: "Roasted makhana (foxnuts) with chaat masala — 100 cal, 4g protein, crunchy satisfaction" },
              { craving: "Sweet craving (sugar rush)", fix: "1 banana + 5 peanuts OR dark chocolate (70%+, 1–2 squares)" },
              { craving: "Cold drink urge", fix: "Nimbu pani (no sugar, black salt) OR buttermilk (chaas) — cooling, zero calorie" },
              { craving: "Biscuits / snacking", fix: "Boiled eggs (2) or boiled chana — kills hunger for 3 hours" },
              { craving: "Biryani craving", fix: "Chicken + rice meal from plan above — same satisfaction, 3x the protein" },
              { craving: "Ice cream urge", fix: "Frozen banana blended = 'nice cream' or Greek curd with honey" },
              { craving: "Late night hunger", fix: "Warm milk OR cucumber salad with chaat masala — fills you, zero impact" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "flex-start" }}>
                <span style={{ color: red, fontWeight: 700, minWidth: 24 }}>✗</span>
                <div>
                  <div style={{ color: "#999", fontSize: 12 }}>{item.craving}</div>
                  <div style={{ color: "#bbb", fontSize: 13 }}><span style={{ color: green }}>✓</span> {item.fix}</div>
                </div>
              </div>
            ))}
          </Section>

          <Section title="WEEKLY CHEAT MEAL STRATEGY (Scientific)" icon="🍕" color={yellow}>
            <p style={{ marginTop: 0 }}>
              <strong style={{ color: "#fff" }}>The science of planned refeeds:</strong> After 5–6 days of caloric deficit, leptin (your metabolism-regulating hormone) drops — causing slower fat burning and increased cravings. A strategic refeed resets leptin, boosts metabolism, and maintains adherence.
            </p>
            <div style={{ background: "#1a1a1a", borderRadius: 12, padding: "16px 20px", marginBottom: 16 }}>
              <div style={{ color: yellow, fontWeight: 700, marginBottom: 8 }}>📋 Cheat Meal Rules for Lokesh:</div>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                <li style={{ marginBottom: 8 }}>Schedule: <strong style={{ color: "#fff" }}>Sunday lunch only</strong> (not a cheat day — ONE meal)</li>
                <li style={{ marginBottom: 8 }}>Calorie cap: Keep it under <strong style={{ color: "#fff" }}>800–900 kcal</strong> for the cheat meal</li>
                <li style={{ marginBottom: 8 }}>Prefer <strong style={{ color: "#fff" }}>high-carb</strong> cheat meals (biryani, dosa, pizza) over high-fat (fried items)</li>
                <li style={{ marginBottom: 8 }}>Don't guilt-trip: One cheat meal doesn't break progress. Missing gym 3 days does.</li>
                <li style={{ marginBottom: 8 }}>Train on cheat day: Go to gym before or same day — the extra carbs fuel an amazing workout</li>
                <li>No cheat meal in first 3 weeks — build the habit first</li>
              </ul>
            </div>
            <div style={{ background: "#1a1a1a", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "#888" }}>
              💡 Think of it this way: 6 days at 500 kcal deficit = 3,000 kcal weekly deficit. One cheat meal at 400 extra kcal = still 2,600 kcal weekly deficit. Progress continues.
            </div>
          </Section>

          <Section title="SUPPLEMENTS (Only What You Need)" icon="💊" color={purple}>
            <p style={{ marginTop: 0, color: "#888", fontSize: 13 }}>Supplements are a small %, not magic. 90% is diet + training. But these specific ones have strong evidence:</p>
            {[
              { name: "Whey Protein", priority: "RECOMMENDED", color: green, why: "If you can't hit 160g protein from food alone. MuscleBlaze Biozyme or AS-IT-IS whey are affordable Indian brands. ~₹1,500–1,800/kg.", dose: "1 scoop post-workout" },
              { name: "Creatine Monohydrate", priority: "HIGHLY RECOMMENDED", color: accent, why: "Most studied supplement in sports science. Increases strength, lean muscle gain, and recovery. No fat gain — purely intramuscular. AS-IT-IS brand ₹500–700.", dose: "5g daily (any time, with water)" },
              { name: "Vitamin D3 + K2", priority: "IMPORTANT FOR INDIANS", color: yellow, why: "70% of Indians are deficient despite sun exposure. Deficiency kills testosterone and energy levels. ₹200–400/month.", dose: "60,000 IU once weekly OR 2,000 IU daily" },
              { name: "Omega-3 (Fish Oil)", priority: "OPTIONAL", color: blue, why: "Reduces inflammation, improves fat oxidation, supports heart health. Eat fatty fish 2x/week as alternative.", dose: "1–2g EPA+DHA daily" },
            ].map((s, i) => (
              <div key={i} style={{ background: "#161616", borderRadius: 12, padding: "14px 18px", marginBottom: 12, borderLeft: `3px solid ${s.color}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
                  <span style={{ color: "#fff", fontWeight: 700 }}>{s.name}</span>
                  <Chip text={s.priority} color={s.color} />
                </div>
                <p style={{ margin: "0 0 6px", color: "#bbb", fontSize: 13 }}>{s.why}</p>
                <div style={{ color: "#666", fontSize: 12 }}>Dose: {s.dose}</div>
              </div>
            ))}
            <div style={{ background: "#1a1a1a", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "#888" }}>
              ⚠️ Avoid fat burners, pre-workouts with stimulants, and testosterone boosters at 21. Your natural T is at lifetime peak — don't mess with hormonal systems.
            </div>
          </Section>

        </>}

        {/* ===== WORKOUT TAB ===== */}
        {activeTab === "workout" && <>
          <Section title="TRAINING PHILOSOPHY FOR FAT LOSS + MUSCLE" icon="🏋️" color={accent}>
            <p style={{ marginTop: 0 }}>
              The most effective approach for beginners doing body recomposition is <strong style={{ color: "#fff" }}>resistance training 4–5x/week + strategic cardio</strong>. Cardio alone burns muscle along with fat. Weights preserve muscle while burning fat.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
              <div style={{ flex: 1, minWidth: 200, background: "#1a1a1a", borderRadius: 10, padding: "14px 16px" }}>
                <div style={{ color: accent, fontWeight: 700, marginBottom: 6 }}>Why Weights Beat Cardio</div>
                <ul style={{ margin: 0, paddingLeft: 16, color: "#bbb", fontSize: 13 }}>
                  <li>Builds muscle = higher resting metabolism</li>
                  <li>EPOC effect burns calories 24–48h post workout</li>
                  <li>Shapes the physique (cardio just makes you smaller)</li>
                  <li>Improves insulin sensitivity → less belly fat</li>
                </ul>
              </div>
              <div style={{ flex: 1, minWidth: 200, background: "#1a1a1a", borderRadius: 10, padding: "14px 16px" }}>
                <div style={{ color: blue, fontWeight: 700, marginBottom: 6 }}>Progressive Overload Rule</div>
                <ul style={{ margin: 0, paddingLeft: 16, color: "#bbb", fontSize: 13 }}>
                  <li>Add 2.5kg to lifts every week or two</li>
                  <li>Or add 1 rep per set before increasing weight</li>
                  <li>Track your lifts in a notebook</li>
                  <li>Without progressive overload, zero muscle growth</li>
                </ul>
              </div>
            </div>
          </Section>

          <Section title="6-DAY WEEKLY WORKOUT SPLIT" icon="📅" color={green}>
            <WorkoutDay
              day="Monday — Push (Chest + Shoulders + Triceps)"
              type="Weights"
              color={accent}
              exercises={[
                "Barbell Bench Press — 4 sets × 8–10 reps",
                "Incline Dumbbell Press — 3 sets × 10–12 reps",
                "Overhead Press (DB or BB) — 4 sets × 8–10 reps",
                "Lateral Raises — 3 sets × 12–15 reps",
                "Cable Flyes / Pec Deck — 3 sets × 12 reps",
                "Tricep Pushdown (Rope) — 3 sets × 12 reps",
                "Overhead Tricep Extension — 2 sets × 12 reps",
              ]}
            />
            <WorkoutDay
              day="Tuesday — Pull (Back + Biceps)"
              type="Weights"
              color={blue}
              exercises={[
                "Deadlifts — 4 sets × 5–6 reps (king of all exercises)",
                "Bent-Over Barbell Row — 4 sets × 8–10 reps",
                "Lat Pulldown — 4 sets × 10–12 reps",
                "Seated Cable Row — 3 sets × 12 reps",
                "Face Pulls (rear delts) — 3 sets × 15 reps",
                "Barbell or Dumbbell Curl — 3 sets × 12 reps",
                "Hammer Curls — 2 sets × 12 reps",
              ]}
            />
            <WorkoutDay
              day="Wednesday — Legs (Quads + Hamstrings + Glutes + Calves)"
              type="Weights"
              color={green}
              exercises={[
                "Barbell Squat — 4 sets × 6–8 reps (largest muscle group — burns most fat)",
                "Romanian Deadlift — 3 sets × 10 reps",
                "Leg Press — 3 sets × 12 reps",
                "Walking Lunges — 3 sets × 12 reps each leg",
                "Leg Curl Machine — 3 sets × 12 reps",
                "Calf Raises (standing) — 4 sets × 20 reps",
                "15 min incline treadmill walk (post-leg — maximizes fat burn)",
              ]}
            />
            <WorkoutDay
              day="Thursday — Active Recovery + Core"
              type="Cardio + Core"
              color={yellow}
              exercises={[
                "20–25 min brisk walk or light cycling (Zone 2 cardio)",
                "Plank — 3 × 45–60 seconds",
                "Hanging Leg Raises — 3 × 12 reps",
                "Cable Crunches — 3 × 15 reps",
                "Russian Twists — 3 × 20 reps",
                "Dead Bug — 3 × 10 reps",
                "Note: Abs are built in gym, REVEALED in the kitchen. Core training is important but diet is what shows them.",
              ]}
            />
            <WorkoutDay
              day="Friday — Push 2 (Variation)"
              type="Weights"
              color={purple}
              exercises={[
                "Dumbbell Bench Press — 4 sets × 10 reps",
                "Cable Chest Flyes — 3 sets × 12 reps",
                "Seated DB Shoulder Press — 4 sets × 10 reps",
                "Front Raises — 2 sets × 12 reps",
                "Tricep Dips (weighted if possible) — 3 sets × 10–12 reps",
                "Skull Crushers — 3 sets × 10 reps",
              ]}
            />
            <WorkoutDay
              day="Saturday — Pull 2 + Cardio Finisher"
              type="Weights + Cardio"
              color={blue}
              exercises={[
                "Pull-Ups (assisted if needed) — 4 sets × max reps",
                "Single Arm DB Row — 3 sets × 12 reps each",
                "T-Bar Row — 3 sets × 10 reps",
                "Incline DB Curl — 3 sets × 10 reps",
                "Reverse Curls — 2 sets × 12 reps",
                "HIIT Finisher: 10 rounds — 30 sec sprint / 30 sec rest on treadmill",
              ]}
            />
            <WorkoutDay
              day="Sunday — Complete Rest or Light Activity"
              type="Rest"
              color={"#555"}
              exercises={[
                "No gym — muscles grow during REST, not during workout",
                "Light 20 min walk optional",
                "Stretching / yoga for 15 min (improves recovery)",
                "Focus on sleep, meal prep for the week",
                "Cheat meal day (from Week 4 onward)",
              ]}
            />

            <div style={{ background: "#1a1a1a", borderRadius: 12, padding: "16px 20px", marginTop: 8, borderLeft: `3px solid ${yellow}` }}>
              <div style={{ color: yellow, fontWeight: 700, marginBottom: 8 }}>⏱️ Workout Format</div>
              <p style={{ margin: 0, color: "#bbb", fontSize: 13 }}>
                Duration: 60–75 minutes max. Rest between sets: 60–90 sec for hypertrophy, 2–3 min for strength sets. Rep range: 8–12 for muscle building, 4–6 for strength. RPE target: 7–8 out of 10 (challenging but not failing every set).
              </p>
            </div>
          </Section>

          <Section title="CARDIO STRATEGY" icon="🏃" color={blue}>
            <p style={{ marginTop: 0 }}>For fat loss, <strong style={{ color: "#fff" }}>cardio is a tool, not a solution</strong>. Here's what works:</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {[
                { type: "LISS (Low Intensity)", example: "Incline treadmill walk, cycling", dose: "3–4x/week, 25–35 min", when: "Post-weight session or morning", color: green },
                { type: "HIIT (High Intensity)", example: "Sprint intervals, jump rope", dose: "1–2x/week, 15–20 min", when: "Separate from weights or post-legs", color: red },
              ].map((c, i) => (
                <div key={i} style={{ flex: 1, minWidth: 220, background: "#161616", borderRadius: 12, padding: "14px 18px", borderTop: `3px solid ${c.color}` }}>
                  <div style={{ color: "#fff", fontWeight: 700, marginBottom: 6 }}>{c.type}</div>
                  <div style={{ color: "#888", fontSize: 13, marginBottom: 4 }}>{c.example}</div>
                  <div style={{ color: c.color, fontSize: 13, fontWeight: 600 }}>{c.dose}</div>
                  <div style={{ color: "#666", fontSize: 12 }}>Best: {c.when}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, background: "#1a1a1a", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "#888" }}>
              🚶 <strong style={{ color: "#fff" }}>10,000 steps/day</strong> is your hidden fat burner. Use step counter on your phone. Walk to the gym, take stairs, walk after dinner. This alone adds 300–500 kcal daily expenditure without touching a weight.
            </div>
          </Section>
        </>}

        {/* ===== LIFESTYLE TAB ===== */}
        {activeTab === "lifestyle" && <>
          <Section title="WATER INTAKE PROTOCOL" icon="💧" color={blue}>
            <div style={{ background: "#161616", borderRadius: 12, padding: "20px", marginBottom: 16, textAlign: "center" }}>
              <div style={{ color: blue, fontFamily: "'Bebas Neue', cursive", fontSize: 48, letterSpacing: 2 }}>3.5–4L</div>
              <div style={{ color: "#888", fontSize: 13 }}>Daily water intake target for Lokesh</div>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {[
                { time: "Wake up (7 AM)", amount: "500ml (2 glasses)", note: "Kickstarts metabolism, flushes toxins. Add lemon for vitamin C." },
                { time: "Pre-workout", amount: "300–400ml", note: "Prevents early fatigue and dehydration mid-session." },
                { time: "During workout", amount: "500ml", note: "Sip every 15 min. Performance drops 10% with 2% dehydration." },
                { time: "Post-workout", amount: "500ml", note: "Recovery and muscle repair needs water." },
                { time: "Throughout day", amount: "Remaining 1.5–2L", note: "Keep a 1L bottle visible — you drink what you see." },
              ].map((w, i) => (
                <div key={i} style={{ flex: "1 1 180px", background: "#161616", borderRadius: 10, padding: "12px 14px", borderLeft: `3px solid ${blue}` }}>
                  <div style={{ color: "#666", fontSize: 11, textTransform: "uppercase", letterSpacing: 1 }}>{w.time}</div>
                  <div style={{ color: blue, fontWeight: 700, fontSize: 16, margin: "4px 0" }}>{w.amount}</div>
                  <div style={{ color: "#888", fontSize: 12 }}>{w.note}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, background: "#1a1a1a", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "#888" }}>
              📌 Fat loss is literally a chemical process that requires water. Dehydration mimics hunger — many "cravings" are just thirst. Drink a glass of water before any snack and wait 10 minutes.
            </div>
          </Section>

          <Section title="SLEEP OPTIMIZATION (Your Secret Weapon)" icon="🌙" color={purple}>
            <div style={{ background: "#161616", borderRadius: 12, padding: "20px", marginBottom: 16, textAlign: "center" }}>
              <div style={{ color: purple, fontFamily: "'Bebas Neue', cursive", fontSize: 48, letterSpacing: 2 }}>7–9 HRS</div>
              <div style={{ color: "#888", fontSize: 13 }}>Minimum sleep for hormonal optimization</div>
            </div>
            <p>Sleep is where 60–70% of muscle building happens. Growth hormone (GH) is released primarily in deep sleep. Cutting sleep cuts muscle gains and increases fat storage — even with perfect diet.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
              {[
                { label: "Sleep by", val: "10:30–11 PM", color: purple },
                { label: "Wake up by", val: "6:30–7 AM", color: green },
                { label: "Deep sleep target", val: "1.5–2 hrs", color: blue },
              ].map((s, i) => (
                <div key={i} style={{ flex: 1, minWidth: 140, background: "#1a1a1a", borderRadius: 10, padding: "14px 16px", textAlign: "center" }}>
                  <div style={{ color: s.color, fontFamily: "'Bebas Neue', cursive", fontSize: 22 }}>{s.val}</div>
                  <div style={{ color: "#666", fontSize: 12 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#1a1a1a", borderRadius: 10, padding: "14px 16px", fontSize: 13, color: "#888" }}>
              <strong style={{ color: "#fff" }}>Sleep hygiene for Lokesh:</strong>
              <ul style={{ paddingLeft: 18, marginBottom: 0, marginTop: 8 }}>
                <li>No phone/screen 45 min before bed (blue light delays melatonin by 90 min)</li>
                <li>Keep room dark and slightly cool (18–22°C) — optimal for deep sleep</li>
                <li>No food within 2 hours of sleep</li>
                <li>Consistent wake time even on weekends — fixes circadian rhythm</li>
                <li>Poor sleep = high cortisol = belly fat storage. Non-negotiable.</li>
              </ul>
            </div>
          </Section>

          <Section title="REALISTIC TRANSFORMATION TIMELINE" icon="📈" color={green}>
            {[
              { phase: "Weeks 1–4", title: "Foundation Phase", color: blue, outcomes: ["Body adjusting to new diet and training stimulus", "Lose 1.5–3 kg (mostly water weight + some fat)", "Energy levels increase, sleep improves", "No visible changes in mirror yet — trust the process"] },
              { phase: "Weeks 5–12", title: "Visible Fat Loss Phase", color: green, outcomes: ["Lose 4–6 kg of actual body fat", "Visible reduction in belly and face", "Clothes start fitting differently", "Jawline begins to emerge as face fat drops", "Strength increases significantly in all lifts"] },
              { phase: "Months 4–6", title: "Body Recomposition Phase", color: accent, outcomes: ["Noticeable muscle definition — arms, chest, shoulders", "Belly significantly reduced", "Others start noticing the change", "10–14 kg total transformation possible", "Face and jawline visibly sharper"] },
              { phase: "6–12 Months", title: "Elite Physique Phase", color: purple, outcomes: ["Full body recomposition achieved", "Visible abs (if body fat drops to 12–15%)", "Confident, aesthetic physique", "You become the 'transformation inspiration' in your friend group"] },
            ].map((p, i) => (
              <div key={i} style={{ background: "#161616", borderRadius: 12, padding: "16px 20px", marginBottom: 12, borderLeft: `4px solid ${p.color}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <Chip text={p.phase} color={p.color} />
                    <span style={{ color: "#fff", fontWeight: 700, marginLeft: 8 }}>{p.title}</span>
                  </div>
                </div>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {p.outcomes.map((o, j) => <li key={j} style={{ color: "#bbb", fontSize: 13, marginBottom: 5 }}>{o}</li>)}
                </ul>
              </div>
            ))}
            <div style={{ background: "#1a1a1a", borderRadius: 10, padding: "14px 16px", fontSize: 13, color: "#888" }}>
              ⚡ <strong style={{ color: "#fff" }}>Reality check:</strong> Sustainable fat loss = 0.5–1 kg/week. Anyone promising 10 kg in 30 days is selling you muscle loss and metabolic damage. At 82 kg with your stats, reaching 70–72 kg lean is a realistic 6-month goal.
            </div>
          </Section>

          <Section title="COMMON BEGINNER MISTAKES" icon="⚠️" color={red}>
            {[
              { mistake: "Eating too little (< 1,600 kcal)", fix: "Slows metabolism, eats muscle. Stay at 2,150 kcal — the deficit is enough." },
              { mistake: "Skipping protein to 'eat less'", fix: "Without protein, you lose muscle not fat. Always hit 160g protein." },
              { mistake: "Doing only cardio, avoiding weights", fix: "Cardio burns fat AND muscle. Weights selectively preserve muscle while burning fat." },
              { mistake: "Weighing daily and panicking", fix: "Weight fluctuates 1–2 kg daily from water. Weigh weekly, same time, after toilet." },
              { mistake: "Going all-in then quitting after 2 weeks", fix: "Consistency beats perfection. 80% adherence for 6 months beats 100% for 2 weeks." },
              { mistake: "Avoiding carbs completely", fix: "Carbs fuel workouts. Zero carb = terrible gym performance = less fat burned." },
              { mistake: "Not sleeping enough (< 6 hrs)", fix: "You can't out-train sleep deprivation. Sleep is when you actually build the muscle." },
              { mistake: "Starting too many supplements", fix: "Food first, always. Supplements are 5% of results at best." },
              { mistake: "Comparing to Instagram transformations", fix: "Most are steroids, lighting, angles, or 3-year journeys shown as 3-month ones." },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "flex-start", background: "#161616", borderRadius: 10, padding: "12px 14px" }}>
                <span style={{ color: red, fontSize: 18, flexShrink: 0 }}>✗</span>
                <div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>{item.mistake}</div>
                  <div style={{ color: "#888", fontSize: 12, marginTop: 4 }}><span style={{ color: green }}>Fix: </span>{item.fix}</div>
                </div>
              </div>
            ))}
          </Section>
        </>}

        {/* ===== MINDSET TAB ===== */}
        {activeTab === "mindset" && <>
          <Section title="THE PSYCHOLOGY OF FAT LOSS" icon="🧠" color={purple}>
            <p style={{ marginTop: 0 }}>
              At 21, your biggest challenge isn't biology — it's psychology. Your body is <em>designed</em> to lose fat and build muscle with the right inputs. The enemy is <strong style={{ color: "#fff" }}>dopamine hijacking</strong> from junk food, social media, and inconsistency.
            </p>
            <div style={{ background: "#1a1a1a", borderRadius: 12, padding: "16px 20px", marginBottom: 16, borderLeft: `3px solid ${purple}` }}>
              <div style={{ color: purple, fontWeight: 700, marginBottom: 8 }}>The Craving Science</div>
              <p style={{ margin: 0, color: "#bbb", fontSize: 13 }}>
                Junk food triggers dopamine like a drug — same neural pathways. The first 3 weeks of clean eating are the hardest because your brain is literally going through withdrawal from sugar and processed food dopamine spikes. After 21–30 days, the cravings reduce by 60–70% on their own. This is neuroscience, not willpower mythology.
              </p>
            </div>
          </Section>

          <Section title="DISCIPLINE & ANTI-CRAVING SYSTEM" icon="⚡" color={accent}>
            {[
              { title: "The 10-Minute Rule", desc: "When a craving hits, set a 10-minute timer. Do something else. 90% of cravings disappear by themselves — they're boredom or habit, not real hunger." },
              { title: "Identity Shift", desc: "Don't say 'I can't eat junk'. Say 'I'm someone who eats clean — it's who I am now.' Identity-based habits are 3x more sustainable than willpower-based ones." },
              { title: "Environment Design", desc: "Remove junk from your room/house. You can't eat what isn't there. Stock your fridge with boiled eggs, curd, and fruits. Make the healthy choice the easy choice." },
              { title: "Meal Prep Sunday", desc: "Cook 1 kg chicken, boil 10 eggs, prepare dal and sabzi for 2–3 days every Sunday. When hunger hits, food is ready — no decisions, no willpower needed." },
              { title: "Progress Tracking Dopamine", desc: "Take weekly photos (same light, same pose). The visual change after 4–6 weeks is the most powerful motivation you can have. Better than any gym quote." },
              { title: "Accountability", desc: "Tell one friend or family member your goal. Better — find a gym buddy. Social accountability doubles adherence rates in research studies." },
              { title: "The 'One Bad Day' Protocol", desc: "If you eat junk one day, the next meal is clean. Not the next day — the next MEAL. Spiral thinking ('I already ruined it') is how 90% of diets fail." },
            ].map((tip, i) => (
              <div key={i} style={{ background: "#161616", borderRadius: 12, padding: "14px 18px", marginBottom: 12, borderLeft: `3px solid ${accent}` }}>
                <div style={{ color: "#fff", fontWeight: 700, marginBottom: 6 }}>0{i + 1}. {tip.title}</div>
                <div style={{ color: "#888", fontSize: 13 }}>{tip.desc}</div>
              </div>
            ))}
          </Section>

          <Section title="LOKESH'S DAILY SUCCESS CHECKLIST" icon="✅" color={green}>
            <p style={{ marginTop: 0, color: "#888", fontSize: 13 }}>Print this or save it. Check off daily. The streak is more motivating than any supplement.</p>
            {[
              { item: "Hit 2,150 kcal target (±100 kcal)", color: green },
              { item: "Hit 160g protein", color: green },
              { item: "Drink 3.5L water", color: blue },
              { item: "Complete planned workout or active recovery", color: accent },
              { item: "Sleep 7+ hours", color: purple },
              { item: "10,000+ steps", color: yellow },
              { item: "No binge eating / junk outside plan", color: red },
              { item: "Read, study, or improve mentally (mindset = fitness)", color: purple },
            ].map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "#161616", borderRadius: 8, marginBottom: 8 }}>
                <div style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${c.color}`, flexShrink: 0 }} />
                <span style={{ color: "#bbb", fontSize: 13 }}>{c.item}</span>
              </div>
            ))}
            <div style={{ marginTop: 16, background: `linear-gradient(135deg, #1a0a00, #0f0f0f)`, borderRadius: 12, padding: "20px", border: `1px solid ${accent}44`, textAlign: "center" }}>
              <div style={{ color: accent, fontFamily: "'Bebas Neue', cursive", fontSize: 28, letterSpacing: 2, marginBottom: 8 }}>YOUR 6-MONTH MISSION</div>
              <p style={{ margin: 0, color: "#888", fontSize: 13, lineHeight: 1.8 }}>
                From 82 kg → 70–72 kg lean. Face fat gone, jawline sharp, belly flat, shoulders defined. Not Instagram genetics — just <strong style={{ color: "#fff" }}>discipline, protein, and progressive overload</strong>. At 21, your body is a Ferrari. Feed it right. Train it hard. Sleep it well. The transformation will happen. The only variable is whether <strong style={{ color: accent }}>you show up every day.</strong>
              </p>
            </div>
          </Section>

        </>}
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid #1e1e1e", padding: "20px 24px", textAlign: "center", color: "#444", fontSize: 12 }}>
        🔬 Science-based plan by certified fitness & nutrition methodology • Personalized for Lokesh • All recommendations based on TDEE, Mifflin-St Jeor BMR, and evidence-based sports nutrition
      </div>
    </div>
  );
}
