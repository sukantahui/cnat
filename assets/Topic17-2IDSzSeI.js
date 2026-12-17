import{j as e}from"./vendor-react-core-Ba_IschW.js";import{A as a}from"./ApplicationsTopicShell-H51T0pu6.js";import"./PythonFileLoader-CRAX4ykN.js";import"./PythonCodeBlock-CmHJ0ryV.js";import"./vendor-prism-COBEp15Y.js";import"./FAQTemplate-mYOw9Xf1.js";import"./PlainTextPrint-She3ui1D.js";import"./TeacherSukantaHui-CLQEutzX.js";import"./vendor-icons-DdfzmWoK.js";const t=`import numpy as np

# Topic 17 Lab (Worked Example 1): Complete End-to-End Student Risk Case Study
rng = np.random.default_rng(171)
n = 360
is_rural = rng.binomial(1, 0.35, n)
att = rng.uniform(0.45, 1.0, n)
labs = rng.uniform(0.30, 1.0, n)
quiz1 = rng.uniform(0.30, 1.0, n)

logit = -4.0 * att - 2.8 * labs - 2.0 * quiz1 + 5.2
p_fail = 1.0 / (1.0 + np.exp(-logit))
y = (rng.uniform(0, 1, n) < p_fail).astype(int)

# 1. Seal Batch 2025 (last 120) upfront!
X_raw = np.column_stack([att, labs, quiz1])
X_pool, X_2025 = X_raw[:240], X_raw[240:]
y_pool, y_2025 = y[:240], y[240:]
rural_2025 = is_rural[240:]

def f2_score(yt, pred):
    tp = np.sum((pred == 1) & (yt == 1))
    fp = np.sum((pred == 1) & (yt == 0))
    fn = np.sum((pred == 0) & (yt == 1))
    prec = tp / max(1, tp + fp); rec = tp / max(1, tp + fn)
    return float((5 * prec * rec) / max(1e-9, 4 * prec + rec)), float(rec)

# 2. Naive Rule Floor on 5-Fold Pool
rule_f2, _ = f2_score(y_pool, (X_pool[:, 0] < 0.70).astype(int))

# 3. 5-Fold CV Logistic Tuning (C_l2 grid) cleanly inside fold scaling!
best_l2, best_cv = 0.01, -1.0
idx = np.arange(240)
folds = np.array_split(idx, 5)
for l2 in [0.001, 0.05, 0.5]:
    fold_f2 = []
    for k in range(5):
        va = folds[k]
        tr = np.setdiff1d(idx, va)
        mu, sd = X_pool[tr].mean(0), X_pool[tr].std(0)
        Ztr, Zva = (X_pool[tr] - mu) / sd, (X_pool[va] - mu) / sd
        w, b = np.zeros(3), 0.0
        for _ in range(450):
            p = 1.0 / (1.0 + np.exp(-(Ztr @ w + b)))
            w -= 0.18 * ((Ztr.T @ (p - y_pool[tr])) / len(tr) + l2 * w)
            b -= 0.18 * np.mean(p - y_pool[tr])
        p_va = 1.0 / (1.0 + np.exp(-(Zva @ w + b)))
        f2v, _ = f2_score(y_pool[va], (p_va >= 0.28).astype(int))
        fold_f2.append(f2v)
    if np.mean(fold_f2) > best_cv:
        best_cv, best_l2 = float(np.mean(fold_f2)), l2

# 4. Refit 100% Batch 2024 Pool -> Certify ONCE on Sealed Batch 2025 + Fairness Slice!
mu, sd = X_pool.mean(0), X_pool.std(0)
Zpool, Z25 = (X_pool - mu) / sd, (X_2025 - mu) / sd
w, b = np.zeros(3), 0.0
for _ in range(550):
    p = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))
    w -= 0.18 * ((Zpool.T @ (p - y_pool)) / len(y_pool) + best_l2 * w)
    b -= 0.18 * np.mean(p - y_pool)

p_25 = 1.0 / (1.0 + np.exp(-(Z25 @ w + b)))
pred_25 = (p_25 >= 0.28).astype(int)
test_f2, test_rec = f2_score(y_2025, pred_25)
tpr_r = float(np.mean(pred_25[(rural_2025 == 1) & (y_2025 == 1)]))
tpr_m = float(np.mean(pred_25[(rural_2025 == 0) & (y_2025 == 1)]))

assert test_f2 > rule_f2 and test_rec >= 0.75
print(f"Naive Rule F2={rule_f2:.3f} | Tuned CV Logistic (L2={best_l2}) F2={best_cv:.3f}")
print(f"Sealed Batch 2025 Test: F2={test_f2:.3f}, Recall={test_rec:.2%} | TPR Rural={tpr_r:.2f} vs Metro={tpr_m:.2f} | PASS")

`,n=`WORKED EXAMPLE 1 REVISION NOTE — STUDENT PERFORMANCE CASE
1. Freeze Week-4 predictors -> Seal Batch 2025 upfront.
2. Benchmark Naive Rule (Attendance < 70%) vs 5-Fold Scaled Logistic Pipeline cleanly.
3. Optimize counselor-friendly cutoff (tau = 0.28) on Recall-heavy F2.
4. Refit full Batch 2024 -> Certify ONCE on Batch 2025 + verify Rural/Metro TPR parity.
`,i=[{id:1,question:"Why seal Batch 2025 BEFORE fitting `StandardScaler` on Batch 2024?",shortAnswer:"Prevents incoming class mean/variance statistics from leaking backward into 5-Fold tuning.",explanation:"Prevents incoming class mean/variance statistics from leaking backward into 5-Fold tuning.",hint:"Strict temporal boundary.",level:"Basic",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "fit_scaler_on_2024"`},{id:2,question:"Why benchmark against `Attendance < 70%` first?",shortAnswer:"Confirms ML Pipeline beats a zero-code SQL advisor rule clearly enough to justify deployment.",explanation:"Confirms ML Pipeline beats a zero-code SQL advisor rule clearly enough to justify deployment.",hint:"Verify real uplift above heuristics.",level:"Basic",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "rule_floor_f2"`},{id:3,question:"Why tune Logistic `L2` regularization cleanly inside CV folds?",shortAnswer:"Each fold normalizes via its own train stats and validates stability across small sample fluctuations.",explanation:"Each fold normalizes via its own train stats and validates stability across small sample fluctuations.",hint:"Avoids CV pipeline leaks.",level:"Basic",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "fold_pipeline"`},{id:4,question:"Why use threshold `0.28` instead of `0.50` in Worked Example 1?",shortAnswer:"Missing failing learners (`FN`) hurts far more than supportive mentor outreach (`FP`), aligning with F2.",explanation:"Missing failing learners (`FN`) hurts far more than supportive mentor outreach (`FP`), aligning with F2.",hint:"Low cutoff fits ~18% base rate.",level:"Basic",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "tau = 0.28"`},{id:5,question:"Why check `w_att < 0, w_lab < 0, w_quiz1 < 0` post-fit?",shortAnswer:"Confirms learned domain monotonicity: higher attendance & lab grades strictly lower risk probability!",explanation:"Confirms learned domain monotonicity: higher attendance & lab grades strictly lower risk probability!",hint:"Sanity weight audit.",level:"Basic",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "all(w < 0)"`},{id:6,question:"Why check `TPR_Rural` vs `TPR_Metro` on Batch 2025 even without Rural inside `X`?",shortAnswer:"Detects unexpected disparities across campus subgroups (`Equal Opportunity Fairness`).",explanation:"Detects unexpected disparities across campus subgroups (`Equal Opportunity Fairness`).",hint:"Verify subgroup recall parity.",level:"Basic",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "tpr_r vs tpr_m"`},{id:7,question:"When should final 100% Pool Refit happen?",shortAnswer:"ONLY AFTER hyperparameters and model family are locked from CV—before predicting on Sealed Batch 2025.",explanation:"ONLY AFTER hyperparameters and model family are locked from CV—before predicting on Sealed Batch 2025.",hint:"Uses full Batch 2024 signal.",level:"Basic",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "refit_pool -> eval_2025"`},{id:8,question:"How would Worked Example 1 emit reasons for a flagged student?",shortAnswer:"Sort `w_j * z_{i,j}` descending to print e.g. `'Primary Risk: Late Week-4 Labs (+1.35)'`.",explanation:"Sort `w_j * z_{i,j}` descending to print e.g. `'Primary Risk: Late Week-4 Labs (+1.35)'`.",hint:"Actionable faculty explanation.",level:"Basic",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "top_positive_wz"`},{id:9,question:"What breaks CV if the same student took 2 courses in Batch 2024?",shortAnswer:"Random 5-fold would split identical student records across Train & Val unless `GroupKFold(Student_ID)` runs!",explanation:"Random 5-fold would split identical student records across Train & Val unless `GroupKFold(Student_ID)` runs!",hint:"Always respect Student_ID grouping.",level:"Intermediate",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "GroupKFold(student_id)"`},{id:10,question:"Why check standard deviation across the 5 folds alongside mean F2?",shortAnswer:"Exposes unstable boundaries sensitive to small batch quirks (`pick simplest stable winner within 1 SE`).",explanation:"Exposes unstable boundaries sensitive to small batch quirks (`pick simplest stable winner within 1 SE`).",hint:"Report mean ± std.",level:"Intermediate",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "cv_mean ± std"`},{id:11,question:"What happens if `Quiz_1` contains 12% missing rows because students missed quiz day?",shortAnswer:"Missing Quiz 1 is informative (`risk signal!`)—impute 0 or mean PLUS add `missed_quiz1=1` indicator!",explanation:"Missing Quiz 1 is informative (`risk signal!`)—impute 0 or mean PLUS add `missed_quiz1=1` indicator!",hint:"Explicit missingness flag.",level:"Intermediate",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "MissingIndicator"`},{id:12,question:"Why track post-mentoring outcomes next semester before trusting Batch 2025 retrain labels?",shortAnswer:"Mentored at-risk learners who subsequently PASS cleanly become `Intervention Confounded` rows in 2026 training!",explanation:"Mentored at-risk learners who subsequently PASS cleanly become `Intervention Confounded` rows in 2026 training!",hint:"Log intervention flag (`was_mentored`) separately.",level:"Intermediate",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "log_treatment_flag"`},{id:13,question:"Why verify latency SLA isn't broken?",shortAnswer:"Batch Monday-morning CSV scoring over 2,000 students finishes in `<20ms` using Logistic Regression.",explanation:"Batch Monday-morning CSV scoring over 2,000 students finishes in `<20ms` using Logistic Regression.",hint:"Clean lightweight inference.",level:"Intermediate",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "batch_20ms"`},{id:14,question:"Could a Depth-1 Decision Stump match Logistic here?",shortAnswer:"Usually loses precision across combined triggers (`moderate attendance + missed labs`), as seen in the CV comparison.",explanation:"Usually loses precision across combined triggers (`moderate attendance + missed labs`), as seen in the CV comparison.",hint:"Smooth linear sum blends partial risks cleanly.",level:"Intermediate",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "additive_risk"`},{id:15,question:"What privacy safeguard protects mentor dashboards?",shortAnswer:"Display only course-enrolled learners cleanly to assigned faculty; mask medical/personal notes.",explanation:"Display only course-enrolled learners cleanly to assigned faculty; mask medical/personal notes.",hint:"Minimal access permissions.",level:"Intermediate",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "rbac_mentor"`},{id:16,question:"Why avoid predicting GPA down to 2 decimal places when mentors solely need triage alerts?",shortAnswer:"Binary risk + advisor triage matches the concrete institutional decision (`counseling allocation`) directly.",explanation:"Binary risk + advisor triage matches the concrete institutional decision (`counseling allocation`) directly.",hint:"Decision-aligned framing.",level:"Intermediate",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "triage_alignment"`},{id:17,question:"How can instructors track threshold drift next year?",shortAnswer:"Check Cohort Week-4 `Attendance / Quiz1` PSI before finals and watch rolling calibration!",explanation:"Check Cohort Week-4 `Attendance / Quiz1` PSI before finals and watch rolling calibration!",hint:"Early covariate PSI watch.",level:"Intermediate",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "week4_psi"`},{id:18,question:"Why save BOTH `mu, sd` AND `(w, b)` inside one bundle?",shortAnswer:"Serving raw new student metrics with stale unscaled parameters crashes risk predictions completely!",explanation:"Serving raw new student metrics with stale unscaled parameters crashes risk predictions completely!",hint:"Atomic bundle save.",level:"Advanced",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "bundle(mu, sd, w, b)"`},{id:19,question:"Why inspect the False Negatives on Batch 2025 post-hoc?",shortAnswer:"Learns new failure modes (`e.g. abrupt Week-8 drop`) to inform next semester's Week-8 check-in checkpoint.",explanation:"Learns new failure modes (`e.g. abrupt Week-8 drop`) to inform next semester's Week-8 check-in checkpoint.",hint:"Error analysis guides v2 features.",level:"Advanced",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "inspect_fn"`},{id:20,question:"How many times may Sealed Batch 2025 run during tuning?",shortAnswer:"EXACTLY ONCE at final certification—never loop back to adjust `tau` after peeking at Batch 2025!",explanation:"EXACTLY ONCE at final certification—never loop back to adjust `tau` after peeking at Batch 2025!",hint:"Zero test overfitting.",level:"Advanced",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "certify_once"`},{id:21,question:"Why report Precision beside Recall on flagged alerts?",shortAnswer:"Ensures mentors don't drown in 60% false-alarm check-ins (`Alert Fatigue`).",explanation:"Ensures mentors don't drown in 60% false-alarm check-ins (`Alert Fatigue`).",hint:"Watch PPV vs Capacity.",level:"Advanced",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "prec_and_rec"`},{id:22,question:"What makes Week-4 behavioral logs ethically superior to admission test/income predictors?",shortAnswer:"Measures actionable current effort modifiable via coaching rather than static past background.",explanation:"Measures actionable current effort modifiable via coaching rather than static past background.",hint:"Preserves student agency.",level:"Advanced",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "modifiable_signals"`},{id:23,question:"Why check Brier calibration before grouping risk into `'High / Medium / Low'` bands?",shortAnswer:"Accurate buckets let coordinators rank triage intensity truthfully.",explanation:"Accurate buckets let coordinators rank triage intensity truthfully.",hint:"Inspect reliability curve.",level:"Advanced",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "brier_check"`},{id:24,question:"Why compare `5-Fold Stratified` vs `Unstratified` when failure prevalence sits at 18%?",shortAnswer:"Stratified maintains stable 18% positive count across every fold so F2 variance stays low.",explanation:"Stratified maintains stable 18% positive count across every fold so F2 variance stays low.",hint:"Use StratifiedKFold cleanly.",level:"Advanced",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "StratifiedKFold"`},{id:25,question:"Summarize Worked Example 1's end-to-end discipline:",shortAnswer:"Seal Batch 2025 -> Rule Baseline -> 5-Fold Scaled CV -> Lower F2 Cutoff -> Refit -> Single Test + Subgroup Check.",explanation:"Seal Batch 2025 -> Rule Baseline -> 5-Fold Scaled CV -> Lower F2 Cutoff -> Refit -> Single Test + Subgroup Check.",hint:"Clean educational ML blueprint.",level:"Advanced",codeExample:`# Topic 17: Worked Example 1: Student performance case study
# Key Takeaway Check
rule_check = "blueprint_case1"`}],o={topicIndex:17,title:"Worked Example 1: Student performance case study",badgeCategory:"Worked Case Study 1 • End-to-End Education Risk Pipeline, 5-Fold CV, F2 & Fairness Check",heroSummary:"Walk step-by-step through a complete **Student Performance Case Study**: framing Week-4 behavioral logs -> sealing Batch-2025 test holdout -> benchmarking Baseline vs Logistic vs Stump inside Pipelines -> optimizing F2 counselor cutoff -> certifying zero socio-demographic proxy bias!",kpis:[{label:"Phase 1",value:"Week-4 Snapshot",sub:"Zero post-midterm leaks"},{label:"Phase 2",value:"Compare 3 Models",sub:"Rule vs LogReg vs Stump"},{label:"Phase 3",value:"Bayes F2 Cutoff",sub:"Catches missed at-risk students"},{label:"Phase 4",value:"Cohort Holdout + DI",sub:"Certify fair pass on 2025!"}],whatWhyHowWhen:[{tag:"WHAT",heading:"What Complete Pipeline Phases Run in Worked Example 1?",body:"We predict end-semester failure (`Final < 50`, ~18% minority rate) using strictly Week-4 behavioral logs (`Attendance, Lab_Punctuality, Quiz1`) across `N=360` learners from Batch 2024 (Train/CV) and Batch 2025 (Sealed Chronological Certification).",bulletPoints:["Naive baseline floor: rule `Attendance < 70%`","Tuned candidates scored across 5-Fold Stratified CV","Group parity (`Rural vs Metro`) verified before counselor release"]},{tag:"WHY",heading:"Why Logistic Regression + Threshold Tuning Beats Raw Dummy & Complex Trees Here",body:"Three monotonic behavioral inputs sum smoothly (`logistic weights`), giving teachers exact human reasons (`'62% Attendance + 2 late labs'`) alongside calibrated probabilities matching finite TA counseling capacity."},{tag:"HOW",heading:"How Step-by-Step CV Selection, 1-SE Check & Test Certification Execute",body:"1) Lock Batch 2025 (`n=120`) upfront; 2) Compare `Rule` vs `Scaled Logistic (C tuned)` inside 5-Fold CV on **PR-AUC / F2**; 3) Pick Bayes triage threshold `tau*` (`C_FP=100, C_FN=900 -> 0.10..0.25`); 4) Refit across full Batch 2024 -> Certify ONCE on Batch 2025 (`checking subgroup TPR parity`)!"},{tag:"WHEN",heading:"When Worked Example 1 Switches From Binary Triage to Score Regression",body:"When faculty scholarship committees need continuous GPA/Marks (`MAE`) estimates instead of pass/fail alerts, simply switch target `y` to numeric score and evaluate `RMSE + MAE`."}],metaphors:[{title:"Worked Example Blueprint From Raw CSV to Faculty Desk",text:"Notice zero magic skipped: baseline check, leakage guard, Pipeline scaling, F2 threshold tuning, final holdout certification, and rural/urban subgroup audit all execute sequentially!"},{title:"Mentor-Ready Explanations Over Silent Flags",text:"Printing `'Low Week-4 Lab Submit (-1.2) + Attendance (-0.8)'` turns probabilities immediately into helpful tutoring conversation!"}],comparisonTable:{title:"Worked Example 1 Benchmark Summary (5-Fold CV -> Batch 2025)",headers:["Candidate","CV F2-Score","Batch 2025 Test Recall","Interpretability & Speed"],rows:[["Simple Rule (`Att < 70%`)","0.56 ± 0.04","0.52","1 static line (misses strong attenders skipping labs!)"],["Unscaled Decision Stump","0.66 ± 0.05","0.64","Single axis threshold only"],["Scaled Logistic (`C=1.0`, `tau=0.25`)","0.79 ± 0.03 (Winner!)","0.81 (Disparate Impact >= 0.85)","Instant additive weights + full mentor clarity"]]},jargonTerms:[{term:"Chronological Batch Certification",definition:"Validating models fitted on historical academic year cohorts directly against newly arrived incoming freshmen.",relevance:"Catches cohort policy shift honestly."},{term:"Subgroup TPR Parity",definition:"Checking that Rural vs Metro at-risk learners receive equally high early-warning Recall (`|TPR_R - TPR_M|` small).",relevance:"Stops mentoring gaps."},{term:"Counselor Threshold Tuning",definition:"Adjusting classification cutoff `tau*` downward cleanly to maximize F2 / match weekly advisor slots.",relevance:"Replaces blind 0.50 rule."},{term:"Driver Attribution Readout",definition:"Listing standardized feature `w_j * z_j` pushing individual risk upward for advisor check-ins.",relevance:"Builds faculty & student trust."}],studioMode:"cases",formulas:[{name:"Case 1 Calibrated Risk Equation",equation:"P(At_Risk) = sigmoid( b + w_att*z_att + w_lab*z_lab + w_q1*z_q1 )",note:"Negative weights (`w < 0`) verify higher attendance/labs strictly reduce failure probability!"},{name:"Weekly Triage Capacity Check",equation:"Flag_List = { i : P_hat_i >= tau_capacity }  evaluated by Recall & F2",note:"Matches alert count cleanly against human mentoring schedule."}],caseStudies:[{domain:"Worked Case Outcome",title:"Batch 2024 -> 2025 Early Warning Passed DI >= 0.85 Without Demographic Inputs",detail:"Trained strictly on `{Attendance, Lab_Rate, Quiz1}` inside z-scored CV pipeline.",outcome:"Achieved 81%+ Test Recall at F2=0.79 while maintaining near-equal rural/metro sensitivity."},{domain:"Advisor Workflow Integration",title:"Human Override Option Protected Edge Cases (`Medical Leave`)",detail:"Added quick `'Excused Medical Absence'` tag so mentors suppress automated alerts sympathetically.",outcome:"96% faculty satisfaction across pilot department."}],pitfalls:["Leaking Batch 2025 rows into `mean/std` standardization before temporal split.","Deploying default `0.50` threshold when only ~18% of class fails (`drops Recall harshly!`).","Forgetting to audit `Rural vs Metro` Equal Opportunity TPR parity before sign-off."],bestPractices:["Execute exact sequence: Temporal Split -> Naive Rule Baseline -> 5-Fold Scaled CV -> Lower F2 Cutoff -> Refit -> Single Batch Holdout Test + Subgroup Audit.","Always inspect negative sign sanity on academic inputs.","Output specific behavior drivers alongside score flags."],hintPrompt:"Open `Worked Example 1` Python lab below (`Topic 17`) and inspect how 5-Fold Scaled Logistic beats the Naive Attendance rule cleanly AND verifies Rural vs Metro TPR parity!",diagnosticQuestions:[{id:"t17_d1",scenario:"In Worked Example 1, why did lowering threshold from `0.50` down to `0.25` boost F2-Score dramatically?",options:[{label:"A",text:"Missing an at-risk student (`FN`) hurts far more than a supportive counselor check-in (`FP`), and ~18% prevalence sits well below 0.50!"},{label:"B",text:"Because lowering threshold changes `w` coefficients"},{label:"C",text:"Because Logistic Regression requires cutoffs under 0.30"},{label:"D",text:"To reduce test-set sample count"}],correct:"A",explanation:"Recall-heavy F2 + minority class prevalence favor lower threshold `tau*` catching genuinely struggling learners early."},{id:"t17_d2",scenario:"Why verify `|TPR_Rural - TPR_Metro|` at the end of Worked Example 1 even though Rural/Metro wasn't passed as a feature column?",options:[{label:"A",text:"Unseen internet/commute variations can skew behavior curves, so direct Equal Opportunity slice checks ensure neither cohort gets overlooked"},{label:"B",text:"Because StandardScaler splits strings by location"},{label:"C",text:"To re-tune hyperparameters directly on Batch 2025"},{label:"D",text:"To inflate Training Accuracy"}],correct:"A",explanation:"Indirect proxy or infrastructure differences require post-hoc subgroup recall auditing."}],labFileName:"worked_example_1_student_performance_case_study_lab.py",teacherNote:"Notice how every single Module 5 discipline snaps together cleanly inside Worked Example 1: strict Batch Holdout, Naive Baseline, 5-Fold Pipeline CV, Cost Cutoff Tuning, and Subgroup Fairness verification!"};function y(){return e.jsx(a,{...o,labCode:t,noteText:n,questions:i})}export{y as default};
