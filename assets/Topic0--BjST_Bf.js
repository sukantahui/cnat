import{j as e}from"./vendor-react-core-Ba_IschW.js";import{A as i}from"./ApplicationsTopicShell-H51T0pu6.js";import"./PythonFileLoader-CRAX4ykN.js";import"./PythonCodeBlock-CmHJ0ryV.js";import"./vendor-prism-COBEp15Y.js";import"./FAQTemplate-mYOw9Xf1.js";import"./PlainTextPrint-She3ui1D.js";import"./TeacherSukantaHui-CLQEutzX.js";import"./vendor-icons-DdfzmWoK.js";const n=`import numpy as np

# Topic 0 Lab: End-to-End Leakage-Proof Split, Baseline Floor, Bayes Cost Cutoff & PSI Check
rng = np.random.default_rng(42)
n = 400
months = np.repeat(np.arange(1, 9), n // 8)
score = rng.normal(0, 1, n)
prob_true = 1.0 / (1.0 + np.exp(-(1.8 * score - 1.4)))
y = (rng.uniform(0, 1, n) < prob_true).astype(int)

# Stage 2: Strict Temporal Split (Months 1-6 Train, Months 7-8 Sealed Test)
train_mask = months <= 6
test_mask = months >= 7
assert np.max(months[train_mask]) < np.min(months[test_mask])

# Stage 3: Fit Standardizer Strictly on Train!
mu, sd = score[train_mask].mean(), score[train_mask].std()
z_tr = (score[train_mask] - mu) / sd
z_te = (score[test_mask] - mu) / sd

# Fit 1D Logistic Score via Gradient Descent cleanly
w, b = 0.0, 0.0
for _ in range(400):
    p = 1.0 / (1.0 + np.exp(-(w * z_tr + b)))
    w -= 0.2 * np.mean((p - y[train_mask]) * z_tr)
    b -= 0.2 * np.mean(p - y[train_mask])

p_te = 1.0 / (1.0 + np.exp(-(w * z_te + b)))

# Stage 4: Bayes Cost Cutoff (FP=100, FN=900 -> tau* = 0.10)
c_fp, c_fn = 100.0, 900.0
tau_star = c_fp / (c_fp + c_fn)

def eval_loss(tau):
    pred = (p_te >= tau).astype(int)
    fp = np.sum((pred == 1) & (y[test_mask] == 0))
    fn = np.sum((pred == 0) & (y[test_mask] == 1))
    return float(fp * c_fp + fn * c_fn)

loss_naive = eval_loss(0.50)
loss_opt = eval_loss(tau_star)
assert loss_opt <= loss_naive

# Stage 5: Population Stability Index (PSI) across 4 quantile bins
bins = np.quantile(score[train_mask], [0.0, 0.25, 0.50, 0.75, 1.0])
tr_hist, _ = np.histogram(score[train_mask], bins=bins)
te_hist, _ = np.histogram(score[test_mask], bins=bins)
tr_p = np.clip(tr_hist / tr_hist.sum(), 1e-4, 1.0)
te_p = np.clip(te_hist / te_hist.sum(), 1e-4, 1.0)
psi = float(np.sum((te_p - tr_p) * np.log(te_p / tr_p)))

print(f"Temporal Train={train_mask.sum()}, Test={test_mask.sum()} | Fitted w={w:.3f}, b={b:.3f}")
print(f"Loss @ 0.50 = {loss_naive:.0f} vs Bayes Cutoff (tau*={tau_star:.2f}) Loss = {loss_opt:.0f}")
print(f"Production Drift Check PSI = {psi:.4f} ({'STABLE' if psi < 0.10 else 'SHIFT'}) | PASS")

`,t=`TOPIC 0 REVISION NOTE — REAL-WORLD ML WORKFLOW
1. Frame business loss BEFORE choosing algorithms: identify Cost(FP) vs Cost(FN) -> tau* = C_FP / (C_FP + C_FN).
2. Freeze Observation Cutoff Timestamp: zero post-outcome features may enter X.
3. Enforce Time/Entity splits: never let one customer or future week cross Train/Test boundary.
4. Bundle Preprocessing + Estimator inside ONE Pipeline to stop training-serving skew.
5. Launch via Shadow Mode and track PSI (<0.10 stable, >0.25 retrain) cleanly.
`,a=[{id:1,question:"Why is Business Framing Phase 1 of every ML project?",shortAnswer:"Because optimizing wrong targets or ignoring asymmetric error costs renders 99% model accuracy useless.",explanation:"Because optimizing wrong targets or ignoring asymmetric error costs renders 99% model accuracy useless.",hint:"Define target and KPI cost matrix upfront.",level:"Basic",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "Cost = FP*C_fp + FN*C_fn"`},{id:2,question:"What is Observation Point Cutoff?",shortAnswer:"Strict historical timestamp at which prediction occurs in live operations.",explanation:"Strict historical timestamp at which prediction occurs in live operations.",hint:"Prevents post-decision label leakage.",level:"Basic",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "cutoff_date < outcome_date"`},{id:3,question:"How does Training-Serving Skew arise?",shortAnswer:"Offline training computes mean/encoders differently from online API code.",explanation:"Offline training computes mean/encoders differently from online API code.",hint:"Wrap transforms in atomic Pipelines.",level:"Basic",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "joblib.dump(pipeline)"`},{id:4,question:"Why use Shadow Deployment before user rollout?",shortAnswer:"Scores live requests quietly without taking real actions while auditing latency and parity.",explanation:"Scores live requests quietly without taking real actions while auditing latency and parity.",hint:"Zero user risk verification.",level:"Basic",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "Live_P == Batch_P"`},{id:5,question:"What PSI value signals severe covariate shift?",shortAnswer:"PSI > 0.25 signals significant feature distribution drift from training.",explanation:"PSI > 0.25 signals significant feature distribution drift from training.",hint:"Triggers retrain audit.",level:"Basic",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "sum((L-T)*ln(L/T))"`},{id:6,question:"When should simple heuristics beat ML?",shortAnswer:"When N < 300, rules suffice cleanly, or delayed labels forbid feedback.",explanation:"When N < 300, rules suffice cleanly, or delayed labels forbid feedback.",hint:"Avoid unnecessary maintenance cost.",level:"Basic",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "if x > threshold: flag"`},{id:7,question:"Why keep a simple Naive/Rule Baseline forever?",shortAnswer:"Serves as health floor and instant circuit breaker if ML pipeline crashes.",explanation:"Serves as health floor and instant circuit breaker if ML pipeline crashes.",hint:"Protects SLAs during outages.",level:"Basic",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "fallback_rule(row)"`},{id:8,question:"Why does random split fail daily logs?",shortAnswer:"Sequential autocorrelation leaks near-identical neighboring timestamps into validation.",explanation:"Sequential autocorrelation leaks near-identical neighboring timestamps into validation.",hint:"Use TimeSeriesSplit or cutoff dates.",level:"Basic",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "max(train_dt) < min(test_dt)"`},{id:9,question:"What is a Data Contract?",shortAnswer:"Versioned schema constraint guaranteeing column types, units, and null bounds.",explanation:"Versioned schema constraint guaranteeing column types, units, and null bounds.",hint:"Catches silent broken joins.",level:"Intermediate",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "assert df['age'].between(0,120)"`},{id:10,question:"What separates Validation from Test in production?",shortAnswer:"Validation tunes hyperparameters & cutoff tau*; Test is untouched once.",explanation:"Validation tunes hyperparameters & cutoff tau*; Test is untouched once.",hint:"Prevents optimistic reporting.",level:"Intermediate",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "tune(X_val) -> certify(X_test)"`},{id:11,question:"Why use Canary Rollout (5% -> 25% -> 100%)?",shortAnswer:"Limits blast radius if unforeseen edge latency or calibration bugs emerge.",explanation:"Limits blast radius if unforeseen edge latency or calibration bugs emerge.",hint:"Safe progressive traffic shift.",level:"Intermediate",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "route_percent = 0.05"`},{id:12,question:"What is Concept Drift vs Covariate Drift?",shortAnswer:"Covariate shifts P(X); Concept drift alters underlying P(Y|X) rules.",explanation:"Covariate shifts P(X); Concept drift alters underlying P(Y|X) rules.",hint:"Concept drift breaks even clean calibration.",level:"Intermediate",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "P_live(y|x) != P_train(y|x)"`},{id:13,question:"Why monitor subgroup slices continuously?",shortAnswer:"Global accuracy hides collapsing errors in one city or age cohort.",explanation:"Global accuracy hides collapsing errors in one city or age cohort.",hint:"Fairness + operational safety.",level:"Intermediate",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "f1_per_region"`},{id:14,question:"How do Pipelines block preprocessing leakage?",shortAnswer:"Imputer/Scaler call .fit_transform strictly on train fold inside CV.",explanation:"Imputer/Scaler call .fit_transform strictly on train fold inside CV.",hint:"Unbiased OOF metrics.",level:"Intermediate",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "pipe.fit(X_tr, y_tr)"`},{id:15,question:"What belongs in a Model Card?",shortAnswer:"Intended domain, excluded uses, training dates, metrics, fairness slices, & cutoff.",explanation:"Intended domain, excluded uses, training dates, metrics, fairness slices, & cutoff.",hint:"Auditable institutional memory.",level:"Intermediate",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "model_card.md"`},{id:16,question:"Why log inference inputs alongside scores?",shortAnswer:"Enables retroactive debugging and ground-truth backfilling when outcomes arrive.",explanation:"Enables retroactive debugging and ground-truth backfilling when outcomes arrive.",hint:"Closes telemetry loop.",level:"Intermediate",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "log(req_id, feats, p)"`},{id:17,question:"Why is probability calibration critical for expected value?",shortAnswer:"Expected Cost = p * LGD requires p to represent empirical risk frequency.",explanation:"Expected Cost = p * LGD requires p to represent empirical risk frequency.",hint:"Check Brier / Log-Loss.",level:"Intermediate",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "CalibratedClassifierCV"`},{id:18,question:"How do delayed labels complicate monitoring?",shortAnswer:"Loan default takes 90+ days; monitor feature PSI immediately in the interim.",explanation:"Loan default takes 90+ days; monitor feature PSI immediately in the interim.",hint:"Leading indicator vs lagging KPI.",level:"Advanced",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "psi_weekly + bad_rate_90d"`},{id:19,question:"What is an ML Circuit Breaker?",shortAnswer:"Automated safety gate switching traffic to rule engine if latency or PSI spikes.",explanation:"Automated safety gate switching traffic to rule engine if latency or PSI spikes.",hint:"Maintains uptime guarantees.",level:"Advanced",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "if psi > 0.4: use_fallback()"`},{id:20,question:"Why test inference with NaN/unknown categories?",shortAnswer:"Live client payloads frequently drop fields or emit unseen categories.",explanation:"Live client payloads frequently drop fields or emit unseen categories.",hint:"Handle handle_unknown='ignore' & imputers.",level:"Advanced",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "SimpleImputer + OHE"`},{id:21,question:"What determines hard API timeout SLA?",shortAnswer:"Upstream user interface budget (e.g., <20ms ad bid vs nightly batch job).",explanation:"Upstream user interface budget (e.g., <20ms ad bid vs nightly batch job).",hint:"Constrains model complexity early.",level:"Advanced",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "p99_latency_ms < SLA"`},{id:22,question:"Why decouple training schedule from retrain triggers?",shortAnswer:"Calendar retraining wastes compute if stable or reacts too late to sudden shock.",explanation:"Calendar retraining wastes compute if stable or reacts too late to sudden shock.",hint:"Combine scheduled + PSI/perf triggers.",level:"Advanced",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "trigger_on(psi > 0.25)"`},{id:23,question:"What makes labels noisy in real companies?",shortAnswer:"Human manual tags vary across reviewers and miss undetected fraud.",explanation:"Human manual tags vary across reviewers and miss undetected fraud.",hint:"Audit label provenance carefully.",level:"Advanced",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "inter_annotator_kappa"`},{id:24,question:"How do A/B tests validate live business lift?",shortAnswer:"Compare Random Control vs ML-treated cohorts over real profit metrics.",explanation:"Compare Random Control vs ML-treated cohorts over real profit metrics.",hint:"Offline AUC is proxy only.",level:"Advanced",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "uplift = conv_T - conv_C"`},{id:25,question:"What is the #1 rule of production ML maintainability?",shortAnswer:"Simplest well-calibrated model meeting SLA within 1 SE beats fragile ensembles.",explanation:"Simplest well-calibrated model meeting SLA within 1 SE beats fragile ensembles.",hint:"Reduces debugging & debt.",level:"Advanced",codeExample:`# Topic 0: Real-world Machine Learning workflow
# Key Takeaway Check
rule_check = "1-SE parsimony rule"`}],r={topicIndex:0,title:"Real-world Machine Learning workflow",badgeCategory:"End-to-End Lifecycle • Framing, Leakage Audit, Baselines, Deployment & Drift",heroSummary:"Production Machine Learning spends less than 15% of its engineering time calling `.fit()`—the decisive 85% governs **business problem framing**, **observation-point leakage prevention**, **paired CV pipelines**, **Bayes cost thresholding**, and **shadow drift monitoring**.",kpis:[{label:"Stage 1",value:"Problem Framing",sub:"Target + asymmetric cost"},{label:"Stage 2",value:"Leakage Audit",sub:"Seal future & X_test"},{label:"Stage 3",value:"Baseline -> Pipeline",sub:"beat naive heuristic cleanly"},{label:"Stage 4",value:"Shadow + PSI Monitor",sub:"track drift post-launch"}],whatWhyHowWhen:[{tag:"WHAT",heading:"What Separates Kaggle Notebooks from Real-World ML Workflows?",body:"Competitions hand clean static CSVs with pre-chosen metrics. Production ML must invent the label timestamp (`observation cutoff`), enforce group/time splits, keep preprocessing atomic in Pipelines, align thresholds to rupee loss, and monitor distribution shift.",bulletPoints:["Strict observation cutoff: zero post-event columns inside X","Entity/time split hygiene preventing duplicate user leakage","Reproducible inference bundle (`Pipeline + threshold tau*`)"]},{tag:"WHY",heading:"Why Do 80% of Real ML Projects Fail Before Reaching Users?",body:"Teams optimize ROC-AUC offline without asking whether inference latency meets SLA (`<15ms`), whether rejected applicants create selection bias, or whether feature pipelines match live production microservices.",bulletPoints:["Training-serving skew when SQL offline joins differ from API payloads","Optimizing balanced Accuracy on 1.5% prevalence events","Zero fallback circuit breaker when upstream schemas break"]},{tag:"HOW",heading:"How the 6-Phase Engineering Lifecycle Flows Deterministically",body:"Define KPI + Naive heuristic -> Lock temporal/group Test holdout -> Clean & wrap preprocessing inside Pipeline -> Benchmark Logistic/Tree/GBDT across shared CV -> Tune cutoff tau* on OOF probabilities -> Shadow test -> Canary release + PSI monitoring."},{tag:"WHEN",heading:"When Simple Rules Outperform Machine Learning Completely",body:"If sample size N < 300, relationships reduce cleanly to 3 transparent thresholds, or labeled feedback takes >12 months without ground truth, deploy deterministic business rules and collect clean telemetry first."}],metaphors:[{title:"Clinical Trial Protocol Before Writing Code",text:"Just as drug trials lock patient cohorts and primary endpoints before analyzing bloodwork, sealed X_test and exact business cost ratios lock before tuning models."},{title:"Shipping an Engine, Not a Blueprint",text:"Saving raw weights without the exact Imputer, Scaler, and OneHotEncoder is like mailing pistons without the gearbox—raw JSON API requests crash instantly."}],comparisonTable:{title:"Academic Notebook vs Production ML Workflow",headers:["Dimension","Classroom CSV Workflow","Production ML System"],rows:[["Splitting","Random `train_test_split`","Time-ordered or Entity-Group Split"],["Preprocessing","`scaler.fit_transform(X_all)` leak","Atomic `Pipeline` fit strictly per train fold"],["Success Metric","Raw Accuracy / default 0.50 cutoff","Bayes Net Profit `tau*` & PR-AUC / WAPE"],["Deployment","One-off script `.predict()`","Serialized Pipeline + Shadow mode + PSI monitor"]]},jargonTerms:[{term:"Training-Serving Skew",definition:"Discrepancy between offline feature generation and online API runtime transformations.",relevance:"Primary silent cause of live accuracy collapse."},{term:"Observation Point Cutoff",definition:"Timestamp frozen prior to outcome when every model input must legally exist.",relevance:"Eliminates future leakage cleanly."},{term:"Shadow Deployment",definition:"Scoring live production traffic silently without showing users predictions while auditing parity & latency.",relevance:"Proves runtime stability risk-free."},{term:"Data Contract",definition:"Schema null-rate and range guarantee between upstream producers and ML inference APIs.",relevance:"Prevents silent NaN explosions."}],studioMode:"workflow",formulas:[{name:"Bayes Cost-Optimal Cutoff",equation:"tau* = Cost_FP / (Cost_FP + Cost_FN)",note:"Replaces naive 0.50 with business loss minimization on calibrated probabilities."},{name:"Population Stability Index (PSI)",equation:"PSI = sum( (Live_i - Train_i) * ln(Live_i / Train_i) )",note:"PSI < 0.10 stable; 0.10..0.25 moderate drift; > 0.25 triggers retraining audit."}],caseStudies:[{domain:"Hospital Discharge Operations",title:"Catching 30-Day Readmission Leakage Before Go-Live",detail:"Offline CV initially scored 0.94 AUC until engineering audited timestamp logs and uncovered `discharge_summary_hospice_code` entered after clinical decision.",outcome:"Removing post-cutoff columns dropped honest AUC to 0.79—deploying safely rather than failing in wards."},{domain:"FinTech API Refactor",title:"Unifying Python Offline Scalers Into Atomic Artifact",detail:"Monthly income standardization previously used stale mean constants baked in Java.",outcome:"Replacing manual math with serialized Pipeline eliminated training-serving skew (+11% live Precision)."}],pitfalls:["Scaling/imputing full CSV prior to temporal holdout split.","Deploying uncalibrated scores straight into 0.50 thresholds.","Skipping simple SQL/threshold baselines before building deep ensembles."],bestPractices:["Lock time-respecting X_test on Day 1 and open it exactly once.","Verify `pipeline.predict_proba(raw_row_dict)` end-to-end inside CI unit tests.","Maintain rolling PSI alerts and manual circuit-breaker fallback."],hintPrompt:"In Live Production ML Studio below, toggle `Finance` vs `Healthcare` vs `Marketing` and click Stage 2 -> Stage 4 to inspect how traps and cutoffs shift per industry!",diagnosticQuestions:[{id:"t0_d1",scenario:"An analyst scales X_all with StandardScaler, runs random K-Fold on daily hospital logs, and reports 0.96 AUC. What TWO workflow errors occurred?",options:[{label:"A",text:"Scaler leakage + random fold shuffling over temporal logs"},{label:"B",text:"Using Logistic Regression instead of K-Means"},{label:"C",text:"Forgetting 100 folds"},{label:"D",text:"Encoding binary labels as 0/1"}],correct:"A",explanation:"Pre-scaling leaks global stats and random splits leak future clinical episodes into training."},{id:"t0_d2",scenario:"Live API latency suddenly stays <5ms yet live conversion drops sharply while feature `income_inr` PSI jumps to 0.34. What happened?",options:[{label:"A",text:"Covariate / population drift past training range"},{label:"B",text:"Python version updated cleanly"},{label:"C",text:"Batch size increased offline"},{label:"D",text:"Over-stratified test holdout"}],correct:"A",explanation:"PSI > 0.25 signals severe input distribution shift requiring retraining or recalibration."}],labFileName:"real_world_machine_learning_workflow_lab.py",teacherNote:"Production mastery starts with restraint: always build the fastest naive baseline, freeze your observation cutoff timestamp, pack transforms inside a single serialized Pipeline, and monitor live PSI drift."};function f(){return e.jsx(i,{...r,labCode:n,noteText:t,questions:a})}export{f as default};
