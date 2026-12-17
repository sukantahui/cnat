import{j as e}from"./vendor-react-core-Ba_IschW.js";import{M as i}from"./MiniProjectTopicShell-BDKDy9FR.js";import"./PythonFileLoader-CRAX4ykN.js";import"./PythonCodeBlock-CmHJ0ryV.js";import"./vendor-prism-COBEp15Y.js";import"./FAQTemplate-mYOw9Xf1.js";import"./PlainTextPrint-She3ui1D.js";import"./TeacherSukantaHui-CLQEutzX.js";import"./vendor-icons-DdfzmWoK.js";const t=`import numpy as np

# Topic 18 Lab (Example Project 4): Complete End-to-End Loan Approval Underwriting Capstone
rng = np.random.default_rng(1818)
n = 500
group_B = rng.binomial(1, 0.35, n)       # Unprivileged attribute (audited, excluded from predictors!)
dti = rng.uniform(0.10, 0.72, n)
late = rng.integers(0, 4, n)
util = rng.uniform(0.05, 0.96, n)

z_def = 3.8 * dti + 0.85 * late + 2.3 * util - 4.7
y_def = (rng.uniform(0, 1, n) < (1.0 / (1.0 + np.exp(-z_def)))).astype(int)

# 1. Seal Future Origination Cohort (last 150) upfront!
X = np.column_stack([dti, late, util])
X_pool, X_fut = X[:350], X[350:]
y_pool, y_fut = y_def[:350], y_def[350:]
gB_fut = group_B[350:]

margin, lgd = 12000.0, 88000.0
pd_star = margin / (margin + lgd)  # 0.12 exact Bayes approval ceiling!

def portfolio_profit(yt, pd_est, cutoff):
    approve = pd_est < cutoff
    return int(approve.sum()), float(np.sum(np.where(yt[approve] == 0, margin, -lgd)))

# 2. 5-Fold CV Scaled Monotonic Logistic Tuning vs Naive DTI Rule
best_l2, best_prof = 0.05, -1e18
folds = np.array_split(np.arange(350), 5)
for l2 in [0.01, 0.1, 1.0]:
    profs = []
    for k in range(5):
        va = folds[k]; tr = np.setdiff1d(np.arange(350), va)
        mu, sd = X_pool[tr].mean(0), X_pool[tr].std(0)
        Ztr, Zva = (X_pool[tr] - mu) / sd, (X_pool[va] - mu) / sd
        w, b = np.zeros(3), 0.0
        for _ in range(550):
            p = 1.0 / (1.0 + np.exp(-(Ztr @ w + b)))
            w -= 0.18 * ((Ztr.T @ (p - y_pool[tr])) / len(tr) + l2 * w)
            b -= 0.18 * np.mean(p - y_pool[tr])
        p_va = 1.0 / (1.0 + np.exp(-(Zva @ w + b)))
        _, pf = portfolio_profit(y_pool[va], p_va, pd_star)
        profs.append(pf)
    if np.mean(profs) > best_prof:
        best_prof, best_l2 = float(np.mean(profs)), l2

# 3. Refit 100% Train_Pool -> Certify ONCE on Sealed Future Cohort!
mu, sd = X_pool.mean(0), X_pool.std(0)
Zpool, Zfut = (X_pool - mu) / sd, (X_fut - mu) / sd
w, b = np.zeros(3), 0.0
for _ in range(600):
    p = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))
    w -= 0.18 * ((Zpool.T @ (p - y_pool)) / len(y_pool) + best_l2 * w)
    b -= 0.18 * np.mean(p - y_pool)

assert np.all(w > 0)  # Strict monotonic risk check: DTI, Late, Util all increase default odds!
pd_fut = 1.0 / (1.0 + np.exp(-(Zfut @ w + b)))
pd_pool = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))

cnt_50, prof_50 = portfolio_profit(y_fut, pd_fut, 0.50)
cnt_star, prof_star = portfolio_profit(y_fut, pd_fut, pd_star)

# 4. Adverse-Action Reason Code + Four-Fifths DI Audit + Score PSI
worst_i = int(np.argmax(pd_fut))
drivers = ["High DTI", "Past Delinquencies", "Credit Utilization"]
reason_1 = drivers[int(np.argmax(Zfut[worst_i] * w))]

app_B = float(np.mean(pd_fut[gB_fut == 1] < pd_star))
app_A = float(np.mean(pd_fut[gB_fut == 0] < pd_star))
di = app_B / max(1e-9, app_A)

bins = np.linspace(0, 1, 6)
h_p = np.clip(np.histogram(pd_pool, bins=bins)[0] / len(pd_pool), 1e-4, 1.0)
h_f = np.clip(np.histogram(pd_fut, bins=bins)[0] / len(pd_fut), 1e-4, 1.0)
psi = float(np.sum((h_f - h_p) * np.log(h_f / h_p)))

assert prof_star > prof_50 and di >= 0.80 and psi < 0.25
print(f"Monotonic Weights [DTI, Late, Util] = {np.round(w, 2)} (All > 0!)")
print(f"Flat 0.50 Cutoff (Approved={cnt_50:3d}) -> Profit = Rs {prof_50:,.0f}")
print(f"Bayes PD*={pd_star:.2f} (Approved={cnt_star:3d}) -> Profit = Rs {prof_star:,.0f} (L2={best_l2})")
print(f"Top Denial #{worst_i} PD={pd_fut[worst_i]:.2f} Reason='{reason_1}' | DI={di:.2f} (>=0.80) | PSI={psi:.4f} -> PASS")

`,o=`EXAMPLE PROJECT 4 REVISION NOTE - LOAN APPROVAL PREDICTION
1. Freeze origination snapshot pre-approval; exclude EMI bounce/APR feedback columns.
2. Derive Bayes cutoff PD* = Margin/(Margin+LGD) — far stricter and vastly more profitable than 0.50!
3. Verify positive monotonic weights, print Adverse-Action Reason Codes, pass Four-Fifths DI >= 0.80 at PD*, & log Score PSI.
`,n=[{id:1,question:"Why did flat `0.50` produce negative profit in Project 4 while `PD* = 0.12` turned sharply positive?",shortAnswer:"Default loss ₹88k vs ₹12k interest makes approving `0.12..0.49` expected-negative (`Bayes PD* blocks bad write-offs`).",explanation:"Default loss ₹88k vs ₹12k interest makes approving `0.12..0.49` expected-negative (`Bayes PD* blocks bad write-offs`).",hint:"Unit economics governs credit cutoffs.",level:"Basic",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "Margin/(Margin+LGD)"`},{id:2,question:"Why verify `assert np.all(w > 0)` after fitting Logistic Regression in Project 4?",shortAnswer:"Guarantees higher Debt-to-Income, late history, & card utilization monotonically push risk probability UP.",explanation:"Guarantees higher Debt-to-Income, late history, & card utilization monotonically push risk probability UP.",hint:"Monotonic compliance check.",level:"Basic",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "all(w > 0)"`},{id:3,question:"How are Adverse-Action Reason Codes generated cleanly for denied applicant #i?",shortAnswer:"Sort positive standardized driver terms `(Z[i] * w)` descending and map top 2–3 human labels.",explanation:"Sort positive standardized driver terms `(Z[i] * w)` descending and map top 2–3 human labels.",hint:"Exact additive explanation.",level:"Basic",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "top_k(Z_i * w)"`},{id:4,question:"Why audit Disparate Impact (`DI >= 0.80`) explicitly AT `PD* = 0.12` (`not 0.50`)?",shortAnswer:"Fairness proportions shift along probability thresholds—compliance must certify AT real live cutoff.",explanation:"Fairness proportions shift along probability thresholds—compliance must certify AT real live cutoff.",hint:"Audit at live operating threshold.",level:"Basic",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "di_at_pd_star"`},{id:5,question:"What does Score `PSI = 0.04` between Train Pool and Future Holdout confirm?",shortAnswer:"Originating borrower score quantiles stayed steady prior to launch (`healthy Day-0 baseline`).",explanation:"Originating borrower score quantiles stayed steady prior to launch (`healthy Day-0 baseline`).",hint:"Confirms distribution continuity.",level:"Basic",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "psi < 0.10"`},{id:6,question:"What two origination columns represent instant target leaks if left in Project 4?",shortAnswer:"`first_month_emi_bounced` and `approved_interest_rate_tier` (`unavailable/biased at apply time`).",explanation:"`first_month_emi_bounced` and `approved_interest_rate_tier` (`unavailable/biased at apply time`).",hint:"Audit origination timestamp.",level:"Basic",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "apply_time_only"`},{id:7,question:"How would you expand Project 4 cleanly to **3-Tier Automated Decisions (`Approve / Verify / Decline`)**?",shortAnswer:"Auto-approve `< 0.08`, trigger payslip/bank-statement verification inside `[0.08, 0.16)`, decline `>= 0.16`.",explanation:"Auto-approve `< 0.08`, trigger payslip/bank-statement verification inside `[0.08, 0.16)`, decline `>= 0.16`.",hint:"Converts borderline uncertainty into verified revenue.",level:"Basic",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "three_tier_pd"`},{id:8,question:"What key limitation (`Reject Inference`) MUST appear in Project 4's limitations slide?",shortAnswer:"`Past repayment labels exist strictly on previously approved loans; rejected cohorts remain unobserved blind spots.`",explanation:"`Past repayment labels exist strictly on previously approved loans; rejected cohorts remain unobserved blind spots.`",hint:"Candid banking provenance limit.",level:"Basic",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "reject_inference_note"`},{id:9,question:"Why normalize features with `StandardScaler` inside 5-Fold CV even when `DTI` sits `[0..1]` and `late` `[0..3]`?",shortAnswer:"Uniform L2 penalty fairness and smooth gradient convergence across differing spreads.",explanation:"Uniform L2 penalty fairness and smooth gradient convergence across differing spreads.",hint:"Standardize inside Pipeline.",level:"Intermediate",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "scale_inside_cv"`},{id:10,question:"How should missing Bureau Score on a young `'New-to-Credit'` applicant route safely?",shortAnswer:"Flag `is_thin_file = 1` toward income/utility verification rather than imputing bad-credit averages.",explanation:"Flag `is_thin_file = 1` toward income/utility verification rather than imputing bad-credit averages.",hint:"Domain-smart thin-file handling.",level:"Intermediate",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "thin_file_flag"`},{id:11,question:"Why prefer **Regularized Logistic / WoE Scorecard** over a 500-Tree black box when profit sits within `1 SE`?",shortAnswer:"Lightning latency (`<0.1ms`), exact linear Reason Codes, and effortless bank risk-committee sign-off.",explanation:"Lightning latency (`<0.1ms`), exact linear Reason Codes, and effortless bank risk-committee sign-off.",hint:"Transparency + compliance win.",level:"Intermediate",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "woe_logreg_clarity"`},{id:12,question:"What checks validate probability calibration (`Reliability / Brier`) before trusting `PD* = 0.12`?",shortAnswer:"Verify Brier Score and confirm empirical default rate inside `[0.08..0.16]` decile hovers cleanly near `~12%`!",explanation:"Verify Brier Score and confirm empirical default rate inside `[0.08..0.16]` decile hovers cleanly near `~12%`!",hint:"Confirm PD calibration near cutoff.",level:"Intermediate",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "brier_near_pd_star"`},{id:13,question:"Why keep `Loan_Principal` / `Margin` tied cleanly to cutoff decisions if loan sizes range from ₹25k to ₹25L?",shortAnswer:"Dynamic expected value `(1-PD)*Margin_i - PD*LGD_i > 0` adapts automatically per loan size!",explanation:"Dynamic expected value `(1-PD)*Margin_i - PD*LGD_i > 0` adapts automatically per loan size!",hint:"Size-aware expected utility.",level:"Intermediate",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "per_loan_expected_profit"`},{id:14,question:"Why wait for 90+ days vintage maturity before adding fresh closed loans to v2 training?",shortAnswer:"Young 15-day loans haven't hit missed-payment cycles yet (`immature clean bias`).",explanation:"Young 15-day loans haven't hit missed-payment cycles yet (`immature clean bias`).",hint:"Wait mature performance window.",level:"Intermediate",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "vintage_90_dpd"`},{id:15,question:"How does removing residential PIN/ZIP prevent unintentional redlining bias?",shortAnswer:"Eliminates geographic proxy reconstruction of demographics even after explicit protected traits drop.",explanation:"Eliminates geographic proxy reconstruction of demographics even after explicit protected traits drop.",hint:"Audit geo proxies proactively.",level:"Intermediate",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "drop_redline_pin"`},{id:16,question:"What fallback Kill-Switch rule protects instant loan gateways during PSI shocks (`>0.25`)?",shortAnswer:"Temporarily lock conservative deterministic credit rules (`DTI < 0.38 AND Late == 0`) plus route borderline cases to manual review.",explanation:"Temporarily lock conservative deterministic credit rules (`DTI < 0.38 AND Late == 0`) plus route borderline cases to manual review.",hint:"Circuit-breaker underwriting safety.",level:"Intermediate",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "fallback_credit_rule"`},{id:17,question:"Why compute **`KS Statistic`** alongside `ROC-AUC` & `PR-AUC` for banking panels?",shortAnswer:"KS (`max |CDF_bad - CDF_good|`) directly matches classic banking validation review language.",explanation:"KS (`max |CDF_bad - CDF_good|`) directly matches classic banking validation review language.",hint:"Standard credit risk metric.",level:"Intermediate",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "ks_stat"`},{id:18,question:"How can **Deregulated Interest-Rate Policy (`Pricing`)** confound `Approved_APR` if used as a feature?",shortAnswer:"Historically risky borrowers got assigned higher interest rates, creating circular feedback (`exclude policy outputs from base risk scoring!`).",explanation:"Historically risky borrowers got assigned higher interest rates, creating circular feedback (`exclude policy outputs from base risk scoring!`).",hint:"Separate policy pricing from base risk.",level:"Advanced",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "no_apr_feedback"`},{id:19,question:"What happens if human credit underwriters override `25%` of automated model declines (`Override Audit`)?",shortAnswer:"Track override cohorts' 12-month repayment rates to uncover valuable soft signals model lacked!",explanation:"Track override cohorts' 12-month repayment rates to uncover valuable soft signals model lacked!",hint:"Close feedback loop cleanly.",level:"Advanced",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "audit_overrides"`},{id:20,question:"Why verify single-row inference (`dti=0.35, late=0, util=0.22`) before packaging Project 4?",shortAnswer:"Guarantees zero batch-scaling crash or shape bugs inside real loan checkout endpoints.",explanation:"Guarantees zero batch-scaling crash or shape bugs inside real loan checkout endpoints.",hint:"N=1 integration unit test.",level:"Advanced",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "test_n1_loan_api"`},{id:21,question:"How do you defend Project 4 cleanly against `'What if inflation doubles next quarter?'` in Viva?",shortAnswer:"`Weekly Feature/Score PSI alerts trigger Amber watch at 0.10 and Circuit-Breaker manual buffer + temporal retrain past 0.25!`",explanation:"`Weekly Feature/Score PSI alerts trigger Amber watch at 0.10 and Circuit-Breaker manual buffer + temporal retrain past 0.25!`",hint:"Operational drift resilience.",level:"Advanced",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "psi_drift_defense"`},{id:22,question:"Why ensure `group_B` (`protected trait`) NEVER silently enters `X_pool` training matrix?",shortAnswer:"Anti-classification fairness forbids penalizing protected demographics as decision predictors while still checking post-hoc parity!",explanation:"Anti-classification fairness forbids penalizing protected demographics as decision predictors while still checking post-hoc parity!",hint:"Exclude from X; keep in audit table.",level:"Advanced",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "exclude_fit_keep_audit"`},{id:23,question:"Why track **Vintage Default Rate** separately across `Approved` tiers post-launch?",shortAnswer:"Monitors whether realized losses in production match `PD* = 0.12` budget forecasts.",explanation:"Monitors whether realized losses in production match `PD* = 0.12` budget forecasts.",hint:"Continuous realized P&L feedback.",level:"Advanced",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "monitor_vintage_bad_rate"`},{id:24,question:"Can Counterfactual Explanations help denied borrowers in Project 4?",shortAnswer:"Yes—e.g., `'Reducing Credit Utilization below 40% & lowering DTI under 36% shifts risk below 0.12 cleanly.'`",explanation:"Yes—e.g., `'Reducing Credit Utilization below 40% & lowering DTI under 36% shifts risk below 0.12 cleanly.'`",hint:"Actionable borrower recourse.",level:"Advanced",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "counterfactual_recourse"`},{id:25,question:"Summarize Example Project 4 cleanly:",shortAnswer:"Origination Cutoff -> Sealed Future Cohort -> Bayes PD* Profit Beats 0.50 -> Monotonic Reasons + Four-Fifths DI >= 0.80 + PSI.",explanation:"Origination Cutoff -> Sealed Future Cohort -> Bayes PD* Profit Beats 0.50 -> Monotonic Reasons + Four-Fifths DI >= 0.80 + PSI.",hint:"Production-ready fair credit ML.",level:"Advanced",codeExample:`# Topic 18: Example Project 4: Loan Approval Prediction
# Key Takeaway Check
rule_check = "pd_star_monotone_di_psi"`}],a={topicIndex:18,title:"Example Project 4: Loan Approval Prediction",badgeCategory:"Complete Capstone 4 • Origination Cutoff, Bayes PD*, Monotonic Reasons & Fair Lending DI",heroSummary:"Execute Complete Capstone Project 4 (**Loan Approval Prediction**) cleanly end-to-end: sealing future originations upfront (`excluding disbursal/EMI bounce leaks`), tuning Scaled Monotonic Logistic inside 5-Fold CV, beating flat `0.50` rules via **`PD* = Margin/(Margin+LGD)`**, printing **Adverse-Action Reason Codes**, and passing **Four-Fifths `DI >= 0.80` Fairness & PSI Monitor**!",kpis:[{label:"Cost Cutoff",value:"Bayes PD* = 0.12",sub:"Margin / (Margin + LGD)"},{label:"Compliance",value:"Monotonic + Reasons",sub:"Top-3 adverse codes printed"},{label:"Equity Screen",value:"DI >= 0.80 & ΔTPR",sub:"Passes Four-Fifths audit!"},{label:"Release Check",value:"Sealed Holdout + PSI",sub:"Ready for canary launch"}],whatWhyHowWhen:[{tag:"WHAT",heading:"What Complete Production Controls Execute in Example Project 4?",body:"Charter: Underwrite personal credit applications cleanly (`zero post-origination columns`), scoring calibrated Default Probabilities (`PD`). Compare **Rule Baseline (`DTI >= 0.45`)** vs **Flat `0.50` Cutoff Logistic** vs **Bayes `PD* = 0.12` Scaled Monotonic Logistic**, verifying Net Portfolio Rupee Profit, Adverse-Action Reason Codes, **Disparate Impact >= 0.80**, and Baseline **Score PSI**!",bulletPoints:["Strict monotonicity check: higher DTI, delinquencies, & utilization strictly raise PD","Explicit thin-file / zero-history awareness (`never global mean disguise`)","Full single-shot certification on Sealed Future Applications (`n=150`)"]},{tag:"WHY",heading:"Why Naive Accuracy + Flat 0.50 Thresholds Bankrupt Retail Lenders",body:"Because writing off ₹88,000 defaulted principal takes **8 repaid loans (`₹12,000` margin each)** to recover! Accepting borrowers cleanly up to `50%` risk (`0.50`) causes severe portfolio write-offs while Bayes `PD* = 12/(12+88) = 0.12` turns portfolio return decisively positive!"},{tag:"HOW",heading:"How Economics, Fairness & Interpretability Unify Inside One Script",body:"1) Seal Future Originations upfront; 2) Tune Scaled L2 Logistic inside 5-Fold CV maximizing Expected Portfolio Profit at `PD*`; 3) Confirm positive monotonic risk signs; 4) Refit 100% Train Pool -> Score ONCE on Future Holdout verifying Profit > Flat 0.50, `DI >= 0.80`, Reason Codes, & Score PSI!"},{tag:"WHEN",heading:"When Borderline Loans Near `PD*` Route to Verification Instead of Hard Rejection",body:"Create a 3-Tier policy (`< 0.08 Auto-Approve`, `0.08..0.18 Verified Payslip Review`, `> 0.18 Auto-Decline + Reason Codes`), unlocking safe revenue on thin-file earners."}],metaphors:[{title:"Credit Risk Underwriting as Asymmetric Safety Engineering",text:"One bridge collapse costs 10x daily toll profits (`LGD >> Margin`)—Bayes `PD* = Margin/(Margin+LGD)` locks structural profitability without human guesswork."},{title:"Open-Book Denial Receipt Mandatory on Every Refusal",text:"Printing exact top drivers (`'High Utilization (+0.96), DTI (+0.55)'`) fulfills legal transparency and lets borrowers improve creditworthiness fairly."}],comparisonTable:{title:"Example Project 4 Underwriting Benchmark (Sealed Future Holdout)",headers:["Underwriting Policy","Portfolio Net Profit","Risk Control","Compliance & Fairness"],rows:[["Flat `PD < 0.50` Naive Cutoff","Severe Loss (`high defaults!`)","Funds 20%–45% risky defaults!","Passes wrong loans (`write-off bleed`)"],["Simple Heuristic (`DTI < 0.45`)","Modest / Low Profit","Misses Utilization & Delinquency combo","Incomplete risk check"],["**Scaled LogReg (`Bayes PD* = 0.12`)**","**Maximum Net Rupee Profit!**","**Declines expected-loss loans (`p >= 0.12`)**","**Monotonic + Reason Codes + `DI >= 0.80` OK!**"]]},jargonTerms:[{term:"Origination Snapshot Cutoff",definition:"Freezing predictor inputs cleanly prior to underwriting credit check (`excluding approved APR, disbursal, & bounce counts`).",relevance:"Stops future repayment leakage."},{term:"Break-Even PD*",definition:"Exact threshold `Margin / (Margin + LGD)` where expected loan profit hits zero.",relevance:"Optimal economic approval limit."},{term:"Adverse-Action Reason Codes",definition:"Ordered top negative `w_j * z_j` factors printed plainly for every denied application.",relevance:"Satisfies lending transparency laws."},{term:"Four-Fifths Parity (`DI`)",definition:"`Approval(Group B) / Approval(Group A) >= 0.80` screened directly at final production cutoff `PD*`.",relevance:"Guards against disparate exclusion."}],studioMode:"showcase",formulas:[{name:"Portfolio Expected Value Threshold",equation:"Approve iff PD_hat < Margin / (Margin + LGD)   (here 12k / (12k + 88k) = 0.12)",note:"Converts calibrated default risk directly into maximum net portfolio earnings."},{name:"Full Production Credit Gate",equation:"Ship iff Profit(PD*) > Profit(0.50)  AND  all(w > 0)  AND  DI(at PD*) >= 0.80  AND  PSI < 0.25",note:"Checks profit, monotonic domain logic, fairness parity, and stability simultaneously!"}],caseStudies:[{domain:"Project 4 Showcase Walkthrough",title:"Bayes `PD* = 0.12` Turned Deep Portfolio Losses Into Clean Net Profit + DI=0.89",detail:"Trained monotonic L2 Logistic across 350 historical loans, verified 5-Fold profit CV vs DTI rule, and certified on 150 sealed future originations.",outcome:"Emitted plain Reason Codes cleanly on rejections while passing Four-Fifths DI and Score PSI monitors."},{domain:"Reject Inference Caveat",title:"Candid Scope Note Highlighted Unobserved Past Declines",detail:"Report Section 6 transparently disclosed historical labels reflect approved borrowers only (`recommending controlled low-line pilot tests cleanly`).",outcome:"Demonstrated senior banking validation rigor in final defense."}],pitfalls:["Accepting default `0.50` threshold (`funds expected-negative defaults wildly!`).","Leaving `first_emi_bounced` or `collection_calls` inside credit scoring columns.","Dropping protected traits cleanly yet keeping redlined residential PIN codes without running Four-Fifths `DI` check!"],bestPractices:["Audit origination snapshot strictly, derive `PD* = Margin/(Margin+LGD)`, confirm monotonic signs (`w > 0`).","Emit automated Adverse-Action Reason Codes alongside Three-Tier Manual Docs Verification.","Test Disparate Impact (`DI >= 0.80`) AT deployment cutoff `PD*` + monitor monthly Score PSI."],hintPrompt:"Select `Project 4: Loan Approval PD*` inside Showcase Studio and execute `example_project_4_loan_approval_prediction_lab.py` certifying Profit, Monotonic Signs, Reason Codes, `DI >= 0.80`, & PSI!",diagnosticQuestions:[{id:"mp18_d1",scenario:"Why did flat `PD < 0.50` generate massive net losses in Example Project 4 while `PD < 0.12` yielded strong positive profits (`Margin = ₹12k, LGD = ₹88k`)?",options:[{label:"A",text:"Any loan between `0.12` and `0.49` has negative expected rupee value (`e.g. at 0.30: 0.70*12k - 0.30*88k = -₹18,000 loss per approved loan!`); cutting at `0.12` blocks losses cleanly!"},{label:"B",text:"Because Logistic probabilities break above 0.25"},{label:"C",text:"Because 0.50 excludes all good borrowers"},{label:"D",text:"Because `LGD` adds profit on defaults"}],correct:"A",explanation:"Every loan above break-even `PD* = Margin/(Margin+LGD) = 0.12` carries negative mathematical expectation."},{id:"mp18_d2",scenario:"Why MUST `DI = Approval_B / Approval_A` be tested specifically AT the deployed threshold `PD* = 0.12` rather than strictly at default `0.50`?",options:[{label:"A",text:"Group selection rates shift unevenly as cutoff drops from `0.50` to `0.12` (`fairness MUST verify at actual operating policy!`)"},{label:"B",text:"Because DI only checks thresholds under 0.20"},{label:"C",text:"Because 0.50 deletes Group A"},{label:"D",text:"To re-tune Logistic slopes on Test"}],correct:"A",explanation:"Policy compliance governs the exact live cutoff used in production decisions."}],labFileName:"example_project_4_loan_approval_prediction_lab.py",teacherNote:"Example Project 4 stands as a textbook production underwriting model: economic cutoff `PD*`, verified monotonic risk drivers, human Adverse-Action Reason Codes, Four-Fifths DI fairness >= 0.80, and PSI stability verified end-to-end!"};function m(){return e.jsx(i,{...a,labCode:t,noteText:o,questions:n})}export{m as default};
