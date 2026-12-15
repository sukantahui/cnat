import{j as e}from"./vendor-react-core-Ba_IschW.js";import{M as a}from"./MiniProjectTopicShell-dWUWS2bW.js";import"./PythonFileLoader-CRAX4ykN.js";import"./PythonCodeBlock-CmHJ0ryV.js";import"./vendor-prism-COBEp15Y.js";import"./FAQTemplate-mYOw9Xf1.js";import"./PlainTextPrint-She3ui1D.js";import"./TeacherSukantaHui-D-JmsjbK.js";import"./vendor-icons-DhXH8U71.js";const i=`import numpy as np

# Topic 15 Lab (Example Project 1): Complete End-to-End House Price AVM Pipeline (Zero Leak + Expm1 INR!)
rng = np.random.default_rng(1515)
n = 360
sqft = rng.uniform(550.0, 3400.0, n)
metro_km = rng.uniform(0.2, 9.0, n)
age_yr = rng.uniform(0.0, 30.0, n)

# True multiplicative real-estate market curve (skewed right tail up to luxury tier!)
log_y = 3.25 + 0.00058 * sqft - 0.085 * metro_km - 0.014 * age_yr + rng.normal(0, 0.10, n)
price_lakhs = np.exp(log_y)

# 1. Seal Chronological Future Year Holdout (last 90 recent sales) upfront!
X = np.column_stack([sqft, metro_km, age_yr])
X_pool, X_fut = X[:270], X[270:]
y_pool, y_fut = price_lakhs[:270], price_lakhs[270:]

# 2. Naive Domain Rule Baseline (Median Price/SqFt * Area learned strictly on Train_Pool!)
psf_train = float(np.median(y_pool / X_pool[:, 0]))
pred_rule_fut = psf_train * X_fut[:, 0]

# 3. 5-Fold CV Scaled Log1p-Ridge Tuning (evaluated cleanly in RAW Lakhs MAE via expm1!)
best_l2, best_cv_mae = 0.01, 1e18
folds = np.array_split(np.arange(270), 5)
for l2 in [0.01, 0.5, 5.0]:
    fold_maes = []
    for k in range(5):
        va = folds[k]; tr = np.setdiff1d(np.arange(270), va)
        mu, sd = X_pool[tr].mean(0), X_pool[tr].std(0)
        Atr = np.column_stack([np.ones(len(tr)), (X_pool[tr] - mu) / sd])
        Ava = np.column_stack([np.ones(len(va)), (X_pool[va] - mu) / sd])
        reg = np.diag([0.0, l2, l2, l2])
        w = np.linalg.solve(Atr.T @ Atr + reg, Atr.T @ np.log1p(y_pool[tr]))
        pred_inr = np.expm1(Ava @ w)
        fold_maes.append(float(np.mean(np.abs(y_pool[va] - pred_inr))))
    if np.mean(fold_maes) < best_cv_mae:
        best_cv_mae, best_l2 = float(np.mean(fold_maes)), l2

# 4. Raw-OLS Comparison + Final Refit of Log1p-Ridge on 100% Train_Pool -> Eval ONCE on 2025 Sealed Holdout!
mu, sd = X_pool.mean(0), X_pool.std(0)
Apool = np.column_stack([np.ones(270), (X_pool - mu) / sd])
Afut = np.column_stack([np.ones(90), (X_fut - mu) / sd])

w_raw = np.linalg.lstsq(Apool, y_pool, rcond=None)[0]
pred_raw_fut = Afut @ w_raw

reg = np.diag([0.0, best_l2, best_l2, best_l2])
w_log = np.linalg.solve(Apool.T @ Apool + reg, Apool.T @ np.log1p(y_pool))
pred_log_fut = np.expm1(Afut @ w_log)

def reg_stats(yt, yp):
    mae = float(np.mean(np.abs(yt - yp)))
    rmse = float(np.sqrt(np.mean((yt - yp) ** 2)))
    mdape = float(np.median(np.abs(yt - yp) / yt))
    ppe15 = float(np.mean((np.abs(yt - yp) / yt) <= 0.15))
    return mae, rmse, mdape, ppe15

st_rule = reg_stats(y_fut, pred_rule_fut)
st_raw = reg_stats(y_fut, pred_raw_fut)
st_log = reg_stats(y_fut, pred_log_fut)

assert st_log[0] < st_raw[0] and st_log[0] < st_rule[0] and st_log[2] < 0.12
print(f"2025 Future Holdout (N=90, Range Rs {y_fut.min():.1f}L-Rs {y_fut.max():.1f}L):")
print(f"  PSF Rule Baseline -> MAE=Rs {st_rule[0]:.2f}L, MdAPE={st_rule[2]:.1%}, PPE15={st_rule[3]:.1%}")
print(f"  Raw-OLS Candidate -> MAE=Rs {st_raw[0]:.2f}L, MdAPE={st_raw[2]:.1%}, PPE15={st_raw[3]:.1%}")
print(f"  Log1p-Ridge Winner -> MAE=Rs {st_log[0]:.2f}L, MdAPE={st_log[2]:.1%}, PPE15={st_log[3]:.1%} (L2={best_l2}) | PASS")

`,t=`EXAMPLE PROJECT 1 REVISION NOTE - HOUSE PRICE PREDICTION
1. Seal chronological future sales upfront; exclude Price_per_SqFt & Stamp_Duty.
2. Beat Pin-Median PSF Rule AND un-logged Raw-OLS cleanly using Scaled Ridge on log1p(Price).
3. Score CV & Test strictly after expm1() in raw INR: MAE, RMSE, MdAPE (%), & PPE15.
4. Inspect worst residual outliers cleanly for missing v2 property features.
`,n=[{id:1,question:"Why did Project 1 invert predictions via `expm1()` INSIDE the CV loop before computing fold MAE?",shortAnswer:"Guarantees tuning L2 optimizes exact Rupee errors cleanly comparable against raw baselines.",explanation:"Guarantees tuning L2 optimizes exact Rupee errors cleanly comparable against raw baselines.",hint:"Optimize raw target metric directly.",level:"Basic",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "expm1_inside_cv"`},{id:2,question:"Why benchmark `Median_PSF * Area` baseline alongside Raw OLS and Log1p-Ridge?",shortAnswer:"Proves genuine ML gain past quick neighborhood spreadsheet valuation rules.",explanation:"Proves genuine ML gain past quick neighborhood spreadsheet valuation rules.",hint:"Benchmark domain rule floor.",level:"Basic",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "psf_rule_floor"`},{id:3,question:"What causes Raw OLS to underperform Log1p-Ridge sharply on skewed housing prices?",shortAnswer:"Squared loss chases top luxury mansions disproportionally while failing proportional `±%` accuracy on normal apartments.",explanation:"Squared loss chases top luxury mansions disproportionally while failing proportional `±%` accuracy on normal apartments.",hint:"Log1p balances proportional error.",level:"Basic",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "log1p_proportional"`},{id:4,question:"Which housing CSV fields MUST fail Stage 1/4 Leakage Audit immediately?",shortAnswer:"`Price_per_SqFt`, `Registration_Tax`, `Loan_Disbursed_Amount`, & `Brokerage_Fee`.",explanation:"`Price_per_SqFt`, `Registration_Tax`, `Loan_Disbursed_Amount`, & `Brokerage_Fee`.",hint:"Computed directly from target sale price.",level:"Basic",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "strip_derived_price"`},{id:5,question:"What does `PPE15 = 78%` tell buyers or bank mortgage underwriters?",shortAnswer:"78% of automated appraisals land cleanly within ±15% of actual transaction closing deals.",explanation:"78% of automated appraisals land cleanly within ±15% of actual transaction closing deals.",hint:"Intuitive underwriting KPI.",level:"Basic",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "abs_pct_err <= 0.15"`},{id:6,question:"Why seal recent 2025 sales chronologically instead of taking a random 25% slice across 2022–2025?",shortAnswer:"Captures inflation, RBI interest-rate hikes, and urban infrastructure shifts honestly.",explanation:"Captures inflation, RBI interest-rate hikes, and urban infrastructure shifts honestly.",hint:"Chronological market validation.",level:"Basic",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "future_year_holdout"`},{id:7,question:"How should missing `Parking_Count` / `Basement_SqFt` on high-rise apartments be coded?",shortAnswer:"Set `0.0` + `has_parking = 0` explicit flag (`never impute house averages onto flats`).",explanation:"Set `0.0` + `has_parking = 0` explicit flag (`never impute house averages onto flats`).",hint:"Structural zero semantics.",level:"Basic",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "domain_zero_flag"`},{id:8,question:"What guarantees `pred_log_fut = np.expm1(...)` never produces bizarre negative house prices?",shortAnswer:"Exponential `e^z - 1` stays strictly positive for any realistic real-estate log score.",explanation:"Exponential `e^z - 1` stays strictly positive for any realistic real-estate log score.",hint:"Structural positivity enforcement.",level:"Basic",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "expm1_positive"`},{id:9,question:"How does Project 1 prevent locality target-encoding leakage if adding neighborhood names?",shortAnswer:"Compute empirical-Bayes smoothed zone averages strictly out-of-fold inside `Train_Pool` Pipelines.",explanation:"Compute empirical-Bayes smoothed zone averages strictly out-of-fold inside `Train_Pool` Pipelines.",hint:"Fit target encoder per CV fold.",level:"Intermediate",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "oof_zone_smoothing"`},{id:10,question:"Why inspect Top-3 worst 2025 residual houses qualitatively cleanly (`Report Section 5`)?",shortAnswer:"Reveals unlogged renovations, distorted distress sales, or rare unit typos (`800 sqm vs 8000 sqft`).",explanation:"Reveals unlogged renovations, distorted distress sales, or rare unit typos (`800 sqm vs 8000 sqft`).",hint:"Qualitative residual audit.",level:"Intermediate",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "inspect_top3_residuals"`},{id:11,question:"Wait: why do `exp(E[log y])` predictions occasionally carry slight `-1%` downward Jensen Bias on arithmetic means?",shortAnswer:"Because `E[exp(Z)] > exp(E[Z])` cleanly for noisy residuals (`check signed Bias = mean(yhat - y)` on CV & calibrate via Duan smearing if material!).",explanation:"Because `E[exp(Z)] > exp(E[Z])` cleanly for noisy residuals (`check signed Bias = mean(yhat - y)` on CV & calibrate via Duan smearing if material!).",hint:"Check signed INR bias cleanly.",level:"Intermediate",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "duan_smearing_check"`},{id:12,question:"When should Project 1 switch target from `MAE` to `Pinball/Upper-Quantile`?",shortAnswer:"When conservative bank mortgage risk underwriters prioritize bounding **over-appraisals** (`collateral protection`).",explanation:"When conservative bank mortgage risk underwriters prioritize bounding **over-appraisals** (`collateral protection`).",hint:"Align loss function to risk bias.",level:"Intermediate",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "conservative_quantile"`},{id:13,question:"What confirms feature sign sanity in Project 1 (`w_sqft > 0, w_metro < 0, w_age < 0`)?",shortAnswer:"Larger carpet area adds value while longer metro walk and older building age deduct value.",explanation:"Larger carpet area adds value while longer metro walk and older building age deduct value.",hint:"Domain coefficient polarity check.",level:"Intermediate",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "check_house_signs"`},{id:14,question:"Why standardize `[sqft, metro_km, age]` even in Ridge when `sqft ~ 2000` vs `metro ~ 4`?",shortAnswer:"Unscaled L2 shrinks tiny `w_sqft` negligibly while crushing `w_metro` wildly unless standardized cleanly.",explanation:"Unscaled L2 shrinks tiny `w_sqft` negligibly while crushing `w_metro` wildly unless standardized cleanly.",hint:"Scale prior to Ridge L2.",level:"Intermediate",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "scale_before_ridge"`},{id:15,question:"How can spatial neighbor comps (`K=5 nearest past sales`) boost accuracy safely without leakage?",shortAnswer:"Query ONLY past closed sales dated strictly BEFORE the subject home's appraisal date!",explanation:"Query ONLY past closed sales dated strictly BEFORE the subject home's appraisal date!",hint:"Causal historical nearest comps.",level:"Intermediate",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "past_neighbor_comps"`},{id:16,question:"Why report **MdAPE** right next to **RMSE** cleanly?",shortAnswer:"One unmodeled luxury heritage bungalow blows up squared RMSE while MdAPE truthfully tracks everyday home errors.",explanation:"One unmodeled luxury heritage bungalow blows up squared RMSE while MdAPE truthfully tracks everyday home errors.",hint:"Paired tail + median summary.",level:"Intermediate",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "rmse_plus_mdape"`},{id:17,question:"What happens if a buyer portal sends raw JSON `{sqft: 1200, metro_km: None}` cleanly at inference?",shortAnswer:"Pipeline imputes `metro_km` from frozen Training median (plus flags missingness) instead of crashing HTTP 500!",explanation:"Pipeline imputes `metro_km` from frozen Training median (plus flags missingness) instead of crashing HTTP 500!",hint:"Test N=1 missing payload.",level:"Intermediate",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "test_n1_house_nan"`},{id:18,question:"How would you monitor Project 1 drift 6 months after launch?",shortAnswer:"Watch monthly `sqft / metro_km` PSI AND quarterly backfilled MdAPE + Signed Price Inflation Bias!",explanation:"Watch monthly `sqft / metro_km` PSI AND quarterly backfilled MdAPE + Signed Price Inflation Bias!",hint:"PSI + inflation bias watch.",level:"Advanced",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "monthly_psi_and_bias"`},{id:19,question:"Why verify whether `Train_Pool` residuals exhibit U-curve against `Age_Yr` (`vintage character`)?",shortAnswer:"Historic heritage villas vs brand-new towers sometimes dip in mid-life (`suggesting polynomial/spline Age or Tree`).",explanation:"Historic heritage villas vs brand-new towers sometimes dip in mid-life (`suggesting polynomial/spline Age or Tree`).",hint:"Check residuals vs Age.",level:"Advanced",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "check_age_u_curve"`},{id:20,question:"Why include exact INR sample range (`₹24L .. ₹195L`) when stating `MAE = ₹6.9L`?",shortAnswer:"`₹6.9L` means totally different precision relative to a `₹45L` city vs `₹5Cr` luxury portfolio!",explanation:"`₹6.9L` means totally different precision relative to a `₹45L` city vs `₹5Cr` luxury portfolio!",hint:"Contextualize MAE against target range.",level:"Advanced",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "mae_with_price_range"`},{id:21,question:"What fails if an analyst strips extreme luxury homes directly out of `y_fut` test metrics?",shortAnswer:"Inflates fake reported accuracy (`cherry-picking test rows`); keep all valid sales cleanly inside Sealed Test!",explanation:"Inflates fake reported accuracy (`cherry-picking test rows`); keep all valid sales cleanly inside Sealed Test!",hint:"Never filter valid test extremes.",level:"Advanced",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "preserve_all_test_sales"`},{id:22,question:"Can Random Forest capture `Area * Premium_Zone` interactions better than linear Ridge?",shortAnswer:"Yes when datasets grow large enough (`>1,500 sales`); verify via paired CV against `1-SE` rule!",explanation:"Yes when datasets grow large enough (`>1,500 sales`); verify via paired CV against `1-SE` rule!",hint:"Test Ridge vs RF cleanly on CV.",level:"Advanced",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "ridge_vs_rf_cv"`},{id:23,question:"Why present Project 1's error bars (`± 1 SE` across folds) on Slide 4?",shortAnswer:"Demonstrates disciplined comparison before claiming Champion status.",explanation:"Demonstrates disciplined comparison before claiming Champion status.",hint:"Show statistical parity clearly.",level:"Advanced",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "cv_fold_se"`},{id:24,question:"What brief Model Card limitation belongs in Project 1's close?",shortAnswer:"`Valid strictly for residential flats (500–3,500 sqft) in covered zones; excludes commercial shops & distressed auctions.`",explanation:"`Valid strictly for residential flats (500–3,500 sqft) in covered zones; excludes commercial shops & distressed auctions.`",hint:"Clear property scope boundary.",level:"Advanced",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "residential_scope_limit"`},{id:25,question:"Summarize Example Project 1 cleanly:",shortAnswer:"Scrub price leaks -> Chronological Holdout -> Beat PSF Rule + Raw OLS via Scaled Log1p-Ridge (`expm1`) -> Certify INR MAE/MdAPE.",explanation:"Scrub price leaks -> Chronological Holdout -> Beat PSF Rule + Raw OLS via Scaled Log1p-Ridge (`expm1`) -> Certify INR MAE/MdAPE.",hint:"Clean AVM capstone blueprint.",level:"Advanced",codeExample:`# Topic 15: Example Project 1: House Price Prediction
# Key Takeaway Check
rule_check = "log1p_expm1_avm"`}],o={topicIndex:15,title:"Example Project 1: House Price Prediction",badgeCategory:"Complete Capstone 1 • End-to-End Log1p-Ridge AVM, Leak Purge, Expm1 INR Eval & Residual Audit",heroSummary:"Walk through Complete Capstone Project 1 (**House Price Prediction**) from Stage 1 to Final Certification: purging `Price_per_SqFt` & `Stamp_Duty` leaks, sealing chronological `2025` sales upfront, benchmarking Naive Pin-Median vs Scaled Raw-OLS vs **`log1p + Ridge + expm1`**, and inspecting Worst-OOF errors!",kpis:[{label:"Target Fix",value:"log1p -> expm1()",sub:"Solves tail price skew cleanly"},{label:"Leak Scrub",value:"Zero Derived Price",sub:"No Price/SqFt or Stamp Duty"},{label:"Holdout",value:"Future Year 2025",sub:"Strict chronological seal"},{label:"Primary KPI",value:"MAE + MdAPE (INR)",sub:"Beats Pin-Median Rule cleanly"}],whatWhyHowWhen:[{tag:"WHAT",heading:"What Complete End-to-End Workflow Executes in Example Project 1?",body:"Charter: Estimate pre-listing residential apartment closing prices (`₹ Lakhs`) strictly using physical & spatial specs (`SqFt, Walk_Metro_Km, Age, Bedrooms`). Hold out future sales cleanly -> Compare **Pin-Code Median × SqFt Baseline** vs **Raw OLS** vs **`log1p` Ridge Regression** -> Certify solely in raw **Rupee MAE, RMSE, & Median APE (%)**!",bulletPoints:["Explicitly strips `Price_per_SqFt` & `Stamp_Duty` discovered in EDA leak check","Enforces positive predictions automatically via `expm1(y_log)`","Audits Top-3 worst test residuals cleanly (`checking luxury extreme errors`)"]},{tag:"WHY",heading:"Why Log1p-Ridge Dramatically Outperforms Raw Linear OLS on Real Estate",body:"Raw OLS squares extreme villa errors quadratically and outputs absurd weights when location scales multiplicatively (`±12% per km`), whereas `log1p(y)` equalizes proportional errors across budget flats and city penthouses!"},{tag:"HOW",heading:"How Temporal Sealing, 5-Fold Ridge Tuning & Expm1 Scoring Combine",body:"1) Sort by sale period & lock last 25% (`2025`) sealed; 2) Fit `Pin_Median_PSF` baseline + 5-Fold CV scaled Ridge `L2` grid on `log1p(y)` inside folds (inverting fold validation via `expm1` directly to Rupee MAE!); 3) Refit winning Ridge across full Train Pool -> Score **ONCE** on 2025!"},{tag:"WHEN",heading:"When Example Project 1 Upgrades From Linear Log-Ridge to Tree Ensembles",body:"When heterogeneous zone rules (`Metro walk matters 5x more in high-density Core vs Suburbs`) push GBDT CV MAE strictly **> 1 SE** better cleanly over additive log-linear slopes."}],metaphors:[{title:"Proportional Appraisal Ruler (`Percentage Scaling`)",text:"Measuring home accuracy cleanly in **Median % Error (`MdAPE`)** treats `±₹4L` on a ₹40L flat equivalently to `±₹40L` on a ₹4Cr bungalow—precisely what `log1p -> expm1` optimizes!"},{title:"Never Appraising Today Using Tomorrow's Registration Tax Stamp",text:"Scrubbing tax & price-per-sqft columns ensures predictions run cleanly BEFORE any buyer makes an offer."}],comparisonTable:{title:"Example Project 1 Benchmark Table (Chronological 2025 Holdout)",headers:["Pipeline Candidate","Raw Target Units","Test MAE (Lakhs)","Test MdAPE (%)"],rows:[["Baseline Rule (`Avg_PSF * SqFt`)","Rupees (INR)","Higher (`misses metro & age`)","~14%–17%"],["Un-transformed Raw-OLS","Rupees (`outlier skew!`)","Distorted by top villas","~10%–13%"],["**Scaled `log1p` Ridge (`expm1` Inv)**","**Rupees (`strictly > 0`)**","**Lowest MAE cleanly!**","**Lowest MdAPE (<9%)!**"]]},jargonTerms:[{term:"Pre-Listing Observation Cutoff",definition:"Freezing inputs strictly prior to price agreement (`excluding stamp duty, commission, sale tax`).",relevance:"Eliminates fake 99% R² target leaks."},{term:"Expm1 Unit Restoration",definition:"Inverting `np.log1p(Price)` outputs cleanly via `np.expm1(y_log)` strictly BEFORE metric evaluation.",relevance:"Keeps comparisons in real INR."},{term:"Median APE (`MdAPE`)",definition:"Median relative percentage miss `|y - yhat| / y` immune to extreme mansion tail variance.",relevance:"Gold-standard buyer AVM KPI."},{term:"Chronological Holdout",definition:"Evaluating future sale quarters purely on models fitted over earlier sales.",relevance:"Captures macro market inflation cleanly."}],studioMode:"showcase",formulas:[{name:"Log-Additive Appraisal Model",equation:"log1p(Price) = b0 + w1*z_sqft + w2*z_metro_km + w3*z_age   =>   Price_hat = expm1(log_hat)",note:"Regularized inside 5-Fold CV and scored strictly after expm1 inversion in raw Rupees."},{name:"Hit-Rate Within ±15% (`PPE15`)",equation:"PPE15 = mean( |Price_i - Price_hat_i| / Price_i <= 0.15 )",note:"Direct customer KPI: '% of home estimates within 15% of true closing deal!'"}],caseStudies:[{domain:"Project 1 Showcase Walkthrough",title:"Pure-NumPy Log1p-Ridge Outperformed Both PSF Heuristic & Raw OLS",detail:"Trained over 260 historic sales with L2 CV tuning, sealing 90 future sales (`zero stamp-duty leaks, exact expm1 conversion`).",outcome:"Cut raw INR MAE and MdAPE cleanly while keeping every predicted home value strictly positive."},{domain:"Qualitative Error Check",title:"Top-3 Largest Test Errors Revealed Unmodeled Penthouse Premium",detail:"Largest residual sits at `Top-Decile Luxury Villa` where private pool/heritage features weren't logged in CSV.",outcome:"Documented honestly inside Section 6 Limitations -> suggested `'Floor_Plan_Amenity'` for v2!"}],pitfalls:["Comparing `RMSE(log_y) = 0.19` directly against raw `Baseline RMSE = ₹14L` (`unit bug!`).","Leaving `Price_per_SqFt` or `Tax` columns inside `X`.","Encoding neighborhood mean prices across full CSV prior to CV/Test split."],bestPractices:["Always invert `expm1()` INSIDE CV validation loops so tuning optimizes genuine **Raw INR MAE**!","Pair **MAE**, **RMSE**, **MdAPE (%)**, and **PPE15** together cleanly.","Report signed Bias (`mean(yhat - y)`) confirming zero systematic drift."],hintPrompt:"Inspect Project 1 inside Example Showcase Studio below and run `example_project_1_house_price_prediction_lab.py` watching PSF Rule vs Raw OLS vs Log1p-Ridge+Expm1 on sealed future sales!",diagnosticQuestions:[{id:"mp15_d1",scenario:"Why MUST `expm1()` inversion occur BEFORE scoring 5-Fold CV validation loss in Example Project 1?",options:[{label:"A",text:"Guarantees hyperparameter `L2` selection optimizes true raw **Rupee MAE/RMSE** apples-to-apples against untransformed baselines!"},{label:"B",text:"Because NumPy disallows negative logs"},{label:"C",text:"Because StandardScaler expects Rupees as targets"},{label:"D",text:"To reduce sample count per fold"}],correct:"A",explanation:"Scoring all models identically in raw domain currency enables fair apples-to-apples tuning and selection."},{id:"mp15_d2",scenario:"What immediate defect warns you if Raw OLS prints `-₹4.2 Lakhs` for a small 400 sqft studio flat?",options:[{label:"A",text:"Unbounded additive linear extrapolation went negative—cured structurally cleanly by **`log1p(y) -> expm1()`** positivity guarantee!"},{label:"B",text:"Must increase `random_state` seed"},{label:"C",text:"Too few CV folds used"},{label:"D",text:"Metro distance caused classification leakage"}],correct:"A",explanation:"Exponential inverse transformation guarantees strictly positive real-world valuations."}],labFileName:"example_project_1_house_price_prediction_lab.py",teacherNote:"Example Project 1 shows every clean AVM habit in 60 lines: zero derived-price leaks, strict future holdout, 5-Fold Scaled Ridge inside `log1p -> expm1`, and raw Rupee `MAE / MdAPE / PPE15` reporting!"};function h(){return e.jsx(a,{...o,labCode:i,noteText:t,questions:n})}export{h as default};
