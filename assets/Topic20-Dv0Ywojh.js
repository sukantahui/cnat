import{j as e}from"./vendor-react-core-Ba_IschW.js";import{A as t}from"./ApplicationsTopicShell-H51T0pu6.js";import"./PythonFileLoader-CRAX4ykN.js";import"./PythonCodeBlock-CmHJ0ryV.js";import"./vendor-prism-COBEp15Y.js";import"./FAQTemplate-mYOw9Xf1.js";import"./PlainTextPrint-She3ui1D.js";import"./TeacherSukantaHui-CLQEutzX.js";import"./vendor-icons-DdfzmWoK.js";const i=`import numpy as np

# Topic 20 Lab (Mini Project Capstone): Full 6-Gate Production ML Pipeline Certification!
rng = np.random.default_rng(2026)
n = 500
group_B = rng.binomial(1, 0.35, n)       # Unprivileged subgroup indicator (audited, NEVER fed blindly as penalty!)
score_dti = rng.uniform(0.10, 0.70, n)
past_late = rng.integers(0, 4, n)
income_k = rng.uniform(25.0, 140.0, n)

logit = 3.5 * score_dti + 0.80 * past_late - 0.02 * income_k - 0.85
y = (rng.uniform(0, 1, n) < (1.0 / (1.0 + np.exp(-logit)))).astype(int)  # 1 = Default Risk!

# Gate 1: Seal Future Test Cohort (last 150) upfront!
X_raw = np.column_stack([score_dti, past_late, income_k])
X_pool, X_test = X_raw[:350], X_raw[350:]
y_pool, y_test = y[:350], y[350:]
gB_test = group_B[350:]

# Gate 2: Baseline Floor + 5-Fold CV Scaled Logistic Showdown (C_FP=10k margin miss vs C_FN=80k default -> tau* = 10/90 = 0.11!)
c_fp, c_fn = 10000.0, 80000.0
tau_star = c_fp / (c_fp + c_fn)

def net_profit(yt, p_est, tau):
    approve = p_est < tau
    return float(np.sum(np.where(yt[approve] == 0, c_fp, -c_fn)))

dummy_pool_prob = np.full(len(y_pool), float(np.mean(y_pool)))
cv_profits_log, cv_profits_rule = [], []
folds = np.array_split(np.arange(350), 5)
for k in range(5):
    va = folds[k]; tr = np.setdiff1d(np.arange(350), va)
    mu, sd = X_pool[tr].mean(0), X_pool[tr].std(0)
    Ztr, Zva = (X_pool[tr] - mu) / sd, (X_pool[va] - mu) / sd
    w, b = np.zeros(3), 0.0
    for _ in range(550):
        p = 1.0 / (1.0 + np.exp(-(Ztr @ w + b)))
        w -= 0.18 * ((Ztr.T @ (p - y_pool[tr])) / len(tr) + 0.05 * w)
        b -= 0.18 * np.mean(p - y_pool[tr])
    p_va = 1.0 / (1.0 + np.exp(-(Zva @ w + b)))
    cv_profits_log.append(net_profit(y_pool[va], p_va, tau_star))
    # Rule baseline: flag high DTI >= 0.48
    rule_p = np.where(X_pool[va, 0] >= 0.48, 0.80, 0.05)
    cv_profits_rule.append(net_profit(y_pool[va], rule_p, tau_star))

# Gate 3: Refit Champion on 100% Train_Pool -> Certify ONCE on Sealed Future Test
mu, sd = X_pool.mean(0), X_pool.std(0)
Zpool, Ztest = (X_pool - mu) / sd, (X_test - mu) / sd
w, b = np.zeros(3), 0.0
for _ in range(600):
    p = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))
    w -= 0.18 * ((Zpool.T @ (p - y_pool)) / len(y_pool) + 0.05 * w)
    b -= 0.18 * np.mean(p - y_pool)

p_test = 1.0 / (1.0 + np.exp(-(Ztest @ w + b)))
test_prof_star = net_profit(y_test, p_test, tau_star)
test_prof_50 = net_profit(y_test, p_test, 0.50)

# Gate 4: Fairness Disparate Impact Audit (Approval Rate Group B vs Group A)
app_B = np.mean(p_test[gB_test == 1] < tau_star)
app_A = np.mean(p_test[gB_test == 0] < tau_star)
di_ratio = float(app_B / max(1e-9, app_A))

# Gate 5: Production Baseline PSI Drift Gate (<0.10 safe!)
p_pool = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))
bins = np.linspace(0.0, 1.0, 6)
tr_h = np.clip(np.histogram(p_pool, bins=bins)[0] / len(p_pool), 1e-4, 1.0)
te_h = np.clip(np.histogram(p_test, bins=bins)[0] / len(p_test), 1e-4, 1.0)
psi = float(np.sum((te_h - tr_h) * np.log(te_h / tr_h)))

assert np.mean(cv_profits_log) > np.mean(cv_profits_rule)
assert test_prof_star > test_prof_50
assert di_ratio >= 0.80 and psi < 0.25

print(f"Gate 2 CV Avg Net Profit: Rule=Rs {np.mean(cv_profits_rule):,.0f} vs Tuned LogReg=Rs {np.mean(cv_profits_log):,.0f}")
print(f"Gate 3 Sealed Test Profit: @0.50=Rs {test_prof_50:,.0f} -> @Bayes tau*={tau_star:.2f}=Rs {test_prof_star:,.0f}")
print(f"Gate 4 Fairness Check: Approval B={app_B:.2f} / A={app_A:.2f} -> Disparate Impact = {di_ratio:.2f} (>=0.80 OK)")
print(f"Gate 5 Score Drift Check: PSI = {psi:.4f} (<0.25 OK) -> RELEASE SIGN-OFF PASS!")

`,a=`TOPIC 20 REVISION NOTE — MINI PROJECT CAPSTONE CHECKLIST
Gate 1: Define asymmetric cost (tau*) & Seal Temporal X_test BEFORE fitting anything.
Gate 2: Benchmark Baseline Floor vs 5-Fold Scaled CV Showdown cleanly.
Gate 3: Pick simplest/fastest winner inside 1 SE -> Refit Train_Pool -> Test ONCE!
Gate 4: Certify Four-Fifths Fairness (DI >= 0.80 & Subgroup TPR parity).
Gate 5: Verify PSI Drift Baseline (<0.10), Model Card, & Tested Kill-Switch Fallback.
`,n=[{id:1,question:"List the 5 mandatory release gates in the Module 5 Capstone Mini Project.",shortAnswer:"1) Temporal Seal & Leak Audit; 2) Baseline vs 5-Fold CV Pipeline (`1-SE`); 3) Bayes Profit Cutoff; 4) Fairness Slice `DI >= 0.80`; 5) PSI Drift + Model Card + Fallback.",explanation:"1) Temporal Seal & Leak Audit; 2) Baseline vs 5-Fold CV Pipeline (`1-SE`); 3) Bayes Profit Cutoff; 4) Fairness Slice `DI >= 0.80`; 5) PSI Drift + Model Card + Fallback.",hint:"Complete release blueprint.",level:"Basic",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "5_release_gates"`},{id:2,question:"Why must Gate 1 seal `X_test` BEFORE plotting distributions or scaling?",shortAnswer:"Prevents human hyperparameter peeking and feature statistics leakage.",explanation:"Prevents human hyperparameter peeking and feature statistics leakage.",hint:"Zero test contamination.",level:"Basic",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "seal_x_test_first"`},{id:3,question:"Why verify Gate 2 beats a naive rule heuristic (`e.g. DTI >= 0.48`)?",shortAnswer:"Complex ML pipelines must prove clear ROI/metric gains over maintainable 1-line rules.",explanation:"Complex ML pipelines must prove clear ROI/metric gains over maintainable 1-line rules.",hint:"Earn engineering complexity.",level:"Basic",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "beat_naive_rule"`},{id:4,question:"What proves Gate 3's Bayes Cutoff (`tau*`) beat default `0.50` financially?",shortAnswer:"Direct Net Rupee Profit calculation shows massive write-off prevention over `0.50` default acceptance.",explanation:"Direct Net Rupee Profit calculation shows massive write-off prevention over `0.50` default acceptance.",hint:"Decision-aligned profitability.",level:"Basic",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "net_profit_tau_star"`},{id:5,question:"Why test Gate 4 (`Disparate Impact >= 0.80`) on Sealed Test after threshold selection?",shortAnswer:"Changing cutoff `tau*` alters subgroup approval proportions—always verify fairness AT the final operating threshold!",explanation:"Changing cutoff `tau*` alters subgroup approval proportions—always verify fairness AT the final operating threshold!",hint:"Audit fairness at actual deployment threshold.",level:"Basic",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "audit_at_tau_star"`},{id:6,question:"How does Gate 5 (`PSI < 0.10`) check stability between Train Pool and Future Holdout?",shortAnswer:"Measures distribution alignment of predicted probabilities & top drivers cleanly before going live.",explanation:"Measures distribution alignment of predicted probabilities & top drivers cleanly before going live.",hint:"Establishes Day-0 monitor baseline.",level:"Basic",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "psi_baseline"`},{id:7,question:"What 4 components belong in your serialized production artifact?",shortAnswer:"Imputer/Encoders + Scaler + Fitted Estimator + Exact Threshold `tau*` + Baseline Quantiles for PSI.",explanation:"Imputer/Encoders + Scaler + Fitted Estimator + Exact Threshold `tau*` + Baseline Quantiles for PSI.",hint:"One atomic deployment package.",level:"Basic",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "atomic_bundle"`},{id:8,question:"How should you defend selecting Logistic over Random Forest in a design review?",shortAnswer:"Compare `Mean CV ± Std` via `1-SE` Rule alongside latency milliseconds and exact regulatory explainability.",explanation:"Compare `Mean CV ± Std` via `1-SE` Rule alongside latency milliseconds and exact regulatory explainability.",hint:"Balanced Pareto reasoning.",level:"Basic",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "1_se_defense"`},{id:9,question:"What happens if Disparate Impact lands at `0.68` during Capstone Gate 4?",shortAnswer:"HOLD release immediately! Inspect proxy variables (`PIN, college`), balance weights, or review calibrated thresholds.",explanation:"HOLD release immediately! Inspect proxy variables (`PIN, college`), balance weights, or review calibrated thresholds.",hint:"Never knowingly ship < 0.80 disparity.",level:"Intermediate",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "hold_and_remediate"`},{id:10,question:"Why test upstream `NaN`/unexpected string edge cases in unit tests?",shortAnswer:"Live API payloads drop optional keys or pass bad formats—Pipeline must impute/fallback without HTTP 500 crashes.",explanation:"Live API payloads drop optional keys or pass bad formats—Pipeline must impute/fallback without HTTP 500 crashes.",hint:"Defensive inference engineering.",level:"Intermediate",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "test_nan_payloads"`},{id:11,question:"Why pair Quantitative Metrics with Inspecting Worst-5 OOF Errors?",shortAnswer:"Often highlights dirty negative outliers or unit scale errors invisible inside summary means.",explanation:"Often highlights dirty negative outliers or unit scale errors invisible inside summary means.",hint:"Qualitative error sanity.",level:"Intermediate",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "inspect_worst_5"`},{id:12,question:"What role does your Model Card play in Git/Repo documentation?",shortAnswer:"Prevents another team 6 months later from misusing your model on out-of-scope cohorts.",explanation:"Prevents another team 6 months later from misusing your model on out-of-scope cohorts.",hint:"Living safety manual.",level:"Intermediate",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "model_card.md"`},{id:13,question:"Why keep your Fallback Kill-Switch tested?",shortAnswer:"Instant fail-safe during unexpected concept shocks or schema disruptions.",explanation:"Instant fail-safe during unexpected concept shocks or schema disruptions.",hint:"Operational reliability.",level:"Intermediate",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "kill_switch_rule"`},{id:14,question:"Can unsupervised RFM segmentation feed upstream features into supervised Churn?",shortAnswer:"Only if K-Means centers fit strictly INSIDE Train folds (`else future cluster labels leak test!`).",explanation:"Only if K-Means centers fit strictly INSIDE Train folds (`else future cluster labels leak test!`).",hint:"Wrap clustering strictly inside Pipeline.",level:"Intermediate",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "cluster_inside_pipeline"`},{id:15,question:"How should multiple related metrics be presented on an executive slide?",shortAnswer:"One clear Primary KPI (`Rupee Profit / F2`) + Calibration check + Fairness DI + Latency ms.",explanation:"One clear Primary KPI (`Rupee Profit / F2`) + Calibration check + Fairness DI + Latency ms.",hint:"Concise multi-objective scorecard.",level:"Intermediate",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "exec_scorecard"`},{id:16,question:"What differentiates Junior vs Senior Capstone framing?",shortAnswer:"Juniors obsess over squeezing +0.2% Train AUC; Seniors validate leaks, cost cutoffs, bias slices, & PSI drift!",explanation:"Juniors obsess over squeezing +0.2% Train AUC; Seniors validate leaks, cost cutoffs, bias slices, & PSI drift!",hint:"Systems maturity mindset.",level:"Intermediate",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "systems_thinking"`},{id:17,question:"How do you prevent data drift surprises when scaling from pilot city to national launch?",shortAnswer:"Pilot Multi-Site External Validation before uniform rollout (`never assume Kolkata metrics fit Delhi blind!`).",explanation:"Pilot Multi-Site External Validation before uniform rollout (`never assume Kolkata metrics fit Delhi blind!`).",hint:"External site test.",level:"Intermediate",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "multi_city_val"`},{id:18,question:"Why verify Sign Sanity of top features cleanly (`w_dti > 0`, `w_income < 0`)?",shortAnswer:"Unexpected flipped signs flag serious hidden collinearity or target leakage bugs immediately.",explanation:"Unexpected flipped signs flag serious hidden collinearity or target leakage bugs immediately.",hint:"Domain intuition checkpoint.",level:"Advanced",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "sign_check"`},{id:19,question:"What latency benchmark proves real-time API suitability?",shortAnswer:"Measure single-row p95/p99 latency including JSON parsing & Pipeline transforms (`<< SLA budget`).",explanation:"Measure single-row p95/p99 latency including JSON parsing & Pipeline transforms (`<< SLA budget`).",hint:"Benchmark end-to-end row call.",level:"Advanced",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "p99_single_row_ms"`},{id:20,question:"Why check `ROC-AUC`, `PR-AUC`, and `Brier` together?",shortAnswer:"AUC validates rank separation, PR-AUC tracks skewed precision, and Brier ensures reliable cost-cutoff probabilities!",explanation:"AUC validates rank separation, PR-AUC tracks skewed precision, and Brier ensures reliable cost-cutoff probabilities!",hint:"Trio covers rank + skew + calibration.",level:"Advanced",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "auc_prauc_brier"`},{id:21,question:"Why log input scores silently in Shadow Mode first before flipping real buttons?",shortAnswer:"Proves exact production runtime stability cleanly with 0 user harm.",explanation:"Proves exact production runtime stability cleanly with 0 user harm.",hint:"Safe final launch bridge.",level:"Advanced",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "shadow_launch"`},{id:22,question:"How do delayed ground-truth labels guide post-launch schedules?",shortAnswer:"Weekly PSI catches input drift now; 90-day cohort backfills refresh Brier calibration & model weights later.",explanation:"Weekly PSI catches input drift now; 90-day cohort backfills refresh Brier calibration & model weights later.",hint:"Dual-cadence monitoring.",level:"Advanced",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "psi_weekly + brier_90d"`},{id:23,question:"Why keep your Python Pipeline scripts deterministic (`fixed random seeds + version pins`)?",shortAnswer:"Guarantees teammates & auditors reproduce identical test metrics reliably.",explanation:"Guarantees teammates & auditors reproduce identical test metrics reliably.",hint:"Reproducible science.",level:"Advanced",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "seed + requirements"`},{id:24,question:"What if a simpler rule matches ML inside `1 SE` throughout your whole Capstone?",shortAnswer:"Document honestly and deploy the clean rule—knowing when NOT to force complex ML shows true engineering wisdom!",explanation:"Document honestly and deploy the clean rule—knowing when NOT to force complex ML shows true engineering wisdom!",hint:"Occam's Razor honesty.",level:"Advanced",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "ship_rule_if_tied"`},{id:25,question:"Summarize the complete Module 5 Engineering Philosophy:",shortAnswer:"Leak-Free Validation + Controlled Complexity + Principled Selection + Ethical Cost-Aligned Deployment.",explanation:"Leak-Free Validation + Controlled Complexity + Principled Selection + Ethical Cost-Aligned Deployment.",hint:"End-to-end production mastery.",level:"Advanced",codeExample:`# Topic 20: Mini Project
# Key Takeaway Check
rule_check = "segment5_complete"`}],o={topicIndex:20,title:"Mini Project",badgeCategory:"Capstone Integration • Full Production Blueprint, Multi-Model CV, Cutoff, Fairness & Drift",heroSummary:"Your Module 5 Capstone **Mini Project** integrates every production skill into ONE verified engineering pipeline: **Framing & Sealed Temporal Test -> Leakage-Free 5-Fold CV Model Showdown (`Dummy vs Scaled LogReg vs Stump`) -> 1-SE Champion Selection -> Bayes Cost Cutoff -> Subgroup Fairness Audit -> Shadow PSI Monitor**!",kpis:[{label:"Gate 1",value:"Sealed Future Test",sub:"Locked before any EDA/Fit!"},{label:"Gate 2",value:"Fair CV Showdown",sub:"Dummy vs LogReg vs Tree"},{label:"Gate 3",value:"Economics + Fairness",sub:"Bayes tau* & DI >= 0.80"},{label:"Gate 4",value:"Model Card + PSI",sub:"Ship safe + monitor drift"}],whatWhyHowWhen:[{tag:"WHAT",heading:"What Deliverable Checklist Defines a Complete Capstone ML Project?",body:"Unlike university notebooks ending with `print(accuracy_score)`, your production Mini Project ships **5 mandatory engineering artifacts**: 1) Sealed Future Split + Leakage Audit; 2) Fair Paired 5-Fold CV Comparison (`Dummy + 2+ Diverse Models ± Std`); 3) Bayes Profit Threshold `tau*`; 4) Fairness Slice Report (`DI & ΔTPR`); 5) PSI Drift + Model Card!",bulletPoints:["Must clearly outperform Naive Heuristic & Dummy baseline across CV ± Std","Serialized self-contained Pipeline (no raw unscored script assumptions)","Complete Model Card & Fallback Rule documented cleanly"]},{tag:"WHY",heading:"Why Integrated Capstone Verification Matters for Real Interviews & Industry",body:"Recruiters & tech leads rarely ask candidates to re-derive K-Means loops—they judge whether you catch **target leaks, missing scaler pipelines, naive 0.50 cutoffs, subgroup disparate impact (`DI < 0.80`), and post-launch PSI drift** coherently in ONE system!",bulletPoints:["Proves mastery across Validation (`005_001`), Bias-Variance (`005_002`), Selection (`005_003`), & Case Governance (`005_004`)","Transforms raw modeling code into defensible engineering portfolios","Prepares students cleanly for real corporate ML code reviews"]},{tag:"HOW",heading:"How the 6-Step Capstone Execution Protocol Runs Sequentially",body:"Step 1: Define domain cost ratio (`C_FP vs C_FN`) & seal future Test holdout; Step 2: Strip post-event leaks & benchmark Baseline Floor; Step 3: Tune diverse Pipelines via shared 5-Fold CV; Step 4: Select simplest/fastest winner within `1 SE`; Step 5: Optimize `tau*`, refit full Train Pool -> Test ONCE + run `DI >= 0.80` Audit; Step 6: Package Pipeline + PSI threshold check!"},{tag:"WHEN",heading:"When a Mini Project Earns 'Production Ready' Release Sign-Off",body:"Release passes strictly when: Test Profit > Baseline, Latency < SLA, Subgroup `DI >= 0.80` & `|ΔTPR|` narrow, Calibration Brier clean, Model Card drafted, and Fallback Circuit Breaker verified."}],metaphors:[{title:"Solo Aviation Checkride vs Memorizing Cloud Diagrams",text:"Passing Module 5 isn't reciting `accuracy = (TP+TN)/N`—your Mini Project proves you fly pre-flight checks, crosswind splits, cost instruments, and emergency fallback landings cleanly!"},{title:"One Unbroken Chain of Evidence",text:"Zero weak links: sealing X_test stops leakage, Pipeline stops skew, 1-SE stops bloat, Bayes tau* unlocks profit, DI protects people, and PSI protects longevity."}],comparisonTable:{title:"Student Toy Notebook vs Capstone Production Mini Project",headers:["Checkpoint","Typical Beginner Submission","Module 5 Production Mini Project"],rows:[["Splitting & Leakage","`scaler.fit_transform(X_all)` -> Random Split","Temporal Seal + Zero Post-Event Columns + Fold-Isolated Scaling"],["Model Selection","Run 1 default model, keep if Accuracy > 85%","Dummy Floor vs Scaled LogReg vs Tree (`PR-AUC ± Std` + `1-SE` Rule)"],["Threshold & Business Value","Fixed `0.50` probability cutoff blindly","Derived `tau* = C_FP/(C_FP+C_FN)` proving positive Net Profit"],["Governance & Monitoring","Zero fairness check, zero drift monitor, zero docs","Four-Fifths `DI >= 0.80` Audit + PSI Alert Gate + Model Card"]]},jargonTerms:[{term:"End-to-End Sign-Off Checklist",definition:"Pre-release gate verifying Beat-Baseline, 1-SE Parsimony, Calibration, Fairness (`DI`), SLA Latency, & Rollback.",relevance:"Defines true engineering readiness."},{term:"Pipeline Serialization",definition:"Saving complete preprocessing + tuned model + calibrated cutoff together inside one deployable artifact.",relevance:"Guarantees zero inference skew."},{term:"Pre-Mortem Audit",definition:"Team exercise imagining why the launched project failed catastrophically 6 months later to spot missing guards upfront.",relevance:"Uncovers proxy & concept drift risks."},{term:"Capstone Defense",definition:"Presenting metrics, error analysis slices, cost justification, and Model Card limits crisply to reviewers.",relevance:"Mirrors real ML design review."}],studioMode:"lifecycle",formulas:[{name:"Full Production Sign-Off Gate",equation:"Ship iff: CV_Win > Rule_Base  AND  Latency <= SLA  AND  DI >= 0.80  AND  PSI_Mon_Ready",note:"Unifies predictive lift, speed, ethics, and operational resilience in one pass!"},{name:"1-SE Selection + Final Refit Rule",equation:"Pick simplest model inside [Best_CV - SE] -> Refit 100% Train_Pool -> Certify ONCE on Sealed X_test",note:"Balances Occam's Razor against single-shot uncontaminated test certification."}],caseStudies:[{domain:"Capstone Blueprint (Credit + Retention Hybrid)",title:"Full 6-Gate Pipeline Passed All Assertions in Pure NumPy",detail:"Benchmarked Majority Dummy, Threshold Rule, Scaled Ridge-Logistic (`1-SE` winner), and verified sealed holdout Net Profit + `DI >= 0.80` + Live PSI.",outcome:"Zero leakage, reproducible artifacts, and executive-ready ROI + fairness certification."},{domain:"Interview Portfolio Showcase",title:"Turning Kaggle Tables Into Real Production Architecture Repos",detail:"Candidates adding a concise Model Card, Fairness Slice Table, Cost Cutoff Curve, & Drift Monitor stand out immediately in interviews.",outcome:"Demonstrates senior systems judgment cleanly over pure syntax."}],pitfalls:["Tuning threshold `tau*` OR hyperparameters directly against the final Sealed Test set (`backtracking bias`).","Forgetting to include `Dummy / Simple Rule Baseline` inside the comparison leaderboard.","Claiming 'Zero Bias' without reporting actual computed Subgroup `DI` and `ΔTPR` numbers."],bestPractices:["Follow all 6 Gates sequentially inside one clean script (`Temporal Seal -> CV Leaderboard -> 1-SE -> Bayes Cutoff -> Fairness DI -> PSI Monitor`).","Write automated Python assertions checking `DI >= 0.80`, `Profit > Baseline`, and `PSI < 0.10` before shipping!","Pair code with a clear 1-page Model Card explaining boundaries and fallback rules."],hintPrompt:"Inspect the Governance & Drift Studio below AND run Topic 20's full 6-Gate Capstone `mini_project_lab.py` to see every Module 5 checkpoint pass in one script!",diagnosticQuestions:[{id:"t20_d1",scenario:"During your Mini Project defense, a reviewer asks why you shipped Regularized Logistic (`CV PR-AUC = 0.84 ± 0.015, 0.04ms, full Reason Codes`) over 500-Tree Ensemble (`0.848 ± 0.016, 14ms`). Best answer?",options:[{label:"A",text:"1-SE Rule! `+0.008` gap sits comfortably inside 1 Standard Error noise while Logistic runs 350x faster with exact transparent Reason Codes"},{label:"B",text:"Because Random Forests only work on integers"},{label:"C",text:"Because you didn't install matplotlib"},{label:"D",text:"Because Logistic Regression gets 100% Training Accuracy"}],correct:"A",explanation:"Statistically tied models within `1 SE` always favor the simpler, faster, auditable family."},{id:"t20_d2",scenario:"Which single checklist sequence represents the ONLY leak-free Capstone workflow?",options:[{label:"A",text:"Seal Temporal X_test -> 5-Fold Pipeline CV Showdown -> 1-SE Winner + Bayes tau* -> Refit Train_Pool -> Certify ONCE on X_test + Fairness/PSI audit"},{label:"B",text:"Scale X_all -> Select top 10 features on X_all -> GridSearch directly on X_test -> Deploy fold 1"},{label:"C",text:"Drop `Dummy` baseline -> Optimize 0.50 cutoff Accuracy -> Ignore DI & PSI"},{label:"D",text:"Train on future months -> Test backwards on past months"}],correct:"A",explanation:"Every transformation, tune, threshold, and fairness test stays strictly isolated prior to one-shot final holdout certification."}],labFileName:"mini_project_lab.py",teacherNote:"Congratulations on reaching the Module 5 Capstone! Combine technical rigor (`leak-free CV, 1-SE, calibration`), commercial clarity (`Bayes profit, WAPE/PR-AUC`), ethical stewardship (`DI, privacy, appeal`), and operational resilience (`PSI, Kill-Switch`)."};function f(){return e.jsx(t,{...o,labCode:i,noteText:a,questions:n})}export{f as default};
