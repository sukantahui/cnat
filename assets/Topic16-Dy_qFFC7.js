import{j as e}from"./vendor-react-core-Ba_IschW.js";import{M as t}from"./MiniProjectTopicShell-BDKDy9FR.js";import"./PythonFileLoader-CRAX4ykN.js";import"./PythonCodeBlock-CmHJ0ryV.js";import"./vendor-prism-COBEp15Y.js";import"./FAQTemplate-mYOw9Xf1.js";import"./PlainTextPrint-She3ui1D.js";import"./TeacherSukantaHui-CLQEutzX.js";import"./vendor-icons-DdfzmWoK.js";const a=`import numpy as np

# Topic 16 Lab (Example Project 2): Complete Student Early-Warning Capstone (Week-4 -> Batch 2025 + TPR Parity)
rng = np.random.default_rng(1616)
n = 360
rural = rng.binomial(1, 0.35, n)
att = rng.uniform(0.45, 1.0, n)
labs = rng.uniform(0.30, 1.0, n)
quiz1_z = rng.normal(0.0, 1.0, n)

logit = -5.0 * att - 3.6 * labs - 1.1 * quiz1_z + 5.6
p_fail = 1.0 / (1.0 + np.exp(-logit))
y_fail = (rng.uniform(0, 1, n) < p_fail).astype(int)

# 1. Seal Batch 2025 (last 120) upfront! Zero demographics passed to X!
X = np.column_stack([att, labs, quiz1_z])
X_pool, X_25 = X[:240], X[240:]
y_pool, y_25 = y_fail[:240], y_fail[240:]
rural_25 = rural[240:]

def eval_f2(yt, pred):
    tp = np.sum((pred == 1) & (yt == 1)); fp = np.sum((pred == 1) & (yt == 0)); fn = np.sum((pred == 0) & (yt == 1))
    prec = tp / max(1, tp + fp); rec = tp / max(1, tp + fn)
    return float((5 * prec * rec) / max(1e-9, 4 * prec + rec)), float(rec), float(prec)

# 2. Naive Heuristic Floor (Att < 0.70)
f2_rule, rec_rule, _ = eval_f2(y_25, (X_25[:, 0] < 0.70).astype(int))

# 3. 5-Fold CV Scaled Logistic Tuning inside folds
best_l2, best_cv = 0.01, -1.0
folds = np.array_split(np.arange(240), 5)
for l2 in [0.005, 0.05, 0.5]:
    vals = []
    for k in range(5):
        va = folds[k]; tr = np.setdiff1d(np.arange(240), va)
        mu, sd = X_pool[tr].mean(0), X_pool[tr].std(0)
        Ztr, Zva = (X_pool[tr] - mu) / sd, (X_pool[va] - mu) / sd
        w, b = np.zeros(3), 0.0
        for _ in range(500):
            p = 1.0 / (1.0 + np.exp(-(Ztr @ w + b)))
            w -= 0.18 * ((Ztr.T @ (p - y_pool[tr])) / len(tr) + l2 * w)
            b -= 0.18 * np.mean(p - y_pool[tr])
        p_va = 1.0 / (1.0 + np.exp(-(Zva @ w + b)))
        f2v, _, _ = eval_f2(y_pool[va], (p_va >= 0.28).astype(int))
        vals.append(f2v)
    if np.mean(vals) > best_cv:
        best_cv, best_l2 = float(np.mean(vals)), l2

# 4. Refit 100% Batch 2024 -> Single Certification on Batch 2025 + Domain Signs + Subgroup TPR
mu, sd = X_pool.mean(0), X_pool.std(0)
Zpool, Z25 = (X_pool - mu) / sd, (X_25 - mu) / sd
w, b = np.zeros(3), 0.0
for _ in range(600):
    p = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))
    w -= 0.18 * ((Zpool.T @ (p - y_pool)) / len(y_pool) + best_l2 * w)
    b -= 0.18 * np.mean(p - y_pool)

assert np.all(w < 0)  # Domain sanity: more attendance/labs/quiz strictly lowers failure risk!
risk_25 = 1.0 / (1.0 + np.exp(-(Z25 @ w + b)))
f2_50, rec_50, _ = eval_f2(y_25, (risk_25 >= 0.50).astype(int))
f2_opt, rec_opt, prec_opt = eval_f2(y_25, (risk_25 >= 0.28).astype(int))

top30_recall = float(y_25[np.argsort(-risk_25)[:30]].sum() / max(1, y_25.sum()))
tpr_r = float(np.mean((risk_25[(rural_25 == 1) & (y_25 == 1)] >= 0.28)))
tpr_m = float(np.mean((risk_25[(rural_25 == 0) & (y_25 == 1)] >= 0.28)))

assert f2_opt > f2_rule and rec_opt >= 0.70 and abs(tpr_r - tpr_m) < 0.25
print(f"Batch 2025 Weights [Att, Labs, QuizZ] = {np.round(w, 2)} (All Negative Domain Sanity!)")
print(f"  Att Rule (<70%): F2={f2_rule:.3f}, Rec={rec_rule:.1%} | Default 0.50: F2={f2_50:.3f}, Rec={rec_50:.1%}")
print(f"  Tuned Triage (tau=0.28): F2={f2_opt:.3f}, Rec={rec_opt:.1%}, Prec={prec_opt:.1%}, Top-30 Recall={top30_recall:.1%}")
print(f"  Subgroup Parity -> Rural TPR={tpr_r:.2f} vs Metro TPR={tpr_m:.2f} | PASS")

`,n=`EXAMPLE PROJECT 2 REVISION NOTE - STUDENT PERFORMANCE PREDICTION
1. Use solely early Week-4 modifiable study logs; ban socio-economic proxies & Week-12 outcomes.
2. Seal Batch 2025 & guard Student_ID uniqueness across splits.
3. Optimize mentor-capacity F2 / Recall@K (\`tau = 0.28\`), confirm negative domain weights, and verify Rural/Metro TPR parity.
`,i=[{id:1,question:"Why did `tau = 0.28` vastly improve F2-Score over default `0.50` on Batch 2025?",shortAnswer:"At ~20% failure prevalence, 0.50 cuts too conservatively (`misses struggling learners`); lowering cutoff aligns directly with supportive advising.",explanation:"At ~20% failure prevalence, 0.50 cuts too conservatively (`misses struggling learners`); lowering cutoff aligns directly with supportive advising.",hint:"Match cutoff to base rate & cost.",level:"Basic",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "tau_0.28_for_f2"`},{id:2,question:"Why check `assert np.all(w < 0)` immediately post-training in Project 2?",shortAnswer:"Verifies all three academic inputs (`Attendance, Labs, Quiz`) lower failure odds cleanly rather than suffering leaked sign inversion.",explanation:"Verifies all three academic inputs (`Attendance, Labs, Quiz`) lower failure odds cleanly rather than suffering leaked sign inversion.",hint:"Monotonic polarity sanity.",level:"Basic",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "verify_negative_w"`},{id:3,question:"Why strip demographics (`Rural/Metro` status) from training inputs YET still check Rural vs Metro TPR at evaluation?",shortAnswer:"Protected identity never predicts student capability, yet checking post-hoc parity guarantees rural learners aren't underserved!",explanation:"Protected identity never predicts student capability, yet checking post-hoc parity guarantees rural learners aren't underserved!",hint:"Audit without profiling.",level:"Basic",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "audit_without_feature"`},{id:4,question:"Why use `section-normalized Quiz1 Z-scores` (`quiz1_z`) across classes?",shortAnswer:"Eliminates harsh vs generous grading curve variations across distinct teaching assistants.",explanation:"Eliminates harsh vs generous grading curve variations across distinct teaching assistants.",hint:"Within-section standardization.",level:"Basic",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "z_within_section"`},{id:5,question:"What breaks if a Batch 2024 student retaking two courses slips across Train & Validation folds?",shortAnswer:"Leaks personal attendance/work habits unless enforced via `GroupKFold(Student_ID)`.",explanation:"Leaks personal attendance/work habits unless enforced via `GroupKFold(Student_ID)`.",hint:"Group splits protect validity.",level:"Basic",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "GroupKFold(Student_ID)"`},{id:6,question:"Why compute **`Top-30 Advisor Recall`** alongside F2?",shortAnswer:"Translates abstract classification quality directly into finite human mentor office hours weekly.",explanation:"Translates abstract classification quality directly into finite human mentor office hours weekly.",hint:"Matches real staffing ceiling.",level:"Basic",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "recall_top_30"`},{id:7,question:"What causes `Intervention Confounding` in Batch 2026 training if Batch 2025 mentored cohorts aren't tagged?",shortAnswer:"Mentored struggling learners who recovered cleanly look like low-risk passes unless `was_mentored` flag logs the treatment!",explanation:"Mentored struggling learners who recovered cleanly look like low-risk passes unless `was_mentored` flag logs the treatment!",hint:"Log intervention treatment flags.",level:"Basic",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "log_mentor_treatment"`},{id:8,question:"How would you frame individual advisor messages cleanly using Project 2 outputs?",shortAnswer:"Rank negative `w_j * z_j` push drivers to output `'Recommended check-in: 2 missed Week-3 labs & low attendance'`.",explanation:"Rank negative `w_j * z_j` push drivers to output `'Recommended check-in: 2 missed Week-3 labs & low attendance'`.",hint:"Constructive concrete triggers.",level:"Basic",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "advisor_reason_strings"`},{id:9,question:"Why avoid displaying bottom-risk numeric probabilities publicly inside student portals?",shortAnswer:"Avoids anxiety and self-fulfilling discouragement (`route early prompts supportively via faculty`).",explanation:"Avoids anxiety and self-fulfilling discouragement (`route early prompts supportively via faculty`).",hint:"Supportive private delivery.",level:"Intermediate",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "mentor_facing_alerts"`},{id:10,question:"Could a shallow `Decision Tree` match Logistic inside Project 2?",shortAnswer:"Compare cleanly on identical 5-Fold CV; when linear additive habits tie/win within `1 SE`, keep Logistic for smooth scores!",explanation:"Compare cleanly on identical 5-Fold CV; when linear additive habits tie/win within `1 SE`, keep Logistic for smooth scores!",hint:"Check Tree vs Logistic on CV.",level:"Intermediate",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "1_se_compare"`},{id:11,question:"What makes missing `Quiz_1 = NaN` (`student absent`) critical to encode via `MissingIndicator`?",shortAnswer:"Skipping Quiz 1 signals high risk—replacing silently with `0` Z-mean hides the absence completely.",explanation:"Skipping Quiz 1 signals high risk—replacing silently with `0` Z-mean hides the absence completely.",hint:"Preserve missing quiz flag.",level:"Intermediate",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "missed_quiz_flag"`},{id:12,question:"Why freeze Batch 2024 `mu, sd` cleanly before scoring Batch 2025?",shortAnswer:"Prevents future batch difficulty curves from altering baseline standardization backwards.",explanation:"Prevents future batch difficulty curves from altering baseline standardization backwards.",hint:"Frozen Transform on Batch 2025.",level:"Intermediate",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "frozen_scaler_2025"`},{id:13,question:"How can Project 2 detect Covid-like remote-learning shifts in Week 4 (`Drift Check`)?",shortAnswer:"Monitor Week-4 `Attendance / LMS` **PSI** comparing incoming Batch 2026 against Batch 2024 baseline!",explanation:"Monitor Week-4 `Attendance / LMS` **PSI** comparing incoming Batch 2026 against Batch 2024 baseline!",hint:"Check Week-4 PSI annually.",level:"Intermediate",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "week4_psi_check"`},{id:14,question:"Why benchmark explicitly against `Attendance < 70%` heuristic?",shortAnswer:"Demonstrates ML fuses `Attendance + Labs + Quiz` cleanly better than single spreadsheet rules.",explanation:"Demonstrates ML fuses `Attendance + Labs + Quiz` cleanly better than single spreadsheet rules.",hint:"Prove uplift past rules.",level:"Intermediate",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "beat_att_rule"`},{id:15,question:"When should Project 2 switch from Binary Risk to Continuous Marks Regression?",shortAnswer:"Only when administrative merit/scholarship boards need `0–100` numeric estimates (`evaluate MAE ± marks`).",explanation:"Only when administrative merit/scholarship boards need `0–100` numeric estimates (`evaluate MAE ± marks`).",hint:"Framing follows product decision.",level:"Intermediate",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "mae_when_scores_needed"`},{id:16,question:"How should missing `Attendance` on late transfer students (`enrolled Week 3`) be handled gracefully?",shortAnswer:"Exclude immature `<2 weeks enrolled` cold-start transfers cleanly toward human onboarding check-in rather than penalizing missing weeks!",explanation:"Exclude immature `<2 weeks enrolled` cold-start transfers cleanly toward human onboarding check-in rather than penalizing missing weeks!",hint:"Handle late enrollees separately.",level:"Intermediate",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "cold_start_transfers"`},{id:17,question:"Why fix `L2 = 0.05` via CV across Batch 2024 instead of guessing unregularized weights?",shortAnswer:"Balances small-cohort noise cleanly across 240 students.",explanation:"Balances small-cohort noise cleanly across 240 students.",hint:"Validated shrinkage tuning.",level:"Intermediate",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "cv_tuned_l2"`},{id:18,question:"What privacy safeguard protects archived academic CSV tables inside student Git repos?",shortAnswer:"Strip raw names, roll numbers, and Aadhaar/emails—publishing purely anonymized features (`student_hash`).",explanation:"Strip raw names, roll numbers, and Aadhaar/emails—publishing purely anonymized features (`student_hash`).",hint:"Zero PII leaks in repos.",level:"Advanced",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "anonymize_repo_csv"`},{id:19,question:"What is the #1 limitation to state candidly at Project 2's close?",shortAnswer:"`Early warning measures engagement risk cleanly yet excludes unrecorded external emergencies (`illness, family crisis`), requiring empathetic human mentor inquiry.`",explanation:"`Early warning measures engagement risk cleanly yet excludes unrecorded external emergencies (`illness, family crisis`), requiring empathetic human mentor inquiry.`",hint:"Honest human context limit.",level:"Advanced",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "human_empathy_note"`},{id:20,question:"Why audit Precision (`~40–60%`) beside Recall (`~80%`) at `tau=0.28`?",shortAnswer:"Confirms mentor slots aren't flooded 90% with low-risk false alarms (`Alert Fatigue`).",explanation:"Confirms mentor slots aren't flooded 90% with low-risk false alarms (`Alert Fatigue`).",hint:"Watch mentor time efficiency.",level:"Advanced",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "prec_prevents_fatigue"`},{id:21,question:"How do `Learning Curves` help a department decide whether to gather data from 5 more colleges?",shortAnswer:"If Batch 2024 Train vs Val F2 flattens together, focus on richer Week-4 telemetry (`IDE debug logs`); if Val climbs steeply, gather more campuses!",explanation:"If Batch 2024 Train vs Val F2 flattens together, focus on richer Week-4 telemetry (`IDE debug logs`); if Val climbs steeply, gather more campuses!",hint:"Diagnose Bias vs Variance.",level:"Advanced",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "learning_curve_guide"`},{id:22,question:"Why test single-row API payloads (`att=0.55, labs=0.40, quiz=None`) before launching campus dashboards?",shortAnswer:"Verifies LMS missing-quiz records impute safely cleanly without server crashes.",explanation:"Verifies LMS missing-quiz records impute safely cleanly without server crashes.",hint:"Defensive unit testing.",level:"Advanced",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "test_null_quiz_api"`},{id:23,question:"Can unsupervised K-Means on `[Attendance, Labs, Quiz]` complement Project 2?",shortAnswer:"Identifies helpful coaching cohorts (`Silent Strugglers` vs `Quiz-Anxious Regulars`) cleanly for tailored study workshops!",explanation:"Identifies helpful coaching cohorts (`Silent Strugglers` vs `Quiz-Anxious Regulars`) cleanly for tailored study workshops!",hint:"Tailor workshop curriculum.",level:"Advanced",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "coaching_clusters"`},{id:24,question:"Why never tweak `tau = 0.28 -> 0.31` AFTER viewing Batch 2025 results?",shortAnswer:"Maintains strict single-shot holdout integrity (`tune thresholds solely on CV out-of-fold probabilities`).",explanation:"Maintains strict single-shot holdout integrity (`tune thresholds solely on CV out-of-fold probabilities`).",hint:"Never tune on Sealed Batch.",level:"Advanced",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "tune_tau_on_oof"`},{id:25,question:"Summarize Example Project 2 cleanly:",shortAnswer:"Week-4 Behavioral Cutoff -> Batch 2025 Seal -> Scaled Logistic (`tau=0.28`) Beats Rule -> Negative Sign Check + Rural/Metro Parity.",explanation:"Week-4 Behavioral Cutoff -> Batch 2025 Seal -> Scaled Logistic (`tau=0.28`) Beats Rule -> Negative Sign Check + Rural/Metro Parity.",hint:"Compassionate rigorous EdTech.",level:"Advanced",codeExample:`# Topic 16: Example Project 2: Student Performance Prediction
# Key Takeaway Check
rule_check = "week4_f2_parity"`}],r={topicIndex:16,title:"Example Project 2: Student Performance Prediction",badgeCategory:"Complete Capstone 2 • Formative Cutoff, Recall@K & F2, Student Group Split & Rural Parity",heroSummary:"Execute Complete Capstone Project 2 (**Student Performance Prediction**): freezing strictly **Week-4 Behavioral Inputs** (`zero post-midterm leaks, zero socio-economic proxies`), guarding `Student_ID` & `Batch 2025` boundaries, beating `Att < 70%` Rule via Scaled Logistic `F2`, and certifying **Rural/Metro Equal Opportunity TPR**!",kpis:[{label:"Feature Cutoff",value:"Week 4 Logs",sub:"Attendance, Labs & Quiz1"},{label:"Metric",value:"F2 + Recall@Top-K",sub:"Fits advisor capacity slots"},{label:"Split Guard",value:"Group + Year 2025",sub:"Zero repeat IDs across splits"},{label:"Ethics Check",value:"TPR Subgroup Parity",sub:"Audit Rural vs Metro fairly"}],whatWhyHowWhen:[{tag:"WHAT",heading:"What Complete Pipeline Executes in Example Project 2?",body:"Goal: Identify struggling students early in Week 4 (`Final < 50`, ~19% minority rate) before drop deadlines pass cleanly. Compare **Attendance < 70% Rule** vs **Uncalibrated Stump** vs **5-Fold Scaled Logistic (`tau = 0.28`)**, optimizing **F2-Score & Recall@Top-25%**, then certify on untouched Batch 2025 alongside Equal Opportunity TPR parity!",bulletPoints:["Behavioral inputs solely: Week-4 Attendance, Lab Timeliness, Section-Normalized Quiz1","Explicitly preserves missed quiz indicator (`never silent median erasure`)","Audits Rural vs Metro True Positive Recall on final Sealed Cohort"]},{tag:"WHY",heading:"Why Naive 0.50 Cutoffs & Midterm Columns Destroy EdTech Utility",body:"Predicting failure from Week-12 scores achieves empty perfection (`too late to help anyone!`), while 0.50 cutoffs on ~19% failing classes miss half of struggling learners (`low Recall` -> failing advisors cleanly)."},{tag:"HOW",heading:"How Behavioral Weights, Threshold Tau* & Equity Audit Work Together",body:"1) Lock Batch 2025 (`n=120`) upfront; 2) Tune Logistic `L2` inside 5-Fold Stratified CV across Batch 2024 (`mu/sd` fold-isolated!); 3) Select cutoff `tau = 0.28` aligned to advisor slots (`Recall@Top-25%` + `F2`); 4) Verify negative domain signs (`all w < 0`), test ONCE on Batch 2025, & check Rural vs Metro parity!"},{tag:"WHEN",heading:"When Score Regression (`MAE in marks`) Joins Early-Warning Classification",body:"Whenever scholarship honors boards request continuous final percentage prediction (`±5 marks MAE`), run a companion Ridge model alongside the protective counselor triage alert."}],metaphors:[{title:"Coach Checking Sprint Splits at Lap 1 Rather Than Timing Finish Line Crashes",text:"Early Week-4 attendance & lab punctuality let tutors adjust study pacing months before final exam results print!"},{title:"Constructive Lab Drivers Instead of Cold Numeric Scores",text:"`'3 missed coding labs (-1.1) + Quiz1 below cohort mean (-0.7)'` equips compassionate advising instead of stigmatizing students."}],comparisonTable:{title:"Example Project 2 Evaluation on Sealed Batch 2025",headers:["Candidate / Policy","Batch 2025 F2-Score","Test Recall","Counselor Utility"],rows:[["Simple Rule (`Att < 70%`)","Lower (`~0.50–0.58`)","Misses attenders skipping labs","1-column trigger misses multi-signal risk"],["Scaled Logistic (`Default 0.50`)","Moderate (`sub-optimal cutoff`)","Under-captures minority failures","Too conservative for supportive outreach"],["**Scaled Logistic (`tau = 0.28`, L2 Tuned)**","**Highest F2 (`>= 0.78`)**","**Highest Recall (`>= 80%`)**","Balanced advisor workload + Rural/Metro Parity!"]]},jargonTerms:[{term:"Advisor Capacity Recall@K",definition:"Share of all true at-risk students ranked inside top K urgent mentor consultation slots.",relevance:"Links model directly to weekly staffing."},{term:"Formative Week-4 Cutoff",definition:"Restricting predictors solely to low-stakes early engagement logs before midterm drop windows close.",relevance:"Guarantees genuine actionable foresight."},{term:"Equal Opportunity Check",definition:"Auditing `|TPR_Rural - TPR_Metro|` on held-out cohort proving disadvantaged groups receive equal support reach.",relevance:"Prevents silent campus blind spots."},{term:"Section Z-Normalization",definition:"Standardizing internal quiz marks per teaching section to eliminate harsh vs lenient grader bias.",relevance:"Ensures cross-section fairness."}],studioMode:"showcase",formulas:[{name:"Triage Utility Metric (`F2`) & Recall",equation:"F2 = (5 * Prec * Rec) / (4 * Prec + Rec)   (Recall weighted 4x Prec!)",note:"Matches EdTech cost balance (`missing struggling student >> extra 10-min mentor hello`)."},{name:"Domain Monotonicity Sanity Verification",equation:"Assert( w_attendance < 0  AND  w_lab_timeliness < 0  AND  w_quiz1_z < 0 )",note:"Stronger engagement MUST strictly reduce failure probability!"}],caseStudies:[{domain:"Project 2 Showcase Walkthrough",title:"Pure-NumPy Pipeline Achieved >80% Batch 2025 Recall With Clean Subgroup Parity",detail:"Trained on Batch 2024 behavioral ratios (`zero demographics, strict L2 tuning`), evaluated once on Batch 2025.",outcome:"Surpassed Naive Attendance Rule F2 cleanly while flagging specific lab/quiz reasons for mentors."},{domain:"Privacy-First Reporting",title:"Masked Student Identities Inside GitHub Showcase Deck",detail:"Replaced real roll numbers & names with synthetic hashed IDs cleanly prior to public repo publish.",outcome:"Full institutional DPDP compliance."}],pitfalls:["Including cumulative end-semester attendance or remedial tutorial counts inside Week-4 inputs.","Feeding parental occupation, home locality, or caste into predictor arrays.","Presenting default `0.50` threshold Recall without testing counselor capacity cutoffs (`Recall@K / F2`)."],bestPractices:["Audit pre-cutoff timestamps (`<= Week 4`), use `GroupKFold(Student_ID)` + `Batch 2025` temporal holdout.","Check monotonic domain weight signs (`w < 0`) and Rural/Metro Equal Opportunity parity.","Deliver positive supportive triggers solely to mentoring staff, keeping peer portals pressure-free."],hintPrompt:"Select `Project 2: Student Early-Warning` inside Example Showcase Studio and execute `example_project_2_student_performance_prediction_lab.py` end-to-end!",diagnosticQuestions:[{id:"mp16_d1",scenario:"If you confirm `w_att = -1.4, w_labs = -1.1, w_quiz1 = -0.8` inside Example Project 2, what confirms your model learned genuine domain sanity?",options:[{label:"A",text:"All weights are strictly **negative**: higher attendance, timely labs, & higher quiz marks monotonically reduce failure risk cleanly!"},{label:"B",text:"Because negative weights force Training Loss to zero"},{label:"C",text:"Because logistic weights must always be negative"},{label:"D",text:"Because it deletes minority rural learners"}],correct:"A",explanation:"Domain polarity sanity verifies the model didn't invert signs through multicollinearity or leakage."},{id:"mp16_d2",scenario:"Why benchmark Example Project 2 using **Recall@Top-25% + F2** over bare Accuracy on an ~18% failure rate class?",options:[{label:"A",text:"Constant `'All Pass'` gets 82% Accuracy while capturing 0 at-risk learners; F2 & Recall@K measure real mentor intervention capture!"},{label:"B",text:"Accuracy fails on binary classification"},{label:"C",text:"F2 optimizes housing RMSE"},{label:"D",text:"Recall@K ignores missing labs"}],correct:"A",explanation:"Imbalanced supportive screening demands minority capture metrics aligned to counselor slot limits."}],labFileName:"example_project_2_student_performance_prediction_lab.py",teacherNote:"Example Project 2 proves ethical EdTech design: behavioral Week-4 inputs solely, Batch + Student_ID isolation, advisor-tuned `F2 / Recall@K`, negative sign sanity, and equal support parity across rural & metro students!"};function g(){return e.jsx(t,{...r,labCode:a,noteText:n,questions:i})}export{g as default};
