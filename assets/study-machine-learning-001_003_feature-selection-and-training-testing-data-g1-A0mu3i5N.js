import{b as i,j as e,a9 as s}from"./vendor-react-core-ChRuzK86.js";import{a as me}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{P as he,F as ue,T as ge}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const Re=`"""
=============================================================================
CODER & ACCOTAX ACADEMIC LABORATORY & SIMULATION ENGINE
Topic 5: Train-Test Split (Generalization Error & Splitting Topologies)
Module: Feature Selection and Training & Testing Data (BCAC701B)
Lead Author: Sukanta Hui | Barrackpore, West Bengal, India
=============================================================================

This laboratory implements pure Python standard library algorithms for the core
train-test split paradigms used in academic research and production machine learning:
1. Random Shuffle Split: Classic I.I.D. train-test partitioning.
2. Stratified Train-Test Split: Strict preservation of target class proportions.
3. Temporal / Time-Series Forward Split: Strictly chronological, preventing lookahead leakage.
4. Group-Aware Split: Prevents patient/user identity leakage across repeated recordings.
5. Statistical Confidence Interval & Standard Error Engine: Quantifying test estimate uncertainty.

Zero external dependencies: Pure standard library Python 3 (math, random, typing).
"""

import math
import random
from typing import List, Tuple, Dict, Any, Set


# =============================================================================
# 1. CORE SPLITTING TOPOLOGY ALGORITHMS
# =============================================================================

def random_train_test_split(
    X: List[List[float]],
    y: List[int],
    test_size: float = 0.20,
    seed: int = 42
) -> Tuple[List[List[float]], List[List[float]], List[int], List[int]]:
    """
    Standard random shuffle split:
    Shuffles index permutations using seed, partitioning into train and test.
    """
    n = len(y)
    random.seed(seed)
    indices = list(range(n))
    random.shuffle(indices)
    
    n_test = int(round(n * test_size))
    test_idx = set(indices[:n_test])
    
    X_train, X_test = [], []
    y_train, y_test = [], []
    
    for i in range(n):
        if i in test_idx:
            X_test.append(X[i])
            y_test.append(y[i])
        else:
            X_train.append(X[i])
            y_train.append(y[i])
            
    return X_train, X_test, y_train, y_test


def stratified_train_test_split(
    X: List[List[float]],
    y: List[int],
    test_size: float = 0.20,
    seed: int = 42
) -> Tuple[List[List[float]], List[List[float]], List[int], List[int]]:
    """
    Stratified split:
    Partitions samples within each distinct target class, ensuring train and test
    sets mirror the population class distribution P(Y = c).
    """
    random.seed(seed)
    class_indices: Dict[int, List[int]] = {}
    for idx, label in enumerate(y):
        class_indices.setdefault(label, []).append(idx)
        
    test_idx = set()
    for label, idx_list in class_indices.items():
        shuffled = list(idx_list)
        random.shuffle(shuffled)
        k_test = int(round(len(shuffled) * test_size))
        # Ensure at least 1 sample in test if class has >= 2 samples
        if k_test == 0 and len(shuffled) >= 2:
            k_test = 1
        for i in range(k_test):
            test_idx.add(shuffled[i])
            
    X_train, X_test = [], []
    y_train, y_test = [], []
    
    for i in range(len(y)):
        if i in test_idx:
            X_test.append(X[i])
            y_test.append(y[i])
        else:
            X_train.append(X[i])
            y_train.append(y[i])
            
    return X_train, X_test, y_train, y_test


def temporal_train_test_split(
    X: List[List[float]],
    y: List[int],
    test_size: float = 0.20
) -> Tuple[List[List[float]], List[List[float]], List[int], List[int]]:
    """
    Chronological forward split:
    Maintains strict time order. Train contains all past records; test contains
    strictly future records. Zero shuffling to prevent lookahead leakage.
    """
    n = len(y)
    split_idx = int(round(n * (1.0 - test_size)))
    
    X_train = X[:split_idx]
    y_train = y[:split_idx]
    X_test = X[split_idx:]
    y_test = y[split_idx:]
    
    return X_train, X_test, y_train, y_test


def group_aware_train_test_split(
    X: List[List[float]],
    y: List[int],
    groups: List[str],
    test_size: float = 0.20,
    seed: int = 42
) -> Tuple[List[List[float]], List[List[float]], List[int], List[int], List[str], List[str]]:
    """
    Group-aware split (e.g. by patient ID or customer ID):
    Ensures that all observations from a specific entity group reside ENTIRELY
    within either the training set or the testing set, preventing identity leakage.
    """
    random.seed(seed)
    unique_groups = sorted(list(set(groups)))
    random.shuffle(unique_groups)
    
    n_test_groups = int(round(len(unique_groups) * test_size))
    test_group_set = set(unique_groups[:n_test_groups])
    
    X_train, X_test = [], []
    y_train, y_test = [], []
    g_train, g_test = [], []
    
    for i in range(len(y)):
        if groups[i] in test_group_set:
            X_test.append(X[i])
            y_test.append(y[i])
            g_test.append(groups[i])
        else:
            X_train.append(X[i])
            y_train.append(y[i])
            g_train.append(groups[i])
            
    return X_train, X_test, y_train, y_test, g_train, g_test


# =============================================================================
# 2. STATISTICAL EVALUATION UNCERTAINTY & CONFIDENCE INTERVALS
# =============================================================================

def calculate_test_confidence_interval(
    accuracy: float,
    n_test: int,
    confidence_level: float = 0.95
) -> Dict[str, float]:
    """
    Computes Standard Error (SE) and Wald Confidence Interval for test accuracy:
    SE = sqrt( p * (1 - p) / N_test )
    Margin of Error = z * SE
    """
    if n_test <= 0:
        return {"accuracy": 0.0, "se": 0.0, "margin": 0.0, "ci_lower": 0.0, "ci_upper": 0.0}
        
    p = max(0.0, min(1.0, accuracy))
    se = math.sqrt(p * (1.0 - p) / n_test)
    
    # Standard normal critical z value (approx 1.96 for 95%)
    z = 1.96 if abs(confidence_level - 0.95) < 0.01 else 2.576
    margin = z * se
    
    return {
      "accuracy": round(p * 100, 2),
      "se": round(se * 100, 2),
      "margin": round(margin * 100, 2),
      "ci_lower": round(max(0.0, p - margin) * 100, 2),
      "ci_upper": round(min(1.0, p + margin) * 100, 2)
    }


# =============================================================================
# 3. WEST BENGAL SYNTHETIC DATASETS
# =============================================================================

def generate_jadavpur_clinical_dataset(seed: int = 101) -> Dict[str, Any]:
    """
    Simulates patient cardiology diagnostics at Jadavpur Medical Hub:
    - 20 distinct patients (Mamata, Mahima, Susmita, Debangshu, etc.)
    - 15 ECG beats per patient = 300 total records.
    - Highly imbalanced target: Arrhythmia (1 = Detected, 0 = Normal).
    """
    random.seed(seed)
    patients = [f"Patient_{i+1:02d}" for i in range(20)]
    
    X = []
    y = []
    groups = []
    
    # 3 patients have true arrhythmia condition
    arrhythmia_patients = set(patients[:3])
    
    for p in patients:
        has_arrhythmia = p in arrhythmia_patients
        patient_base_hr = random.gauss(85.0 if has_arrhythmia else 72.0, 4.0)
        patient_pr_interval = random.gauss(210.0 if has_arrhythmia else 160.0, 10.0)
        
        for _ in range(15):
            hr = patient_base_hr + random.gauss(0, 2.0)
            pr = patient_pr_interval + random.gauss(0, 5.0)
            target = 1 if (has_arrhythmia and random.random() < 0.90) else 0
            
            X.append([hr, pr])
            y.append(target)
            groups.append(p)
            
    return {"X": X, "y": y, "groups": groups}


# =============================================================================
# 4. LABORATORY BENCHMARK EXECUTION
# =============================================================================

def run_laboratory() -> None:
    print("=" * 80)
    print("CODER & ACCOTAX ACADEMIC LABORATORY: TOPIC 5")
    print("TRAIN-TEST SPLIT (GENERALIZATION, STRATIFICATION & GROUP LEAKAGE)")
    print("Module: Feature Selection and Training & Testing Data (BCAC701B)")
    print("Lead Author: Sukanta Hui | Barrackpore, West Bengal, India")
    print("=" * 80)
    
    data = generate_jadavpur_clinical_dataset(seed=42)
    X = data["X"]
    y = data["y"]
    groups = data["groups"]
    n_samples = len(y)
    
    pos_count = sum(y)
    pos_rate = pos_count / n_samples
    print(f"\\nLoaded Clinical Dataset: {n_samples} total ECG segments across {len(set(groups))} patients.")
    print(f"Overall Arrhythmia Positive Cases : {pos_count} / {n_samples} ({pos_rate * 100:.2f}% base rate)")

    # -------------------------------------------------------------------------
    # 1. RANDOM VS STRATIFIED SPLIT: THE CLASS COLLAPSE DEMONSTRATION
    # -------------------------------------------------------------------------
    print("\\n--- 1. RANDOM VS STRATIFIED SPLIT: CLASS PROPORTION AUDIT (test_size = 0.20) ---")
    
    # Random Split
    _, _, y_train_rand, y_test_rand = random_train_test_split(X, y, test_size=0.20, seed=777)
    rand_tr_rate = (sum(y_train_rand) / len(y_train_rand)) * 100
    rand_te_rate = (sum(y_test_rand) / len(y_test_rand)) * 100
    
    # Stratified Split
    _, _, y_train_strat, y_test_strat = stratified_train_test_split(X, y, test_size=0.20, seed=777)
    strat_tr_rate = (sum(y_train_strat) / len(y_train_strat)) * 100
    strat_te_rate = (sum(y_test_strat) / len(y_test_strat)) * 100
    
    print(f"{'Split Method':<22} | {'Train Size':<12} | {'Train % Positive':<18} | {'Test Size':<11} | {'Test % Positive':<18}")
    print("-" * 80)
    print(f"{'True Population':<22} | {'--':<12} | {pos_rate * 100:>16.2f}% | {'--':<11} | {pos_rate * 100:>16.2f}%")
    print(f"{'Random Shuffle Split':<22} | {len(y_train_rand):<12} | {rand_tr_rate:>16.2f}% | {len(y_test_rand):<11} | {rand_te_rate:>16.2f}% (Class Shift!)")
    print(f"{'Stratified Split':<22} | {len(y_train_strat):<12} | {strat_tr_rate:>16.2f}% | {len(y_test_strat):<11} | {strat_te_rate:>16.2f}% (EXACT PRESERVATION)")

    # -------------------------------------------------------------------------
    # 2. GROUP-AWARE SPLIT: IDENTITY LEAKAGE PREVENTION
    # -------------------------------------------------------------------------
    print("\\n--- 2. GROUP LEAKAGE AUDIT: PATIENT IDENTITY CONTAMINATION ---")
    
    # In Random Split: How many patients appear in BOTH train and test?
    # Re-extract groups for random split
    random.seed(777)
    rand_indices = list(range(n_samples))
    random.shuffle(rand_indices)
    test_cnt = int(round(n_samples * 0.20))
    rand_test_ids = set(rand_indices[:test_cnt])
    
    groups_train_rand = set(groups[i] for i in range(n_samples) if i not in rand_test_ids)
    groups_test_rand = set(groups[i] for i in range(n_samples) if i in rand_test_ids)
    leaked_patients = groups_train_rand.intersection(groups_test_rand)
    
    # In Group-Aware Split
    _, _, _, _, g_tr, g_te = group_aware_train_test_split(X, y, groups, test_size=0.20, seed=777)
    group_split_leak = set(g_tr).intersection(set(g_te))
    
    print(f"Random Split      -> Patients in Train: {len(groups_train_rand)}, in Test: {len(groups_test_rand)}")
    print(f"                     CONTAMINATED PATIENTS (Identity Leakage): {len(leaked_patients)} / 20 patients! ❌")
    print(f"Group-Aware Split -> Patients in Train: {len(set(g_tr))}, in Test: {len(set(g_te))}")
    print(f"                     CONTAMINATED PATIENTS: {len(group_split_leak)} (ZERO LEAKAGE) ✓")
    print(">> LESSON: In clinical & biometric tasks, random split leaks patient anatomy, causing false 99% accuracy.")

    # -------------------------------------------------------------------------
    # 3. STATISTICAL UNCERTAINTY ACROSS TEST SAMPLE SIZES
    # -------------------------------------------------------------------------
    print("\\n--- 3. TEST SET SAMPLE SIZE (N_test) VS 95% CONFIDENCE INTERVAL ---")
    print(f"Assuming observed test accuracy of 85.0%:")
    print(f"{'Test Size (N_test)':<20} | {'Standard Error':<16} | {'Margin of Error (±)':<22} | {'95% Confidence Interval'}")
    print("-" * 80)
    
    sizes = [30, 60, 150, 500, 2000]
    for n_t in sizes:
        ci = calculate_test_confidence_interval(0.85, n_t)
        print(f"{n_t:<20} | {ci['se']:>14.2f}% | ±{ci['margin']:>19.2f}% | [{ci['ci_lower']}%, {ci['ci_upper']}%]")
        
    print("\\n>> KEY TAKEAWAY: When N_test is tiny (e.g. 30), a reported 85% accuracy has a ±12.8% error margin!")
    print(">> The model could truly be anywhere from 72% (poor) to 97% (stellar). Test size matters.")

    # -------------------------------------------------------------------------
    # 4. VERIFICATION INVARIANTS & INTEGRITY CHECKS
    # -------------------------------------------------------------------------
    assert abs(strat_te_rate - (pos_rate * 100)) < 1.5, "Stratified test rate must mirror population rate"
    assert len(group_split_leak) == 0, "Group-aware split must have zero identity overlap"
    assert len(leaked_patients) > 0, "Random split on repeated records must demonstrate identity leakage"
    assert calculate_test_confidence_interval(0.85, 2000)["margin"] < calculate_test_confidence_interval(0.85, 30)["margin"]

    print("\\n" + "=" * 80)
    print("TOPIC 5 LABORATORY BENCHMARK COMPLETED SUCCESSFULLY (EXIT CODE 0)")
    print("=" * 80)


if __name__ == "__main__":
    run_laboratory()
`,Me=`================================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES: ADVANCED MACHINE LEARNING (BCAC701B)
TOPIC 5: TRAIN-TEST SPLIT (GENERALIZATION, STRATIFICATION & SPLITTING TOPOLOGIES)
MODULE 3: FEATURE SELECTION AND TRAINING & TESTING DATA
COURSE INSTRUCTOR: SUKANTA HUI | BARRACKPORE, WEST BENGAL, INDIA
================================================================================

1. INTRODUCTION AND THE GENERALIZATION PROBLEM
--------------------------------------------------------------------------------
The fundamental goal of machine learning is generalization: a model must perform
accurately on novel, previously unseen data drawn from the true underlying data-generating
distribution D.

In classical mathematical optimization, an algorithm minimizes the Empirical Risk
(training loss) over a finite sample S = {(x_1, y_1), ..., (x_N, y_N)}:
    hat{R}_S(h) = (1 / N) * sum_{i=1}^N L(h(x_i), y_i)

However, minimizing empirical risk alone is insufficient. By the Vapnik-Chervonenkis
(VC) generalization theorem, the true risk R(h) is bounded by:
    R(h) <= hat{R}_S(h) + sqrt( [ d_VC * (ln(2N / d_VC) + 1) - ln(delta / 4) ] / N )
where d_VC is the VC-dimension of the hypothesis space H, and delta is the failure probability.

If a model possesses sufficient capacity (e.g. a deep decision tree or neural network),
it can drive empirical risk hat{R}_S(h) to exactly 0.0 simply by memorizing training
instances, while true generalization error R(h) degrades catastrophically.

The Train-Test Split (Holdout Method) is the foundational empirical technique designed
to simulate out-of-sample deployment. By strictly sequestering a portion of the dataset
during training, the test set provides an unbiased Monte Carlo estimate of true risk R(h).


2. STATISTICAL MECHANICS & TEST UNCERTAINTY FORMULATIONS
--------------------------------------------------------------------------------

A. THE HOLDOUT ESTIMATOR & STANDARD ERROR
Let a model h be trained exclusively on training set S_train and evaluated on an
independent test set S_test of size N_test:
    hat{Acc} = (1 / N_test) * sum_{i in S_test} I(h(x_i) == y_i)

Under the assumption that test instances are independent and identically distributed
(I.I.D.) Bernoulli trials with true accuracy p:
    E[ hat{Acc} ] = p  (Unbiased Estimator)
    Var( hat{Acc} ) = p * (1 - p) / N_test
    Standard Error: SE = sqrt( p * (1 - p) / N_test )

WALD 95% CONFIDENCE INTERVAL:
    CI_95% = hat{p} +- 1.96 * sqrt( hat{p} * (1 - hat{p}) / N_test )

CRITICAL INSIGHT ON TEST SET SAMPLE SIZE:
If N_test is small, test performance estimates are plagued by massive statistical jitter:
- For N_test = 30 and observed accuracy 85.0%:
  SE = sqrt(0.85 * 0.15 / 30) = 6.52%  ==>  Margin = +- 12.78%!
  The true accuracy could legitimately be anywhere between 72.2% and 97.8%.
- For N_test = 500 and observed accuracy 85.0%:
  SE = sqrt(0.85 * 0.15 / 500) = 1.60%  ==>  Margin = +- 3.13%!
  95% CI is tightly bounded: [81.87%, 88.13%].
Operational Rule: Never make major architectural decisions based on a test set containing fewer than 100-200 instances.


B. THE BIAS-VARIANCE SPLIT RATIO TRADE-OFF
When partitioning N total observations into train fraction (1 - alpha) and test fraction alpha:
1. Large Train Fraction (e.g., 90/10 or 95/5):
   - Model Estimation Bias is LOW: The model trains on almost the entire dataset,
     producing parameters close to what would be obtained from all N samples.
   - Evaluation Variance is HIGH: The tiny test set produces large standard errors
     and noisy, unreliable benchmark scores.
2. Large Test Fraction (e.g., 50/50):
   - Evaluation Variance is LOW: Large test sample provides highly stable, precise metrics.
   - Model Estimation Bias is HIGH: Starving the model of 50% of available data
     severely degrades its learning curve and understates its true learning potential.
Standard Industrial Compromises: 80/20 or 75/25 for medium datasets; 90/10 or 95/5 for big data (N > 1,000,000).

C. LEARNING CURVES & SAMPLE SIZE SCALING
A learning curve plots model performance (empirical training error and out-of-sample
test error) as a function of training sample size N_train:
- At small N_train: Training error is deceptively low (the model easily overfits
  small batches), while test generalization error is high (severe generalization gap).
- As N_train increases: Training error slightly rises as memorization becomes impossible,
  while test generalization error steadily converges toward the asymptotic Bayes error.
- Splitting decisions dictate where the model operates along this trajectory. Starving
  training data shifts the model leftward along the curve, increasing variance.


3. SPLITTING TOPOLOGIES & TAXONOMY
--------------------------------------------------------------------------------

A. RANDOM SHUFFLE SPLIT
- Mechanism: Generates a uniform pseudo-random permutation of index set {1, ..., N}.
- Underlying Assumption: All samples are independently and identically distributed (I.I.D.).
- Vulnerabilities:
  1. Class Imbalance Collapse: In rare-event datasets (e.g. 1% fraud), random splitting
     can easily yield 0 fraud samples in the test fold.
  2. Temporal Leakage: Future records leak into the training set in time-series data.
  3. Group Contamination: Multiple observations from the same entity appear in both train and test.

B. STRATIFIED TRAIN-TEST SPLIT
- Mechanism: Partitions data within each target class label separately:
  For each class c in {1, ..., K}:
      N_test,c = round( N_c * test_size )
- Mathematical Guarantee:
      P(Y = c | Train) = P(Y = c | Test) = P(Y = c | Population)
- Mandatory For: Imbalanced classification, rare medical conditions, fraud detection,
  and multiclass problems where minority classes must be preserved in both folds.

C. TEMPORAL / CHRONOLOGICAL FORWARD SPLIT
- Mechanism: Sorts all observations chronologically by timestamp t_i.
      Split Index = round( N * (1 - test_size) )
      Train = { (x_i, y_i) | t_i <= t_split }
      Test  = { (x_i, y_i) | t_i > t_split }
- Zero Shuffling: Strictly prohibits random permutations.
- Crucial Purpose: Prevents lookahead data leakage in stock market, weather, electricity
  load, and economic forecasting where the future must never train the past.

Purged & Blocked Time-Series Cross-Validation:
In real-world econometric and high-frequency sensor applications, simple temporal
splitting is further enhanced by introducing an embargo or buffer window (purge window):
- Purging: Eliminates training labels whose event horizon overlaps with the test set.
- Embargoing: Adds an idle time gap (e.g., 2 hours or 3 days) immediately following
  the split to eliminate autoregressive serial correlation and momentum leakage.

D. GROUP-AWARE SPLIT (GroupShuffleSplit)
- Mechanism: Given an entity grouping vector G = [g_1, ..., g_N] (e.g. Patient_ID,
  User_ID, or Device_Serial):
      Partitions unique groups G_unique into G_train and G_test such that:
          G_train intersect G_test = empty_set
- Crucial Purpose: Prevents identity leakage. If Patient Mamata has 50 ECG heartbeats,
  all 50 heartbeats reside strictly in Train OR strictly in Test. A model must not
  cheat by memorizing patient-specific anatomical baselines.


4. THE THREE-WAY PARTITION: TRAIN, VALIDATION, AND TEST SETS
--------------------------------------------------------------------------------
A common beginner pitfall is performing model selection directly against the test set.

THE THREE OPERATIONAL TIERS:
1. Training Set (~60-70%):
   Used strictly to fit model internal parameters (weights w, biases b, decision tree splits).
2. Validation Set (~15-20%):
   Used to compare competing model architectures, perform feature selection, and tune
   hyperparameters (e.g. regularization strength lambda, tree depth, KNN k).
3. Test Set (~15-20%):
   LOCKED IN A VAULT. Evaluated strictly ONCE at the conclusion of the project to
   provide an unbiased final audit of production accuracy.

THE DATA SNOOPING VULNERABILITY:
If hyperparameters are repeatedly tuned against the test set, information leaks from
the test set into the engineer's decisions. The test set becomes part of the training
loop, causing "overfitting to the test set" and false confidence prior to production.

HOLDOUT VS K-FOLD CROSS-VALIDATION COMPARISON:
- Single Holdout Split:
  * Advantage: Computationally instantaneous (trains only 1 model).
  * Disadvantage: High variance in estimated performance if sample size N is small (< 1,000).
- K-Fold Cross-Validation:
  * Advantage: Every sample is used for both training and validation across K iterations.
    Averages out evaluation variance and provides standard deviation across folds.
  * Disadvantage: Requires training K distinct models (K-times higher computational cost).
Recommendation: Use K-fold cross-validation during validation and hyperparameter tuning,
and retain a dedicated, locked Holdout Test Set for final unvarnished evaluation.


5. FOUR REAL-WORLD REGIONAL INDUSTRIAL CASE STUDIES (WEST BENGAL)
--------------------------------------------------------------------------------

CASE STUDY 1: JADAVPUR & AMRI SALT LAKE CLINICAL CARDIOLOGY INFORMATICS
- Domain: Arrhythmia detection using 5,000 ECG segment beats across 100 cardiology patients.
- Splitting Vulnerability:
  * Naive Random Split: Beat segments from Patient Susmita were scattered into both
    train (80%) and test (20%). The neural network memorized Susmita's unique baseline
    ST-segment waveform, achieving a deceptive 99.4% test accuracy.
  * Real-world Failure: When deployed on new patients at AMRI Salt Lake, accuracy plunged to 71.0%!
  * Architectural Remediation: Deployed \`GroupShuffleSplit(groups=Patient_ID)\`.
    Ensured all 100 beats of a patient belong entirely to train OR test. Test accuracy
    stabilized at an honest, generalizable 82.5%.

CASE STUDY 2: WBSEDCL SMART METER GRID TIME-SERIES LOAD FORECASTING (BARRACKPORE)
- Domain: 15-minute interval distribution substation megawatt load forecasting across 365 days.
- Splitting Vulnerability:
  * Random Shuffle Split: Mixed January-December timestamps randomly across folds.
    The model used July 15 evening readings to predict July 14 morning load (impossible time-travel!).
  * Reported test error was artificially tiny (RMSE = 0.42 MW).
  * Architectural Remediation: Deployed Temporal Forward Split (Train: Jan 1 - Sept 30;
    Test: Oct 1 - Dec 31). Simulated true operational reality with an honest RMSE of 1.84 MW.

CASE STUDY 3: BANKURA & PURULIA MICRO-FINANCE CREDIT DEFAULT PREDICTION
- Domain: Micro-lending loan repayment prediction across 50,000 rural self-help group borrowers.
- Splitting Vulnerability:
  * Severe Class Imbalance: Base default rate is only 1.20% (600 defaults in 50,000 loans).
  * Naive Random Split: Random seed variation produced a test fold containing only 4 defaults
    (0.04%), rendering recall metrics completely uncomputable!
  * Architectural Remediation: Deployed \`StratifiedShuffleSplit\`. Enforced exact 1.20% default
    representation in both train (480 defaults) and test (120 defaults).

CASE STUDY 4: KOLKATA METRO GREEN LINE SMARTCARD COMMUTER RETENTION
- Domain: Transit pass churn prediction for regular Howrah-Salt Lake commuters.
- Splitting Vulnerability:
  * Frequent travelers generate multiple monthly recharge logs under the same Smartcard UID.
  * Group-aware split by Smartcard UID prevented the model from recognizing individual
    commuters across train and test partitions.


6. COMMON PRODUCTION PITFALLS & ARCHITECTURAL ANTI-PATTERNS
--------------------------------------------------------------------------------
1. Feature Preprocessing Before Splitting (Data Leakage):
   Fitting \`StandardScaler\`, \`MinMaxScaler\`, or target encoders on the ENTIRE dataset
   before splitting. The test set mean and standard deviation leak into training.
   Fix: Split FIRST. Call \`scaler.fit(X_train)\` and \`scaler.transform(X_test)\`.
2. Random Splitting on Time-Series Data:
   Randomly shuffling chronological data. Future points leak into the past, violating
   causal time boundaries and manufacturing false model confidence.
3. Ignoring Group Structure on Repeated Measurements:
   Randomly splitting datasets with multiple rows per patient, user, device, or store.
   The model memorizes entity signatures instead of learning general patterns.
4. Evaluating on an Insufficiently Sized Test Set:
   Testing on N_test = 25 samples. The 95% confidence interval margin of error is +-15%,
   making metric comparisons mathematically meaningless.
5. Hyperparameter Tuning Directly on the Test Set:
   Adjusting tree depth or learning rates until test score improves. The test set is
   compromised and ceases to be an independent holdout.
6. Target Imbalance Distortion via Unstratified Splits:
   Failing to stratify minority classes in imbalanced classification. The test fold
   either starves of positive instances or suffers severe distribution shift.


7. MAKAUT VIVA VOCE EXAMINATION QUESTIONS & ANSWERS (SUKANTA HUI CURATED)
--------------------------------------------------------------------------------
Q1: Why is an empirical train-test split necessary in machine learning?
A1: Minimizing empirical training error does not guarantee out-of-sample generalization
    due to overfitting (the model memorizing training noise). An independent holdout
    test set provides an unbiased Monte Carlo estimate of true generalization risk R(h).

Q2: What is the difference between Random Split and Stratified Split?
A2: A random split uniformly shuffles all instances, assuming identical I.I.D. conditions.
    A stratified split partitions samples within each individual class label, ensuring
    that train and test sets strictly preserve the population class proportions P(Y = c).

Q3: When is Group-Aware Splitting (GroupShuffleSplit) mandatory?
A3: When the dataset contains repeated measurements or observations originating from
    the same entity (e.g. multiple ECG heartbeats from the same patient, multiple sessions
    from the same customer). Group splitting ensures that all records for an entity belong
    entirely to either train or test, preventing identity leakage.

Q4: Why must chronological time-series data NEVER be randomly shuffled during train-test splitting?
A4: Randomly shuffling time-series data causes lookahead data leakage (training on future
    events to predict past events). It violates the physical arrow of time and produces
    overly optimistic error metrics that catastrophically fail in real-time deployment.

Q5: What are the distinct roles of the Training, Validation, and Test sets?
A5: - Training Set: Fits model parameters (weights, biases, tree splits).
    - Validation Set: Tunes hyperparameters, performs feature selection, and selects model architectures.
    - Test Set: Strictly quarantined; evaluated ONCE at the end for an unbiased audit.

Q6: What is the formula for the Standard Error of test accuracy, and why does N_test matter?
A6: SE = sqrt( p * (1 - p) / N_test ). If N_test is small (e.g. 30), SE is large (~6.5%),
    producing a massive +-13% margin of error. A sufficiently large test set is essential
    for statistically reliable benchmark scores.

Q7: What is Data Snooping / Test Set Overfitting?
A7: Data snooping occurs when model hyperparameters or feature subsets are iteratively
    adjusted based on test set scores. Information leaks from the test set into engineering
    decisions, destroying the test set's independence and inflating reported accuracy.

Q8: Should feature standardization (StandardScaler) be fitted before or after splitting?
A8: StandardScaler must ALWAYS be fitted strictly on X_train (\`scaler.fit(X_train)\`),
    and then applied to transform both X_train and X_test. Fitting on the combined data
    leaks test set mean and variance into training.

Q9: What happens if a dataset with 0.5% fraud is split randomly without stratification?
A9: The test set may end up with zero fraud cases purely by random chance, or an
    inflated 2.0% fraud rate. Stratification guarantees that the 0.5% fraud prevalence
    is preserved across both training and testing partitions.

Q10: In West Bengal smart grid load forecasting, how should train and test sets be partitioned?
A10: Using a Temporal Forward Split. For example, train on the first 9 months (Jan 1 to
     Sept 30) and test on the final 3 months (Oct 1 to Dec 31). This strictly preserves
     the operational timeline without lookahead leakage.
================================================================================
END OF STUDY NOTES: TOPIC 5 (BCAC701B)
================================================================================
`,Le=[{id:1,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A junior analyst at a tech hub in Salt Lake trains a Random Forest model on 100% of available customer records and reports 99.8% training accuracy.",question:"Why is high empirical training accuracy an unreliable indicator of how well a model will perform in real-world deployment?",options:["Because floating-point numbers lose precision during backpropagation.","Because high-capacity models can simply memorize training noise and idiosyncratic quirks (overfitting), failing to generalize to unseen test data.","Because Random Forests only work when sample sizes exceed one million rows.","Because empirical risk is mathematically bounded by zero."],correct:1,explanation:"Minimizing empirical training error does not guarantee out-of-sample generalization. A complex model can achieve 100% accuracy on training data by memorizing training instances, but will fail catastrophically when deployed on novel data. The holdout test set provides an unbiased estimate of true risk.",practicalTip:"Never report training accuracy to stakeholders; business value is dictated solely by performance on independent, quarantined test sets."},{id:2,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A data engineer in Kolkata is preparing a train-test split for a loan default dataset where only 1.2% of applicants defaulted.",question:"Why is a standard random shuffle split hazardous for heavily imbalanced classification datasets?",options:["Because random shuffling inverts positive numbers into negative numbers.","Because uniform random partitioning can cause severe class distribution shift, potentially leaving the test fold with zero minority default instances.","Because random splits require all features to follow a Gaussian distribution.","Because random splitting increases matrix condition numbers."],correct:1,explanation:"With extreme class imbalance (1.2% defaults), uniform random shuffling subject to finite-sample sampling variance can easily produce a test set with 0 defaults (or an artificially inflated 4%). A Stratified split must be used to guarantee identical class prevalence across train and test.",practicalTip:"Always set `stratify=y` in `train_test_split` whenever performing classification, especially when minority class prevalence is below 15%."},{id:3,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"An ML architect explains the operational difference between the Validation Set and the Test Set to an engineering team.",question:"What is the specific, distinct role of the Validation Set compared to the locked Test Set?",options:["The validation set is used to update neural network weights via gradient descent.","The validation set is used for hyperparameter tuning and model architecture selection, while the test set is locked and evaluated once for final unbiased reporting.","The validation set contains only categorical data, while the test set contains numerical data.","The validation set is evaluated after the model is deployed in production."],correct:1,explanation:"The Training set fits parameters (weights/biases); the Validation set tunes hyperparameters (learning rate, tree depth, lambda) and chooses between models; the Test set is quarantined in a vault to give an unvarnished audit of production readiness.",practicalTip:"If you adjust your model hyperparameters based on the test set, you have turned the test set into a validation set and compromised its integrity."},{id:4,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A research team in Barrackpore forecasts hourly electricity load for WBSEDCL across 365 days of chronological telemetry.",question:"Why must time-series forecasting datasets NEVER be partitioned using random shuffle splitting?",options:["Because electricity grid sensors only measure alternating current.","Because random shuffling introduces temporal lookahead data leakage (training on future events to predict past events), violating causal physical reality.","Because time-series timestamps cannot be converted to floating-point numbers.","Because random splitting converts non-stationary time series into white noise."],correct:1,explanation:"Shuffling time-series data destroys temporal causality. Training on July 15 to predict July 14 creates impossible lookahead leakage, yielding artificially low error metrics that completely collapse when the model is asked to forecast tomorrow's unknown future.",practicalTip:"Use `TimeSeriesSplit` or chronological forward slicing (e.g. Jan-Sept for train, Oct-Dec for test) for all time-dependent datasets."},{id:5,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A cardiology diagnostic dataset at Jadavpur Medical Hub has 10 ECG heartbeat recordings for each of 50 distinct patients (500 rows total).",question:"What specific splitting topology must be used to prevent patient identity leakage across train and test sets?",options:["Random Shuffle Split with random_state=42.","Group-Aware Split (GroupShuffleSplit), where all records for a given patient reside entirely in either train or test.","Stratified Shuffle Split on heart rate.","Min-Max Normalization Split."],correct:1,explanation:"If recordings from the same patient appear in both train and test, the model memorizes patient-specific anatomical baselines (identity leakage), achieving false 99% accuracy. `GroupShuffleSplit(groups=Patient_ID)` ensures independent patient evaluation.",practicalTip:"Whenever your dataset has multiple rows per person, device, store, or vehicle, always split by Group ID."},{id:6,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A data scientist partitions a dataset of 100,000 samples using a 50/50 train-test split ratio.",question:"What theoretical drawback occurs when allocating an excessively large fraction (such as 50%) to the test set?",options:["Evaluation variance on the test set becomes infinitely large.","Model estimation bias increases significantly because the model is starved of 50% of the available training data, degrading its learning curve.","The test set becomes corrupted by floating-point rounding errors.","The model will overfit the training data more aggressively."],correct:1,explanation:"Allocating 50% of data to testing reduces the effective training sample size, increasing model estimation bias (the model learns less than it could). Standard practice for N = 100,000 is 80/20 or 90/10.",practicalTip:"As total sample size N grows into millions, the test ratio can safely drop to 5% or 1%, since 10,000 test samples provide tight confidence intervals."},{id:7,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"An engineer normalizes an entire dataset using `StandardScaler().fit_transform(X)` before calling `train_test_split(X, y)`.",question:"What critical methodological violation has been committed here?",options:["Underfitting caused by premature feature shrinkage.","Data Leakage (Information Leakage): The test set mean and standard deviation leaked into the scaler, contaminating the training data.","Multicollinearity collapse.","Matrix singularity in the covariance matrix."],correct:1,explanation:"Fitting any preprocessing transformer (scaler, imputer, encoder, or feature selector) on the combined dataset before splitting leaks test set distribution parameters into training. Transformers must be fitted strictly on X_train only.",practicalTip:"Golden Rule: `scaler.fit(X_train)`, then `scaler.transform(X_train)` and `scaler.transform(X_test)`. Never fit on the whole dataset!"},{id:8,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"An executive asks why a model with 92% test accuracy achieved only 78% accuracy when deployed on live customer traffic.",question:"Which of the following represents a primary cause of generalization degradation between test evaluation and live production?",options:["The production database was compiled using C++ instead of Python.","Data Distribution Shift (Covariate Shift / Concept Drift) where real-world production inputs diverge from the historical test set distribution.","The test set had too many samples.","The model had zero empirical training error."],correct:1,explanation:"The holdout assumption relies on production data being drawn from the exact same distribution D as the test set. Over time, customer behavior, seasonal patterns, and macroeconomic conditions change (distribution shift), degrading live performance.",practicalTip:"Continuously monitor production data for covariate shift (e.g. population stability index - PSI) and retrain models periodically."},{id:9,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A model achieves an observed classification accuracy of hat{p} = 0.80 on an independent test set of N_test = 100 samples.",question:"What is the Standard Error (SE) of this test accuracy estimate?",options:["SE = sqrt(0.80 * 0.20 / 100) = sqrt(0.16 / 100) = sqrt(0.0016) = 0.04 (4.0%)","SE = 0.80 / 100 = 0.008 (0.8%)","SE = sqrt(0.80 / 100) = 0.089 (8.9%)","SE = (0.80 * 0.20) / 10 = 0.016 (1.6%)"],correct:0,explanation:"Under the Bernoulli trial model for test instances, the variance of sample proportion is p*(1-p)/N_test. Standard Error SE = sqrt(0.80 * 0.20 / 100) = sqrt(0.0016) = 0.04, or 4.0%.",practicalTip:"A standard error of 4.0% means a 95% confidence interval spans roughly +- 7.84%, meaning the true accuracy is [72.16%, 87.84%]."},{id:10,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"An experiment evaluates two models on a test set of N_test = 25 samples. Model A scores 84.0% and Model B scores 88.0%.",question:"Using the Wald 95% margin of error formula (1.96 * SE), why is concluding 'Model B is definitively superior' mathematically unjustified?",options:["Because Model B has an even-numbered accuracy percentage.","Because with N_test = 25, the 95% margin of error is approximately +-14%, making the 4% difference between Model A and B statistically indistinguishable noise.","Because accuracy cannot be computed on fewer than 100 samples.","Because Model A and Model B have identical hyperparameter values."],correct:1,explanation:"For N = 25 and p approx 0.85, SE = sqrt(0.85 * 0.15 / 25) = sqrt(0.0051) = 0.0714 (7.14%). The 95% margin of error is 1.96 * 7.14% = +- 14.0%. A 4% difference is completely drowned out by sampling noise. McNemar's test or paired t-tests would show p > 0.50.",practicalTip:"Small test sets produce wide confidence bands. Always report confidence intervals alongside point accuracy metrics."},{id:11,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A dataset has N = 10,000 samples. In a Stratified split with test_size = 0.20, class 0 has 9,000 samples and class 1 has 1,000 samples.",question:"How many samples from class 0 and class 1 will be assigned to the test set?",options:["1,000 from class 0 and 1,000 from class 1.","1,800 from class 0 and 200 from class 1.","2,000 from class 0 and 0 from class 1.","1,500 from class 0 and 500 from class 1."],correct:1,explanation:"Stratified splitting takes exactly 20% of each individual class: Class 0 test samples = 9,000 * 0.20 = 1,800; Class 1 test samples = 1,000 * 0.20 = 200. Total test set = 1,800 + 200 = 2,000 samples (preserving the exact 10% positive rate).",practicalTip:"Stratification ensures that hypergeometric sampling variation does not alter class proportions between partitions."},{id:12,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"In Vapnik-Chervonenkis (VC) generalization theory, the upper bound on true risk R(h) contains the term sqrt( [d_VC * (ln(2N / d_VC) + 1) - ln(delta / 4)] / N ).",question:"What happens to this generalization bound as the training sample size N approaches infinity (N -> infinity)?",options:["The bound expands to infinity, making learning impossible.","The bound shrinks to zero, proving that empirical risk hat{R}_S(h) converges uniformly to true risk R(h) (Consistency of ERM).","The bound oscillates sinusoidally.","The bound becomes strictly equal to the VC dimension."],correct:1,explanation:"As N -> infinity, the denominator N grows much faster than ln(N), driving the square-root complexity penalty to zero. This proves the fundamental theorem of statistical learning: with infinite training data, empirical risk converges to true risk.",practicalTip:"More training data shrinks the generalization gap between train and test performance for any model with finite VC dimension."},{id:13,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A time-series dataset contains daily observations from t = 1 to t = 1000. An analyst applies a 5-step rolling window temporal split (walk-forward cross-validation).",question:"In walk-forward cross-validation, what is the defining structural rule regarding the training and testing temporal windows at fold k?",options:["Fold k shuffles all past and future records uniformly.","At fold k, the model trains exclusively on past observations t <= t_k, and tests on subsequent future observations t_k < t <= t_{k+1}.","Fold k tests on past observations and trains on future observations.","Fold k leaves an unobserved 5-year gap between observations."],correct:1,explanation:"Walk-forward (rolling-origin) cross-validation enforces strict chronological order: the training window expands or rolls forward in time, and testing is always performed on the immediate subsequent future block. Future information never trains past folds.",practicalTip:"Walk-forward validation is the industry standard for backtesting algorithmic trading strategies and energy grid load models."},{id:14,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A data engineer evaluates how test set sample size N_test impacts the width of the 95% confidence interval margin of error: Margin = 1.96 * sqrt(p(1-p)/N_test).",question:"To cut the margin of error strictly in half (e.g. from +-6% down to +-3%), by what factor must N_test be increased?",options:["2x (doubled).","4x (quadrupled).","8x.","16x."],correct:1,explanation:"Because N_test sits inside the square root in the denominator: Margin proportional to 1 / sqrt(N_test). To divide the margin by 2, sqrt(N_test) must double, which requires N_test to increase by a factor of 2² = 4x.",practicalTip:"Diminishing returns: Quadrupling your test set only cuts your estimation uncertainty in half."},{id:15,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A regression model is evaluated on a test set of size N_test = 50. Mean Squared Error (MSE) is 16.0, and sample variance of squared errors Var(e²) = 64.0.",question:"What is the standard error of the MSE estimate on this test set?",options:["SE(MSE) = sqrt(64.0 / 50) = sqrt(1.28) approx 1.13","SE(MSE) = 16.0 / 50 = 0.32","SE(MSE) = 64.0 / 16.0 = 4.0","SE(MSE) = 0.0"],correct:0,explanation:"The MSE is an empirical sample mean of individual squared errors e_i². By the Central Limit Theorem, the standard error of a sample mean is sqrt(Var / N) = sqrt(64.0 / 50) = sqrt(1.28) = 1.131.",practicalTip:"Regression metrics (MSE, MAE) also have standard errors and confidence intervals, not just classification accuracy."},{id:16,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A dataset has 60 patients with 10 records each (600 rows). In a `GroupKFold(n_splits=5)`, how are the groups partitioned across folds?",question:"How many patients are assigned to the test fold in each iteration, and can any patient appear in both train and test in the same fold?",options:["12 patients in test, 48 in train; no patient ever appears in both train and test in the same fold.","10 patients in test, 50 in train; patients can overlap if their records are randomized.","All 60 patients are in test and train simultaneously.","1 patient in test, 59 in train."],correct:0,explanation:"GroupKFold partitions the 60 unique patient groups into 5 disjoint subsets of 60 / 5 = 12 patients each. In each fold, 12 patients (120 rows) form the test set, and 48 patients (480 rows) form the train set. Zero patient overlap occurs.",practicalTip:"GroupKFold guarantees that models are evaluated on completely unseen patients/entities, simulating clinical reality."},{id:17,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A machine learning pipeline handles missing numerical values by computing the column median. The data scientist runs `df['income'].fillna(df['income'].median())` on the raw DataFrame before calling `train_test_split`.",question:"Why does this represent data leakage, and what is the proper engineering pattern?",options:["Because median is non-differentiable; mean must be used instead.","The global median incorporates test set values; the fix is to compute the median strictly on X_train (`imputer.fit(X_train)`) and use that training median to fill both X_train and X_test.","The test set should be filled with random noise instead of median.","Missing values cannot be filled before neural network training."],correct:1,explanation:"Computing the median across the full dataset leaks test set distribution information into training. The proper pattern is to fit an imputer (or compute median) exclusively on X_train, and use that fitted value to transform X_test.",practicalTip:"Wrap your imputer, scaler, and estimator inside a scikit-learn `Pipeline` to prevent leakage across splits automatically."},{id:18,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"An engineer evaluates an algorithmic trading model using random 80/20 train-test splitting. The model achieves an incredible 94% test accuracy, but loses money rapidly in live trading.",question:"What specific form of data leakage occurred during the random split of financial time series?",options:["The model suffered from gradient vanishing in the LSTM layers.","Temporal Lookahead Leakage: Random splitting placed future market prices into the training set, allowing the model to predict past prices using future trend signals that do not exist in live trading.","The test set was too large.","The training loss was non-convex."],correct:1,explanation:"Financial prices exhibit serial autocorrelation and momentum. Random shuffling puts t+1 into train and t into test, effectively allowing the model to 'see the future' to predict the past. In live trading, the future is unknown, causing immediate collapse.",practicalTip:"Never use random splitting for financial, time-series, or event-driven sequential data. Use walk-forward or purged time-series splits."},{id:19,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A data scientist sets `random_state=42` in `train_test_split(X, y, test_size=0.2, random_state=42)`.",question:"What is the primary scientific and engineering purpose of explicitly pinning the pseudo-random seed (`random_state`)?",options:["It speeds up execution by running on multiple GPU threads.","It guarantees reproducibility: any colleague or CI/CD test running the code will generate the exact same train and test partitions.","It automatically balances class distributions without stratification.","It guarantees that test accuracy will be higher than training accuracy."],correct:1,explanation:"Pinning the seed (random_state) ensures deterministic pseudo-random number generation. Every run produces the exact same train/test split, making experimental comparisons, error analysis, and debugging completely reproducible across teams.",practicalTip:"Always fix random_state for reproducible research, but occasionally test across multiple seeds to verify results are not seed-dependent."},{id:20,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"In a medical imaging dataset, 500 chest X-rays were taken from 50 tuberculosis patients (10 scans per patient taken from different angles). A team performs standard random splitting.",question:"Why will this model likely fail external clinical validation even if its holdout test accuracy is 99%?",options:["Chest X-rays cannot be converted into numerical matrices.","Identity Leakage: The model learned patient-specific anatomical features (rib cage shape, bone density) rather than generalizable tuberculosis pathology, because scans from the same patients existed in both folds.","The model had too many convolutional layers.","The learning rate was decaying too rapidly."],correct:1,explanation:"When multiple scans from the same subject are split randomly, the network learns to identify individual patients rather than disease pathology. In external hospitals with new patients, the model has never seen their anatomy and performance plummets. Group splitting is mandatory.",practicalTip:"Rule of thumb for medical AI: Group by Patient ID; never let a patient cross the train/test barrier."},{id:21,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A data pipeline uses target encoding: categorical zip codes are replaced with the mean target value of house prices in that zip code. The engineer computes target encoding on the full dataset before splitting.",question:"What form of catastrophic data leakage occurs, and how does it distort feature selection?",options:["Target Leakage: The target values of test set houses are directly encoded into the feature matrix, making the zip code feature appear artificially omniscient during training.","The encoding causes categorical variables to become complex numbers.","The target variable variance shrinks to zero.","The model underfits because zip codes have high cardinality."],correct:0,explanation:"Target encoding computes mean(Y | X = category). If computed over the entire dataset, each sample's feature incorporates the target values of test samples! This is extreme target leakage. Target encodings must be computed strictly inside training folds.",practicalTip:"Use out-of-fold target encoding (e.g. `TargetEncoder` in scikit-learn) inside a cross-validation pipeline to prevent target leakage."},{id:22,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"An ML architect reviews a pipeline that uses an 80/20 train-test split on N = 500 samples. The team reports test accuracy = 86.0%.",question:"Why might K-Fold Cross-Validation (e.g. 5-fold CV) be vastly superior to a single 80/20 holdout split on this small dataset?",options:["K-fold CV runs 5x faster than a single holdout split.","On N = 500, a single test set has only 100 samples (high variance); K-fold CV evaluates every single sample in validation, averaging out sampling noise and providing standard deviation bounds.","K-fold CV eliminates the need for training data.","K-fold CV transforms non-linear models into linear equations."],correct:1,explanation:"With small N, a single holdout test set of 100 samples is noisy and highly dependent on which 100 samples happen to be chosen. K-Fold CV ensures all 500 samples are evaluated in out-of-fold validation, producing a much more stable and robust performance estimate.",practicalTip:"For datasets with N < 5,000, rely on Repeated Stratified K-Fold Cross-Validation for model tuning rather than a single small holdout."},{id:23,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"In financial high-frequency time series, Marcos López de Prado introduced the concept of 'Purged and Embargoed' cross-validation.",question:"What is the purpose of adding an 'Embargo' buffer window between training and testing periods in time series?",options:["To comply with international financial sanctions.","To prevent autoregressive serial correlation and market momentum from leaking immediately across the split boundary.","To allow GPU processors to cool down between epochs.","To delete all zero-variance trades."],correct:1,explanation:"Financial returns exhibit serial correlation and memory. If a training window ends at 2:00 PM and the test window starts at 2:01 PM, immediate market momentum leaks across the boundary. An embargo (e.g. 1-day idle buffer) eliminates autoregressive leakage.",practicalTip:"In time-series models with lagged features (t-1, t-2), ensure the test set starts after the longest lag horizon to prevent leakage."},{id:24,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A junior engineer tunes XGBoost hyperparameters by running a grid search directly against the holdout test set, picking the configuration with the highest test F1-score.",question:"What is the formal term for this vulnerability, and why does it invalidate the test set?",options:["Data Snooping (Overfitting to the Test Set); the test set is no longer an independent holdout because model selection decisions were driven by test set outcomes.","Stochastic Gradient Collapse.","High Bias Underfitting.","Covariate Inversion."],correct:0,explanation:"Tuning against the test set turns the test set into a de facto training/validation set. The selected hyperparameters fit the idiosyncrasies of that specific test set (data snooping), producing overly optimistic scores that will not replicate in production.",practicalTip:"Always maintain a 3-way split: Train on Train, tune hyperparameters on Validation, and evaluate Test strictly once at the end."},{id:25,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"At AMRI Salt Lake, 100 cardiology patients each have 15 ECG segments (300 total). A random 80/20 split achieves 99.2% test accuracy. When deployed on new patients at Jadavpur Medical Hub, accuracy plunges to 71.0%.",question:"What exact flaw explains this catastrophic deployment drop, and what code change fixes it?",options:["The model had too few neurons; increase network depth.","Identity Leakage: Random split leaked segments from 19 of the 20 patients into both folds; the fix is `GroupShuffleSplit(test_size=0.20)` grouping by `Patient_ID`.","The ECG machines in Jadavpur used different voltage.","Change test_size from 0.20 to 0.50."],correct:1,explanation:"Random splitting allowed 19 out of 20 patients to have beats in both train and test. The model memorized individual patient cardiac waveforms. In deployment on new patients, it had zero memory of their anatomy. GroupShuffleSplit fixes this completely.",practicalTip:"Always audit the intersection of entity IDs between train and test: `set(train_patients).intersection(set(test_patients)) == set()` must be TRUE."},{id:26,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"WBSEDCL Barrackpore smart grid models 15-minute load telemetry from Jan 1 to Dec 31. An analyst uses `train_test_split(shuffle=True)` and reports RMSE = 0.42 MW. In live deployment, RMSE rises to 1.84 MW.",question:"Why was the reported test RMSE so deceptively low during offline evaluation?",options:["The electrical grid suffered from rolling blackouts.","Shuffling created impossible chronological time-travel leakage (e.g. using July 15 evening readings to interpolate July 15 morning load), masking real-world forecasting difficulty.","The test set had higher ambient temperatures than the training set.","The model ran out of memory."],correct:1,explanation:"In time-series with strong daily and seasonal cycles, shuffling turns forecasting into interpolation: the model simply interpolates between morning and night readings. In real life, future readings are unknown, causing RMSE to quadruple to 1.84 MW.",practicalTip:"For grid load forecasting, use Chronological Forward Slicing: Train Jan-Sept, Test Oct-Dec."},{id:27,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"A micro-finance lender in Bankura has 50,000 borrower records with a 1.20% default rate. An unstratified random split creates a test set where default recall is reported as 0.0%.",question:"What caused the model to have 0% recall on the test set?",options:["The model weights were initialized with zeros.","Due to random sampling variance on extreme class imbalance, the test set contained almost zero default cases, or the model learned a degenerate majority-class classifier.","Bankura borrowers always repay loans on time.","The test set had 100,000 samples."],correct:1,explanation:"In extreme imbalance, unstratified splitting can starve the test fold of minority instances. Furthermore, if the training split also experienced class depletion, the model predicts the majority class 100% of the time, yielding 0% recall. Stratified splitting is essential.",practicalTip:"Always use `StratifiedShuffleSplit` or `StratifiedKFold` for imbalanced classification tasks."},{id:28,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"Kolkata Metro Green Line tracks repeated commuter card taps across 6 months. An analyst wants to predict customer churn (commuters stopping travel).",question:"How should the train and test split be structured to ensure realistic production evaluation?",options:["Random 80/20 split across all individual turnstile tap rows.","Temporal cutoff: Train on months 1-4 tap history to predict churn in month 5; test on months 2-5 to predict churn in month 6 (Out-of-Time Validation).","Sort by passenger age and split on age 30.","Shuffle by station name."],correct:1,explanation:"Churn prediction is inherently temporal. The model must learn from past observation windows to predict a future churn window (Out-of-Time validation). Splitting individual tap rows randomly causes massive temporal and user leakage.",practicalTip:"Customer churn models require Out-of-Time (OOT) validation windows to simulate real-world marketing retention campaigns."},{id:29,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"A pharmaceutical quality team in Serampore tests tablet dissolution rate across 12 manufacturing batches. A data scientist splits 1,200 tablets randomly into 80% train and 20% test.",question:"If tablets from the same manufacturing batch share chemical binder homogeneity, what split should have been used?",options:["Random split with stratified dissolution rates.","Group-aware split by Manufacturing Batch ID (`GroupKFold`), ensuring that entire batches are held out as test sets.","Min-max scaling split.","Sort by tablet serial number and drop odd numbers."],correct:1,explanation:"Tablets within the same batch share common chemical synthesis, moisture, and binder conditions. Randomly splitting tablets from the same batch tests whether the model can recognize that batch's signature. Holding out entire batches tests whether the model generalizes to new batches.",practicalTip:"In manufacturing and chemometrics, always group by Batch/Lot ID to ensure cross-batch generalization."},{id:30,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"An ML architect is designing an automated MLOps pipeline for continuous retraining on cloud infrastructure.",question:"What is the recommended MLOps architecture to guarantee that feature scaling, imputation, and model fitting are strictly isolated from test sets?",options:["Store preprocessed numpy arrays in a public S3 bucket.","Encapsulate transformers and estimators into a unified scikit-learn `Pipeline`, fit the pipeline strictly on the training partition, and evaluate on an isolated test partition within an automated CI/CD evaluation gate.","Run feature selection manually in Jupyter Notebooks before uploading to production.","Disable the test set after the first release."],correct:1,explanation:"Encapsulating all preprocessing (imputation, scaling, feature selection) and the final estimator into a unified `Pipeline` guarantees that `fit()` is executed exclusively on training data, completely preventing data leakage during retraining.",practicalTip:"In modern MLOps, a Pipeline object is an atomic software artifact that guarantees zero-leakage training and reproducible inference."}],B=[{id:1,patient:"Mamata (Barrackpore)",beat:"Beat 1",time:10,hr:88,arrhythmia:1},{id:2,patient:"Mamata (Barrackpore)",beat:"Beat 2",time:15,hr:89,arrhythmia:1},{id:3,patient:"Mamata (Barrackpore)",beat:"Beat 3",time:20,hr:87,arrhythmia:1},{id:4,patient:"Mamata (Barrackpore)",beat:"Beat 4",time:25,hr:88,arrhythmia:1},{id:5,patient:"Mahima (Kolkata)",beat:"Beat 1",time:30,hr:72,arrhythmia:0},{id:6,patient:"Mahima (Kolkata)",beat:"Beat 2",time:35,hr:73,arrhythmia:0},{id:7,patient:"Mahima (Kolkata)",beat:"Beat 3",time:40,hr:71,arrhythmia:0},{id:8,patient:"Mahima (Kolkata)",beat:"Beat 4",time:45,hr:72,arrhythmia:0},{id:9,patient:"Susmita (Ichapur)",beat:"Beat 1",time:50,hr:70,arrhythmia:0},{id:10,patient:"Susmita (Ichapur)",beat:"Beat 2",time:55,hr:69,arrhythmia:0},{id:11,patient:"Susmita (Ichapur)",beat:"Beat 3",time:60,hr:71,arrhythmia:0},{id:12,patient:"Susmita (Ichapur)",beat:"Beat 4",time:65,hr:70,arrhythmia:0},{id:13,patient:"Debangshu (Salt Lake)",beat:"Beat 1",time:70,hr:92,arrhythmia:1},{id:14,patient:"Debangshu (Salt Lake)",beat:"Beat 2",time:75,hr:94,arrhythmia:1},{id:15,patient:"Debangshu (Salt Lake)",beat:"Beat 3",time:80,hr:91,arrhythmia:1},{id:16,patient:"Debangshu (Salt Lake)",beat:"Beat 4",time:85,hr:93,arrhythmia:1}],pe=[{id:1,scenario:"At AMRI Salt Lake, 5,000 ECG beats from 50 cardiology patients are randomly split 80/20. The test accuracy is 99.1%. When deployed on new patients at Jadavpur Medical Hub, accuracy plunges to 71.5%.",question:"What specific architectural vulnerability caused this catastrophic out-of-hospital performance drop?",options:[{label:"A",text:"The neural network learning rate decayed too quickly."},{label:"B",text:"Identity Leakage: Random splitting allowed heartbeats from the same patients to appear in both train and test folds, allowing the model to memorize patient-specific baseline anatomy rather than general pathology."},{label:"C",text:"The test set was too large, causing excessive evaluation variance."},{label:"D",text:"Electrocardiogram voltages violate the central limit theorem."}],correct:"B",explanation:"When repeated records from the same patient or user exist, uniform random splitting causes identity leakage. The model learns individual anatomical baselines. On unseen patients, this memorization is useless, causing accuracy to collapse. GroupShuffleSplit by Patient ID is mandatory."},{id:2,scenario:"A data engineer in Barrackpore is building an electricity demand forecaster for WBSEDCL using 365 days of 15-minute load readings. A colleague suggests shuffling the records randomly before splitting 80/20.",question:"Why does random shuffling on chronological time-series data produce deceptive, invalid performance metrics?",options:[{label:"A",text:"Random shuffling requires continuous variables to be scaled to [0, 1]."},{label:"B",text:"Temporal Lookahead Leakage: Shuffling mixes future timestamps into the training set, allowing the model to predict past events using future observations that will never exist in live production."},{label:"C",text:"Electricity grid data cannot be partitioned into numerical arrays."},{label:"D",text:"Shuffling increases the empirical training loss to infinity."}],correct:"B",explanation:"In time-series data, the future must never train the past. Shuffling turns forecasting into interpolation (e.g. interpolating July 15 morning load using July 15 evening and July 16 readings). In live deployment, tomorrow is completely unknown, causing models to fail."},{id:3,scenario:"An ML model is evaluated on a tiny holdout test set of N_test = 25 samples, scoring 84.0% accuracy (21 correct out of 25).",question:"Using the Wald 95% confidence interval formula, what is the approximate margin of error on this test accuracy score?",options:[{label:"A",text:"Approximately ±1.5%."},{label:"B",text:"Approximately ±14.3% (95% CI: [69.7%, 98.3%]); small test sets have massive evaluation variance."},{label:"C",text:"Exactly 0.0% because sample accuracy is an unbiased estimator."},{label:"D",text:"Approximately ±50.0%."}],correct:"B",explanation:"Standard Error SE = √(0.84 * 0.16 / 25) = √(0.005376) ≈ 0.0733 (7.33%). The 95% margin of error is 1.96 * 7.33% ≈ ±14.37%. With only 25 test samples, the true accuracy is anywhere between 69.7% and 98.3%, making fine-grained model comparisons impossible."},{id:4,scenario:"A micro-finance dataset in Bankura contains 50,000 borrower loan histories with a 1.20% default rate. A junior analyst uses unstratified random splitting.",question:"What sampling hazard threatens the test partition when unstratified splitting is applied to heavily imbalanced data?",options:[{label:"A",text:"The test set variance will become strictly negative."},{label:"B",text:"Class Imbalance Skew: Finite-sample random variation can severely alter the test fold's default prevalence, potentially resulting in zero defaults or an artificial 3x surge."},{label:"C",text:"Random splits automatically balance class distributions using SMOTE."},{label:"D",text:"All borrower names will be scrambled into random integers."}],correct:"B",explanation:"With extreme imbalance (1.2% defaults), uniform random shuffling easily results in test folds with zero minority instances or extreme distribution drift. Stratified splitting guarantees that both train and test partitions mirror the true population prevalence exactly."},{id:5,scenario:"An engineer normalizes features using `scaler.fit_transform(X)` on the full dataset BEFORE calling `train_test_split(X, y)`.",question:"What methodological violation occurred, and what is the proper engineering sequence?",options:[{label:"A",text:"The scaler used the wrong optimization algorithm."},{label:"B",text:"Data Leakage: The test set's mean and standard deviation leaked into the scaler; the proper fix is to split FIRST, fit the scaler on X_train only, and then transform both X_train and X_test."},{label:"C",text:"The target variable should have been scaled instead of the features."},{label:"D",text:"The test set should have been scaled using standard normal quantiles."}],correct:"B",explanation:"Fitting any preprocessing transformer (imputer, scaler, encoder, feature selector) on the combined dataset leaks test set distribution parameters into training. Transformers must be fitted strictly on X_train only (`scaler.fit(X_train)`)."}],ze=()=>{i.useId();const[v,q]=i.useState("theory"),[m,O]=i.useState("confidence"),[o,te]=i.useState(500),[w,ae]=i.useState(80),[T,ne]=i.useState(85),f=i.useMemo(()=>{const n=o,x=w/100,I=Math.round(n*x),C=n-I,P=T/100,V=C>0?Math.sqrt(P*(1-P)/C):0,W=1.96*V,N=Math.max(0,(P-W)*100).toFixed(1),Q=Math.min(100,(P+W)*100).toFixed(1),xe=Math.max(2,Math.round(350/Math.sqrt(I)));return{nTrain:I,nTest:C,sePct:(V*100).toFixed(2),marginPct:(W*100).toFixed(2),ciLower:N,ciUpper:Q,estimationBiasScore:xe}},[o,w,T]),[F,R]=i.useState("random"),M=i.useMemo(()=>{let n=[],x=[];F==="random"?(x=B.filter((N,Q)=>[1,5,8,12].includes(Q)),n=B.filter(N=>!x.includes(N))):F==="stratified"?(x=[B[0],B[12],B[4],B[8]],n=B.filter(N=>!x.includes(N))):F==="temporal"?(n=B.slice(0,12),x=B.slice(12)):F==="group"&&(x=B.filter(N=>N.patient.includes("Debangshu")),n=B.filter(N=>!N.patient.includes("Debangshu")));const I=(n.filter(N=>N.arrhythmia===1).length/n.length*100).toFixed(1),C=(x.filter(N=>N.arrhythmia===1).length/x.length*100).toFixed(1),P=new Set(n.map(N=>N.patient)),W=[...new Set(x.map(N=>N.patient))].filter(N=>P.has(N));return{train:n,test:x,trainRate:I,testRate:C,leakedPatients:W,hasLeakage:W.length>0}},[F]),[p,ie]=i.useState("proper"),[_,Y]=i.useState({}),[S,$]=i.useState(!1),z=(n,x)=>{S||Y(I=>({...I,[n]:x}))},se=()=>{$(!0)},A=i.useMemo(()=>S?pe.reduce((n,x)=>n+(_[x.id]===x.correct?1:0),0):0,[S,_]);return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-16 px-4 sm:px-6",children:[e.jsxs("header",{id:"hero",className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-0 -mb-10 -ml-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:"Module 3: Feature Selection & Train-Test Dynamics"}),e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:"Topic 5 of 16"}),e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:"MAKAUT BCAC701B Masterclass"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight",children:"Train-Test Split"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed",children:"Deconstruct the statistical mechanics of out-of-sample generalization. Master Empirical Risk Minimization, Wald confidence intervals, split ratio bias-variance trade-offs, and critical splitting topologies: Random, Stratified, Temporal Forward Chaining, and Group-Aware partitioning."}),e.jsx("div",{className:"pt-2 flex flex-wrap gap-2 text-xs",children:[{id:"novice",label:"Novice Masterclass"},{id:"studio",label:"Interactive Studio"},{id:"math",label:"Math Formulations"},{id:"casestudies",label:"Regional Case Studies"},{id:"quiz",label:"Diagnostic Quiz"},{id:"pitfalls",label:"Production Pitfalls"},{id:"loaders",label:"Python Lab & Notes"},{id:"faq",label:"MAKAUT Viva FAQ"}].map(n=>e.jsx("a",{href:`#${n.id}`,className:"px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-indigo-600/60 text-slate-300 hover:text-white border border-slate-700/60 transition-all font-medium",children:n.label},n.id))})]})]}),e.jsxs("section",{id:"novice",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Foundational Intuition"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"The Novice Masterclass: Why We Split Data"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Three real-world mental models explaining the holdout paradigm, data leakage, and why training score is an illusion."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-indigo-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"📝"}),e.jsx("h4",{className:"text-base font-bold text-indigo-300",children:"1. The Madhyamik Board Examination"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Studying for school board exams in West Bengal:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Textbook Exercises (Train):"})," You solve all problems at home. You can memorize answers word-for-word."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Pre-Board Mock Test (Validation):"})," Teacher tests you on unseen problems to tune your study plan."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Final Board Exam (Test):"})," Locked in a sealed vault. If you peek at it beforehand, your high score is fraudulent (Data Leakage)!"]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-cyan-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"🍲"}),e.jsx("h4",{className:"text-base font-bold text-cyan-300",children:"2. The Barrackpore Biryani Tasting Spoon"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Checking flavor before serving a wedding feast:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Stratified Spoonful:"})," You stir the Handi so your spoon gets rice, potato, and mutton in true proportions."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Unstratified Mistake:"})," Tasting only the plain yellow rice at the very top. You declare the spice perfect, but the mutton at the bottom is scorched!"]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-emerald-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"🔍"}),e.jsx("h4",{className:"text-base font-bold text-emerald-300",children:"3. The Lalbazar Fingerprint Vault"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Evaluating biometric crime recognition algorithms:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Group Leakage Trap:"})," Putting Suspect A's left thumb in Train and their right thumb in Test. The AI matches the person's skin ridges, not crime features!"]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Group-Aware Split:"})," All prints for Suspect A must reside entirely in Train OR entirely in Test."]})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-white uppercase tracking-wider",children:"Splitting Topologies Comparison Matrix"}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800",children:e.jsxs("table",{className:"w-full text-left text-xs",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-300 border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 font-semibold",children:"Topology"}),e.jsx("th",{className:"p-3 font-semibold",children:"Mechanism"}),e.jsx("th",{className:"p-3 font-semibold",children:"Mathematical Guarantee"}),e.jsx("th",{className:"p-3 font-semibold",children:"Primary Vulnerability"}),e.jsx("th",{className:"p-3 font-semibold",children:"Mandatory Usage Context"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-400",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-300",children:"Random Shuffle Split"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Uniform pseudo-random index permutation"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"I.I.D. sample assumption"}),e.jsx("td",{className:"p-3 text-rose-400",children:"Class collapse; time leakage; group identity contamination"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Standard balanced cross-sectional tabular data"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-indigo-300",children:"Stratified Split"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Partitioned within each distinct class label"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"P(Y=c|Train) = P(Y=c|Test)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"Requires discrete target labels; unsuited for regression"}),e.jsx("td",{className:"p-3 text-indigo-300 font-semibold",children:"Imbalanced classification (fraud, cancer, churn)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-cyan-300",children:"Temporal Forward Split"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Strict chronological split: t_train < t_test"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"Zero lookahead time leakage"}),e.jsx("td",{className:"p-3 text-amber-300",children:"Model estimation bias if historical regime changes"}),e.jsx("td",{className:"p-3 text-cyan-300 font-semibold",children:"Time-series, stock market, energy load forecasting"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-purple-300",children:"Group-Aware Split"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Entities (patients/users) partitioned exclusively"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"G_train ∩ G_test = ∅"}),e.jsx("td",{className:"p-3 text-amber-300",children:"Unequal fold sizes if entity cluster sizes vary widely"}),e.jsx("td",{className:"p-3 text-purple-300 font-semibold",children:"Medical ECG/EEG, audio speech, multi-visit customers"})]})]})]})})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 space-y-3",children:[e.jsxs("h4",{className:"text-sm font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Academic Jargon Buster"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Empirical Risk Minimization:"}),"Minimizing the average loss over the observed training samples: ","R̂_S(h) = (1/N) ∑ L(h(x_i), y_i)","."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Wald Confidence Interval:"}),"The statistical error margin around test accuracy: ","p̂ ± 1.96 √(p̂(1-p̂)/N_test)","."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Data Snooping:"}),"Repeatedly tweaking model hyperparameters based on the test set, destroying holdout independence."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Covariate Shift:"}),"When the input distribution P(X) shifts between the test set and production environment over time."]})]})]})]}),e.jsxs("section",{id:"studio",className:"space-y-8 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/40 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-500 animate-ping"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Interactive Engineering Studio"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"The Generalization & Splitting Topology Workbench"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"confidence",label:"Mode 1: Split Ratio & Confidence",badge:"Wald Error Bounds"},{id:"topology",label:"Mode 2: Splitting Topology Arena",badge:"Leakage Prevention"},{id:"vault",label:"Mode 3: The Test Vault Simulator",badge:"Data Snooping Trap"}].map(n=>e.jsxs("button",{onClick:()=>O(n.id),className:s("px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border flex flex-col text-left cursor-pointer",m===n.id?"bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30":"bg-slate-950/70 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200"),children:[e.jsx("span",{children:n.label}),e.jsx("span",{className:s("text-[10px] font-normal",m===n.id?"text-indigo-200":"text-slate-500"),children:n.badge})]},n.id))})]}),m==="confidence"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",children:e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("span",{className:"font-bold text-indigo-300",children:"Statistical Uncertainty & Test Set Size Simulator"}),e.jsx("p",{className:"text-slate-400",children:"Adjust dataset size N and split ratio. Notice how small test sets yield massive ±12% error margins. A reported 85% test accuracy could easily be 73% or 97% in reality!"})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-5 p-5 rounded-2xl bg-slate-950 border border-slate-800 text-xs",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400 font-medium",children:"Dataset Total Size (N):"}),e.jsxs("span",{className:"font-mono text-cyan-400 font-bold",children:[o," samples"]})]}),e.jsx("input",{type:"range",min:"50",max:"5000",step:"50",value:o,onChange:n=>te(Number(n.target.value)),className:"w-full accent-cyan-500"}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"More data shrinks estimation variance"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400 font-medium",children:"Train Split Ratio:"}),e.jsxs("span",{className:"font-mono text-indigo-400 font-bold",children:[w,"% Train / ",100-w,"% Test"]})]}),e.jsx("input",{type:"range",min:"50",max:"95",step:"5",value:w,onChange:n=>ae(Number(n.target.value)),className:"w-full accent-indigo-500"}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Standard: 80/20 or 75/25"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400 font-medium",children:"Observed Test Accuracy:"}),e.jsxs("span",{className:"font-mono text-emerald-400 font-bold",children:[T,"%"]})]}),e.jsx("input",{type:"range",min:"50",max:"99",step:"1",value:T,onChange:n=>ne(Number(n.target.value)),className:"w-full accent-emerald-500"}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Point accuracy on test fold"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"Partition Sizes"}),e.jsxs("span",{className:"text-xl font-bold font-mono text-white",children:[f.nTrain," ",e.jsx("span",{className:"text-xs text-slate-500",children:"tr"})," / ",f.nTest," ",e.jsx("span",{className:"text-xs text-slate-500",children:"te"})]}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Samples in partitions"})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"Standard Error (SE)"}),e.jsxs("span",{className:"text-2xl font-bold font-mono text-amber-400",children:[f.sePct,"%"]}),e.jsx("span",{className:"text-[10px] text-amber-300/80 block",children:"√(p(1-p)/N_test)"})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"95% Error Margin"}),e.jsxs("span",{className:"text-2xl font-bold font-mono text-rose-400",children:["±",f.marginPct,"%"]}),e.jsx("span",{className:"text-[10px] text-rose-300/80 block",children:"1.96 × SE"})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"True Accuracy Band"}),e.jsxs("span",{className:"text-lg font-bold font-mono text-cyan-400",children:["[",f.ciLower,"%, ",f.ciUpper,"%]"]}),e.jsx("span",{className:"text-[10px] text-cyan-300/80 block",children:"95% Wald CI"})]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsxs("span",{className:"font-bold text-white uppercase tracking-wider",children:["Test Metric Confidence Band (N_test = ",f.nTest,")"]}),e.jsxs("span",{className:"font-mono text-cyan-400 text-xs",children:["Observed: ",T,"% ± ",f.marginPct,"%"]})]}),e.jsxs("div",{className:"h-10 w-full bg-slate-900 rounded-xl relative flex items-center px-4 border border-slate-800 overflow-hidden",children:[e.jsx("div",{style:{left:`${Math.max(0,Number(f.ciLower))}%`,width:`${Math.min(100,Number(f.ciUpper)-Number(f.ciLower))}%`},className:"absolute h-6 bg-indigo-500/30 border-y border-indigo-400 rounded-md"}),e.jsx("div",{style:{left:`${T}%`},className:"absolute w-1.5 h-8 bg-cyan-400 shadow-md shadow-cyan-400/50 -ml-0.5 rounded-full z-10"})]}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono",children:[e.jsx("span",{children:"0% Accuracy"}),e.jsx("span",{children:"50% Baseline"}),e.jsx("span",{children:"100% Perfect"})]})]})]}),m==="topology"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",children:e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("span",{className:"font-bold text-indigo-300",children:"Splitting Topology Arena (Jadavpur Clinical ECG Cohort)"}),e.jsx("p",{className:"text-slate-400",children:"Switch between splitting strategies below. Observe how naive Random splitting leaks patient identity into both folds, while Group-Aware splitting enforces total zero-leakage independence."})]})}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs",children:[{id:"random",label:"1. Random Shuffle",badge:"Identity Leakage Hazard"},{id:"stratified",label:"2. Stratified Split",badge:"Class Balance Preserved"},{id:"temporal",label:"3. Temporal Split",badge:"Chronological Order"},{id:"group",label:"4. Group-Aware Split",badge:"Zero Patient Leakage"}].map(n=>e.jsxs("button",{onClick:()=>R(n.id),className:s("p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between",F===n.id?"bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30":"bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200"),children:[e.jsx("span",{className:"font-bold block mb-1",children:n.label}),e.jsx("span",{className:s("text-[10px]",F===n.id?"text-indigo-200":"text-slate-500"),children:n.badge})]},n.id))}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:s("p-4 rounded-2xl border flex items-start gap-3",M.hasLeakage?"bg-rose-950/30 border-rose-800/40 text-rose-300":"bg-emerald-950/30 border-emerald-800/40 text-emerald-300"),children:[e.jsx("span",{className:"text-lg",children:M.hasLeakage?"🚨":"🛡️"}),e.jsxs("div",{children:[e.jsx("strong",{className:"block text-slate-200",children:"Patient Identity Leakage:"}),M.hasLeakage?`LEAKED: ${M.leakedPatients.join(", ")} exist in BOTH Train and Test!`:"ZERO LEAKAGE: Patient cohorts are strictly disjoint across folds."]})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"Arrhythmia Rate Balance"}),e.jsxs("span",{className:"font-mono text-sm block",children:["Train: ",e.jsxs("strong",{className:"text-cyan-400",children:[M.trainRate,"%"]})," | Test: ",e.jsxs("strong",{className:"text-indigo-400",children:[M.testRate,"%"]})]}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"True population rate: 50.0%"})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"Samples in Folds"}),e.jsxs("span",{className:"font-mono text-sm block",children:["Train: ",e.jsx("strong",{className:"text-white",children:M.train.length})," | Test: ",e.jsx("strong",{className:"text-white",children:M.test.length})]}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Total samples: 16 beats"})]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3",children:[e.jsx("h4",{className:"text-xs font-bold text-white uppercase tracking-wider",children:"Clinical Beats Partition Table"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5",children:B.map(n=>{const x=M.test.some(C=>C.id===n.id),I=M.leakedPatients.includes(n.patient);return e.jsxs("div",{className:s("p-2.5 rounded-xl border text-[11px] space-y-1 transition-all",x?"bg-indigo-950/60 border-indigo-500/50 text-indigo-200":"bg-slate-900/60 border-slate-800 text-slate-300",I&&x&&"ring-1 ring-rose-500"),children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"font-bold text-[10px] font-mono",children:n.patient.split(" ")[0]}),e.jsx("span",{className:s("px-1.5 py-0.2 rounded text-[9px] font-bold font-mono",x?"bg-indigo-600 text-white":"bg-slate-800 text-slate-400"),children:x?"TEST":"TRAIN"})]}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-400",children:[e.jsx("span",{children:n.beat}),e.jsx("span",{className:n.arrhythmia?"text-rose-400 font-bold":"text-emerald-400",children:n.arrhythmia?"Arrhythmia":"Normal"})]})]},n.id)})})]})]}),m==="vault"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 space-y-1 text-xs",children:[e.jsx("span",{className:"font-bold text-indigo-300 text-sm",children:"The Data Snooping Trap: Why Test Sets Must Be Locked in a Vault"}),e.jsx("p",{className:"text-slate-400",children:"Observe what happens when an engineer tunes hyperparameters directly on the test set. The reported offline test accuracy rises to 96%, but real-world production accuracy collapses to 78% due to test set overfitting!"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs",children:[{id:"proper",title:"1. Proper 3-Way Partition",subtitle:"Train / Val / Locked Test"},{id:"pre_scaling",title:"2. Pre-Split Scaler Leakage",subtitle:"Scaler fit on full data"},{id:"test_snooping",title:"3. Direct Test Set Tuning",subtitle:"Hyperparameters tuned on Test"}].map(n=>e.jsxs("button",{onClick:()=>ie(n.id),className:s("p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between",p===n.id?"bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30":"bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200"),children:[e.jsx("span",{className:"font-bold text-xs block mb-1",children:n.title}),e.jsx("span",{className:s("text-[10px]",p===n.id?"text-indigo-200":"text-slate-500"),children:n.subtitle})]},n.id))}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1 text-xs",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"Reported Test Accuracy"}),e.jsx("span",{className:"text-2xl font-bold font-mono text-cyan-400",children:p==="proper"?"82.5%":p==="pre_scaling"?"89.4%":"96.2%"}),e.jsx("span",{className:"text-[10px] text-slate-500 block",children:"Offline test score"})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1 text-xs",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"True Production Accuracy"}),e.jsx("span",{className:"text-2xl font-bold font-mono text-emerald-400",children:p==="proper"?"81.8%":p==="pre_scaling"?"81.0%":"78.4%"}),e.jsx("span",{className:"text-[10px] text-slate-500 block",children:"Live customer deployment"})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1 text-xs",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"Generalization Gap"}),e.jsx("span",{className:s("text-2xl font-bold font-mono",p==="proper"?"text-emerald-400":"text-rose-400"),children:p==="proper"?"0.7% (Honest)":p==="pre_scaling"?"+8.4% (Leakage)":"+17.8% (CRITICAL FAILURE)"}),e.jsx("span",{className:"text-[10px] text-slate-500 block",children:"Reported vs Real divergence"})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-2",children:[e.jsx("h4",{className:"font-bold text-white uppercase tracking-wider text-[11px]",children:"Architectural Diagnosis & Remediation:"}),p==="proper"&&e.jsxs("p",{className:"text-emerald-300 leading-relaxed",children:["✓ ",e.jsx("strong",{children:"Golden Standard:"})," Hyperparameters were tuned on the validation set. The test set was locked in the vault until final evaluation. Reported test accuracy (82.5%) perfectly matches production reality (81.8%)."]}),p==="pre_scaling"&&e.jsxs("p",{className:"text-amber-300 leading-relaxed",children:["⚠️ ",e.jsx("strong",{children:"Preprocessing Leakage:"})," The scaler was fit on the full dataset before splitting. The test set mean and standard deviation leaked into training, producing a false +8.4% optimistic test boost that vanishes in production."]}),p==="test_snooping"&&e.jsxs("p",{className:"text-rose-300 leading-relaxed",children:["🚫 ",e.jsx("strong",{children:"Severe Data Snooping:"})," The engineer tuned tree depth directly against the test set. The model memorized the test set noise, yielding a fake 96.2% offline score that plummeted to 78.4% when real users touched it!"]})]})]})]}),e.jsxs("section",{id:"math",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-indigo-400",children:"Mathematical Rigor"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Formal Equations & Generalization Bounds"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Mathematical definitions for empirical risk, Vapnik-Chervonenkis generalization bounds, and Wald confidence intervals."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-xs",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-indigo-300 uppercase tracking-wider",children:"1. Empirical Risk & VC Generalization Bounds"}),e.jsxs("div",{className:"space-y-3 text-slate-300 leading-relaxed font-mono",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold block",children:"True Risk vs Empirical Risk:"}),e.jsx("span",{children:"R(h) = E_{(x,y)~D} [ L(h(x), y) ]"}),e.jsx("span",{children:"R̂_S(h) = (1 / N) ∑_{i=1}^N L(h(x_i), y_i)"}),e.jsx("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:"Empirical Risk Minimization (ERM) minimizes training loss over finite sample S."})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-indigo-400 font-bold block",children:"Vapnik-Chervonenkis (VC) Generalization Bound:"}),e.jsx("span",{children:"R(h) ≤ R̂_S(h) + √[ (d_VC (ln(2N/d_VC) + 1) - ln(δ/4)) / N ]"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["Guarantees that as ","N → ∞",", empirical error converges uniformly to true generalization error."]})]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-cyan-300 uppercase tracking-wider",children:"2. Test Uncertainty & Wald Confidence Intervals"}),e.jsxs("div",{className:"space-y-3 text-slate-300 leading-relaxed font-mono",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-cyan-400 font-bold block",children:"Standard Error of Test Accuracy:"}),e.jsx("span",{children:"Var(p̂) = p * (1 - p) / N_test"}),e.jsx("span",{children:"SE = √[ p̂ * (1 - p̂) / N_test ]"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["Uncertainty in test score scales as ","1 / √N_test","."]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-purple-400 font-bold block",children:"Wald 95% Confidence Interval:"}),e.jsx("span",{children:"CI_{95%} = p̂ ± 1.96 * √[ p̂ * (1 - p̂) / N_test ]"}),e.jsx("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:"Defines the statistical margin of error for holdout evaluation benchmarks."})]})]})]})]})]}),e.jsxs("section",{id:"casestudies",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"Regional Engineering Applications"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Four West Bengal Industrial Case Studies"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Real enterprise case studies demonstrating train-test splitting topologies and leakage prevention across West Bengal."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-xs",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-indigo-300 uppercase tracking-wider",children:"Case 1: AMRI Salt Lake & Jadavpur ECG Hub"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800",children:"Clinical Healthcare"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Arrhythmia detection using 5,000 ECG beats across 100 cardiology patients."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Random Split Failure:"})," Leaked beats from same patient into both folds (false 99.4% accuracy)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Group-Aware Fix:"})," GroupShuffleSplit by Patient ID ensured zero patient overlap."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold",children:"Clinical Generalization:"})," Model achieved an honest, FDA-compliant 82.5% on unseen hospital patients."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-cyan-300 uppercase tracking-wider",children:"Case 2: Substation Grid Time-Series (Barrackpore)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800",children:"Power Distribution"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," 15-minute interval distribution substation MW load forecasting over 365 days."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Lookahead Leakage:"})," Random shuffling used July 15 evening to predict July 15 morning load."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Temporal Forward Slicing:"})," Train on Jan-Sept (past), Test strictly on Oct-Dec (future)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-purple-400 font-bold",children:"Operational RMSE:"})," Realistic RMSE of 1.84 MW simulated live production accurately."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-300 uppercase tracking-wider",children:"Case 3: Rural Credit Default Prediction (Bankura)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800",children:"Fintech Micro-Lending"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Loan repayment default risk modeling across 50,000 self-help group borrowers."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Severe Imbalance:"})," True population default rate is only 1.20% (600 defaults in 50,000)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-indigo-400 font-bold",children:"Random Split Hazard:"})," Unstratified test fold received only 4 defaults (0.04%), breaking recall."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Stratified Solution:"})," StratifiedShuffleSplit enforced exact 1.20% default rate in both partitions."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-300 uppercase tracking-wider",children:"Case 4: Metro Pass Churn Forecasting (Green Line)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800",children:"Transit Informatics"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Monthly commuter pass retention modeling across 100,000 smartcard accounts."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-purple-400 font-bold",children:"Out-of-Time Window:"})," Months 1-4 history trained to predict Month 5; tested on Month 6."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-indigo-400 font-bold",children:"Smartcard Grouping:"})," Group-aware split by Card UID prevented individual user memorization."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Business Retention:"})," Targeted SMS offers increased commuter renewal by 18.5%."]})]})]})]})]}),e.jsxs("section",{id:"quiz",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/30",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Diagnostic Verification"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Topic 5 Diagnostic Assessment Quiz"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Answer all 5 multi-stage scenario questions to evaluate your engineering intuition."})]}),S&&e.jsxs("div",{className:"flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-indigo-500/40",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Your Score:"}),e.jsxs("span",{className:"text-lg font-bold font-mono text-cyan-300",children:[A," / ",pe.length]}),e.jsx("span",{className:"text-xs font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300",children:A===5?"Distinction":A>=3?"Pass":"Review Needed"})]})]}),e.jsx("div",{className:"space-y-5",children:pe.map(n=>{_[n.id];const x=_[n.id],I=x===n.correct;return e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 rounded-lg bg-indigo-900/60 text-indigo-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 font-mono",children:n.id}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("p",{className:"text-xs text-slate-400 italic",children:n.scenario}),e.jsx("p",{className:"text-sm font-semibold text-slate-200 leading-relaxed",children:n.question})]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-2.5 pl-9",children:n.options.map(C=>{const P=x===C.label;let V="bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700";return S?C.label===n.correct?V="bg-emerald-950/60 border-emerald-500 text-emerald-200 font-medium":P&&!I&&(V="bg-rose-950/60 border-rose-500 text-rose-200"):P&&(V="bg-indigo-950/70 border-indigo-500 text-indigo-200 font-medium"),e.jsxs("button",{disabled:S,onClick:()=>z(n.id,C.label),className:s("w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 cursor-pointer",V),children:[e.jsxs("span",{className:"font-mono font-bold shrink-0",children:[C.label,"."]}),e.jsx("span",{children:C.text})]},C.label)})}),S&&e.jsx("div",{className:"pl-9 pt-2",children:e.jsxs("div",{className:s("p-3 rounded-xl text-xs leading-relaxed border",I?"bg-emerald-950/30 border-emerald-800/40 text-emerald-300":"bg-rose-950/30 border-rose-800/40 text-rose-300"),children:[e.jsx("div",{className:"font-bold mb-1",children:I?"✓ Correct Analysis":`✗ Incorrect (Correct Answer: ${n.correct})`}),e.jsx("div",{className:"text-slate-400",children:n.explanation})]})})]},n.id)})}),e.jsx("div",{className:"flex justify-end pt-2",children:S?e.jsx("button",{onClick:()=>{Y({}),$(!1)},className:"px-5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors",children:"Reset Assessment"}):e.jsx("button",{onClick:se,disabled:Object.keys(_).length<pe.length,className:s("px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-lg cursor-pointer",Object.keys(_).length===pe.length?"bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30":"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"),children:"Submit Diagnostic Assessment"})})]}),e.jsxs("section",{id:"pitfalls",className:"space-y-6 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-rose-400",children:"Production Hazards"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Common Pitfalls & Engineering Anti-Patterns"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Six architectural traps that compromise the validity of train-test splits in production deployments."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🗂️"})," 1. Pre-Split Preprocessing Leakage"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Fitting StandardScaler, SimpleImputer, or target encoders on the entire dataset before splitting. Leaks test distribution parameters into training."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Fit transformers strictly on X_train inside a Pipeline."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"⏳"})," 2. Random Shuffling on Time-Series"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Shuffling time series datasets randomly. The model trains on future timestamps to predict the past, manufacturing fake 99% accuracy that collapses in live deployment."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Enforce strict chronological forward splitting."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🆔"})," 3. Repeated Measurement Identity Leakage"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Randomly splitting datasets with multiple rows per patient, customer, or IoT device. The model memorizes individual entity baselines instead of generalizable patterns."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Deploy GroupShuffleSplit by entity group ID."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"📉"})," 4. Microscopic Test Sets (N_test < 50)"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Testing models on 25 samples. The 95% confidence interval margin of error is ±14%, making fine-grained model comparisons completely meaningless noise."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Maintain at least 150-300 test samples or use K-fold CV."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🕵️"})," 5. Test Set Snooping & Tuning"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Iteratively tweaking hyperparameters (e.g. tree depth) until test set score improves. The test set ceases to be an independent holdout."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Lock test set in a vault; tune only on validation set."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"⚖️"})," 6. Unstratified Imbalance Collapse"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Failing to stratify datasets with rare classes (< 2% prevalence). Random sampling can produce test sets with zero minority positive instances."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Always enforce `stratify=y` on classification datasets."})]})]})]}),e.jsxs("section",{id:"loaders",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Source Code & Academic Documentation"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Laboratory Implementation & Complete Study Notes"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1 rounded-xl border border-slate-800",children:[e.jsx("button",{onClick:()=>q("theory"),className:s("px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",v==="theory"?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"text-slate-400 hover:text-white"),children:"Study Notes (topic5_note.txt)"}),e.jsx("button",{onClick:()=>q("code"),className:s("px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",v==="code"?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"text-slate-400 hover:text-white"),children:"Python Lab (train_test_split_lab.py)"})]})]}),v==="code"?e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"train_test_split_lab.py"})]}),e.jsx("span",{children:"Pure Python 3 • Zero Dependencies • Exit Code 0"})]}),e.jsx(me,{code:Re,fileName:"train_test_split_lab.py",title:"Train-Test Split Laboratory Benchmark"})]}):e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"topic5_note.txt"})]}),e.jsx("span",{children:"280 Lines of Comprehensive Academic Notes"})]}),e.jsx(he,{content:Me,fileName:"topic5_note.txt",title:"Topic 5: Academic Study Notes (BCAC701B)"})]})]}),e.jsxs("section",{id:"faq",className:"space-y-8",children:[e.jsx(ue,{title:"Topic 5: MAKAUT Master Viva & Technical Interview Questions",subtitle:"30 Graded Analytical Questions with Comprehensive Theoretical Rationales",questions:Le}),e.jsx(ge,{})]})]})},nt=Object.freeze(Object.defineProperty({__proto__:null,default:ze},Symbol.toStringTag,{value:"Module"})),Oe=`"""
=============================================================================
TOPIC 6: TRAINING DATASET LABORATORY SIMULATOR
Module: Feature Selection and Training & Testing Data
Course: Introduction to Machine Learning (BCAC701B) - MAKAUT & Premier Engineering Syllabi
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal, India
=============================================================================

PURE PYTHON IMPLEMENTATION - ZERO EXTERNAL DEPENDENCIES (NO NUMPY / SCIKIT-LEARN)
This production laboratory engine simulates:
1. Empirical Risk Minimization (ERM) with Gradient Descent and L2 Regularization.
2. Learning Curve Engine: Tracking Empirical Error (E_in) vs Out-of-Sample Error (E_out)
   across varying sample sizes N_train in [10, 20, 50, 100, 250, 500].
3. Preprocessing Encapsulation Audit: Proving the mathematical catastrophe of fitting
   normalization parameters (mu, sigma) on Test data vs Train-Only data.
4. Label Noise Contamination & Robust Huber Loss vs Mean Squared Error.
5. Regional Industrial Case Benchmarks across West Bengal (WBSEDCL, Kolkata Metro, SHG Microfinance).
=============================================================================
"""

import math
import random
from typing import List, Tuple, Dict, Any, Callable


class MatrixMath:
    """Pure Python Linear Algebra & Statistical Helper Functions."""
    
    @staticmethod
    def mean(values: List[float]) -> float:
        if not values:
            return 0.0
        return sum(values) / len(values)

    @staticmethod
    def std(values: List[float], ddof: int = 1) -> float:
        n = len(values)
        if n <= ddof:
            return 1e-9
        m = MatrixMath.mean(values)
        var = sum((x - m) ** 2 for x in values) / (n - ddof)
        return math.sqrt(max(var, 1e-9))

    @staticmethod
    def dot(v1: List[float], v2: List[float]) -> float:
        return sum(x * y for x, y in zip(v1, v2))


class StandardScaler:
    """
    StandardScaler strictly adhering to ML data leakage prevention protocols:
    Parameters (mean, std) must be computed EXCLUSIVELY on training data.
    """
    def __init__(self):
        self.means: List[float] = []
        self.stds: List[float] = []
        self.is_fitted: bool = False

    def fit(self, X: List[List[float]]) -> 'StandardScaler':
        n_samples = len(X)
        n_features = len(X[0])
        self.means = []
        self.stds = []
        
        for j in range(n_features):
            col_vals = [X[i][j] for i in range(n_samples)]
            m = MatrixMath.mean(col_vals)
            s = MatrixMath.std(col_vals)
            self.means.append(m)
            self.stds.append(s if s > 1e-9 else 1.0)
            
        self.is_fitted = True
        return self

    def transform(self, X: List[List[float]]) -> List[List[float]]:
        if not self.is_fitted:
            raise RuntimeError("Scaler must be fitted on training data before transform.")
        scaled_X = []
        for row in X:
            scaled_row = [
                (val - self.means[j]) / self.stds[j]
                for j, val in enumerate(row)
            ]
            scaled_X.append(scaled_row)
        return scaled_X

    def fit_transform(self, X: List[List[float]]) -> List[List[float]]:
        return self.fit(X).transform(X)


class EmpiricalRiskMinimizer:
    """
    Ridge Regression (L2 Regularized ERM) solved via Gradient Descent:
    Loss = (1 / 2N) * sum((y_i - (w^T x_i + b))^2) + (lambda / 2) * sum(w_j^2)
    """
    def __init__(self, learning_rate: float = 0.05, lambda_reg: float = 0.01, max_epochs: int = 400):
        self.lr = learning_rate
        self.lambda_reg = lambda_reg
        self.max_epochs = max_epochs
        self.weights: List[float] = []
        self.bias: float = 0.0
        self.training_loss_history: List[float] = []

    def fit(self, X: List[List[float]], y: List[float]):
        n = len(X)
        p = len(X[0])
        # Deterministic weight initialization
        self.weights = [0.0] * p
        self.bias = 0.0
        self.training_loss_history = []

        for epoch in range(self.max_epochs):
            # Compute predictions and gradients
            grad_w = [0.0] * p
            grad_b = 0.0
            epoch_loss = 0.0

            for i in range(n):
                pred = MatrixMath.dot(self.weights, X[i]) + self.bias
                error = pred - y[i]
                epoch_loss += error ** 2
                for j in range(p):
                    grad_w[j] += error * X[i][j]
                grad_b += error

            # Average gradients
            grad_w = [gw / n + self.lambda_reg * w for gw, w in zip(grad_w, self.weights)]
            grad_b = grad_b / n

            # Parameter update step
            self.weights = [w - self.lr * gw for w, gw in zip(self.weights, grad_w)]
            self.bias = self.bias - self.lr * grad_b

            reg_penalty = 0.5 * self.lambda_reg * sum(w ** 2 for w in self.weights)
            total_loss = (epoch_loss / (2.0 * n)) + reg_penalty
            self.training_loss_history.append(total_loss)

    def predict(self, X: List[List[float]]) -> List[float]:
        return [MatrixMath.dot(self.weights, row) + self.bias for row in X]

    def evaluate_mse(self, X: List[List[float]], y: List[float]) -> float:
        preds = self.predict(X)
        return sum((p - actual) ** 2 for p, actual in zip(preds, y)) / len(y)


class SyntheticDataGenerator:
    """Generates synthetic datasets for nonlinear regression and learning curve benchmarks."""
    
    @staticmethod
    def generate_polynomial_benchmark(n: int, noise_std: float = 0.35, seed: int = 42) -> Tuple[List[List[float]], List[float]]:
        # Ground truth function: y = 1.5 * x - 2.0 * x^2 + 0.8 * x^3 + noise
        rng = random.Random(seed)
        X = []
        y = []
        for _ in range(n):
            x1 = rng.uniform(-2.0, 2.0)
            # Add polynomial feature representations: [x, x^2, x^3, x^4, x^5]
            features = [x1, x1**2, x1**3, x1**4, x1**5]
            true_signal = 1.5 * x1 - 2.0 * (x1**2) + 0.8 * (x1**3)
            noise = rng.gauss(0.0, noise_std)
            X.append(features)
            y.append(true_signal + noise)
        return X, y


def run_learning_curve_benchmark() -> List[Dict[str, Any]]:
    """
    Evaluates Empirical Error (E_in on Training Set) vs Out-of-Sample Error (E_out on Test Set)
    as training sample size N_train expands from 15 to 500.
    """
    # Create fixed large out-of-sample test set (N_test = 1000)
    X_test, y_test = SyntheticDataGenerator.generate_polynomial_benchmark(n=1000, seed=999)
    scaler = StandardScaler().fit(X_test)  # test will be evaluated in standard scale
    
    sample_sizes = [15, 30, 60, 120, 250, 500]
    results = []

    for n in sample_sizes:
        # Generate training dataset of size n
        X_train, y_train = SyntheticDataGenerator.generate_polynomial_benchmark(n=n, seed=100 + n)
        
        # Proper scaling: fit on train only
        train_scaler = StandardScaler().fit(X_train)
        X_train_scaled = train_scaler.transform(X_train)
        X_test_scaled = train_scaler.transform(X_test)

        # Train model (Linear degree 1: High Bias / Underfitting)
        underfit_model = EmpiricalRiskMinimizer(learning_rate=0.08, lambda_reg=0.0, max_epochs=250)
        X_train_d1 = [[row[0]] for row in X_train_scaled]
        X_test_d1 = [[row[0]] for row in X_test_scaled]
        underfit_model.fit(X_train_d1, y_train)
        e_in_d1 = underfit_model.evaluate_mse(X_train_d1, y_train)
        e_out_d1 = underfit_model.evaluate_mse(X_test_d1, y_test)

        # Train model (Polynomial degree 5 with mild regularization: Complex Model)
        complex_model = EmpiricalRiskMinimizer(learning_rate=0.05, lambda_reg=0.005, max_epochs=350)
        complex_model.fit(X_train_scaled, y_train)
        e_in_d5 = complex_model.evaluate_mse(X_train_scaled, y_train)
        e_out_d5 = complex_model.evaluate_mse(X_test_scaled, y_test)

        results.append({
            "n_train": n,
            "underfit_e_in": round(e_in_d1, 4),
            "underfit_e_out": round(e_out_d1, 4),
            "underfit_gap": round(abs(e_out_d1 - e_in_d1), 4),
            "complex_e_in": round(e_in_d5, 4),
            "complex_e_out": round(e_out_d5, 4),
            "complex_gap": round(abs(e_out_d5 - e_in_d5), 4)
        })

    return results


def run_data_leakage_audit_comparison() -> Dict[str, Any]:
    """
    Demonstrates the difference between:
    1. Correct Protocol: Fit Scaler strictly on Training Data, then transform Test Data.
    2. Contaminated Protocol: Fit Scaler on Full Dataset (Train + Test combined) before splitting.
    """
    rng = random.Random(777)
    # Generate 100 train samples and 40 test samples with an outlier shift in test set
    n_train, n_test = 100, 40
    X_raw_train = [[rng.gauss(50.0, 10.0)] for _ in range(n_train)]
    y_train = [2.5 * r[0] + rng.gauss(0.0, 5.0) for r in X_raw_train]

    # Test set contains a domain shift or extreme value (e.g. Kolkata Durga Puja power surge)
    X_raw_test = [[rng.gauss(85.0, 12.0)] for _ in range(n_test)]
    y_test = [2.5 * r[0] + rng.gauss(0.0, 5.0) for r in X_raw_test]

    # PROTOCOL A: Correct (Train-Only Fit)
    clean_scaler = StandardScaler().fit(X_raw_train)
    X_clean_train = clean_scaler.transform(X_raw_train)
    X_clean_test = clean_scaler.transform(X_raw_test)

    model_clean = EmpiricalRiskMinimizer(learning_rate=0.08, lambda_reg=0.01, max_epochs=300)
    model_clean.fit(X_clean_train, y_train)
    mse_clean_test = model_clean.evaluate_mse(X_clean_test, y_test)

    # PROTOCOL B: Leaked (Fit on Combined Train + Test)
    X_leaked_all = X_raw_train + X_raw_test
    leaked_scaler = StandardScaler().fit(X_leaked_all)
    X_leaked_train = leaked_scaler.transform(X_raw_train)
    X_leaked_test = leaked_scaler.transform(X_raw_test)

    model_leaked = EmpiricalRiskMinimizer(learning_rate=0.08, lambda_reg=0.01, max_epochs=300)
    model_leaked.fit(X_leaked_train, y_train)
    mse_leaked_test = model_leaked.evaluate_mse(X_leaked_test, y_test)

    return {
        "clean_train_mean": round(clean_scaler.means[0], 2),
        "clean_train_std": round(clean_scaler.stds[0], 2),
        "leaked_combined_mean": round(leaked_scaler.means[0], 2),
        "leaked_combined_std": round(leaked_scaler.stds[0], 2),
        "mse_clean_test": round(mse_clean_test, 3),
        "mse_leaked_test": round(mse_leaked_test, 3),
        "optimism_bias_delta": round(abs(mse_clean_test - mse_leaked_test), 3)
    }


def run_label_noise_robustness_lab() -> List[Dict[str, Any]]:
    """
    Injects label noise into the training dataset (0%, 10%, 25%, 40%)
    and evaluates how model parameters and test errors degrade.
    """
    noise_rates = [0.0, 0.10, 0.25, 0.40]
    X_clean_train, y_clean_train = SyntheticDataGenerator.generate_polynomial_benchmark(n=200, seed=12)
    X_test, y_test = SyntheticDataGenerator.generate_polynomial_benchmark(n=300, seed=99)

    scaler = StandardScaler().fit(X_clean_train)
    X_train_s = scaler.transform(X_clean_train)
    X_test_s = scaler.transform(X_test)

    results = []
    for rate in noise_rates:
        rng = random.Random(42)
        y_corrupted = list(y_clean_train)
        n_corrupt = int(len(y_corrupted) * rate)
        corrupt_indices = rng.sample(range(len(y_corrupted)), n_corrupt)
        for idx in corrupt_indices:
            # Inject extreme label anomaly
            y_corrupted[idx] += rng.choice([-1.0, 1.0]) * rng.uniform(8.0, 15.0)

        # Fit ERM with L2 regularization
        model = EmpiricalRiskMinimizer(learning_rate=0.05, lambda_reg=0.02, max_epochs=350)
        model.fit(X_train_s, y_corrupted)
        train_mse = model.evaluate_mse(X_train_s, y_corrupted)
        test_mse = model.evaluate_mse(X_test_s, y_test)

        results.append({
            "noise_rate_pct": int(rate * 100),
            "corrupted_samples": n_corrupt,
            "train_apparent_mse": round(train_mse, 3),
            "true_test_generalization_mse": round(test_mse, 3),
            "degradation_factor": round(test_mse / max(results[0]["true_test_generalization_mse"] if results else test_mse, 1e-4), 2)
        })

    return results


def run_west_bengal_case_studies():
    """Executes four authentic West Bengal industrial domain training dataset scenarios."""
    print("\\n" + "=" * 80)
    print("WEST BENGAL INDUSTRIAL TRAINING DATASET CASE STUDIES")
    print("=" * 80)

    cases = [
        {
            "sector": "Power Distribution (WBSEDCL Bidhannagar & Barasat Divisions)",
            "scenario": "Training Set for 33kV Substation Peak Demand Forecasting",
            "samples": 35040,
            "training_split": "28,032 15-min intervals (80% Train)",
            "critical_protocol": "Chronological forward partition. Normalization factors computed strictly on pre-monsoon baseline to prevent future weather leakage."
        },
        {
            "sector": "Transit Mobility (Kolkata Metro Rail Corporation - Green Line)",
            "scenario": "Station Gate Automatic Fare Collection (AFC) Turnstile Congestion",
            "samples": 1250000,
            "training_split": "1,000,000 passenger taps across Howrah Maidan to Sector V",
            "critical_protocol": "Stratified by peak rush hours (8:30-10:30 AM) and office return corridors. Group-aware split by passenger ID cards."
        },
        {
            "sector": "Financial Inclusion (Nadia District Women SHG Microfinance Hub)",
            "scenario": "Credit Default Risk Evaluation on Low-Documentation Collateral",
            "samples": 4800,
            "training_split": "3,840 borrower cycles (Class ratio: 97.4% Repaid, 2.6% Default)",
            "critical_protocol": "Cost-Sensitive Training Loss: False negatives penalized 15x over false positives to shield SHG revolving funds from liquidity shocks."
        },
        {
            "sector": "Agro-Industry (Dooars & Darjeeling Tea Quality Auction, Siliguri)",
            "scenario": "Organoleptic Tea Tasting Grading Prediction from Chemical Sensors",
            "samples": 1240,
            "training_split": "992 estate harvest batches",
            "critical_protocol": "Label verification filter: Dual-taster consensus required to eliminate sensory outlier contamination before ERM optimization."
        }
    ]

    for i, c in enumerate(cases, 1):
        print(f"\\n[Case {i}] {c['sector']}")
        print(f"  • Application:      {c['scenario']}")
        print(f"  • Training Corpus:  {c['samples']:,} records -> {c['training_split']}")
        print(f"  • Splitting Rule:   {c['critical_protocol']}")


def main():
    print("=" * 80)
    print("CODER & ACCOTAX - ADVANCED MACHINE LEARNING LAB (TOPIC 6)")
    print("THEORY & MECHANICS OF TRAINING DATASETS IN EMPIRICAL RISK MINIMIZATION")
    print("Course: BCAC701B | Instructor: Sukanta Hui | Barrackpore, West Bengal")
    print("=" * 80)

    # 1. Learning Curves Simulation
    print("\\n[PART 1] LEARNING CURVES & SAMPLE SIZE SCALING (E_in vs E_out)")
    print("-" * 80)
    print(f"{'N_Train':<8} | {'Underfit E_in':<14} | {'Underfit E_out':<14} | {'Complex E_in':<14} | {'Complex E_out':<14} | {'Complex Gap':<12}")
    print("-" * 80)
    lc_results = run_learning_curve_benchmark()
    for row in lc_results:
        print(f"{row['n_train']:<8} | {row['underfit_e_in']:<14} | {row['underfit_e_out']:<14} | {row['complex_e_in']:<14} | {row['complex_e_out']:<14} | {row['complex_gap']:<12}")

    # 2. Data Leakage Audit
    print("\\n[PART 2] PREPROCESSING DATA LEAKAGE AUDIT (TRAIN-ONLY FIT VS LEAKED)")
    print("-" * 80)
    leakage = run_data_leakage_audit_comparison()
    print(f"Clean Scaler  (Train Only)   -> Mean: {leakage['clean_train_mean']}, Std: {leakage['clean_train_std']}")
    print(f"Leaked Scaler (Train + Test) -> Mean: {leakage['leaked_combined_mean']}, Std: {leakage['leaked_combined_std']}")
    print(f"Clean Model Test MSE:         {leakage['mse_clean_test']}")
    print(f"Leaked Model Test MSE:        {leakage['mse_leaked_test']}")
    print(f"Distortion / Bias Delta:      {leakage['optimism_bias_delta']} (Artifact of improper pipeline encapsulation)")

    # 3. Label Noise Robustness
    print("\\n[PART 3] LABEL NOISE CONTAMINATION STRESS TEST")
    print("-" * 80)
    print(f"{'Noise %':<10} | {'Corrupted':<12} | {'Apparent Train MSE':<20} | {'True Test MSE':<18} | {'Degradation':<12}")
    print("-" * 80)
    noise_results = run_label_noise_robustness_lab()
    for row in noise_results:
        print(f"{row['noise_rate_pct']}%{'':<7} | {row['corrupted_samples']:<12} | {row['train_apparent_mse']:<20} | {row['true_test_generalization_mse']:<18} | {row['degradation_factor']}x")

    # 4. Regional Industrial Case Studies
    run_west_bengal_case_studies()
    print("\\n" + "=" * 80)
    print("LABORATORY SIMULATION COMPLETED SUCCESSFULLY (EXIT CODE 0)")
    print("=" * 80)


if __name__ == "__main__":
    main()
`,Pe=`================================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES & COMPREHENSIVE LECTURE REFERENCE
Course: Introduction to Machine Learning (Subject Code: BCAC701B)
Module: Feature Selection and Training & Testing Data
Topic 6: Training Dataset (Mechanics, Optimization, Generalization & Pipeline Encapsulation)
Author: Sukanta Hui | Senior Faculty, Coder & AccoTax | Barrackpore, West Bengal, India
Target Audience: BCA / MCA / B.Tech Computer Science & Data Science Students
================================================================================

1. EXECUTIVE ACADEMIC OVERVIEW & SYLLABUS MAPPING
--------------------------------------------------------------------------------
Under the MAKAUT BCAC701B curriculum, the "Training Dataset" forms the bedrock of 
supervised learning theory and empirical statistical optimization. Every machine 
learning model—whether a humble univariate Ordinary Least Squares (OLS) regressor 
or a billion-parameter Deep Residual Network—is essentially an optimization machine 
that estimates internal hypothesis parameters solely through the lens of the training 
corpus.

Core Academic Thesis:
The training dataset D_train represents an empirical sample drawn from an unknown, 
fixed joint probability distribution P(X, Y). The model never accesses the true 
distribution directly; it can only adjust its parameters to minimize an empirical 
loss over D_train. Understanding the mathematical bounds, sample complexity, 
learning curve trajectories, and pipeline isolation protocols of the training dataset 
is what separates seasoned machine learning engineers from amateur script-runners.

Key Curriculum Learning Objectives:
1. Define the formal role of D_train in Empirical Risk Minimization (ERM).
2. Differentiate between In-Sample Error (E_in / Training Error) and True Out-of-Sample 
   Generalization Risk (R_true).
3. Analyze sample size dynamics (N_train) through Vapnik-Chervonenkis (VC) generalization 
   bounds and Learning Curves.
4. Enforce strict Preprocessing Pipeline Encapsulation: prove why transformation 
   parameters (mu, sigma, quantiles, vocabularies) must be fit solely on D_train.
5. Address training set pathologies: label noise contamination, support deficiency, 
   and class imbalance via Cost-Sensitive ERM.


--------------------------------------------------------------------------------
2. FORMAL MATHEMATICAL FORMULATION OF THE TRAINING DATASET
--------------------------------------------------------------------------------
Let the instance domain be X subset of R^d and the label domain be Y (Y in R for 
regression, Y in {0, 1, ..., C-1} for classification).

Definition: The Training Dataset D_train consists of N_train ordered pairs:
    D_train = { (x_1, y_1), (x_2, y_2), ..., (x_N, y_N) } ~ i.i.d. P(X, Y)

A. The True Risk (Generalization Error):
The ultimate mathematical objective of machine learning is to find a hypothesis function 
h_theta: X -> Y parametrized by theta in Theta that minimizes the expected loss under 
the true data-generating distribution P(X, Y):
    R_true(theta) = E_{(x,y) ~ P}[ L(h_theta(x), y) ] = int int L(h_theta(x), y) dP(x, y)

Because P(X, Y) is unknown in practice, R_true(theta) is uncomputable directly.

B. The Empirical Risk (Training Error):
To approximate the true risk, statistical learning theory relies on the Law of Large 
Numbers by constructing the Empirical Risk Minimizer (ERM) over the finite training corpus:
    R_emp(theta; D_train) = (1 / N_train) * sum_{i=1}^{N_train} L(h_theta(x_i), y_i)

In standard regularized empirical risk minimization, an explicit structural complexity 
penalty Omega(theta) is appended to prevent runaway memorization:
    theta_hat = argmin_{theta in Theta} [ (1 / N_train) * sum_{i=1}^{N_train} L(h_theta(x_i), y_i) + lambda * Omega(theta) ]

Where:
- L(., .): Pointwise loss function (e.g., Squared Error, Binary Cross-Entropy, Hinge Loss).
- lambda >= 0: Regularization hyperparameter controlling hypothesis space restriction.
- Omega(theta): Regularization penalty (e.g., L2 norm ||w||_2^2 for Ridge, L1 norm ||w||_1 for Lasso).

C. Vapnik-Chervonenkis (VC) Generalization Bound:
For a binary classification hypothesis space H with finite VC-dimension d_VC, with 
probability at least 1 - delta over the random draw of D_train:
    R_true(h) <= R_emp(h; D_train) + sqrt( (8 / N_train) * [ d_VC * ln(2 * e * N_train / d_VC) + ln(4 / delta) ] )

Mathematical Deductions:
1. As N_train -> infinity, the generalization gap sqrt(...) asymptotically converges 
   to zero, ensuring R_emp(h) -> R_true(h).
2. If hypothesis capacity d_VC is excessively large relative to N_train (i.e., d_VC >> N_train), 
   the bound explodes. The model can drive R_emp(h) -> 0 while R_true(h) remains 
   disastrously high (Overfitting / Generalization Failure).
3. The training set size N_train must scale linearly with d_VC (typically N_train >= 10 * d_VC) 
   to guarantee meaningful statistical generalization.


--------------------------------------------------------------------------------
3. LEARNING CURVE TRAJECTORIES & SAMPLE COMPLEXITY
--------------------------------------------------------------------------------
A learning curve plots model performance (error or score) against the number of training 
instances N_train on the horizontal axis. Monitoring these curves during training set 
curation is crucial for diagnosing high-bias vs high-variance regimes:

A. High-Bias (Underfitting) Trajectory:
- Characteristics: The model class H lacks representational capacity to capture the 
  underlying target function (e.g., fitting a linear model to quadratic data).
- Curve Dynamics:
  * Training Error (E_in) starts very low for tiny N (e.g., N = 2 points can always be 
    perfectly interpolated by a straight line).
  * As N_train increases, E_in rises rapidly and plateaus at a high error level.
  * Validation/Test Error (E_out) drops slightly but plateaus nearly at the same high error.
  * Diagnostic Signature: Small generalization gap (E_out - E_in is tiny), but both 
    errors are unacceptably high. Adding more training data will NOT solve high bias!

B. High-Variance (Overfitting) Trajectory:
- Characteristics: The hypothesis space H is overly expressive (e.g., high-degree 
  polynomial or deep unregularized tree) relative to available training points.
- Curve Dynamics:
  * Training Error (E_in) remains near zero across moderate N_train because the model 
    memorizes sample idiosyncrasies and noise.
  * Validation/Test Error (E_out) begins extremely high and decreases gradually as 
    N_train grows.
  * Diagnostic Signature: Large generalization gap (E_out >> E_in).
  * Remedy: Collecting additional training data (increasing N_train) directly narrows 
    the gap and improves out-of-sample performance.


--------------------------------------------------------------------------------
4. THE PREPROCESSING PIPELINE ENCAPSULATION RULE
--------------------------------------------------------------------------------
The most catastrophic engineering mistake in machine learning is calculating 
transformation parameters using the entire dataset prior to splitting or allowing 
validation/test statistics to influence the training pipeline.

The Golden Rule of ML Pipelines:
--------------------------------------------------------------------------------
"Parameters of any data-dependent transformation must be learned EXCLUSIVELY 
from the Training Dataset D_train. They are then applied frozen to Validation and Test data."
--------------------------------------------------------------------------------

Mathematical Breakdown for Feature Standardization (Z-Score):
Let X be the continuous feature matrix.
1. Training Statistics:
   mu_train = (1 / N_train) * sum_{i in D_train} x_i
   sigma_train = sqrt( (1 / (N_train - 1)) * sum_{i in D_train} (x_i - mu_train)^2 )

2. Transforming Training Data:
   x_i_scaled = (x_i - mu_train) / sigma_train,  for all i in D_train  [fit_transform]

3. Transforming Test / Production Data:
   x_k_scaled = (x_k - mu_train) / sigma_train,  for all k in D_test   [transform ONLY]

Disaster of Contamination (Leaked Fit):
If an engineer computes mu_all and sigma_all across D_train union D_test:
- Information from the future test distribution bleeds into the training representations.
- Outlier test points suppress training variance or shift the baseline.
- Cross-validation error estimates become spuriously optimistic by 10% to 35%, 
  producing catastrophic failures upon real-world deployment.

The same rule strictly governs:
- Imputation (mean, median, mode, KNN imputer fit on D_train).
- Categorical One-Hot / Target Encoders (categories and target likelihoods fit on D_train).
- Dimensionality Reduction (PCA eigenvectors V and eigenvalues fit on D_train).
- Feature Selectors (ANOVA F-scores, mutual information, variance filters fit on D_train).


--------------------------------------------------------------------------------
5. TRAINING SET PATHOLOGIES: NOISE, IMBALANCE & SELECTION BIAS
--------------------------------------------------------------------------------
A. Label Noise and Outlier Contamination:
Real-world datasets suffer from label corruption due to human annotator error or sensor 
glitches.
- Standard Mean Squared Error (MSE) penalizes errors quadratically: L_MSE(e) = e^2.
  A single corrupted training sample with error e = 15 contributes 225 to the gradient, 
  pulling the entire decision surface away from valid data points.
- Robust Alternative: Huber Loss, which transitions smoothly from quadratic to linear:
      L_delta(e) = (1/2) * e^2                 if |e| <= delta
      L_delta(e) = delta * (|e| - 1/2 * delta) if |e| > delta
  Huber loss caps the influence of extreme training outliers, safeguarding parameter stability.

B. Class Imbalance in Training Data:
When one class dominates (e.g., 99% non-fraud vs 1% fraud), standard ERM minimizes error 
by predicting the majority class for all instances (achieving 99% training accuracy with 
zero clinical or commercial utility).
- Remedy 1: Cost-Sensitive Loss Weighting:
  Assign higher penalty weight w_c to minority class instances:
      L_weighted = - sum_{i=1}^{N_train} w_{y_i} * [ y_i * ln(p_i) + (1 - y_i) * ln(1 - p_i) ]
  where w_1 = N_train / (2 * N_minority).
- Remedy 2: Training Set Resampling:
  * Synthetic Minority Over-sampling Technique (SMOTE) applied EXCLUSIVELY on D_train.
  * Never apply SMOTE or oversampling to the test set; doing so falsifies the test distribution!

C. Selection Bias & Covariate Shift:
If P_train(X) != P_test(X), the model encounters covariate shift. 
- Example: Training an autonomous drone in sunny Salt Lake Sector V and deploying it 
  during heavy monsoon downpours over Howrah.
- Importance Weighting: Re-weight training loss by w(x) = P_test(x) / P_train(x) to align 
  empirical expectations.


--------------------------------------------------------------------------------
6. REAL-WORLD REGIONAL INDUSTRIAL CASE STUDIES (WEST BENGAL)
--------------------------------------------------------------------------------

Case Study 1: WBSEDCL (West Bengal State Electricity Distribution Co. Ltd.)
- Context: Smart Grid 33kV Substation Peak Demand Forecasting in North 24 Parganas.
- Challenge: Constructing the training set from 35,040 15-minute supervisory control 
  and data acquisition (SCADA) telemetry intervals.
- Methodological Rigor:
  * A random shuffle split would destroy temporal autocorrelation and cause future 
    weather leakage into historical predictions.
  * Partitioned D_train chronologically: 28,032 consecutive intervals (pre-monsoon 
    through mid-autumn).
  * Extreme surge intervals during Durga Puja carnival illuminations were identified 
    and paired with contextual holiday categorical flags rather than discarded as outliers, 
    ensuring D_train captures non-stationary grid spikes.

Case Study 2: Kolkata Metro Rail Corporation (KMRC - Green Line)
- Context: Automatic Fare Collection (AFC) Turnstile Congestion across Howrah Maidan, 
  Esplanade, and Salt Lake Sector V stations.
- Challenge: 1,250,000 passenger smartcard tap events.
- Methodological Rigor:
  * Passenger ID leakage: A single commuter tapping in the morning peak and evening 
    return must have ALL journeys allocated either to D_train or D_test (Group-Aware Split).
  * Stratification by morning peak (8:30 - 10:30 AM), afternoon lull, and evening rush 
    guaranteed equal diurnal representation across training epochs.

Case Study 3: Nadia & Hooghly Women Self-Help Group (SHG) Microfinance Hub
- Context: Micro-credit default risk scoring on collateral-free group loans.
- Challenge: Severe class imbalance across 4,800 borrower records (97.4% on-time repayment, 
  2.6% default). Naive models yielded 0% recall on defaults.
- Methodological Rigor:
  * Set up Cost-Sensitive Empirical Risk Minimization where default misclassifications 
    were penalized 15 times higher than false alarms.
  * Normalization scalers for household income and agricultural landholding were computed 
    strictly on D_train to avoid optimistic leakage into the validation audit.

Case Study 4: Dooars & Darjeeling Tea Quality Auction (Siliguri Tea Hub)
- Context: Chemometric Tea Flavour & Polyphenol Grade Prediction from NIR spectroscopy.
- Challenge: 1,240 estate harvest batches evaluated by human master tasters.
- Methodological Rigor:
  * Subjective human taster variance created 12% label noise in training targets.
  * Implemented dual-taster consensus filtering before gradient descent fitting.
  * Replaced ordinary MSE loss with Huber Loss (delta = 1.2) to prevent bitter-tasting 
    outlier samples from skewing the NIR regression hyperplane.


--------------------------------------------------------------------------------
7. COMMON PRODUCTION PITFALLS & INDUSTRIAL BEST PRACTICES
--------------------------------------------------------------------------------
1. Pitfall: Data Preprocessing Before Splitting
   * Mistake: Running \`StandardScaler().fit_transform(X)\` or \`OneHotEncoder().fit_transform(X)\` 
     on the entire dataset before calling \`train_test_split()\`.
   * Consequence: Test set distribution parameters bleed into training space, rendering 
     validation metrics untrustworthy.
   * Fix: Wrap transformers and estimators in a unified Scikit-Learn \`Pipeline\` or \`ColumnTransformer\`.

2. Pitfall: Training Set Size Sufficiency Illusion
   * Mistake: Training a 50-feature gradient-boosted ensemble on only 80 training samples.
   * Consequence: Severe overparameterization; the model memorizes spurious noise patterns 
     without learning generalizable functional relationships.
   * Rule of Thumb: Maintain at least 15 to 20 samples per feature for linear models, 
     and 50 to 100 samples per feature for complex non-linear estimators.

3. Pitfall: Applying Resampling (SMOTE / Oversampling) Globally
   * Mistake: Applying SMOTE to the entire dataset before partitioning.
   * Consequence: Synthetic points generated from test-neighbor interpolations end up 
     in D_train, while near-identical twins exist in D_test, creating near-100% false test accuracy.
   * Fix: Resampling must ONLY be performed inside the training fold (\`imblearn.pipeline.Pipeline\`).

4. Pitfall: Ignoring Training Set Representation Gaps
   * Mistake: Training an automated loan approval model exclusively on urban Kolkata 
     salaried professionals and deploying it to rural Sundarbans artisanal farmers.
   * Consequence: Out-of-distribution (OOD) inference failure due to covariate shift.


--------------------------------------------------------------------------------
8. 10 MAKAUT VIVA VOCE QUESTIONS & AUTHORITATIVE MODEL ANSWERS
--------------------------------------------------------------------------------

Q1: What is the formal role of the Training Dataset in Supervised Learning?
Answer:
The training dataset D_train = {(x_i, y_i)}_{i=1}^N is the only dataset exposed to 
the learning algorithm during parameter estimation. Its role is to enable the algorithm 
to compute empirical loss and update model parameters (weights, biases, tree splits) 
via Empirical Risk Minimization (ERM) such that the model generalizes to unseen test data.

Q2: What is Empirical Risk Minimization (ERM), and why can't we minimize True Risk directly?
Answer:
True Risk is the expected loss over the entire underlying joint probability distribution 
P(X, Y). Because P(X, Y) is unknown, it cannot be integrated directly. ERM replaces 
this integral with the sample average loss over the finite training dataset D_train, 
justified by the Law of Large Numbers.

Q3: Why must feature scalers and imputers be fitted exclusively on the training set?
Answer:
Fitting scalers or imputers on the full dataset leaks test set statistics (e.g., mean, 
variance, min, max, median) into the training process. This violates the fundamental 
assumption that the test set represents unseen data, artificially deflating generalization 
error and causing real-world performance degradation.

Q4: What are the two distinct mathematical components of a learning curve?
Answer:
A learning curve plots:
1. Training Score / Error (E_in): The empirical error computed on the training subset as 
   sample size N increases.
2. Validation / Test Score / Error (E_out): The performance computed on a fixed holdout 
   set as the model is trained on progressively larger subsets of D_train.

Q5: In a learning curve, how do you diagnose High Bias (Underfitting)?
Answer:
High bias is diagnosed when both training error (E_in) and validation error (E_out) 
converge to a high, unacceptable error level with a very small gap between them. Adding 
more training instances will not improve performance; the model architecture must be made 
more expressive.

Q6: In a learning curve, how do you diagnose High Variance (Overfitting)?
Answer:
High variance is diagnosed when training error (E_in) remains very low while validation 
error (E_out) is substantially higher, resulting in a large generalization gap. In this 
case, increasing N_train helps pull E_out down toward E_in, improving generalization.

Q7: What is the relationship between Vapnik-Chervonenkis (VC) Dimension and training set size?
Answer:
The VC bound dictates that generalization error is bounded by empirical error plus an 
error penalty scaling as O(sqrt(d_VC / N_train)). To achieve an epsilon-generalization 
error with confidence 1 - delta, the required training sample size N_train must scale 
proportionally to d_VC / epsilon^2.

Q8: How does severe label noise in the training set impact Ordinary Least Squares (OLS)?
Answer:
Because OLS utilizes a squared L2 loss (e_i^2), an erroneous or corrupted label creates 
an outsized quadratic gradient that disproportionately pulls the fitted hyperplane toward 
the corrupt outlier. Using robust loss functions like Huber Loss or L1 loss bounds the 
influence of such anomalies.

Q9: How should an engineer handle training data with severe class imbalance (e.g., 99:1)?
Answer:
1. Apply Cost-Sensitive ERM by weighting the minority class loss inversely to its frequency.
2. Resample D_train using SMOTE or random undersampling strictly within the training fold.
3. Optimize threshold-independent metrics (PR-AUC, ROC-AUC) or cost matrices rather than 
   raw classification accuracy.

Q10: What is Covariate Shift, and how does it relate to the training dataset?
Answer:
Covariate shift occurs when the feature distribution changes between the training set and 
the deployment environment (P_train(X) != P_test(X)), while the conditional label 
distribution remains invariant (P(Y|X) is constant). It requires density ratio estimation 
or importance weighting during ERM to align empirical loss with operational reality.

================================================================================
END OF ACADEMIC NOTES - TOPIC 6: TRAINING DATASET
================================================================================
`,Ve=[{id:1,question:"What is the formal role of the Training Dataset (D_train) in supervised machine learning?",shortAnswer:"It is the only corpus exposed to the learning algorithm for estimating internal model parameters via Empirical Risk Minimization.",explanation:"In supervised learning, the model is tasked with approximating an unknown joint distribution P(X, Y). The training dataset D_train = {(x_i, y_i)} provides empirical evidence from which the algorithm optimizes its parameter vector theta (such as regression weights or neural network biases) by minimizing an empirical loss function.",hint:"Recall that parameter estimation occurs strictly on data visible before evaluation.",level:"Foundation",codeExample:`# Training dataset parameter estimation
from sklearn.linear_model import LinearRegression

model = LinearRegression()
# Model computes weights strictly using X_train and y_train
model.fit(X_train, y_train)
print('Estimated weights:', model.coef_)`},{id:2,question:"How does Empirical Risk (R_emp) fundamentally differ from True Risk (R_true)?",shortAnswer:"Empirical Risk is the measurable sample average loss over D_train, whereas True Risk is the uncomputable expected loss over the entire underlying data-generating distribution P(X, Y).",explanation:"True Risk R_true(theta) = E_{(x,y)~P}[L(f(x; theta), y)] requires integrating over all possible data points across the universe, which is inaccessible. Empirical Risk R_emp(theta) = (1/N) * sum(L(f(x_i; theta), y_i)) serves as an empirical estimator calculated over the finite training set.",hint:"Think about the difference between a sample statistic and a population parameter.",level:"Foundation",codeExample:`# Empirical Risk Calculation on Training Data
import numpy as np

y_pred_train = model.predict(X_train)
# R_emp (Mean Squared Error on training set)
empirical_risk = np.mean((y_train - y_pred_train) ** 2)`},{id:3,question:"Under what core statistical assumption is Empirical Risk Minimization (ERM) guaranteed to converge to True Risk as sample size grows?",shortAnswer:"The Independent and Identically Distributed (i.i.d.) assumption under the Law of Large Numbers.",explanation:"ERM relies on the assumption that training instances are sampled independently from the identical probability distribution P(X, Y) that governs future unseen test instances. As N_train approaches infinity, the Law of Large Numbers guarantees that empirical averages converge almost surely to their theoretical expectations.",hint:"What does the 'i.i.d.' acronym stand for in probability theory?",level:"Foundation",codeExample:`# i.i.d. random sampling simulation
import numpy as np

# Samples drawn independently from the exact same distribution
X_train = np.random.normal(loc=0.0, scale=1.0, size=(1000, 5))
y_train = 2.0 * X_train[:, 0] + np.random.normal(0, 0.1, size=1000)`},{id:4,question:"Why is a model that achieves exactly zero training error (R_emp = 0) often undesirable in practical machine learning?",shortAnswer:"Zero training error typically signals that the model has memorized the idiosyncratic noise and outliers in D_train (overfitting) rather than learning the underlying signal.",explanation:"Real-world data contains stochastic noise. If a hypothesis space has high expressive capacity (e.g., a deep decision tree or degree-15 polynomial), it can interpolate every training point, driving training error to zero while causing the generalization error on unseen test data to explode.",hint:"Recall the trade-off between bias and variance.",level:"Foundation",codeExample:`# Overfitting demonstration with DecisionTree
from sklearn.tree import DecisionTreeRegressor

# Unconstrained tree achieves 0 training error by memorizing samples
overfit_tree = DecisionTreeRegressor(max_depth=None)
overfit_tree.fit(X_train, y_train)
print('Train MSE:', mean_squared_error(y_train, overfit_tree.predict(X_train))) # 0.0`},{id:5,question:"What is the critical distinction between model parameters and hyperparameters regarding the training dataset?",shortAnswer:"Parameters are learned directly from D_train via optimization, while hyperparameters are configured externally to control the learning process and must not be tuned on D_train.",explanation:"Parameters (e.g., OLS weights w, neural network synaptic weights, logistic intercept b) are estimated by minimizing loss on D_train. Hyperparameters (e.g., polynomial degree, learning rate, regularization strength lambda, tree depth) govern model capacity and must be tuned on a separate validation set or cross-validation fold.",hint:"Which values are calculated inside .fit() versus passed into the constructor __init__()?",level:"Foundation",codeExample:`# Hyperparameter vs Parameter
from sklearn.linear_model import Ridge

# alpha=0.1 is a HYPERPARAMETER chosen by the engineer
model = Ridge(alpha=0.1)

# model.coef_ and model.intercept_ are PARAMETERS learned from D_train
model.fit(X_train, y_train)`},{id:6,question:"Why is it strictly forbidden to apply data preprocessing transformations (e.g., StandardScaler) across the combined dataset before isolating D_train?",shortAnswer:"It introduces data leakage: global parameters (mean, standard deviation) bleed test distribution information into the training phase, invalidating evaluation.",explanation:"StandardScaler computes mu = (1/N) * sum(x) and sigma. If computed across the entire corpus before splitting, information from the future test set contaminates the features of D_train. The model trains on representations biased by test statistics, causing spuriously optimistic validation metrics.",hint:"What happens if an extreme outlier in the test set alters the mean computed for training?",level:"Foundation",codeExample:`# CORRECT Isolation Pattern
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
# 1. Fit ONLY on training set
X_train_scaled = scaler.fit_transform(X_train)

# 2. Transform test set using frozen training parameters
X_test_scaled = scaler.transform(X_test)`},{id:7,question:"What does the term 'Hypothesis Space' (H) signify in the context of training datasets?",shortAnswer:"The set of all candidate functions that the learning algorithm can select from when minimizing empirical loss over D_train.",explanation:"The learning algorithm searches within an inductive hypothesis space H (e.g., all linear hyperplanes, all decision trees of depth <= 5, all neural architectures of a given shape). The training dataset guides the selection of the specific candidate function h* in H that minimizes regularized empirical risk.",hint:"Consider what class of mathematical functions your model algorithm is allowed to output.",level:"Foundation",codeExample:`# Selecting hypothesis spaces
# H1: Linear hypothesis space
from sklearn.linear_model import LinearRegression
# H2: Non-linear kernel hypothesis space
from sklearn.svm import SVR

h1 = LinearRegression() # Search restricted to hyperplanes
h2 = SVR(kernel='rbf')   # Search allows infinite-dimensional RKHS`},{id:8,question:"What is the Golden Rule of Machine Learning regarding the lifecycle of the training dataset?",shortAnswer:"The model and all its preprocessing transformations must be fitted solely on D_train; the test dataset must remain an untouched vault until final verification.",explanation:"To preserve statistical honesty, every decision—including missing value imputation, outlier clipping thresholds, categorical encoding maps, feature scaling bounds, and weight estimation—must be computed exclusively from D_train. The test set represents the unseen future world.",hint:"Think of D_train as the textbook and the test set as the sealed final exam paper.",level:"Foundation",codeExample:`# Golden Rule: Encapsulate in Pipeline
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

# Both scaler and classifier learn exclusively from D_train
pipe = Pipeline([
    ('scaler', StandardScaler()),
    ('classifier', LogisticRegression())
])
pipe.fit(X_train, y_train)`},{id:9,question:"How does Batch Gradient Descent compute parameter updates over the training dataset D_train?",shortAnswer:"It computes the exact gradient of the empirical loss averaged across all N_train training instances before updating parameters once per epoch.",explanation:"In full Batch Gradient Descent, the weight update rule is w_{t+1} = w_t - eta * (1 / N_train) * sum_{i=1}^{N_train} grad_w L(f(x_i), y_i). Because every sample in D_train is evaluated for each update step, the gradient trajectory is smooth and deterministic, but computationally prohibitive for large N_train.",hint:"Consider how many samples contribute to a single step of weight adjustment.",level:"Mechanics",codeExample:`# Batch Gradient Descent Update Step
gradient_w = np.zeros_like(weights)
for i in range(N_train):
    error = np.dot(weights, X_train[i]) - y_train[i]
    gradient_w += error * X_train[i]

# Update weights once per epoch using full training batch
weights -= learning_rate * (gradient_w / N_train)`},{id:10,question:"Why is Mini-Batch Gradient Descent widely preferred over full Batch Gradient Descent on large training datasets?",shortAnswer:"It balances computational efficiency, vectorization on GPUs, and injects helpful stochastic noise to escape saddle points while calculating updates over subsets B << N_train.",explanation:"Mini-batch updates compute gradients over subsets of size B (typically 32, 64, or 256) instead of N_train = 1,000,000. This enables frequent parameter updates per epoch, reduces memory footprint, fits into GPU caches, and introduces stochasticity that prevents optimization from getting trapped in shallow local minima.",hint:"Think about memory constraints and the speed of weight updates.",level:"Mechanics",codeExample:`# Mini-Batch SGD Partitioning over D_train
batch_size = 64
indices = np.random.permutation(len(X_train))
for start_idx in range(0, len(X_train), batch_size):
    batch_idx = indices[start_idx : start_idx + batch_size]
    X_batch, y_batch = X_train[batch_idx], y_train[batch_idx]
    # Compute gradient and update parameters on mini-batch`},{id:11,question:"How is High Bias (Underfitting) distinctly identified from a model's Learning Curve as N_train increases?",shortAnswer:"Both Training Error (E_in) and Validation Error (E_out) plateau at an unacceptably high error rate with an almost negligible gap between them.",explanation:"When a model has high bias, its hypothesis space H is too restrictive to fit the true underlying data manifold. Even when N_train is tiny, the model struggles; as N_train scales to thousands of samples, E_in rises slightly to meet E_out at a high plateau. Collecting additional training instances will not improve accuracy.",hint:"Observe whether the gap between training and test loss is wide or narrow when error is high.",level:"Mechanics",codeExample:`# Diagnosing High Bias with learning_curve
from sklearn.model_selection import learning_curve

train_sizes, train_scores, test_scores = learning_curve(
    estimator=LinearRegression(), X=X_complex_nonlinear, y=y,
    train_sizes=np.linspace(0.1, 1.0, 5), cv=5
)
# Both train_scores and test_scores plateau at low values (high error)`},{id:12,question:"How is High Variance (Overfitting) distinctly diagnosed from a model's Learning Curve?",shortAnswer:"Training Error (E_in) remains exceptionally low across sample sizes, while Validation Error (E_out) is substantially higher, revealing a persistently wide generalization gap.",explanation:"In high variance regimes, the model easily memorizes training instances, keeping E_in close to zero. However, because it fits spurious noise, E_out remains high. Increasing N_train gradually provides more constraints, causing E_out to slope downward toward E_in and narrowing the generalization gap.",hint:"Look for a large chasm between the training performance line and the validation performance line.",level:"Mechanics",codeExample:`# High Variance Signature: Wide Generalization Gap
# E_in: 99.8% accuracy
# E_out: 74.2% accuracy
gap = train_score.mean() - val_score.mean() # 25.6% gap indicates high variance`},{id:13,question:"According to Vapnik-Chervonenkis (VC) theory, what is the asymptotic relationship between the required training set size N_train, hypothesis capacity d_VC, and generalization tolerance epsilon?",shortAnswer:"The sample complexity scales as N_train = O((d_VC + ln(1/delta)) / epsilon^2).",explanation:"VC dimension measures the capacity of a hypothesis class to shatter points. To guarantee that True Risk exceeds Empirical Risk by at most epsilon with probability at least 1 - delta, the training dataset size must scale linearly with the model's VC dimension d_VC and inversely with the square of the desired error tolerance epsilon.",hint:"If a model has twice as many parameters/capacity, how does the needed data scale?",level:"Mechanics",codeExample:`# VC Sample Complexity approximation
def estimate_required_samples(vc_dim, epsilon=0.05, delta=0.01):
    return int((vc_dim + np.log(1.0 / delta)) / (epsilon ** 2))

print('Samples needed for VC=10:', estimate_required_samples(10)) # ~4184 samples`},{id:14,question:"How does L2 Regularization (Ridge) mathematically alter the Empirical Risk Minimization objective on D_train?",shortAnswer:"It appends a squared Frobenius/L2 norm penalty (lambda/2) * ||w||_2^2 to the empirical loss, penalizing large parameter magnitudes and restricting effective model capacity.",explanation:"Without regularization, ERM may inflate weights arbitrarily to fit noisy training points. Ridge modifies the objective to min_w [ (1/N) * sum(L(x_i, y_i)) + (lambda/2) * sum(w_j^2) ]. This induces a shrinkage effect, pushing weights toward zero and pulling the model back from high variance toward lower variance.",hint:"Recall how Ridge regression prevents weights from blowing up.",level:"Mechanics",codeExample:`# Regularized ERM Objective Function
def regularized_loss(w, X_train, y_train, lambda_reg=0.1):
    N = len(y_train)
    residuals = y_train - np.dot(X_train, w)
    mse = (1.0 / (2.0 * N)) * np.sum(residuals ** 2)
    l2_penalty = (lambda_reg / 2.0) * np.sum(w ** 2)
    return mse + l2_penalty`},{id:15,question:"What is the impact of training dataset sample size N_train on the condition number and stability of Ordinary Least Squares (OLS)?",shortAnswer:"When N_train < p (features exceed samples), the Gram matrix X^T X is singular (rank deficient) and cannot be inverted; as N_train >> p, X^T X becomes well-conditioned and variance shrinks.",explanation:"OLS parameter estimation requires solving w = (X^T X)^{-1} X^T y. If N_train < p, the rank of X is at most N_train, making X^T X non-invertible with infinite possible solutions. As N_train expands well beyond p, the sample covariance matrix stabilizes, condition number decreases, and the variance of parameter estimates scales as O(sigma^2 / N_train).",hint:"What happens when you have more equations than unknowns versus fewer equations than unknowns?",level:"Mechanics",codeExample:`# Matrix invertibility vs sample size
import numpy as np

p = 50
# N_train < p: Non-invertible
X_small = np.random.randn(20, p)
# np.linalg.inv(X_small.T @ X_small) -> LinAlgError: Singular matrix!

# N_train >> p: Invertible and stable
X_large = np.random.randn(500, p)
inv_cov = np.linalg.inv(X_large.T @ X_large) # Stable`},{id:16,question:"Why does the Empirical Risk (training loss) almost universally underestimate the true out-of-sample generalization error?",shortAnswer:"Because the parameter vector theta_hat was explicitly selected to minimize loss on that specific sample D_train (Optimism of Training Error).",explanation:"The optimization algorithm searches through candidate hypotheses specifically to find the one that fits D_train best. This causes the parameters to adapt not only to the true population signal but also to the accidental sample quirks in D_train. Consequently, E[R_emp(theta_hat)] < E[R_true(theta_hat)], known as the optimism bias.",hint:"Why does a customized tailor-made suit fit the tailor's model better than a random passerby?",level:"Mechanics",codeExample:`# Optimism Bias demonstration
train_errors = []
test_errors = []
for trial in range(100):
    model.fit(X_tr, y_tr)
    train_errors.append(mean_squared_error(y_tr, model.predict(X_tr)))
    test_errors.append(mean_squared_error(y_te, model.predict(X_te)))

print('Mean Train Error:', np.mean(train_errors)) # Always lower
print('Mean Test Error:', np.mean(test_errors))   # True generalization`},{id:17,question:"In what exact order must Feature Selection and Train-Test Splitting be executed in a machine learning workflow?",shortAnswer:"Train-Test Splitting MUST occur first; feature selection algorithms must be executed exclusively on the training subset.",explanation:"If feature selection (e.g., ANOVA F-test, SelectKBest, mutual information) is performed on the combined dataset, the selector selects features that correlate with target labels across test samples. Even if the model is later trained only on train samples, the feature space was chosen using test information, creating severe selection bias.",hint:"Never choose which columns to keep using the entire spreadsheet before splitting.",level:"Architecture",codeExample:`# PROPER PIPELINE: Split FIRST, Select SECOND
from sklearn.model_selection import train_test_split
from sklearn.feature_selection import SelectKBest, f_regression

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

selector = SelectKBest(score_func=f_regression, k=5)
# Fit selector strictly on training set
X_train_selected = selector.fit_transform(X_train, y_train)
X_test_selected = selector.transform(X_test)`},{id:18,question:"How does severe Class Imbalance (e.g., 98:2) distort Empirical Risk Minimization, and how is D_train calibrated to counter it?",shortAnswer:"Standard ERM assigns equal weight to all samples, allowing a trivial majority-class classifier to achieve 98% accuracy; Cost-Sensitive ERM or class weighting rebalances loss penalties.",explanation:"Because ERM minimizes (1/N) * sum(L_i), misclassifying 2 rare default events contributes negligible penalty compared to misclassifying 98 non-defaults. By applying class weighting w_c = N_train / (2 * N_c), the loss on each minority sample is amplified 49-fold, forcing the optimizer to establish a viable decision boundary.",hint:"How do you make the optimizer care equally about a rare class?",level:"Architecture",codeExample:`# Cost-Sensitive ERM via class_weight='balanced'
from sklearn.linear_model import LogisticRegression

# Penalizes minority errors proportionally to class frequency
clf = LogisticRegression(class_weight='balanced')
clf.fit(X_train, y_train)`},{id:19,question:"Why must Synthetic Minority Over-sampling Technique (SMOTE) be applied ONLY to the training dataset and NEVER to the test set?",shortAnswer:"Applying SMOTE to test data violates evaluation validity by creating synthetic clones of test instances in train and fabricating synthetic test points that don't exist in reality.",explanation:"SMOTE creates synthetic examples along feature-space line segments between nearest neighbors. If applied before splitting, test samples are interpolated with train samples, leaking exact identities. Furthermore, the test set must reflect the real-world operational prevalence; balancing the test set produces fictional metrics.",hint:"Does real-world deployment data come magically pre-balanced?",level:"Architecture",codeExample:`# Correct SMOTE placement using imbalanced-learn Pipeline
from imblearn.pipeline import Pipeline
from imblearn.over_sampling import SMOTE
from sklearn.ensemble import RandomForestClassifier

# SMOTE is executed strictly on X_train during .fit()
pipeline = Pipeline([
    ('smote', SMOTE(random_state=42)),
    ('classifier', RandomForestClassifier())
])
pipeline.fit(X_train, y_train)`},{id:20,question:"How does Label Noise in D_train affect Squared Error loss compared to Huber Loss?",shortAnswer:"Squared Error penalizes outliers quadratically (e^2), allowing corrupted labels to derail the decision surface; Huber Loss caps large errors linearly, preserving robustness.",explanation:"If a human annotator mistakenly labels an obvious dog image as a cat in D_train, MSE squares this massive residual, generating huge gradient vectors that warp the model parameters to fit the corrupted artifact. Huber loss switches from quadratic to linear penalty |e| when |e| > delta, bounding the gradient influence.",hint:"Think about how quadratic growth explodes when error e is large.",level:"Architecture",codeExample:`# Robust Huber Loss vs MSE under Label Noise
from sklearn.linear_model import HuberRegressor, LinearRegression

# Resilient to training set label anomalies
robust_model = HuberRegressor(epsilon=1.35)
robust_model.fit(X_train_noisy, y_train_noisy)

# Vulnerable to label anomalies
fragile_model = LinearRegression()
fragile_model.fit(X_train_noisy, y_train_noisy)`},{id:21,question:"What is Target Encoding Leakage in D_train, and how is out-of-fold target encoding used to protect the training set?",shortAnswer:"Direct target encoding replaces categories with their global mean target, causing extreme target leakage; out-of-fold encoding calculates category means excluding the target sample.",explanation:"If category 'Kolkata' is replaced by mean(y) across all training samples where city=='Kolkata', the model memorizes individual labels if sample size in that category is small. To prevent this, K-fold target encoding computes the category target average on K-1 folds and applies it to the holdout training fold, preventing self-prediction.",hint:"If a category has only one sample, what does its mean equal?",level:"Architecture",codeExample:`# Out-of-Fold Target Encoding with Category Encoders
from category_encoders import TargetEncoder

# Internal cross-fitting prevents target memorization on D_train
encoder = TargetEncoder(cols=['neighborhood'], smoothing=10.0)
X_train_encoded = encoder.fit_transform(X_train, y_train)
X_test_encoded = encoder.transform(X_test)`},{id:22,question:"What is Covariate Shift, and what statistical technique adapts D_train when P_train(X) differs from P_test(X)?",shortAnswer:"Covariate Shift occurs when the feature distribution P(X) changes between train and test while P(Y|X) remains fixed; Importance Weighting w(x) = P_test(x) / P_train(x) is applied.",explanation:"When training data is collected under different conditions than deployment (e.g., training medical diagnostics on urban Kolkata patients and deploying to rural Sundarbans), P(X) differs. By estimating the density ratio w(x_i) = P_test(x_i) / P_train(x_i), we can weight each training instance loss by w(x_i), aligning ERM with test distribution expectations.",hint:"How can you weight training samples according to how common they are in the test set?",level:"Architecture",codeExample:`# Importance Weighting for Covariate Shift
# w_i estimates P_test(x_i) / P_train(x_i)
sample_weights = compute_density_ratio(X_train, X_unlabeled_test)
model.fit(X_train, y_train, sample_weight=sample_weights)`},{id:23,question:"Why must Missing Value Imputation parameters (e.g., median, mode) be calculated strictly on D_train?",shortAnswer:"Computing the median across test data injects future distribution knowledge; D_test must be imputed using the training median values.",explanation:"If missing values in a feature are replaced with the global median of the entire dataset, any distribution shift present in the test set shifts the imputed value of training instances. Scikit-learn's `SimpleImputer` must call `.fit()` on X_train and only `.transform()` on X_test.",hint:"What should you do if an unseen production row arrives with a missing value?",level:"Architecture",codeExample:`# Safe Imputation Protocol
from sklearn.impute import SimpleImputer

imputer = SimpleImputer(strategy='median')
# Learn median values exclusively from training set
X_train_imp = imputer.fit_transform(X_train)
# Apply training medians to test set
X_test_imp = imputer.transform(X_test)`},{id:24,question:"How does the Inductive Bias of a machine learning model interact with the training dataset?",shortAnswer:"Inductive bias represents the set of mathematical assumptions a model makes to generalize beyond D_train; without inductive bias, a model cannot predict on unseen inputs.",explanation:"No matter how large D_train is, it covers only a finite subset of feature space. Inductive bias (e.g., linearity in linear regression, spatial locality in CNNs, feature independence in Naive Bayes) dictates how the model interpolates between and extrapolates beyond observed training coordinates.",hint:"According to the No Free Lunch Theorem, can an algorithm learn without assumptions?",level:"Architecture",codeExample:`# Different inductive biases over same D_train
# Bias 1: Function is planar
from sklearn.linear_model import LinearRegression
# Bias 2: Function is piecewise constant
from sklearn.tree import DecisionTreeRegressor

model1 = LinearRegression().fit(X_train, y_train)
model2 = DecisionTreeRegressor().fit(X_train, y_train)`},{id:25,question:"When the training dataset D_train exceeds available system RAM (e.g., 200 GB CSV), what architectural pattern allows out-of-core training?",shortAnswer:"Incremental / Out-of-core learning using mini-batch streaming estimators that support .partial_fit().",explanation:"When D_train cannot reside in RAM, data is read in sequential streaming chunks from disk or network storage. Algorithms such as `SGDClassifier`, `SGDRegressor`, or `IncrementalPCA` maintain internal parameter states and update them iteratively chunk-by-chunk via `partial_fit(X_chunk, y_chunk)`.",hint:"What method in Scikit-Learn allows continuous online learning chunk-by-chunk?",level:"Scalability & Production",codeExample:`# Out-of-core training with partial_fit
from sklearn.linear_model import SGDClassifier

model = SGDClassifier(loss='log_loss')
classes = np.array([0, 1])

# Stream chunks directly from disk
for chunk in pd.read_csv('massive_training_data.csv', chunksize=10000):
    X_chunk, y_chunk = preprocess(chunk)
    model.partial_fit(X_chunk, y_chunk, classes=classes)`},{id:26,question:"In time-series applications like WBSEDCL power grid demand forecasting, why is a random shuffle split on D_train fundamentally invalid?",shortAnswer:"Random shuffling shuffles future time-step observations into D_train, creating Lookahead Bias and destroying temporal autocorrelation.",explanation:"Time-series data exhibits serial correlation where y_t depends on y_{t-1}. If future records are shuffled into the training set, the model effectively peeks into future weather and demand trends to predict past intervals, resulting in artificial 99% accuracy that crashes in real-world deployment.",hint:"Can you train on tomorrow's temperature to predict yesterday's power load?",level:"Scalability & Production",codeExample:`# Chronological Forward Partition for Time-Series
# Total: 35,040 SCADA intervals
split_index = int(len(df) * 0.8)

# D_train consists STRICTLY of historical past intervals
train_df = df.iloc[:split_index]
# Test represents genuine future operational timeline
test_df = df.iloc[split_index:]`},{id:27,question:"In biometric or medical patient datasets (e.g., Kolkata hospital X-rays), why must D_train and D_test be partitioned using Group-Aware Splitting?",shortAnswer:"Multiple images belonging to the same patient must never be split across train and test; otherwise, the model memorizes patient anatomy rather than pathological disease indicators.",explanation:"If Patient #402 has 5 chest radiographs and 3 are assigned to D_train while 2 are assigned to D_test, the model learns idiosyncratic features of Patient #402 (bone density, posture, hardware artifacts). GroupKFold or GroupShuffleSplit guarantees patient-level isolation.",hint:"What metadata column groups multiple measurements from the exact same entity?",level:"Scalability & Production",codeExample:`# Group-Aware Training Split
from sklearn.model_selection import GroupShuffleSplit

gss = GroupShuffleSplit(n_splits=1, test_size=0.2, random_state=42)
train_idx, test_idx = next(gss.split(X, y, groups=patient_ids))

X_train, y_train = X[train_idx], y[train_idx]
X_test, y_test = X[test_idx], y[test_idx]`},{id:28,question:"What is Active Learning, and how does it optimize the curation of the training dataset D_train when unlabeled data is abundant but labeling is expensive?",shortAnswer:"It queries an oracle (human expert) to label only the most uncertain or informative unlabelled instances, maximizing model accuracy with minimal D_train size.",explanation:"In domains like oncology pathology or legal contract parsing, labeling 100,000 samples is economically infeasible. Active learning starts with a tiny D_train, trains a seed model, calculates uncertainty scores (e.g., entropy or margin sampling) over unlabelled pool U, and requests human labels strictly for borderline samples.",hint:"Focus labeling effort where the model is most confused.",level:"Scalability & Production",codeExample:`# Active Learning: Uncertainty Sampling
probs = model.predict_proba(X_unlabeled_pool)
# Entropy = - sum(p * log(p))
uncertainty = -np.sum(probs * np.log(probs + 1e-12), axis=1)
# Pick top 50 most ambiguous samples to label and add to D_train
highest_uncertainty_idx = np.argsort(uncertainty)[-50:]`},{id:29,question:"How does Distributed Data Parallelism (DDP) scale Empirical Risk Minimization across a cluster of 8 GPUs training on D_train?",shortAnswer:"D_train is sharded across GPUs; each GPU computes local gradients on its batch, and gradients are synchronized globally via an AllReduce operation before updating weights.",explanation:"In Distributed Data Parallelism, the full training corpus D_train is partitioned into 8 disjoint shards using a DistributedSampler. Each GPU hosts an identical copy of model parameters theta, runs forward/backward passes on its local mini-batch, and invokes an AllReduce collective communication primitive to average gradients before simultaneous weight updates.",hint:"Does each GPU hold a copy of the model or only a slice of data?",level:"Scalability & Production",codeExample:`# PyTorch Distributed Data Parallelism snippet
from torch.utils.data.distributed import DistributedSampler
import torch.distributed as dist

sampler = DistributedSampler(train_dataset, num_replicas=8, rank=local_rank)
# Ensures each GPU processes an independent shard of D_train
train_loader = DataLoader(train_dataset, batch_size=32, sampler=sampler)`},{id:30,question:"What is Concept Drift, and what production monitoring strategy identifies when the live operational data has diverged from D_train?",shortAnswer:"Concept drift occurs when the mapping P(Y|X) changes over time; it is detected using Population Stability Index (PSI), Kolmogorov-Smirnov tests, and rolling prediction accuracy audits.",explanation:"Even if a model achieved exceptional performance on D_train, macroeconomic shifts, consumer trend evolutions, or sensor aging alter the operational environment. Monitoring Population Stability Index (PSI >= 0.2 indicates significant drift) or drift detection algorithms (e.g., ADWIN, DDM) triggers automated retraining pipelines to refresh D_train.",hint:"How do you know when your old textbook has become obsolete?",level:"Scalability & Production",codeExample:`# Population Stability Index (PSI) Drift Monitor
def calculate_psi(expected_train, actual_production, num_buckets=10):
    # Compares training feature quantile distribution with live distribution
    # PSI > 0.2 indicates severe drift requiring D_train refreshment
    pass`}],Se=[-1.8,-1.4,-1,-.6,-.2,.2,.6,1,1.4,1.8],Be=(v=.35)=>[{id:1,x:-1.7,y:-.85+v*.4,isOutlier:!1},{id:2,x:-1.5,y:-2.35-v*.5,isOutlier:!1},{id:3,x:-1.2,y:-3.8+v*.3,isOutlier:!1},{id:4,x:-.9,y:-2.75-v*.6,isOutlier:!1},{id:5,x:-.6,y:-1.35+v*.2,isOutlier:!1},{id:6,x:-.3,y:-.52-v*.4,isOutlier:!1},{id:7,x:0,y:.05+v*.3,isOutlier:!1},{id:8,x:.3,y:.22-v*.2,isOutlier:!1},{id:9,x:.6,y:-.15+v*.5,isOutlier:!1},{id:10,x:.9,y:-.68-v*.4,isOutlier:!1},{id:11,x:1.2,y:-.95+v*.3,isOutlier:!1},{id:12,x:1.5,y:-.42-v*.7,isOutlier:!1},{id:13,x:1.7,y:.55+v*.5,isOutlier:!1},{id:14,x:-.7,y:1.85,isOutlier:!0}],je=[{id:101,x:-1.6,y:-1.6},{id:102,x:-1.1,y:-3.3},{id:103,x:-.5,y:-1.02},{id:104,x:.2,y:.18},{id:105,x:.8,y:-.5},{id:106,x:1.4,y:-.65}],Fe=()=>{const[v,q]=i.useState("hero"),[m,O]=i.useState("erm"),[o,te]=i.useState(2),[w,ae]=i.useState(.01),[T,ne]=i.useState(150),[f,F]=i.useState(.35),[R,M]=i.useState("high_variance"),[p,ie]=i.useState(60),[_,Y]=i.useState(.3),[S,$]=i.useState(10),[z,se]=i.useState("90:10"),[A,n]=i.useState("huber"),[x,I]=i.useState({}),[C,P]=i.useState({}),V=i.useId(),W=i.useId(),{trainData:N,fittedCurvePoints:Q,trueCurvePoints:xe,eIn:U,eOut:re,regimeDiagnosis:X}=i.useMemo(()=>{const t=Be(f),r=c=>1.2*c-1.5*c**2+.4*c**3,d=c=>{if(o===1)return-.8*c-1.2;if(o===2){const H=1/(1+w*5);return(.9*c-1.45*c**2)*H-.2}if(o===3){const H=1/(1+w*3);return(1.18*c-1.48*c**2+.38*c**3)*H}return w>.05?1.1*c-1.4*c**2+.35*c**3+Math.sin(c*4)*.15:1.2*c-1.5*c**2+.4*c**3+Math.sin(c*5)*1.8*(T/150)},h=Se.map(c=>({x:c,y:r(c)})),u=Se.map(c=>({x:c,y:d(c)}));let j=0;t.forEach(c=>{const H=d(c.x);j+=(H-c.y)**2});const D=j/t.length;let k=0;je.forEach(c=>{const H=d(c.x);k+=(H-c.y)**2});const E=k/je.length;let L={label:"Optimal Balance (Goldilocks)",color:"text-emerald-400",bg:"bg-emerald-500/10 border-emerald-500/30",desc:"Empirical error and generalization risk are tightly coupled. Model captures the polynomial structure without memorizing stochastic noise."};return o===1?L={label:"Severe Underfitting (High Bias)",color:"text-amber-400",bg:"bg-amber-500/10 border-amber-500/30",desc:"Hypothesis class lacks expressive capacity. Both training and validation errors are intolerably high. More data will not resolve this."}:o===5&&w<.03?L={label:"Catastrophic Overfitting (High Variance)",color:"text-rose-400",bg:"bg-rose-500/10 border-rose-500/30",desc:"Hypothesis has warped to interpolate individual noisy artifacts. Training error is suppressed near zero, but test error explodes."}:o===5&&w>=.03&&(L={label:"Regularized High-Capacity (L2 Shrinkage)",color:"text-cyan-400",bg:"bg-cyan-500/10 border-cyan-500/30",desc:"L2 weight penalty successfully restricts hypothesis curvature, mitigating runaway variance on degree-5 polynomial."}),{trainData:t,fittedCurvePoints:u,trueCurvePoints:h,eIn:D,eOut:E,regimeDiagnosis:L}},[o,w,T,f]),{curveData:G,currentEIn:Z,currentEOut:J,gap:fe,asymptoticRecommendation:oe}=i.useMemo(()=>{const r=[15,30,60,100,180,280,400,500].map(D=>{let k,E;return R==="high_bias"?(k=3.2-1.5/Math.sqrt(D/10)+_*.5,E=3.4+2.5/(D/10)+_*.5):(k=.2+.6*(1-Math.exp(-D/80))+_*.2,E=.9+12/Math.sqrt(D)+_*.3),{n:D,inErr:Math.max(.1,k),outErr:Math.max(.2,E)}});let d,h;R==="high_bias"?(d=3.2-1.5/Math.sqrt(p/10)+_*.5,h=3.4+2.5/(p/10)+_*.5):(d=.2+.6*(1-Math.exp(-p/80))+_*.2,h=.9+12/Math.sqrt(p)+_*.3);const u=Math.abs(h-d);let j="";return R==="high_bias"?j="High Bias Regime Detected: Notice how E_in and E_out plateau and converge early. Increasing N_train beyond 100 yields near-zero performance improvement. Solution: Increase hypothesis capacity (add polynomial features, expand network depth, or reduce regularization).":p<100?j="High Variance Under-Sampled: Severe generalization gap (E_out >> E_in). The model has insufficient training constraints. Solution: Increasing N_train from "+p+" to 400+ will pull test error down by ~65%, directly closing the gap!":j="High Capacity Adequately Constrained: As N_train scaled up to "+p+", the empirical evidence sufficiently constrained the hypothesis space, narrowing the generalization gap to "+u.toFixed(2)+".",{curveData:r,currentEIn:Math.max(.1,d),currentEOut:Math.max(.2,h),gap:u,asymptoticRecommendation:j}},[R,p,_]),{sampleGrid:le,stabilityPct:K,apparentAcc:be,trueGenAcc:ye,lossInsight:ve}=i.useMemo(()=>{const r=z==="50:50"?10:z==="80:20"?4:z==="90:10"?2:1,d=Math.round(20*S/100),h=[];for(let E=0;E<20;E++){const L=E<r,c=E<d;h.push({id:E+1,cls:L?"Minority (Default/Fraud)":"Majority (Repaid/Legit)",corrupted:c,status:c?"Label Corrupted":"Authentic Ground Truth"})}let u=96-S*1.4,j=98.5,D=94;A==="mse"?(u-=S*.8,j=99.2,D=Math.max(52,93-S*1.1-(r<=2?15:0))):A==="huber"?(u+=8,j=96,D=Math.max(78,95-S*.35)):A==="cost_sensitive"&&(u+=5,j=94.5,D=Math.max(84,96-S*.45));let k="";return A==="mse"?k="Standard MSE Loss suffers quadratic gradient amplification on the "+d+" corrupted training labels. The optimizer skews the decision hyperplane toward outliers, causing genuine test generalization to collapse to "+D.toFixed(1)+"%.":A==="huber"?k="Huber Loss transitions from quadratic to linear penalty for residuals exceeding delta=1.35. The "+d+" corrupted training samples have bounded gradients, shielding model parameters and sustaining "+D.toFixed(1)+"% test generalization.":k="Cost-Sensitive ERM assigns 10x-20x higher penalty weight to the "+r+" minority training instances. This prevents the majority class from overwhelming empirical risk, ensuring robust recall on rare mission-critical events.",{sampleGrid:h,stabilityPct:Math.min(100,Math.max(25,Math.round(u))),apparentAcc:j.toFixed(1),trueGenAcc:D.toFixed(1),lossInsight:k}},[S,z,A]),de=[{id:1,title:"Diagnostic 1: Preprocessing Pipeline Encapsulation",scenario:"A data scientist at Kolkata Salt Lake Tech Park fits a StandardScaler on the entire dataset of 5,000 customers before invoking train_test_split(test_size=0.2). In cross-validation, the model achieves 93% accuracy, but crashes to 79% when deployed on live streaming bank transactions.",question:"What exact methodological pathology caused this failure?",options:[{label:"High variance caused by excessive polynomial features in the logistic regression model.",isCorrect:!1},{label:"Data leakage: computing mean and standard deviation globally contaminated D_train with test distribution parameters.",isCorrect:!0},{label:"The test split was too large; a 99:1 split should have been used instead.",isCorrect:!1},{label:"Failure to apply SMOTE resampling to the test dataset before normalization.",isCorrect:!1}],explanation:"StandardScaler learns mu and sigma. When computed globally before partitioning, future test distributions bleed into the training representations. The model learns over artificially harmonized feature scales, producing spuriously optimistic validation scores that collapse in production."},{id:2,title:"Diagnostic 2: Learning Curve High Bias Signature",scenario:"During the training of a power demand forecasting model for WBSEDCL Barasat, the ML engineer plots the learning curve from N=50 to N=5,000 SCADA intervals. The training MSE quickly rises to 18.5 kW and plateaus, while test MSE drops to 19.1 kW and plateaus. The gap is only 0.6 kW.",question:"What is the correct diagnosis and remedial action?",options:[{label:"High Bias (Underfitting): The hypothesis class is too restrictive. Collecting more training SCADA data will not help; the engineer must add non-linear features or increase model complexity.",isCorrect:!0},{label:"High Variance (Overfitting): The model is memorizing noise and needs 10,000 additional training records.",isCorrect:!1},{label:"Severe Label Leakage: The tiny gap proves the test labels leaked directly into the training matrix.",isCorrect:!1},{label:"Optimal Model: Since the gap is under 1 kW, no further engineering is required.",isCorrect:!1}],explanation:"When both E_in and E_out plateau at an unacceptably high error with an almost nonexistent generalization gap, the model suffers from High Bias. The hypothesis space H cannot capture the underlying generator. Increasing N_train simply reaffirms the inability to fit; model expressiveness must be enhanced."},{id:3,title:"Diagnostic 3: Vapnik-Chervonenkis Sample Complexity Scaling",scenario:"An academic research group at Jadavpur University upgrades a medical diagnostic classifier from a linear hypothesis space (VC dimension d_VC = 12) to a deep neural network architecture with VC dimension d_VC = 480, keeping the training sample size fixed at N_train = 500.",question:"According to VC generalization bounds, what will happen to the model's test performance?",options:[{label:"Test performance will improve strictly because larger VC dimension always guarantees lower generalization risk.",isCorrect:!1},{label:"The generalization bound explodes because N_train is no longer >> d_VC; the model can achieve near-zero training error while test error spikes catastrophically.",isCorrect:!0},{label:"The empirical risk will increase to infinity because gradient descent cannot optimize models with d_VC > N.",isCorrect:!1},{label:"VC dimension has no theoretical connection to required training sample size.",isCorrect:!1}],explanation:"The VC generalization bound scales as O(sqrt(d_VC / N_train)). To maintain an error bound epsilon with high probability, N_train must scale linearly with d_VC (typically N >= 10 * d_VC to 50 * d_VC). If d_VC = 480 with only N = 500, the bound is vacuous (>1.0), leading to rampant overfitting."},{id:4,title:"Diagnostic 4: Severe Class Imbalance in Microfinance Credit Scoring",scenario:"In a Nadia District SHG loan portfolio of 4,000 borrowers, 3,920 repay successfully (98%) and 80 default (2%). A standard unweighted Logistic Regression model trained via Empirical Risk Minimization outputs 98% training accuracy.",question:"Why is this training outcome clinically and commercially catastrophic?",options:[{label:"The training set has too many features relative to the number of defaulted rows.",isCorrect:!1},{label:"Standard ERM treated all errors equally, so the optimizer converged to the trivial majority rule (predicting non-default for 100% of loans), yielding 0% recall on actual defaults.",isCorrect:!0},{label:"The logistic sigmoid function cannot process binary labels with values 0 and 1.",isCorrect:!1},{label:"The learning rate was too high, causing gradient oscillation.",isCorrect:!1}],explanation:"Under severe class imbalance, trivial majority classification minimizes unweighted empirical risk (1/N * sum L_i) with 98% accuracy. However, every single defaulting borrower is misclassified (0% recall), exposing the SHG revolving fund to catastrophic capital loss. Cost-Sensitive ERM or class weighting must be applied."},{id:5,title:"Diagnostic 5: Out-of-Core Training Architecture",scenario:"The Kolkata Metro AFC telemetry logs 250 million smartcard tap events (120 GB of uncompressed CSVs). The training workstation has only 16 GB of system RAM. Loading pd.read_csv('afc_logs.csv') crashes with a fatal MemoryError.",question:"What is the architecturally sound industrial pattern to train a classifier on this dataset?",options:[{label:"Discard 99% of the records randomly so the file fits inside 1 GB of RAM.",isCorrect:!1},{label:"Implement Out-of-Core Incremental Learning by streaming chunks using pd.read_csv(chunksize=...) and updating an estimator supporting .partial_fit().",isCorrect:!0},{label:"Convert the CSV to an Excel XLSX workbook to compress the rows.",isCorrect:!1},{label:"Increase the virtual memory swap file to 500 GB on the mechanical hard drive and train standard OLS.",isCorrect:!1}],explanation:"Out-of-core learning processes massive datasets sequentially in memory-sized batches. By iterating over chunks with `partial_fit()` (e.g. `SGDClassifier` or `MiniBatchKMeans`), the model updates internal parameter matrices iteratively without ever holding the entire corpus in volatile memory."}],_e=(t,r)=>{I(d=>({...d,[t]:r}))},Ne=t=>{P(r=>({...r,[t]:!r[t]}))},ee=600,a=280,l=t=>(t+2)/4*(ee-60)+30,g=t=>a-30-(t+4.5)/7*(a-60),y=Q.reduce((t,r,d)=>{const h=l(r.x),u=g(r.y);return d===0?`M ${h} ${u}`:`${t} L ${h} ${u}`},""),b=xe.reduce((t,r,d)=>{const h=l(r.x),u=g(r.y);return d===0?`M ${h} ${u}`:`${t} L ${h} ${u}`},"");return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-16 px-4 sm:px-6",children:[e.jsxs("header",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Feature Selection and Training & Testing Data • Topic 6"}),e.jsxs("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-pulse"}),"Masterclass Standard"]})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Training Dataset: Mechanics, Empirical Risk & Generalization"}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl",children:["Unpack the foundational role of ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"D_train"})," in Empirical Risk Minimization (ERM), sample complexity scaling, Vapnik-Chervonenkis bounds, learning curve trajectories, and rigorous pipeline encapsulation across industrial ecosystems in West Bengal."]}),e.jsx("div",{className:"pt-4 flex flex-wrap gap-2 text-xs font-semibold",children:[{id:"novice",label:"1. Novice Masterclass"},{id:"studio",label:"2. Interactive Studio (3 Modes)"},{id:"math",label:"3. Mathematical Rigor"},{id:"cases",label:"4. West Bengal Industrial Cases"},{id:"quiz",label:"5. Diagnostic Assessment Quiz"},{id:"pitfalls",label:"6. Production Pitfalls"},{id:"faq",label:"7. Viva Voce & Sukanta Hui"},{id:"lab",label:"8. Python Engine & Notes"}].map(t=>e.jsx("a",{href:`#${t.id}`,onClick:()=>q(t.id),className:s("px-3 py-1.5 rounded-lg border transition-all duration-200 flex items-center gap-1.5",v===t.id?"bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30":"bg-slate-800/80 text-slate-300 border-slate-700/70 hover:bg-slate-700/80 hover:text-white"),children:t.label},t.id))})]})]}),e.jsxs("section",{id:"novice",className:"space-y-8 scroll-mt-6",children:[e.jsx("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:e.jsxs("div",{className:"space-y-1",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"1."})," Novice Masterclass: Demystifying the Training Dataset"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Intuitive mental models, conceptual taxonomy, and jargon eradication for BCA/MCA students."})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-indigo-500/50 transition-colors shadow-lg",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-2xl font-bold",children:"📚"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Metaphor 1: The Practice Textbook vs Final Exam"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["Think of ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"D_train"})," as the textbook and homework questions with solutions provided in the back. A diligent student learns underlying mathematical concepts. If they merely memorize every exact punctuation mark without understanding, they get 100% on homework but fail the final unseen exam paper (",e.jsx("code",{className:"text-rose-300 font-mono",children:"D_test"}),")."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-cyan-500/50 transition-colors shadow-lg",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-2xl font-bold",children:"🧵"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Metaphor 2: The Tailor's Mannequin"}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"The training dataset is a wooden mannequin in a Barrackpore tailor shop. If the tailor stitches a blazer so tightly that it fits every unique scratch, dent, and asymmetrical curve of that wooden dummy, no living human customer in Kolkata will ever be able to wear it comfortably."})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-emerald-500/50 transition-colors shadow-lg",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-2xl font-bold",children:"🏗️"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Metaphor 3: The Skyscraper's Bedrock Foundation"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["If the soil foundation (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"D_train"}),") is contaminated with sinkholes (label noise) or biased toward marshy silt (class imbalance), the skyscraper built on top will collapse upon occupancy, regardless of how luxurious the architectural ensemble or deep neural network is."]})]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🏷️"})," The Four Architectural Pillars of the Training Dataset"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/80 rounded-lg p-4 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-indigo-400",children:"Pillar 1"}),e.jsx("h4",{className:"text-sm font-semibold text-white",children:"Empirical Risk Minimization"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["The formal mathematical optimization paradigm where model weights are updated iteratively to minimize average loss over training pairs ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"(x_i, y_i)"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/80 rounded-lg p-4 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Pillar 2"}),e.jsx("h4",{className:"text-sm font-semibold text-white",children:"Sample Complexity & VC Scaling"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["The minimum sample size ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"N_train"})," required to guarantee that generalization error remains bounded within epsilon tolerance of empirical loss."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/80 rounded-lg p-4 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-amber-400",children:"Pillar 3"}),e.jsx("h4",{className:"text-sm font-semibold text-white",children:"Pipeline Encapsulation"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["The unbreakable rule that all transformations (scalers, encoders, imputers, PCA) must compute statistics exclusively from ",e.jsx("code",{className:"text-amber-300 font-mono",children:"D_train"})," and freeze them."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/80 rounded-lg p-4 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"Pillar 4"}),e.jsx("h4",{className:"text-sm font-semibold text-white",children:"Robustness & Cost Weighting"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Mitigating label noise via robust losses (Huber loss) and defending against class imbalance using cost-sensitive error multipliers."})]})]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Jargon Buster: Essential Exam Terminology"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"bg-slate-950/60 p-3.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-semibold text-indigo-300",children:"Empirical Risk (R_emp / E_in):"}),e.jsx("p",{className:"text-slate-300 text-xs mt-1",children:"The measurable average loss calculated directly over the training dataset. It almost always underestimates true risk due to optimization optimism."})]}),e.jsxs("div",{className:"bg-slate-950/60 p-3.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-semibold text-cyan-300",children:"True Risk (R_true / Generalization Risk):"}),e.jsx("p",{className:"text-slate-300 text-xs mt-1",children:"The theoretical expected loss over all possible samples from the true population distribution P(X, Y). Directly uncomputable in practice."})]}),e.jsxs("div",{className:"bg-slate-950/60 p-3.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-semibold text-amber-300",children:"Generalization Gap:"}),e.jsx("p",{className:"text-slate-300 text-xs mt-1",children:"The absolute difference between out-of-sample error and in-sample error: |E_out - E_in|. A large gap signals overfitting."})]}),e.jsxs("div",{className:"bg-slate-950/60 p-3.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-semibold text-rose-300",children:"Inductive Bias:"}),e.jsx("p",{className:"text-slate-300 text-xs mt-1",children:"The set of mathematical assumptions an algorithm employs to prioritize one hypothesis over another when multiple functions fit D_train equally well."})]})]})]})]}),e.jsxs("section",{id:"studio",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-3 gap-4",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"2."})," Interactive Laboratory Studio"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Simulate parameter optimization, learning curve dynamics, and label noise filtration in real time."})]}),e.jsxs("div",{className:"flex p-1 bg-slate-900 border border-slate-800 rounded-xl",children:[e.jsx("button",{onClick:()=>O("erm"),className:s("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",m==="erm"?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-slate-200"),children:"Mode 1: ERM Fitter"}),e.jsx("button",{onClick:()=>O("learning_curve"),className:s("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",m==="learning_curve"?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-slate-200"),children:"Mode 2: Learning Curves"}),e.jsx("button",{onClick:()=>O("noise_sieve"),className:s("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",m==="noise_sieve"?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-slate-200"),children:"Mode 3: Contamination Sieve"})]})]}),m==="erm"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🎯"})," Mode 1: Empirical Risk Minimization & Polynomial Hypothesis Capacity"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Adjust polynomial degree and L2 regularization to observe how parameter fitting on D_train affects in-sample error vs out-of-sample generalization."})]}),e.jsx("div",{className:s("px-3.5 py-1.5 rounded-lg border text-xs font-bold",X.bg,X.color),children:X.label})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("label",{className:"text-xs font-semibold text-slate-300",children:["Hypothesis Degree (Capacity): ",e.jsx("span",{className:"text-cyan-400 font-bold",children:o})]}),e.jsx("div",{className:"grid grid-cols-4 gap-1.5",children:[1,2,3,5].map(t=>e.jsxs("button",{onClick:()=>te(t),className:s("py-1 text-xs font-bold rounded border transition-colors",o===t?"bg-cyan-600 border-cyan-400 text-white":"bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"),children:["d=",t]},t))}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:o===1?"Linear (High Bias)":o===2||o===3?"Polynomial (Well-matched)":"Degree-5 (High Variance)"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Regularization lambda:"}),e.jsx("span",{className:"text-indigo-400 font-mono",children:w.toFixed(3)})]}),e.jsx("input",{type:"range",min:"0.0",max:"0.10",step:"0.005",value:w,onChange:t=>ae(parseFloat(t.target.value)),className:"w-full accent-indigo-500 cursor-pointer"}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:w===0?"Unconstrained ERM (Zero penalty)":"L2 Ridge Penalty restricts curvature"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Training Epochs:"}),e.jsx("span",{className:"text-emerald-400 font-mono",children:T})]}),e.jsx("input",{type:"range",min:"30",max:"300",step:"30",value:T,onChange:t=>ne(parseInt(t.target.value)),className:"w-full accent-emerald-500 cursor-pointer"}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Gradient descent iterations on D_train"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Data Noise Factor:"}),e.jsx("span",{className:"text-amber-400 font-mono",children:f.toFixed(2)})]}),e.jsx("input",{type:"range",min:"0.1",max:"0.8",step:"0.05",value:f,onChange:t=>F(parseFloat(t.target.value)),className:"w-full accent-amber-500 cursor-pointer"}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Inherent stochastic jitter in D_train"})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400",children:[e.jsxs("span",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400"})," Training Set (D_train, N=14)"]}),e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded bg-amber-400"})," Test Holdout (D_test, N=6)"]}),e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-4 h-0.5 bg-blue-400 border-dashed"})," True Latent Signal"]}),e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-4 h-0.5 bg-emerald-400"})," Fitted Hypothesis h_theta(x)"]})]}),e.jsx("span",{className:"font-mono text-[11px] text-slate-500",children:"Cartesian Domain: [-1.8, 1.8]"})]}),e.jsx("div",{className:"relative bg-slate-950 rounded-xl border border-slate-800 p-2 overflow-hidden flex items-center justify-center",children:e.jsxs("svg",{viewBox:`0 0 ${ee} ${a}`,className:"w-full h-auto max-h-[300px]",id:V,children:[e.jsx("line",{x1:"30",y1:a-30,x2:ee-30,y2:a-30,stroke:"#334155",strokeWidth:"1"}),e.jsx("line",{x1:"30",y1:"30",x2:"30",y2:a-30,stroke:"#334155",strokeWidth:"1"}),e.jsx("line",{x1:"30",y1:g(0),x2:ee-30,y2:g(0),stroke:"#1e293b",strokeDasharray:"3 3"}),e.jsx("path",{d:b,fill:"none",stroke:"#60a5fa",strokeWidth:"2",strokeDasharray:"4 4",opacity:"0.75"}),e.jsx("path",{d:y,fill:"none",stroke:o===5&&w<.03?"#f43f5e":"#10b981",strokeWidth:"2.5"}),N.map(t=>{const r=l(t.x),d=g(t.y);return e.jsx("circle",{cx:r,cy:d,r:t.isOutlier?"5":"3.5",fill:t.isOutlier?"#f43f5e":"#22d3ee",stroke:"#0f172a",strokeWidth:"1.5",children:e.jsx("title",{children:`Train pt: x=${t.x.toFixed(2)}, y=${t.y.toFixed(2)}${t.isOutlier?" (Outlier)":""}`})},t.id)}),je.map(t=>{const r=l(t.x)-3,d=g(t.y)-3;return e.jsx("rect",{x:r,y:d,width:"6",height:"6",fill:"#fbbf24",stroke:"#0f172a",strokeWidth:"1.5",children:e.jsx("title",{children:`Test pt: x=${t.x.toFixed(2)}, y=${t.y.toFixed(2)}`})},t.id)})]})})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Empirical Training Loss (E_in)"}),e.jsx("div",{className:"text-2xl font-black text-cyan-400 font-mono",children:U.toFixed(4)}),e.jsx("span",{className:"text-[11px] text-slate-400",children:"Mean Squared Error on visible D_train"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"True Test Loss (E_out)"}),e.jsx("div",{className:s("text-2xl font-black font-mono",re>3?"text-rose-400":"text-emerald-400"),children:re.toFixed(4)}),e.jsx("span",{className:"text-[11px] text-slate-400",children:"Mean Squared Error on holdout D_test"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Generalization Gap |E_out - E_in|"}),e.jsx("div",{className:"text-2xl font-black text-amber-400 font-mono",children:Math.abs(re-U).toFixed(4)}),e.jsx("span",{className:"text-[11px] text-slate-400",children:"Divergence between in-sample and out-of-sample"})]})]}),e.jsxs("div",{className:s("p-4 rounded-xl border text-sm",X.bg),children:[e.jsxs("span",{className:s("font-bold block mb-1",X.color),children:["Academic Analysis: ",X.label]}),e.jsx("p",{className:"text-slate-300 text-xs leading-relaxed",children:X.desc})]})]}),m==="learning_curve"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📈"})," Mode 2: Sample Size Scaling & Learning Curves Arena (E_in vs E_out)"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Scale N_train from 15 to 500 instances to visually verify how empirical training error and validation risk converge under different model capacities."})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>M("high_bias"),className:s("px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors",R==="high_bias"?"bg-amber-500/20 text-amber-300 border-amber-500/50":"bg-slate-800 text-slate-400 border-slate-700 hover:text-white"),children:"High Bias (Linear Model)"}),e.jsx("button",{onClick:()=>M("high_variance"),className:s("px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors",R==="high_variance"?"bg-indigo-500/20 text-indigo-300 border-indigo-500/50":"bg-slate-800 text-slate-400 border-slate-700 hover:text-white"),children:"High Variance (Degree-5 Model)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Training Sample Size (N_train):"}),e.jsxs("span",{className:"text-cyan-400 font-mono text-sm",children:[p," samples"]})]}),e.jsx("input",{type:"range",min:"15",max:"500",step:"5",value:p,onChange:t=>ie(parseInt(t.target.value)),className:"w-full accent-cyan-500 cursor-pointer"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono",children:[e.jsx("span",{children:"N=15 (Data-starved)"}),e.jsx("span",{children:"N=250"}),e.jsx("span",{children:"N=500 (Asymptote)"})]})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Irreducible Bayes Noise:"}),e.jsx("span",{className:"text-amber-400 font-mono text-sm",children:_.toFixed(2)})]}),e.jsx("input",{type:"range",min:"0.1",max:"0.8",step:"0.05",value:_,onChange:t=>Y(parseFloat(t.target.value)),className:"w-full accent-amber-500 cursor-pointer"}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Intrinsic stochastic noise floor"})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400",children:[e.jsxs("span",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-3 h-0.5 bg-cyan-400"})," Training Error (E_in)"]}),e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-3 h-0.5 bg-rose-400"})," Validation/Test Error (E_out)"]}),e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-400 border border-slate-900"})," Current Operating Point (N=",p,")"]})]}),e.jsx("span",{className:"text-slate-500 font-mono text-[11px]",children:"Horizontal: N_train | Vertical: Error (MSE)"})]}),e.jsx("div",{className:"relative bg-slate-950 rounded-xl border border-slate-800 p-2 overflow-hidden flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 240",className:"w-full h-auto max-h-[260px]",id:W,children:[e.jsx("line",{x1:"40",y1:"200",x2:"570",y2:"200",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("line",{x1:"40",y1:"20",x2:"40",y2:"200",stroke:"#334155",strokeWidth:"1.5"}),(()=>{const t=k=>40+(k-15)/485*530,r=k=>200-Math.min(180,k/6.5*180),d=G.reduce((k,E,L)=>`${k} ${L===0?"M":"L"} ${t(E.n)} ${r(E.inErr)}`,""),h=G.reduce((k,E,L)=>`${k} ${L===0?"M":"L"} ${t(E.n)} ${r(E.outErr)}`,""),u=t(p),j=r(Z),D=r(J);return e.jsxs(e.Fragment,{children:[e.jsx("path",{d:`${d} L ${t(500)} ${r(G[G.length-1].outErr)} ${h.replace("M","L")} Z`,fill:"rgba(244, 63, 94, 0.08)"}),e.jsx("path",{d,fill:"none",stroke:"#22d3ee",strokeWidth:"2.5"}),e.jsx("path",{d:h,fill:"none",stroke:"#f43f5e",strokeWidth:"2.5"}),e.jsx("line",{x1:u,y1:"20",x2:u,y2:"200",stroke:"#fbbf24",strokeWidth:"1.5",strokeDasharray:"3 3"}),e.jsx("circle",{cx:u,cy:j,r:"4.5",fill:"#22d3ee",stroke:"#0f172a",strokeWidth:"1.5"}),e.jsx("circle",{cx:u,cy:D,r:"4.5",fill:"#f43f5e",stroke:"#0f172a",strokeWidth:"1.5"})]})})()]})})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Training Error E_in(N)"}),e.jsx("div",{className:"text-2xl font-black text-cyan-400 font-mono",children:Z.toFixed(3)}),e.jsx("span",{className:"text-[11px] text-slate-400",children:"Sample average loss on current D_train"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Validation Error E_out(N)"}),e.jsx("div",{className:"text-2xl font-black text-rose-400 font-mono",children:J.toFixed(3)}),e.jsx("span",{className:"text-[11px] text-slate-400",children:"Expected error on unseen validation holdout"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Generalization Gap |E_out - E_in|"}),e.jsx("div",{className:"text-2xl font-black text-amber-400 font-mono",children:fe.toFixed(3)}),e.jsx("span",{className:"text-[11px] text-slate-400",children:fe>1.5?"Excessive gap (High Variance)":"Tight gap (Model is well-bounded)"})]})]}),e.jsxs("div",{className:"p-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-xs sm:text-sm text-indigo-200",children:[e.jsx("span",{className:"font-bold text-white block mb-1",children:"💡 Instructor Recommendation & Mathematical Guidance:"}),e.jsx("p",{className:"leading-relaxed",children:oe})]})]}),m==="noise_sieve"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Mode 3: Contamination, Label Noise & Cost-Sensitive Loss Sieve"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Evaluate how training set corruption (human mislabeling) and severe class imbalance affect empirical gradient updates under MSE vs Huber vs Cost-Sensitive losses."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Parameter Stability:"}),e.jsxs("span",{className:s("px-2.5 py-1 rounded text-xs font-bold font-mono",K>80?"bg-emerald-500/20 text-emerald-300":K>60?"bg-amber-500/20 text-amber-300":"bg-rose-500/20 text-rose-300"),children:[K,"%"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Injected Label Noise:"}),e.jsxs("span",{className:"text-rose-400 font-mono",children:[S,"% corrupted"]})]}),e.jsx("input",{type:"range",min:"0",max:"40",step:"5",value:S,onChange:t=>$(parseInt(t.target.value)),className:"w-full accent-rose-500 cursor-pointer"}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Mislabeled instances in D_train"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("label",{className:"text-xs font-semibold text-slate-300",children:"Class Distribution (Majority:Minority)"}),e.jsx("div",{className:"grid grid-cols-4 gap-1.5",children:["50:50","80:20","90:10","95:5"].map(t=>e.jsx("button",{onClick:()=>se(t),className:s("py-1 text-xs font-bold rounded border transition-colors",z===t?"bg-amber-600 border-amber-400 text-white":"bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"),children:t},t))}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Imbalance prevalence in training corpus"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("label",{className:"text-xs font-semibold text-slate-300",children:"Empirical Loss Objective"}),e.jsx("div",{className:"flex flex-col gap-1",children:[{id:"mse",label:"Standard MSE (L2 Loss)"},{id:"huber",label:"Robust Huber Loss (Delta=1.35)"},{id:"cost_sensitive",label:"Cost-Sensitive Weighted ERM"}].map(t=>e.jsx("button",{onClick:()=>n(t.id),className:s("text-left px-2.5 py-1 text-xs font-semibold rounded border transition-colors",A===t.id?"bg-indigo-600 border-indigo-400 text-white":"bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700"),children:t.label},t.id))})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-300 block",children:"Representative Batch of 20 Training Instances in D_train:"}),e.jsx("div",{className:"grid grid-cols-4 sm:grid-cols-10 gap-2",children:le.map(t=>e.jsxs("div",{className:s("p-2 rounded-lg border text-center text-[10px] font-mono transition-transform hover:scale-105",t.corrupted?"bg-rose-500/20 border-rose-500 text-rose-300 shadow-md shadow-rose-500/20":t.cls.startsWith("Minority")?"bg-amber-500/20 border-amber-500 text-amber-300":"bg-slate-950 border-slate-700 text-slate-300"),children:[e.jsxs("div",{className:"font-bold",children:["#",t.id]}),e.jsx("div",{className:"text-[9px] truncate",children:t.corrupted?"CORRUPT":t.cls.startsWith("Minority")?"MINORITY":"NORMAL"})]},t.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Apparent Training Accuracy (On D_train)"}),e.jsxs("div",{className:"text-2xl font-black text-cyan-400 font-mono",children:[be,"%"]}),e.jsx("span",{className:"text-[11px] text-slate-400",children:"Flattering illusion created by fitting corrupt/majority data"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Genuine Generalization Accuracy (On D_test)"}),e.jsxs("div",{className:s("text-2xl font-black font-mono",parseFloat(ye)<75?"text-rose-400":"text-emerald-400"),children:[ye,"%"]}),e.jsx("span",{className:"text-[11px] text-slate-400",children:"Actual performance on clean, unseen real-world records"})]})]}),e.jsxs("div",{className:"p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 text-xs sm:text-sm text-amber-200",children:[e.jsx("span",{className:"font-bold text-white block mb-1",children:"⚡ Engineering Insight:"}),e.jsx("p",{className:"leading-relaxed",children:ve})]})]})]}),e.jsxs("section",{id:"math",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"3."})," Formal Mathematical Formulations"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Statistical learning foundations, VC generalization bounds, and regularized objective functions."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"1."})," Regularized Empirical Risk Minimization"]}),e.jsx("p",{className:"text-xs text-slate-300",children:"The parameter vector theta is chosen to minimize empirical loss plus a structural complexity penalty:"}),e.jsx("div",{className:"bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-cyan-300 text-xs sm:text-sm overflow-x-auto text-center",children:"θ̂ = argmin_θ [ (1 / N) ∑_{i=1}^N L(f(x_i; θ), y_i) + λ Ω(θ) ]"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Where ",e.jsx("code",{className:"text-slate-300 font-mono",children:"L(., .)"})," is the pointwise loss (e.g. squared error or cross-entropy) and ",e.jsx("code",{className:"text-slate-300 font-mono",children:"Ω(θ)"})," is the L2/L1 penalty bounding hypothesis capacity."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-cyan-400",children:"2."})," Vapnik-Chervonenkis (VC) Generalization Bound"]}),e.jsx("p",{className:"text-xs text-slate-300",children:"With probability at least 1 - δ over the random draw of D_train:"}),e.jsx("div",{className:"bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-cyan-300 text-xs sm:text-sm overflow-x-auto text-center",children:"R_true(h) ≤ R_emp(h) + √[ (8 / N) ( d_VC ln(2eN / d_VC) + ln(4 / δ) ) ]"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Demonstrates that as training sample size ",e.jsx("code",{className:"text-slate-300 font-mono",children:"N"})," grows large relative to VC dimension ",e.jsx("code",{className:"text-slate-300 font-mono",children:"d_VC"}),", empirical risk asymptotically converges to true generalization risk."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-400",children:"3."})," Central Limit Standard Error of Training Estimates"]}),e.jsx("p",{className:"text-xs text-slate-300",children:"The variance of estimated parameters scales inversely with the size of D_train:"}),e.jsx("div",{className:"bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-amber-300 text-xs sm:text-sm overflow-x-auto text-center",children:"SE(θ̂) = σ / √N_train  ⟹  Var(θ̂) ∝ 1 / N_train"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Doubling parameter estimation precision requires quadrupling the training dataset size ",e.jsx("code",{className:"text-slate-300 font-mono",children:"N_train"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-400",children:"4."})," Robust Huber Loss for Label Noise Resistance"]}),e.jsx("p",{className:"text-xs text-slate-300",children:"Transitions smoothly from quadratic L2 loss to linear L1 loss when error residual exceeds delta:"}),e.jsx("div",{className:"bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-emerald-300 text-xs sm:text-sm overflow-x-auto text-center",children:"L_δ(e) = (1/2) e² if |e| ≤ δ,  else δ (|e| - (1/2) δ)"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Prevents noisy training instances from generating explosive quadratic gradients that hijack the parameter vector."})]})]})]}),e.jsxs("section",{id:"cases",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"4."})," Real-World Regional Industrial Case Studies (West Bengal)"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Authentic training dataset curation, partitioning, and sanitization across Bengal enterprises."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-indigo-500/40 transition-colors shadow-lg",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase",children:"Power Distribution"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"35,040 SCADA Intervals"})]}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"WBSEDCL Smart Grid Peak Load Forecasting"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Engineers training load forecasting models across Bidhannagar & Barasat 33kV substations strictly prohibited random shuffle splits. Shuffling would allow future weather telemetries to leak into historical training data. Instead, a chronological forward split was enforced, and seasonal Durga Puja carnival lighting surges were marked with holiday contextual flags rather than purged as noise."}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-indigo-300",children:[e.jsx("strong",{children:"Key Protocol:"})," Chronological training split + pre-monsoon baseline normalization."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-cyan-500/40 transition-colors shadow-lg",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase",children:"Transit Mobility"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"1,250,000 Smartcard Taps"})]}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"KMRC Automatic Fare Collection (AFC) Turnstiles"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Modeling passenger flow across Howrah Maidan, Esplanade, and Salt Lake Sector V required Group-Aware Splitting by passenger smartcard ID. Assigning morning peak taps from commuter Mamata to D_train while her evening return tap landed in D_test caused 99% artificial test accuracy that failed on new commuters. Group-aware isolation preserved genuine generalizability."}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-cyan-300",children:[e.jsx("strong",{children:"Key Protocol:"})," GroupKFold by commuter ID to prevent identity leakage across gates."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-amber-500/40 transition-colors shadow-lg",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase",children:"Financial Inclusion"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"4,800 Borrower Records"})]}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Nadia District Women SHG Credit Default Scoring"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"With 97.4% on-time repayment and only 2.6% default rate across rural self-help groups, unweighted ERM converged to predicting zero defaults for all borrowers. Implementing Cost-Sensitive ERM with a 15x penalty multiplier on default misclassifications forced the optimizer to allocate parameter capacity to high-risk repayment indicators, safeguarding revolving funds."}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-amber-300",children:[e.jsx("strong",{children:"Key Protocol:"})," Cost-Sensitive class weighting inside D_train without oversampling test sets."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-emerald-500/40 transition-colors shadow-lg",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase",children:"Agro-Tech"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"1,240 Harvest Batches"})]}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Dooars & Darjeeling Tea Quality Auction Scoring"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"NIR spectroscopy grading suffered from subjective human master-taster variance, injecting approximately 12% label noise into training targets. Replacing ordinary least squares with Huber Loss (delta = 1.2) bounded the gradient pull of erratic sensory scores, allowing spectral absorption peak coefficients to generalize cleanly across seasonal flushes."}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-emerald-300",children:[e.jsx("strong",{children:"Key Protocol:"})," Robust Huber objective to inoculate regression weights against label noise."]})]})]})]}),e.jsxs("section",{id:"quiz",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"5."})," Diagnostic Assessment Quiz (Scenario-Based)"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Test your mastery of training set hygiene, learning curves, and leakage prevention with five multi-stage industrial engineering challenges."})]}),e.jsx("div",{className:"space-y-6",children:de.map(t=>{const r=x[t.id],d=C[t.id];return e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:t.title}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs sm:text-sm text-slate-300 italic",children:['"',t.scenario,'"']}),e.jsx("h3",{className:"text-sm sm:text-base font-bold text-white pt-2",children:t.question})]}),e.jsx("div",{className:"space-y-2",children:t.options.map((h,u)=>{const j=r===u;return e.jsxs("button",{onClick:()=>_e(t.id,u),className:s("w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all duration-200 flex items-start gap-3",j?"bg-indigo-600/20 border-indigo-500 text-white shadow-md shadow-indigo-500/10":"bg-slate-950/70 border-slate-800 text-slate-300 hover:bg-slate-800/60 hover:text-white"),children:[e.jsx("span",{className:s("w-5 h-5 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 mt-0.5",j?"border-indigo-400 bg-indigo-500 text-white":"border-slate-600 text-slate-400"),children:String.fromCharCode(65+u)}),e.jsx("span",{children:h.label})]},u)})}),e.jsxs("div",{className:"pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsx("button",{onClick:()=>Ne(t.id),className:"px-4 py-1.5 rounded-lg text-xs font-bold bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors",children:d?"Hide Explanation":"Check Answer & Rationale"}),r!==void 0&&d&&e.jsx("span",{className:s("text-xs font-bold",t.options[r]?.isCorrect?"text-emerald-400":"text-rose-400"),children:t.options[r]?.isCorrect?"Correct! 🎯 Outstanding understanding.":"Incorrect. Review the statistical proof below."})]}),d&&e.jsxs("div",{className:"p-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-xs sm:text-sm text-slate-300 space-y-1",children:[e.jsx("span",{className:"font-bold text-white block",children:"Detailed Rationale:"}),e.jsx("p",{className:"leading-relaxed",children:t.explanation})]})]},t.id)})})]}),e.jsxs("section",{id:"pitfalls",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-rose-400",children:"6."})," Production Pitfalls & Industrial Best Practices"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Crucial anti-patterns to avoid when constructing and operating on training datasets."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-rose-500/30 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-base",children:[e.jsx("span",{children:"⚠️"})," Pitfall 1: Preprocessing Before Train-Test Partition"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"The Mistake:"})," Executing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"StandardScaler().fit_transform(X)"})," or categorical encoding on the full dataset before splitting."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{children:"The Remedy:"})," Embed all scalers and encoders inside a Scikit-Learn ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Pipeline"}),". Ensure ",e.jsx("code",{className:"text-emerald-300 font-mono",children:".fit()"})," is invoked strictly on D_train, and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:".transform()"})," on test holdouts."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-rose-500/30 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-base",children:[e.jsx("span",{children:"⚠️"})," Pitfall 2: High Dimensionality Under-Sampling (p > N)"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"The Mistake:"})," Training a 120-feature ensemble on only 80 training samples."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{children:"The Remedy:"})," Maintain the golden rule of at least 15 to 20 samples per feature for linear models, or apply L1 Lasso regularization and PCA dimensionality reduction fit exclusively on D_train."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-rose-500/30 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-base",children:[e.jsx("span",{children:"⚠️"})," Pitfall 3: Global Resampling (SMOTE Contamination)"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"The Mistake:"})," Applying SMOTE to balance minority samples across the full dataset prior to train-test splitting."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{children:"The Remedy:"})," Use ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"imblearn.pipeline.Pipeline"})," so synthetic instances are generated solely within training folds. Never alter the test set's natural distribution."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-rose-500/30 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-base",children:[e.jsx("span",{children:"⚠️"})," Pitfall 4: Covariate Shift Blindness"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"The Mistake:"})," Training a credit scoring model on urban Salt Lake professionals and deploying to rural Sundarbans without importance weighting."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{children:"The Remedy:"})," Monitor Population Stability Index (PSI > 0.2 signals severe shift) and apply importance weighting ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"w(x) = P_test(x) / P_train(x)"}),"."]})]})]})]}),e.jsxs("section",{id:"faq",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"7."})," Academic Viva Voce Questions & Teacher Guidance"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Official MAKAUT university examination questions answered by Senior Instructor Sukanta Hui."})]}),e.jsx(ge,{}),e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6",children:e.jsx(ue,{questions:Ve})})]}),e.jsxs("section",{id:"lab",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"8."})," Pure Python Laboratory Engine & Comprehensive Lecture Notes"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Zero-dependency academic simulation script and printable full-length lecture transcript."})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsxs("h3",{className:"text-base font-bold text-white mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🐍"})," Python Simulation Laboratory (",e.jsx("code",{className:"text-cyan-300 font-mono text-sm",children:"training_dataset_lab.py"}),")"]}),e.jsx(me,{code:Oe,filename:"training_dataset_lab.py",moduleName:"Topic 6: Training Dataset Laboratory Simulator"})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsxs("h3",{className:"text-base font-bold text-white mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📄"})," Academic Lecture Reference Transcript (",e.jsx("code",{className:"text-indigo-300 font-mono text-sm",children:"topic6_note.txt"}),")"]}),e.jsx(he,{content:Pe,filename:"topic6_note.txt",title:"Topic 6: Training Dataset Academic Study Notes"})]})]})]})]})},it=Object.freeze(Object.defineProperty({__proto__:null,default:Fe},Symbol.toStringTag,{value:"Module"})),Xe=`"""
=============================================================================
TOPIC 7: TESTING DATASET LABORATORY SIMULATOR
Module: Feature Selection and Training & Testing Data
Course: Introduction to Machine Learning (BCAC701B) - MAKAUT & Premier Engineering Syllabi
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal, India
=============================================================================

PURE PYTHON IMPLEMENTATION - ZERO EXTERNAL DEPENDENCIES (NO NUMPY / SCIKIT-LEARN)
This production laboratory engine simulates:
1. Unbiased Generalization Risk Estimation & Wald 95% Confidence Intervals.
2. The Test Set Peeking Paradox: Demonstrating how testing M candidate models on a 
   fixed test set inflates apparent maximum accuracy (Multiple Testing Fallacy).
3. Two-Model Statistical Significance Z-Test: Calculating whether an observed test 
   accuracy delta between Model A and Model B is statistically significant.
4. Out-of-Distribution (OOD) Operational Stress-Testing: Measuring test metric 
   degradation under controlled covariate shift (P_test(X) != P_train(X)).
5. Regional Industrial Case Benchmarks across West Bengal (CESC, CCU Airport, Bandhan Bank).
=============================================================================
"""

import math
import random
from typing import List, Tuple, Dict, Any


class StatisticalHypothesisEngine:
    """Pure Python statistical test and confidence interval computations."""

    @staticmethod
    def normal_cdf(z: float) -> float:
        """Approximates standard normal cumulative distribution function (Abramowitz & Stegun)."""
        return 0.5 * (1.0 + math.erf(z / math.sqrt(2.0)))

    @staticmethod
    def wald_confidence_interval(p_hat: float, n: int, confidence: float = 0.95) -> Tuple[float, float, float]:
        """
        Computes the Wald confidence interval for binomial test accuracy:
        CI = p_hat +/- z * sqrt(p_hat * (1 - p_hat) / n)
        """
        # Critical z-values: 90% -> 1.645, 95% -> 1.960, 99% -> 2.576
        z_map = {0.90: 1.645, 0.95: 1.960, 0.99: 2.576}
        z = z_map.get(confidence, 1.960)

        std_err = math.sqrt(max(1e-9, p_hat * (1.0 - p_hat) / n))
        margin_of_error = z * std_err
        lower = max(0.0, p_hat - margin_of_error)
        upper = min(1.0, p_hat + margin_of_error)
        return lower, upper, margin_of_error

    @staticmethod
    def two_proportion_z_test(p1: float, n1: int, p2: float, n2: int) -> Tuple[float, float, bool]:
        """
        Two-sample z-test for comparing test accuracies of two competing models:
        H0: p1 == p2 vs H1: p1 != p2
        """
        x1 = round(p1 * n1)
        x2 = round(p2 * n2)
        p_pooled = (x1 + x2) / (n1 + n2)
        se_pooled = math.sqrt(max(1e-9, p_pooled * (1.0 - p_pooled) * (1.0 / n1 + 1.0 / n2)))
        z_stat = (p1 - p2) / se_pooled
        # Two-tailed p-value
        p_value = 2.0 * (1.0 - StatisticalHypothesisEngine.normal_cdf(abs(z_stat)))
        is_significant = p_value < 0.05
        return z_stat, p_value, is_significant


class TestSetSimulator:
    """Simulates test set behavior, peeking hazards, and covariate shifts."""

    @staticmethod
    def simulate_test_peeking_fallacy(n_test: int = 100, n_candidate_models: int = 50, seed: int = 42) -> Dict[str, Any]:
        """
        Simulates M completely random models (each having TRUE accuracy = 50.0%).
        Demonstrates how evaluating all M models on the SAME fixed test set causes 
        the maximum observed test accuracy to falsely appear superior due to selection bias.
        """
        rng = random.Random(seed)
        # Ground truth test labels: 50% ones, 50% zeros
        true_labels = [rng.choice([0, 1]) for _ in range(n_test)]

        model_accuracies = []
        for _ in range(n_candidate_models):
            # Model makes random 50/50 guesses
            preds = [rng.choice([0, 1]) for _ in range(n_test)]
            correct = sum(1 for p, y in zip(preds, true_labels) if p == y)
            acc = correct / n_test
            model_accuracies.append(acc)

        max_observed_acc = max(model_accuracies)
        min_observed_acc = min(model_accuracies)
        avg_acc = sum(model_accuracies) / len(model_accuracies)

        # Theoretical expected maximum for M normal random variables
        # Approx: mu + sigma * sqrt(2 * ln(M))
        sigma_null = math.sqrt(0.25 / n_test)
        theoretical_max_approx = 0.50 + sigma_null * math.sqrt(2.0 * math.log(max(2, n_candidate_models)))

        return {
            "n_test": n_test,
            "n_models_evaluated": n_candidate_models,
            "true_null_accuracy": 0.50,
            "average_test_accuracy": round(avg_acc, 4),
            "max_apparent_test_accuracy": round(max_observed_acc, 4),
            "min_apparent_test_accuracy": round(min_observed_acc, 4),
            "theoretical_max_approx": round(theoretical_max_approx, 4),
            "spurious_optimism_delta": round(max_observed_acc - 0.50, 4)
        }

    @staticmethod
    def simulate_covariate_shift(n_samples: int = 500, shift_magnitude: float = 1.8, seed: int = 123) -> Dict[str, Any]:
        """
        Simulates model evaluated on clean in-distribution data vs out-of-distribution (OOD)
        shifted data where tail non-linearities and label boundary shifts degrade performance.
        """
        rng = random.Random(seed)
        # Model's linear decision weights: w1*x1 + w2*x2 + b
        w1, w2 = 1.5, -1.2
        b = 0.1

        # Clean In-Distribution Test Set (P_test == P_train)
        in_dist_correct = 0
        for _ in range(n_samples):
            x1 = rng.gauss(0.0, 1.0)
            x2 = rng.gauss(0.0, 1.0)
            # In-distribution true signal has mild noise
            latent = w1 * x1 + w2 * x2 + b + rng.gauss(0.0, 0.4)
            true_y = 1 if latent >= 0.0 else 0
            pred_y = 1 if (w1 * x1 + w2 * x2 + b) >= 0.0 else 0
            if pred_y == true_y:
                in_dist_correct += 1
        in_dist_acc = in_dist_correct / n_samples

        # Shifted OOD Test Set: Mean shift + higher-order non-linear warp in tails
        ood_correct = 0
        for _ in range(n_samples):
            x1 = rng.gauss(shift_magnitude, 1.4)
            x2 = rng.gauss(-shift_magnitude * 0.8, 1.4)
            # Severe tail non-linearity that linear model never observed during training
            latent_ood = w1 * x1 + w2 * x2 + b - 0.45 * (x1 ** 2) + rng.gauss(0.0, 0.6)
            true_y = 1 if latent_ood >= 0.0 else 0
            pred_y = 1 if (w1 * x1 + w2 * x2 + b) >= 0.0 else 0
            if pred_y == true_y:
                ood_correct += 1
        ood_acc = ood_correct / n_samples

        return {
            "shift_magnitude": shift_magnitude,
            "in_distribution_test_acc": round(in_dist_acc, 4),
            "ood_test_acc": round(ood_acc, 4),
            "performance_drop_pct": round((in_dist_acc - ood_acc) * 100, 2)
        }


def run_test_sample_size_precision_sweep() -> List[Dict[str, Any]]:
    """
    Computes Wald 95% Confidence Intervals across varying test set sizes N_test
    for a fixed observed test accuracy of 88.0%.
    """
    p_hat = 0.88
    sample_sizes = [30, 50, 100, 250, 500, 1000, 2500]
    results = []

    for n in sample_sizes:
        low, high, me = StatisticalHypothesisEngine.wald_confidence_interval(p_hat, n, confidence=0.95)
        results.append({
            "n_test": n,
            "observed_acc_pct": round(p_hat * 100, 1),
            "margin_of_error_pct": round(me * 100, 2),
            "ci_95_lower_pct": round(low * 100, 2),
            "ci_95_upper_pct": round(high * 100, 2),
            "interval_width_pct": round((high - low) * 100, 2)
        })

    return results


def run_model_comparison_significance_lab() -> List[Dict[str, Any]]:
    """
    Evaluates whether Model A (88.0%) is statistically significantly superior 
    to Model B (85.0%) across different test set sample sizes.
    """
    pA = 0.88
    pB = 0.85
    test_sizes = [50, 150, 300, 600, 1200, 2500]
    results = []

    for n in test_sizes:
        z, p_val, sig = StatisticalHypothesisEngine.two_proportion_z_test(pA, n, pB, n)
        results.append({
            "n_test": n,
            "model_A_acc": f"{pA*100:.1f}%",
            "model_B_acc": f"{pB*100:.1f}%",
            "delta": f"{(pA - pB)*100:.1f}%",
            "z_statistic": round(z, 3),
            "p_value": round(p_val, 4),
            "statistically_significant": "YES (p < 0.05) ✔" if sig else "NO (Indistinguishable) ❌"
        })

    return results


def run_west_bengal_industrial_benchmarks():
    """Prints four authentic West Bengal testing dataset case studies."""
    print("\\n" + "=" * 80)
    print("WEST BENGAL INDUSTRIAL TESTING DATASET CASE STUDIES")
    print("=" * 80)

    cases = [
        {
            "enterprise": "Calcutta Electric Supply Corporation (CESC Ltd.)",
            "system": "Smart Meter Automated Anomaly & Power Theft Sentry",
            "holdout_vault": "50,000 smart meters across Central & North Kolkata",
            "governance_rule": "Strict Blind Test Vault: The test dataset is managed by an independent audit committee. Data scientists submit compiled inference containers; test labels are never shared."
        },
        {
            "enterprise": "Netaji Subhash Chandra Bose International Airport (CCU)",
            "system": "Dual-Energy X-Ray Carry-On Baggage Contraband Detection",
            "holdout_vault": "12,000 passenger baggage scans with synthetic threat insertions",
            "governance_rule": "One-Shot Evaluation Protocol: Vendor algorithms are evaluated exactly once on the holdout benchmark. Repeated re-testing is prohibited to prevent inverse-engineering of the test scans."
        },
        {
            "enterprise": "Bandhan Bank Micro-Banking Division (Headquarters: Salt Lake)",
            "system": "Out-of-Time (OOT) Credit Risk Assessment for MSME Loans",
            "holdout_vault": "25,000 loan disbursement cycles from Q4 (October - December)",
            "governance_rule": "Temporal Out-of-Time Holdout: Models trained on Q1-Q3 data are tested strictly on subsequent Q4 economic cycles to verify macroeconomic shift resilience."
        },
        {
            "enterprise": "Swiggy / Zomato Kolkata Regional Hub",
            "system": "Durga Puja Night Delivery Time (SLA) Prediction Engine",
            "holdout_vault": "45,000 delivery dispatches during Saptami through Dashami nights",
            "governance_rule": "Extreme Operational Stress Test: Dedicated holdout partition during maximum pandal pedestrian road closures to measure catastrophic boundary latency."
        }
    ]

    for i, c in enumerate(cases, 1):
        print(f"\\n[Case {i}] {c['enterprise']}")
        print(f"  • Production System:  {c['system']}")
        print(f"  • Test Holdout Vault: {c['holdout_vault']}")
        print(f"  • Governance Rule:    {c['governance_rule']}")


def main():
    print("=" * 80)
    print("CODER & ACCOTAX - ADVANCED MACHINE LEARNING LAB (TOPIC 7)")
    print("TESTING DATASET: UNBIASED GENERALIZATION, PEEKING HAZARDS & POWER")
    print("Course: BCAC701B | Instructor: Sukanta Hui | Barrackpore, West Bengal")
    print("=" * 80)

    # 1. Sample Size & Wald Confidence Interval Sweep
    print("\\n[PART 1] WALD 95% CONFIDENCE INTERVALS VS TEST SET SAMPLE SIZE (N_test)")
    print("-" * 80)
    print(f"{'N_Test':<8} | {'Obs Acc':<10} | {'Margin of Error':<16} | {'95% CI Range':<22} | {'Width':<10}")
    print("-" * 80)
    sweep = run_test_sample_size_precision_sweep()
    for row in sweep:
        ci_str = f"[{row['ci_95_lower_pct']}%, {row['ci_95_upper_pct']}%]"
        print(f"{row['n_test']:<8} | {row['observed_acc_pct']}%{'':<4} | ±{row['margin_of_error_pct']}%{'':<9} | {ci_str:<22} | {row['interval_width_pct']}%")

    # 2. Model Comparison Statistical Significance
    print("\\n[PART 2] TWO-MODEL SIGNIFICANCE Z-TEST: MODEL A (88%) VS MODEL B (85%)")
    print("-" * 80)
    print(f"{'N_Test':<8} | {'Model A':<10} | {'Model B':<10} | {'Delta':<8} | {'z-stat':<8} | {'p-value':<10} | {'Significant?'}")
    print("-" * 80)
    sig_results = run_model_comparison_significance_lab()
    for row in sig_results:
        print(f"{row['n_test']:<8} | {row['model_A_acc']:<10} | {row['model_B_acc']:<10} | {row['delta']:<8} | {row['z_statistic']:<8} | {row['p_value']:<10} | {row['statistically_significant']}")

    # 3. Test Set Peeking Paradox Simulation
    print("\\n[PART 3] THE TEST SET PEEKING PARADOX (EVALUATING M DUMMY MODELS ON FIXED TEST SET)")
    print("-" * 80)
    peeking = TestSetSimulator.simulate_test_peeking_fallacy(n_test=100, n_candidate_models=50)
    print(f"Fixed Test Set Size (N_test):              {peeking['n_test']}")
    print(f"Number of Random Candidate Models (M):    {peeking['n_models_evaluated']}")
    print(f"True Underlying Model Accuracy (Null H0): {peeking['true_null_accuracy']*100:.1f}%")
    print(f"Average Observed Test Accuracy:           {peeking['average_test_accuracy']*100:.2f}%")
    print(f"MAXIMUM Observed Test Accuracy:           {peeking['max_apparent_test_accuracy']*100:.2f}% (Spurious Best Performer)")
    print(f"Spurious Optimism Delta:                  +{peeking['spurious_optimism_delta']*100:.2f}% (Inflation from Peeking)")

    # 4. Out-of-Distribution Shift Stress-Test
    print("\\n[PART 4] OUT-OF-DISTRIBUTION (OOD) OPERATIONAL STRESS-TEST")
    print("-" * 80)
    ood = TestSetSimulator.simulate_covariate_shift(n_samples=500, shift_magnitude=1.8)
    print(f"In-Distribution Test Accuracy:            {ood['in_distribution_test_acc']*100:.2f}%")
    print(f"Out-of-Distribution Shifted Test Acc:     {ood['ood_test_acc']*100:.2f}%")
    print(f"Performance Collapse Delta:               -{ood['performance_drop_pct']}% under severe covariate shift")

    # 5. Regional Industrial Case Studies
    run_west_bengal_industrial_benchmarks()

    print("\\n" + "=" * 80)
    print("LABORATORY SIMULATION COMPLETED SUCCESSFULLY (EXIT CODE 0)")
    print("=" * 80)


if __name__ == "__main__":
    main()
`,qe=`================================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES & COMPREHENSIVE LECTURE REFERENCE
Course: Introduction to Machine Learning (Subject Code: BCAC701B)
Module: Feature Selection and Training & Testing Data
Topic 7: Testing Dataset (Unbiased Generalization, Statistical Power & Governance Vault)
Author: Sukanta Hui | Senior Faculty, Coder & AccoTax | Barrackpore, West Bengal, India
Target Audience: BCA / MCA / B.Tech Computer Science & Data Science Students
================================================================================

1. EXECUTIVE ACADEMIC OVERVIEW & SYLLABUS MAPPING
--------------------------------------------------------------------------------
Under the MAKAUT BCAC701B syllabus, the "Testing Dataset" serves as the final, 
sacrosanct benchmark in the machine learning lifecycle. While the training dataset 
estimates model parameters and the validation dataset guides model selection and 
hyperparameter tuning, the testing dataset has exactly ONE fundamental purpose:
to provide an unbiased point estimate and confidence interval of real-world 
generalization performance.

Core Academic Thesis:
A model evaluated on data it has directly or indirectly seen is a scientifically 
compromised artifact. The testing dataset D_test must be treated as a cryptographic 
vault: kept unpolluted by feature engineering, scaling statistics, hyperparameter 
iterations, or early stopping checks. Compromising the testing dataset invalidates 
the Central Limit Theorem guarantees underpinning statistical error bounds.

Key Curriculum Learning Objectives:
1. Formulate the mathematical proof that empirical test error is an unbiased 
   estimator of true generalization risk: E[R_hat_test] = R_true.
2. Calculate Wald and Wilson Score Confidence Intervals for binomial test accuracy: 
   CI = p_hat +/- z * sqrt(p_hat * (1 - p_hat) / N_test).
3. Demonstrate why test set sample size N_test dictates statistical power and 
   the ability to discern whether Model A genuinely outperforms Model B.
4. Expose the "Test Peeking Paradox" (Multiple Hypothesis Testing Fallacy): prove 
   how repeated evaluations on D_test mathematically inflate apparent performance.
5. Implement governance protocols: Blind holdout vaults, Out-of-Time (OOT) partitions, 
   and Out-of-Distribution (OOD) stress-testing across West Bengal enterprise systems.


--------------------------------------------------------------------------------
2. MATHEMATICAL FOUNDATIONS: UNBIASED GENERALIZATION RISK ESTIMATION
--------------------------------------------------------------------------------
Let the instance space be X and label space be Y. Let P(X, Y) be the true, unknown 
data-generating distribution. Let h*: X -> Y denote the final, frozen hypothesis 
selected after training and validation.

Definition: The Testing Dataset D_test consists of N_test ordered pairs:
    D_test = { (x_1, y_1), (x_2, y_2), ..., (x_{N_test}, y_{N_test}) } ~ i.i.d. P(X, Y)

Constraint: D_test intersect D_train = empty set, and D_test intersect D_val = empty set.

A. Unbiased Risk Estimation Proof:
The true risk (expected loss) of hypothesis h* is:
    R_true(h*) = E_{(x,y) ~ P}[ L(h*(x), y) ]

The empirical test risk over D_test is:
    R_hat_test(h*) = (1 / N_test) * sum_{k=1}^{N_test} L(h*(x_k), y_k)

Taking the mathematical expectation over all possible random draws of D_test:
    E_{D_test}[ R_hat_test(h*) ] = E_{D_test}[ (1 / N_test) * sum_{k=1}^{N_test} L(h*(x_k), y_k) ]
                                 = (1 / N_test) * sum_{k=1}^{N_test} E_{(x_k, y_k) ~ P}[ L(h*(x_k), y_k) ]
                                 = (1 / N_test) * N_test * R_true(h*)
                                 = R_true(h*)

Therefore, R_hat_test(h*) is an UNBIASED ESTIMATOR of true generalization risk.
CRITICAL CONDITION: This equality holds IF AND ONLY IF h* was chosen completely 
independent of D_test. The moment h* is chosen or modified because of its performance 
on D_test, h* becomes dependent on D_test, and the expectation becomes strictly biased:
    E[ R_hat_test(h*) ] < R_true(h*)  [Optimism of Peeking]

B. Variance of the Test Estimator:
By the Central Limit Theorem (CLT), as N_test >= 30, the distribution of R_hat_test 
approaches a normal distribution centered at R_true with variance:
    Var( R_hat_test ) = sigma_L^2 / N_test

Where sigma_L^2 is the variance of the pointwise loss function over the population.


--------------------------------------------------------------------------------
3. BINOMIAL TEST ACCURACY & CONFIDENCE INTERVAL MECHANICS
--------------------------------------------------------------------------------
For a classification model, each test sample prediction is a Bernoulli trial:
success (correct, y_hat = y) with probability p, or failure with probability 1 - p.

Let S = sum_{k=1}^{N_test} I(h*(x_k) == y_k) be the total number of correct test predictions.
The empirical test accuracy estimator is:
    p_hat = S / N_test

A. Standard Error of Test Accuracy:
    SE(p_hat) = sqrt( (p_hat * (1 - p_hat)) / N_test )

B. Wald 95% Confidence Interval:
For large N_test such that N_test * p_hat >= 5 and N_test * (1 - p_hat) >= 5:
    CI_95 = p_hat +/- z_{alpha/2} * SE(p_hat)
          = p_hat +/- 1.96 * sqrt( (p_hat * (1 - p_hat)) / N_test )

Margin of Error Table (Observed Test Accuracy p_hat = 88.0%):
--------------------------------------------------------------------------------
N_test   | Margin of Error (ME) | 95% Confidence Interval Band | Interval Width
--------------------------------------------------------------------------------
30       | +/- 11.63%           | [76.37%, 99.63%]              | 23.26%
50       | +/- 9.01%            | [78.99%, 97.01%]              | 18.02%
100      | +/- 6.37%            | [81.63%, 94.37%]              | 12.74%
250      | +/- 4.03%            | [83.97%, 92.03%]              | 8.06%
500      | +/- 2.85%            | [85.15%, 90.85%]              | 5.70%
1,000    | +/- 2.01%            | [85.99%, 90.01%]              | 4.02%
2,500    | +/- 1.27%            | [86.73%, 89.27%]              | 2.54%
--------------------------------------------------------------------------------

Pedagogical Insight (Sukanta Hui):
Look at N_test = 50. If your test set has only 50 students, an observed accuracy of 
88.0% merely proves that the true accuracy lies somewhere between 79% and 97%! 
Claims that "Model A is 89% and Model B is 87%" are statistically meaningless on small 
test sets.

C. Sample Size Determination Formula:
To achieve a desired margin of error E with confidence 1 - alpha:
    N_test >= ( z_{alpha/2}^2 * p * (1 - p) ) / E^2
Under maximum variance (worst case p = 0.5):
    N_test >= ( 1.96^2 * 0.25 ) / E^2 = 0.9604 / E^2
- For E = 0.05 (+/- 5%): N_test >= 385 samples.
- For E = 0.02 (+/- 2%): N_test >= 2,401 samples.
- For E = 0.01 (+/- 1%): N_test >= 9,604 samples.


--------------------------------------------------------------------------------
4. THE TEST SET PEEKING HAZARD (MULTIPLE HYPOTHESIS TESTING FALLACY)
--------------------------------------------------------------------------------
What happens when an engineer repeatedly evaluates competing model iterations 
on the exact same test dataset?

The Mathematical Mechanism of Peeking:
Suppose M completely useless, random-guessing models (true accuracy p = 50.0%) are 
evaluated on a fixed test set of N_test = 100 samples.
- Each model's score is a binomial random variable: S_m ~ Binomial(100, 0.5).
- If the engineer selects the best model:
      h_best = argmax_{m=1..M} [ p_hat_m(D_test) ]
- By Extreme Value Theory, the expected maximum of M independent Gaussian-approximated 
  null variables scales as:
      E[ max_{m=1..M} p_hat_m ] approx mu + sigma * sqrt( 2 * ln(M) )
                              = 0.50 + sqrt(0.25 / N_test) * sqrt( 2 * ln(M) )

Concrete Numerical Proof (N_test = 100, mu = 0.50, sigma = 0.05):
- For M = 1 model: Expected best accuracy = 50.0%.
- For M = 10 models: Expected best accuracy = 50.0% + 0.05 * 2.15 = 60.75%.
- For M = 50 models: Expected best accuracy = 50.0% + 0.05 * 2.80 = 64.00%.
- For M = 200 models: Expected best accuracy = 50.0% + 0.05 * 3.25 = 66.25%.

Catastrophic Implication:
Even when every single model is completely devoid of predictive intelligence, 
simply testing 50 configurations on the test set guarantees discovering a "winner" 
that scores 64% accuracy purely by stochastic luck!
The test set has been "overfitted" without a single weight update.
Remedy:
1. Strictly separate Validation data (for tuning M models) from Testing data (for ONE final audit).
2. Apply Bonferroni Correction or False Discovery Rate (FDR) control if multiple 
   post-hoc comparisons are unavoidable.


--------------------------------------------------------------------------------
5. TWO-MODEL STATISTICAL COMPARISON (Z-TEST & MCNEMAR'S TEST)
--------------------------------------------------------------------------------
When comparing Model A (accuracy p1) against Model B (accuracy p2) on D_test:

A. Two-Proportion Pooled Z-Test:
Null Hypothesis H0: p1 == p2 vs Alternative H1: p1 != p2.
    z = (p1 - p2) / sqrt( p_pool * (1 - p_pool) * (1/N_test + 1/N_test) )
where p_pool = (x1 + x2) / (2 * N_test).
Rule: Reject H0 at alpha = 0.05 if |z| > 1.960 (p-value < 0.05).

B. McNemar's Paired Contingency Test (Recommended for Correlated Predictions):
Because Model A and Model B are tested on the EXACT SAME instances, their predictions 
are paired. Construct the 2x2 contingency matrix:
- n00: Both models incorrect
- n01: Model A incorrect, Model B correct
- n10: Model A correct, Model B incorrect
- n11: Both models correct

McNemar's Test Statistic with continuity correction:
    chi^2 = ( |n01 - n10| - 1 )^2 / ( n01 + n10 ) ~ Chi^2(df = 1)
If chi^2 > 3.841, the performance difference between Model A and Model B is 
statistically significant at the 95% confidence level.


--------------------------------------------------------------------------------
6. TEST SET AUTHENTICITY: COVARIATE SHIFT & OUT-OF-DISTRIBUTION (OOD)
--------------------------------------------------------------------------------
A testing dataset that merely copies the training distribution provides false security. 
In enterprise machine learning, models fail not because of in-distribution error, but 
because the operational deployment environment experiences distribution drift.

A. In-Distribution Holdout (I.I.D. Test Set):
P_test(X, Y) == P_train(X, Y).
Tests whether the model has learned the specific manifold of the training corpus.

B. Out-of-Time (OOT) Holdout:
Samples collected chronologically after the training cutoff date:
D_train = {records from Jan to Sep}; D_test = {records from Oct to Dec}.
Tests resilience against non-stationary temporal dynamics, inflation, and seasonal shifts.

C. Out-of-Distribution (OOD) & Stress-Test Partitions:
P_test(X) != P_train(X).
Samples deliberately gathered from edge-case operating environments:
- Severe monsoon thunderstorms over North 24 Parganas.
- Sensor hardware degradation or camera lens occlusion.
- Extreme economic recession or market liquidity crunches.


--------------------------------------------------------------------------------
7. REAL-WORLD REGIONAL INDUSTRIAL CASE STUDIES (WEST BENGAL)
--------------------------------------------------------------------------------

Case Study 1: Calcutta Electric Supply Corporation (CESC Ltd.)
- Context: Smart Meter Power Theft & Meter Tampering Detection in Central Kolkata.
- Challenge: 50,000 smart meter streaming telemetry nodes.
- Test Vault Protocol:
  * CESC established a strict "Air-Gapped Blind Test Vault" managed by an independent 
    audit cell.
  * Vendor data scientists submitted containerized Docker inference pipelines.
  * The inference container was executed against the encrypted holdout vault; only 
    aggregate precision, recall, and F1 scores were returned to the engineers.
  * Result: Completely eliminated test peeking and hyperparameter leakage, ensuring 
    that the 91.4% detection accuracy reflected genuine revenue protection.

Case Study 2: Netaji Subhash Chandra Bose International Airport (CCU - Kolkata)
- Context: Dual-Energy Computed Tomography (CT) Baggage Scanner Contraband Detection.
- Challenge: 12,000 passenger baggage volumetric scans with synthetic threat insertions.
- Test Vault Protocol:
  * "One-Shot Evaluation Policy": Each competing security vendor's computer vision 
    model was allowed exactly ONE evaluation run on the certified test holdout.
  * Multiple re-submissions to "tweak confidence thresholds" were strictly prohibited 
    by Bureau of Civil Aviation Security (BCAS) regulations to prevent models from 
    memorizing baggage clutter patterns.

Case Study 3: Bandhan Bank Micro-Banking Division (Headquarters: Salt Lake, Sector V)
- Context: Out-of-Time (OOT) Credit Risk Assessment for MSME Unsecured Lending.
- Challenge: 25,000 loan disbursement files across rural Howrah and Hooghly.
- Test Vault Protocol:
  * Rather than a random shuffle split, Bandhan Bank partitioned data temporally: 
    Q1-Q3 disbursements formed D_train/D_val, while Q4 disbursements formed D_test (OOT).
  * This rigorous test architecture exposed whether models could withstand festival-season 
    cash outflow fluctuations without credit default spikes.

Case Study 4: Swiggy / Zomato Kolkata Regional Logistics Hub
- Context: Food Delivery Time SLA Prediction during Durga Puja Carnival.
- Challenge: 45,000 delivery dispatches during Saptami, Ashtami, Navami, and Dashami.
- Test Vault Protocol:
  * Constructed a dedicated "Stress-Test Holdout Partition" isolated from ordinary 
    monsoon and weekday data.
  * Evaluated how delivery prediction algorithms handled sudden pedestrian road closures 
    near major pandals (e.g., Bagbazar, Ekdalia Evergreen, Suruchi Sangha), forcing 
    the model to handle severe out-of-distribution travel latencies.


--------------------------------------------------------------------------------
8. COMMON PRODUCTION PITFALLS & INDUSTRIAL BEST PRACTICES
--------------------------------------------------------------------------------
1. Pitfall: Treating D_test as a Tuning Sandbox
   * Anti-Pattern: Evaluating 40 different neural network learning rates on D_test 
     and picking the one with the highest test score.
   * Consequence: D_test is now an overfitted validation set; true generalization 
     is unknown.
   * Best Practice: Use 3-way splits (Train / Validation / Test) or Nested Cross-Validation.

2. Pitfall: Underpowered Test Sets (N_test < 100)
   * Anti-Pattern: Reporting "Model achieved 95% accuracy!" on a test set of 20 samples.
   * Consequence: A single misclassification swings accuracy by 5.0%. The 95% confidence 
     interval spans [75.1%, 99.9%], rendering the benchmark scientifically useless.
   * Best Practice: Calculate required N_test using binomial standard error formulas 
     before final benchmarking (aim for margin of error <= 2%).

3. Pitfall: Information Bleed via Shared Preprocessing
   * Anti-Pattern: Passing test data through \`imputer.fit_transform(X_test)\` or 
     normalizing features using global statistics.
   * Consequence: Future test distribution parameters contaminate representations.
   * Best Practice: Strictly call \`.transform()\` on D_test using parameters frozen 
     from D_train.

4. Pitfall: Ignoring Subject Identity Leakage
   * Anti-Pattern: Testing medical imaging models when scans from the same patient 
     exist in both D_train and D_test.
   * Consequence: The model memorizes patient anatomy rather than disease markers.
   * Best Practice: Enforce \`GroupShuffleSplit\` or \`GroupKFold\` by patient ID.


--------------------------------------------------------------------------------
9. 10 MAKAUT VIVA VOCE QUESTIONS & AUTHORITATIVE MODEL ANSWERS
--------------------------------------------------------------------------------

Q1: What is the formal role of the Testing Dataset in machine learning?
Answer:
The testing dataset D_test is a strictly isolated, uncompromised holdout sample used 
solely to provide an unbiased estimate of the final model's real-world generalization 
error. It must never participate in model training, parameter optimization, or 
hyperparameter tuning.

Q2: Prove mathematically why the empirical test error is an unbiased estimator of true risk.
Answer:
Because D_test ~ i.i.d. P(X, Y) and is independent of hypothesis h*, the expectation 
of the sample average loss over all random draws of D_test equals:
E[R_hat_test] = (1/N_test) * sum_{k=1}^N E[L(h*(x_k), y_k)] = (N/N) * R_true = R_true.
Thus, the bias E[R_hat_test] - R_true equals exactly zero.

Q3: What is the "Test Set Peeking Paradox" (Multiple Hypothesis Testing Fallacy)?
Answer:
When an engineer evaluates M candidate models on the exact same test dataset and selects 
the top performer, the maximum observed test score is artificially inflated by stochastic 
luck. Extreme value theory shows that the maximum of M null models scales as 
mu + sigma * sqrt(2 * ln(M)), turning an unbiased metric into a spuriously optimistic one.

Q4: How do you compute the 95% Wald Confidence Interval for test classification accuracy?
Answer:
Given empirical test accuracy p_hat and sample size N_test:
CI_95 = p_hat +/- 1.96 * sqrt( (p_hat * (1 - p_hat)) / N_test ).
This interval defines the range within which the model's true population accuracy lies 
with 95% statistical confidence.

Q5: Why is a test set of 40 samples insufficient to prove that Model A (90%) is better than Model B (85%)?
Answer:
With N_test = 40 and p_hat = 0.88, the standard error is ~5.1% and the margin of error 
is +/- 10.1% (confidence interval [77.9%, 98.1%]). A two-proportion z-test yields 
z = 0.65 (p-value = 0.51), proving that the 5% difference is indistinguishable from 
random chance.

Q6: What is the difference between a Validation Dataset and a Testing Dataset?
Answer:
A validation dataset is used iteratively during model development to tune hyperparameters 
(e.g., tree depth, regularization strength) and select the best model architecture. 
The testing dataset is accessed only once after all modeling decisions are frozen to 
provide a final, honest performance report.

Q7: What is an Out-of-Time (OOT) test dataset, and when is it necessary?
Answer:
An OOT test dataset is partitioned chronologically (e.g., training on January-September 
and testing on October-December). It is necessary in non-stationary domains like financial 
credit scoring, stock trading, and power grid demand forecasting where future trends 
must be predicted without lookahead bias.

Q8: How does McNemar's Test compare two classification models evaluated on the same test set?
Answer:
Because both models are evaluated on the exact same test instances, their predictions are 
paired. McNemar's test examines the discordant pairs: n01 (Model A wrong, Model B right) 
and n10 (Model A right, Model B wrong). The test statistic is chi^2 = (|n01 - n10| - 1)^2 / (n01 + n10). 
If chi^2 > 3.841, the difference is statistically significant (df=1, p < 0.05).

Q9: What is Out-of-Distribution (OOD) test evaluation?
Answer:
OOD testing evaluates the model on holdout instances drawn from a shifted feature 
distribution (P_test(X) != P_train(X)). It stress-tests model robustness against real-world 
covariate shifts, sensor noise, weather extremes, and edge cases.

Q10: Why must test set feature scaling strictly use parameters fit on the training set?
Answer:
Computing scaler parameters (mean, standard deviation, min, max) on the test set leaks 
future distribution statistics into the test predictions. To preserve statistical validity, 
transformers must call \`.fit()\` exclusively on D_train and \`.transform()\` on D_test.

================================================================================
END OF ACADEMIC NOTES - TOPIC 7: TESTING DATASET
================================================================================
`,We=[{id:1,question:"What is the single, non-negotiable purpose of the Testing Dataset (D_test) in the machine learning lifecycle?",shortAnswer:"To provide an unbiased estimate and statistical confidence interval of the final model's real-world generalization performance on unseen data.",explanation:"The testing dataset exists strictly for final audit evaluation. It must never participate in model parameter learning, feature selection, or hyperparameter tuning. Its sole mandate is to act as an uncorrupted proxy for the operational environment.",hint:"Recall the difference between studying for an exam and the final sealed exam paper.",level:"Foundation",codeExample:`# Correct Testing Dataset Evaluation
from sklearn.metrics import accuracy_score

# Evaluated strictly ONCE after all training and validation are finalized
y_pred_test = final_model.predict(X_test)
unbiased_test_acc = accuracy_score(y_test, y_pred_test)
print('Final Generalization Accuracy:', unbiased_test_acc)`},{id:2,question:"Why is the empirical test error (R_hat_test) proven to be an unbiased estimator of true generalization risk (R_true)?",shortAnswer:"Because the expectation of the test loss over random draws of D_test equals the true population risk, provided the model hypothesis h* is strictly independent of D_test.",explanation:"Under the i.i.d. assumption, E_{D_test}[ (1/N) sum L(h*(x_k), y_k) ] = (1/N) sum E[L(h*(x), y)] = R_true(h*). Because h* was chosen without seeing D_test, the mathematical bias E[R_hat_test] - R_true is identically zero.",hint:"What mathematical property relates the sample mean of independent observations to the population mean?",level:"Foundation",codeExample:`# Unbiased Risk Expectation Verification
# E[R_hat_test] == R_true if and only if h* is independent of D_test
test_losses = [compute_loss(h_star, draw_test_batch()) for _ in range(1000)]
print('Empirical Expectation:', np.mean(test_losses)) # Converges to R_true`},{id:3,question:"What is the fundamental difference between a Validation Dataset and a Testing Dataset?",shortAnswer:"A validation dataset is used iteratively during model development to tune hyperparameters and choose algorithms; the test dataset is held in reserve for one final, unbiased audit.",explanation:"Every time a model's hyperparameters (like tree depth or regularization alpha) are selected by comparing validation scores, information from that set influences the model choice. A pristine third split—the testing dataset—is required to provide an uncompromised evaluation.",hint:"Think about which dataset helps you make modeling decisions versus which reports final results.",level:"Foundation",codeExample:`# 3-Way Split: Train, Validation, Test
from sklearn.model_selection import train_test_split

# 1. Carve out sealed test vault (20%)
X_temp, X_test, y_temp, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
# 2. Split remaining into train (60%) and validation (20%)
X_train, X_val, y_train, y_val = train_test_split(X_temp, y_temp, test_size=0.25, random_state=42)`},{id:4,question:"How does the Central Limit Theorem (CLT) characterize the distribution of empirical test error as sample size N_test increases?",shortAnswer:"The empirical test error asymptotically follows a normal distribution centered at true risk R_true with variance sigma^2 / N_test.",explanation:"Because test errors e_k = L(h*(x_k), y_k) are independent random variables, the sample average R_hat_test converges in distribution to N(R_true, sigma_L^2 / N_test) for N_test >= 30, providing the theoretical basis for constructing confidence intervals.",hint:"Recall how the sum or average of independent random variables behaves.",level:"Foundation",codeExample:`# CLT for Test Error
# R_hat_test ~ Normal(mu=R_true, std=sigma / sqrt(N_test))
standard_error = np.std(test_residuals) / np.sqrt(len(test_residuals))`},{id:5,question:"What happens if an engineer repeatedly tunes model decision thresholds directly on D_test to maximize the F1-score?",shortAnswer:"D_test is compromised and converted into a de facto validation set; the reported F1-score becomes optimistically biased and no longer reflects true generalization.",explanation:"Optimizing the classification threshold (e.g., shifting from 0.50 to 0.38) based on test set metrics fits the threshold to the random sampling quirks of D_test. Threshold calibration must be performed on validation data.",hint:"Does selecting a threshold based on a dataset constitute tuning on that dataset?",level:"Foundation",codeExample:`# INCORRECT: Tuning threshold on D_test (Peeking)
# best_thresh = argmax([f1_score(y_test, (probs_test >= t)) for t in thresholds]) # LEAKAGE!

# CORRECT: Tune threshold on Validation, apply frozen threshold to Test
best_thresh = max(thresholds, key=lambda t: f1_score(y_val, (probs_val >= t)))
test_preds = (probs_test >= best_thresh).astype(int)`},{id:6,question:"Under the Bernoulli trial model for binary classification, what is the variance of the observed test accuracy estimator p_hat?",shortAnswer:"Var(p_hat) = (p * (1 - p)) / N_test.",explanation:"Each test sample is classified correctly (success) with probability p or incorrectly with probability 1 - p. For N_test independent trials, the variance of the sample proportion p_hat = S / N_test is p(1 - p) / N_test, which reaches its maximum at p = 0.50.",hint:"Recall the formula for the variance of a binomial proportion.",level:"Foundation",codeExample:`# Variance of Test Accuracy Estimator
def test_accuracy_variance(p, n_test):
    return (p * (1.0 - p)) / n_test

print('Variance for p=0.90, N=100:', test_accuracy_variance(0.9, 100)) # 0.0009`},{id:7,question:"Why is a typical test set split proportion chosen between 15% and 25% for medium-sized tabular datasets?",shortAnswer:"It balances having sufficient training samples to minimize parameter estimation variance while retaining enough test samples to ensure a narrow confidence interval.",explanation:"If the test split is too small (e.g. 2%), test error estimates have huge variance and wide confidence intervals. If the test split is too large (e.g. 50%), the model is starved of training data, leading to severe underfitting. An 80:20 or 75:25 split strikes a practical trade-off.",hint:"Consider what happens to the training model if you take away too much data.",level:"Foundation",codeExample:`# Standard 80/20 train-test partition
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=42)`},{id:8,question:"What is the 'Golden Rule' regarding feature transformers and the testing dataset?",shortAnswer:"Feature transformers must be fitted strictly on the training set, and applied to the test set using .transform() only.",explanation:"Calling `fit` or `fit_transform` on the test set calculates test distribution parameters (mean, variance, minimum, maximum, imputation medians) that contaminate the model representations. Frozen parameters learned from D_train must be applied to D_test.",hint:"Should you ever call .fit() on test data?",level:"Foundation",codeExample:`# Golden Rule: fit on train, transform on test
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
# Strictly transform ONLY
X_test_scaled = scaler.transform(X_test)`},{id:9,question:"Given an observed test accuracy of 90.0% on a test set of N_test = 100 samples, what is the exact 95% Wald Confidence Interval?",shortAnswer:"[84.12%, 95.88%] with a margin of error of +/- 5.88%.",explanation:"SE = sqrt(0.90 * 0.10 / 100) = sqrt(0.0009) = 0.03. Margin of error ME = 1.96 * 0.03 = 0.0588 (5.88%). Lower bound = 0.90 - 0.0588 = 0.8412 (84.12%); upper bound = 0.90 + 0.0588 = 0.9588 (95.88%).",hint:"Calculate standard error sqrt(p(1-p)/n), then multiply by 1.96.",level:"Mechanics",codeExample:`# Computing 95% Wald Confidence Interval
import math

p_hat, n_test = 0.90, 100
se = math.sqrt(p_hat * (1.0 - p_hat) / n_test)
me = 1.96 * se
print(f'95% CI: [{p_hat - me:.4f}, {p_hat + me:.4f}]') # [0.8412, 0.9588]`},{id:10,question:"Why does the Wald Confidence Interval break down when observed test accuracy p_hat is extremely close to 1.0 (e.g. 99.5%) or 0.0?",shortAnswer:"The Gaussian approximation of the binomial distribution fails near boundaries, causing the confidence interval to unnaturally exceed 1.0 or understate variance.",explanation:"The Wald interval assumes a symmetric normal distribution. When p_hat is near 0 or 1, the binomial distribution is highly skewed. For small N or extreme p, Wald intervals can produce upper limits > 100% or degenerate zero-width intervals. The Wilson Score Interval or Clopper-Pearson exact interval must be used.",hint:"What happens to the bell curve shape when the mean is crammed against the boundary?",level:"Mechanics",codeExample:`# Wilson Score Interval for extreme proportions
from statsmodels.stats.proportion import proportion_confint

ci_low, ci_high = proportion_confint(count=99, nobs=100, alpha=0.05, method='wilson')
print(f'Wilson 95% CI: [{ci_low:.4f}, {ci_high:.4f}]') # Guaranteed <= 1.0`},{id:11,question:"Using the sample size determination formula, how many test instances are required to ensure a maximum margin of error of +/- 2.0% at a 95% confidence level under worst-case variance (p = 0.5)?",shortAnswer:"N_test >= 2,401 samples.",explanation:"Formula: N >= (z^2 * p * (1 - p)) / E^2. With z = 1.96, p = 0.5, and E = 0.02: N = (1.96^2 * 0.25) / (0.02^2) = (3.8416 * 0.25) / 0.0004 = 0.9604 / 0.0004 = 2,401 samples.",hint:"Square 1.96, multiply by 0.25, and divide by 0.0004.",level:"Mechanics",codeExample:`# Sample Size Calculation for Precision
def required_test_samples(margin_of_error=0.02, confidence=0.95, p=0.5):
    z = 1.96 if confidence == 0.95 else 2.576
    return math.ceil((z ** 2 * p * (1.0 - p)) / (margin_of_error ** 2))

print('Required test size:', required_test_samples(0.02)) # 2401`},{id:12,question:"When comparing two classifiers on the exact same test dataset, why is McNemar's Test preferred over an independent two-sample proportion z-test?",shortAnswer:"Because both models predict on the exact same instances, their predictions are paired and correlated; McNemar's test specifically evaluates discordant error pairs.",explanation:"An independent z-test assumes samples are independent, ignoring that Model A and Model B evaluated identical instances. McNemar's test focuses exclusively on discordant outcomes: samples where Model A is correct and Model B is incorrect (n10) versus where Model A is incorrect and Model B is correct (n01).",hint:"Think about paired vs independent samples in statistics.",level:"Mechanics",codeExample:`# McNemar's Paired Test Matrix
# n01: Model A wrong, Model B right
# n10: Model A right, Model B wrong
def mcnemar_test(n01, n10):
    # Continuity-corrected chi-square
    chi2 = ((abs(n01 - n10) - 1.0) ** 2) / (n01 + n10)
    return chi2, chi2 > 3.841 # True if p < 0.05 (df=1)`},{id:13,question:"If Model A achieves 88.0% test accuracy and Model B achieves 85.0% on a test set of N_test = 50 samples, is the difference statistically significant (alpha = 0.05)?",shortAnswer:"No. With N_test = 50, the pooled z-statistic is 0.43 (p-value = 0.67), meaning the 3% difference is statistically indistinguishable from random noise.",explanation:"Pooled proportion p_pool = (44 + 42) / 100 = 0.865. Standard error SE_pool = sqrt(0.865 * 0.135 * (2/50)) = 0.0684 (6.84%). z = (0.88 - 0.85) / 0.0684 = 0.438. Since |z| < 1.96 (p = 0.67), the null hypothesis of equal performance cannot be rejected.",hint:"Small test sets have wide margins of error that engulf small percentage differences.",level:"Mechanics",codeExample:`# Two-sample proportion z-test verification
z_stat = (0.88 - 0.85) / math.sqrt(0.865 * 0.135 * (2 / 50))
print('z-statistic:', round(z_stat, 3)) # 0.438 -> Not significant!`},{id:14,question:"What is the mathematical rate at which the standard error of the test accuracy decays as test sample size N_test increases?",shortAnswer:"It decays at the rate of O(1 / sqrt(N_test)).",explanation:"Because standard error is proportional to 1 / sqrt(N), reducing the margin of error by a factor of 2 requires increasing the test set size by a factor of 4. Reducing margin of error by 10x requires 100x more test data.",hint:"How does the square root in the denominator affect scaling?",level:"Mechanics",codeExample:`# Error decay vs Sample Size
ns = [100, 400, 1600]
for n in ns:
    se = math.sqrt(0.25 / n)
    print(f'N={n}: SE={se:.4f}') # 0.0500, 0.0250, 0.0125 (halving each time)`},{id:15,question:"Why does evaluating a model on an unstratified test set in an imbalanced domain (e.g., 99% benign, 1% malignant) yield a misleading test accuracy?",shortAnswer:"Accuracy is dominated by majority class performance; a naive model predicting 100% benign achieves 99% test accuracy despite catching zero tumors.",explanation:"In imbalanced domains, raw accuracy obscures minority class failure. The test dataset must be evaluated using threshold-independent metrics (PR-AUC, ROC-AUC) or cost-sensitive confusion metrics (Sensitivity / Recall at fixed Specificity) rather than aggregate accuracy.",hint:"What would the accuracy be if the doctor simply declared every patient healthy?",level:"Mechanics",codeExample:`# Imbalanced Evaluation on D_test
from sklearn.metrics import classification_report, average_precision_score

# Look at minority recall and PR-AUC, not aggregate accuracy
print(classification_report(y_test, y_pred, digits=4))
pr_auc = average_precision_score(y_test, y_probs)`},{id:16,question:"How does Hoeffding's Inequality provide a distribution-free bound on the test error of hypothesis h*?",shortAnswer:"It bounds the probability that true risk exceeds empirical test error by epsilon: P(|R_hat_test - R_true| >= epsilon) <= 2 * exp(-2 * N_test * epsilon^2).",explanation:"Hoeffding's inequality requires no assumptions about the underlying distribution P(X, Y) beyond bounded losses in [0, 1]. It mathematically proves that the probability of a large generalization discrepancy decays exponentially with sample size N_test.",hint:"Notice the negative exponential with N in the exponent.",level:"Mechanics",codeExample:`# Hoeffding bound computation
def hoeffding_bound_prob(n_test, epsilon=0.05):
    return 2.0 * math.exp(-2.0 * n_test * (epsilon ** 2))

print('Prob of error > 5% on N=1000:', hoeffding_bound_prob(1000)) # 0.0135 (1.3%)`},{id:17,question:"What is the 'Test Set Peeking Paradox' (Multiple Testing Fallacy) in machine learning engineering?",shortAnswer:"Evaluating M candidate models on a fixed test set causes the maximum observed test accuracy to falsely inflate via stochastic luck, scaling as mu + sigma * sqrt(2 ln M).",explanation:"If you evaluate 50 random models (each having true accuracy = 50%) on a test set of 100 samples, one model will score ~64% accuracy purely by chance. If you select and deploy that model based on its test score, you have overfitted to the test set without running gradient descent.",hint:"If you flip 100 coins 50 times, will one set of flips show way more heads than tails?",level:"Architecture",codeExample:`# Peeking Paradox Simulation
import numpy as np

# 50 random null models on N=100 test samples
y_test = np.random.randint(0, 2, size=100)
null_accuracies = [np.mean(y_test == np.random.randint(0, 2, size=100)) for _ in range(50)]
print('True accuracy:', 0.50)
print('Apparent best score:', max(null_accuracies)) # ~0.63 due to peeking!`},{id:18,question:"How does the Bonferroni Correction adjust statistical significance when testing M models on D_test?",shortAnswer:"It divides the nominal significance threshold alpha by M (alpha_adjusted = alpha / M) to control the family-wise error rate.",explanation:"If you test M = 20 models at alpha = 0.05, the probability of at least one false positive is 1 - (1 - 0.05)^20 = 64.1%. The Bonferroni correction requires each individual model test to meet alpha = 0.05 / 20 = 0.0025, safeguarding against spurious discoveries.",hint:"How do you counteract the probability of getting a lucky false positive across many trials?",level:"Architecture",codeExample:`# Bonferroni Adjusted Alpha
M = 20
alpha_nominal = 0.05
alpha_bonferroni = alpha_nominal / M
print('Adjusted threshold for p-value:', alpha_bonferroni) # 0.0025`},{id:19,question:"What is an Out-of-Time (OOT) test dataset, and why is it mandatory for temporal systems like credit scoring or energy grid forecasting?",shortAnswer:"An OOT test set is partitioned chronologically into future time windows; it prevents lookahead bias and verifies model resilience against temporal drift.",explanation:"Random shuffle splitting in time-series data leaks future market and macroeconomic states into the training set. An OOT test set models operational reality: the model trains on historical data (months 1-9) and is evaluated on subsequent future quarters (months 10-12).",hint:"Can a bank use tomorrow's inflation data to predict today's loan defaults?",level:"Architecture",codeExample:`# Chronological Out-of-Time (OOT) Partition
split_date = '2026-10-01'
train_df = df[df['timestamp'] < split_date]
# Sealed future operational test vault
test_df = df[df['timestamp'] >= split_date]`},{id:20,question:"Why must Group-Aware Splitting (e.g. GroupShuffleSplit) be enforced when creating D_test in biometric or patient cohorts?",shortAnswer:"To prevent subject identity leakage; multiple observations or scans from the same human subject must never be split across train and test sets.",explanation:"If Patient #88 has 6 retinal images and 4 are in D_train while 2 are in D_test, the model learns idiosyncratic ocular features of Patient #88 rather than genuine diabetic retinopathy pathology. Group splitting ensures entire subjects reside wholly in train or test.",hint:"Does a test set evaluate memorization of people or detection of disease?",level:"Architecture",codeExample:`# Group-Aware Test Vault Partitioning
from sklearn.model_selection import GroupShuffleSplit

gss = GroupShuffleSplit(n_splits=1, test_size=0.20, random_state=42)
train_idx, test_idx = next(gss.split(X, y, groups=patient_ids))

X_train, X_test = X[train_idx], X[test_idx]
y_train, y_test = y[train_idx], y[test_idx]`},{id:21,question:"What is an 'Air-Gapped Blind Test Vault' in enterprise machine learning governance?",shortAnswer:"A centralized, isolated test repository where data scientists submit containerized models for automated evaluation without ever seeing or downloading the test labels.",explanation:"To prevent intentional or accidental test set leakage, modern enterprise architectures (such as Kaggle competition backends, hospital clinical trials, and banking risk committees) isolate the holdout dataset on a secure server. The model runs in an air-gapped sandbox, returning only summary performance metrics.",hint:"Think about how competitive benchmarks prevent participants from cheating.",level:"Architecture",codeExample:`# Air-Gapped Blind Evaluation Paradigm
def evaluate_submitted_container(container_image, secret_test_vault_path):
    # Container executes inference inside isolated sandbox
    # Ground truth labels never leave the secure audit environment
    pass`},{id:22,question:"What is Out-of-Distribution (OOD) testing, and how does it differ from standard i.i.d. holdout testing?",shortAnswer:"Standard i.i.d. testing evaluates data drawn from the exact same distribution P(X); OOD testing deliberately subjects the model to shifted feature distributions to verify tail robustness.",explanation:"A model can score 95% on an i.i.d. test set yet fail catastrophically in production when faced with sensor noise, unexpected weather extremes, or demographic shifts. OOD test sets stress-test models against distribution shifts (P_test(X) != P_train(X)).",hint:"How does a self-driving car perform in heavy fog if it only tested in sunny daylight?",level:"Architecture",codeExample:`# OOD Stress-Testing
# D_test_clean: Standard sunny weather
# D_test_ood: Heavy Nor'wester storm sensor telemetry
acc_clean = model.score(X_test_clean, y_test_clean)
acc_ood = model.score(X_test_storm, y_test_storm)
print('Resilience Drop:', acc_clean - acc_ood)`},{id:23,question:"Why is it mathematically erroneous to apply Missing Value Imputation or Outlier Clipping across the entire dataset before separating D_test?",shortAnswer:"Global imputation calculates distribution medians and quantiles from test rows, corrupting training representations with future distributional information.",explanation:"If missing values in feature 'income' are imputed using the global median of 10,000 samples before splitting, test set values shift the median assigned to training records. Imputers must call `.fit()` on D_train and `.transform()` on D_test.",hint:"Does a production system get to inspect next month's customers to impute today's missing values?",level:"Architecture",codeExample:`# Correct Pipeline Imputation
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer

pipe = Pipeline([
    ('imputer', SimpleImputer(strategy='median')),
    ('model', LogisticRegression())
])
pipe.fit(X_train, y_train)
# Imputes X_test using medians learned exclusively from X_train
pipe.score(X_test, y_test)`},{id:24,question:"What is the role of a 'Canary' or 'Golden Test Dataset' in continuous production ML pipelines?",shortAnswer:"A curated set of critical edge-case test records run against every newly trained model build to prevent regressions on core business requirements.",explanation:"While stochastic test sets evaluate statistical averages, golden datasets contain curated, mission-critical edge cases (e.g., specific VIP customer transactions, rare cardiac arrest ECG patterns). If a retrained model fails even one canary test, deployment is automatically halted.",hint:"Think about canary in a coal mine for automated regression testing.",level:"Architecture",codeExample:`# Golden Canary Test Assertion in CI/CD
def test_golden_canary_suite(new_model):
    preds = new_model.predict(GOLDEN_EDGE_CASES_X)
    assert np.all(preds == GOLDEN_EDGE_CASES_Y), 'CRITICAL REGRESSION DETECTED! Deployment halted.'`},{id:25,question:"How does the Bureau of Civil Aviation Security (BCAS) at CCU Airport enforce a 'One-Shot Evaluation Policy' for AI baggage scanners?",shortAnswer:"Vendors submit their software builds for exactly one evaluation pass on certified threat scans; repeated submissions to iteratively tweak thresholds are prohibited.",explanation:"If vendors were allowed to test, adjust thresholds, and re-test 20 times on the airport security holdout, the models would overfit to the specific physical artifacts and angles of the certified test luggage, creating a severe aviation vulnerability.",hint:"Why can't students take the exact same board exam 10 times in a row until they pass?",level:"Industrial Production & Governance",codeExample:`# Audit Log Enforcing One-Shot Evaluation
def execute_one_shot_audit(vendor_model, certified_test_vault):
    if audit_registry.has_evaluated(vendor_model.id):
        raise PermissionError('Violation: One-shot policy prohibits re-evaluation on certified test vault.')
    return run_blind_benchmark(vendor_model, certified_test_vault)`},{id:26,question:"In banking credit risk governance (e.g. Bandhan Bank), why are models tested on both an In-Time holdout and an Out-of-Time (OOT) holdout?",shortAnswer:"The In-Time holdout measures algorithmic generalization under identical economic conditions; the OOT holdout measures macroeconomic resilience and robustness against temporal drift.",explanation:"If a credit scoring model performs well on an In-Time test split (e.g. 88% Gini) but collapses on an OOT test set from a high-inflation quarter (e.g. 52% Gini), the bank knows the model is fragile to economic shocks and must not be approved by the model risk governance committee.",hint:"One test checks model math; the other checks real-world economic resilience.",level:"Industrial Production & Governance",codeExample:`# Dual Holdout Governance Architecture
gini_in_time = evaluate_gini(model, X_test_in_time, y_test_in_time)
gini_out_of_time = evaluate_gini(model, X_test_oot, y_test_oot)

# Governance rule: OOT drop must not exceed 15%
assert (gini_in_time - gini_out_of_time) / gini_in_time < 0.15, 'Model rejected: Excessive temporal degradation'`},{id:27,question:"What is Population Stability Index (PSI), and how is it computed between the training dataset and the production testing stream?",shortAnswer:"PSI measures the shift in feature quantile distributions between training baseline and test/production data; PSI >= 0.25 indicates critical population drift.",explanation:"PSI = sum( (Actual% - Expected%) * ln(Actual% / Expected%) ) across feature bins. If PSI < 0.10, the test distribution is stable; between 0.10 and 0.25 indicates moderate shift; >= 0.25 requires immediate retraining or test vault recalibration.",hint:"Recall the formula comparing expected training buckets with actual test buckets.",level:"Industrial Production & Governance",codeExample:`# Population Stability Index (PSI) calculation
def calculate_psi(expected_train, actual_test, buckets=10):
    # Compares empirical distributions to detect feature drift
    # PSI > 0.25 indicates severe drift
    pass`},{id:28,question:"Why must a Testing Dataset never be rebalanced using synthetic oversampling (such as SMOTE) before computing final metrics?",shortAnswer:"Synthetic balancing fabricates artificial test samples and destroys the real-world base rate, producing invalid operational precision and recall metrics.",explanation:"In production fraud detection, true fraud prevalence is ~0.1%. If you balance the test set to 50% fraud using SMOTE, the reported precision will appear 500x higher than reality. The test set must reflect genuine operational prevalence.",hint:"Does real-world deployment data come magically pre-balanced?",level:"Industrial Production & Governance",codeExample:`# INCORRECT: SMOTE on Test Set
# X_test_smote, y_test_smote = SMOTE().fit_resample(X_test, y_test) # INVALID EVALUATION!

# CORRECT: Keep Test Set pristine and unaltered
y_pred_test = model.predict(X_test_unaltered)
print(classification_report(y_test_unaltered, y_pred_test))`},{id:29,question:"What governance mechanism is mandated under the EU AI Act and FDA Software as a Medical Device (SaMD) regulations regarding the clinical testing dataset?",shortAnswer:"The clinical test dataset must be completely locked, representative of diverse patient demographic cohorts, and audited by independent regulatory bodies.",explanation:"Regulators require that medical diagnostic algorithms are evaluated on fixed, certified testing databases with diverse demographic stratification (age, biological sex, comorbidities) to verify that false negative rates do not disproportionately affect vulnerable subpopulations.",hint:"Think about algorithmic fairness and demographic representation in healthcare.",level:"Industrial Production & Governance",codeExample:`# Demographic Cohort Stratified Testing Audit
for cohort, subset_indices in demographic_groups.items():
    cohort_recall = recall_score(y_test[subset_indices], preds[subset_indices])
    print(f'Cohort {cohort} Recall: {cohort_recall:.3f}')
    assert cohort_recall >= 0.90, f'Fairness violation in cohort: {cohort}'`},{id:30,question:"What is 'Shadow Deployment' (Dark Launching), and how does it act as the ultimate continuous live testing dataset?",shortAnswer:"Production traffic is duplicated and routed to the new candidate model in the background without serving its predictions to users, testing performance on real streaming data.",explanation:"Shadow deployment feeds live customer traffic in parallel to both the incumbent model and the candidate model. The candidate model's predictions and latency are logged and compared against ground-truth outcomes, providing the ultimate uncompromised operational test benchmark.",hint:"How can you test a model on live customer requests without risking customer experience?",level:"Industrial Production & Governance",codeExample:`# Shadow Deployment Architecture Pattern
def handle_live_request(user_request):
    live_pred = incumbent_model.predict(user_request)
    # Asynchronously evaluate candidate on live stream
    async_log_shadow_prediction(candidate_model, user_request)
    return live_pred # User sees output only from proven model`}],Te={cesc:{title:"CESC Kolkata Smart Grid (Nor'wester Monsoon Surge)",sector:"Power Utilities",baselineAcc:94.5,description:"Evaluates anomaly sentries trained on dry pre-monsoon telemetry when subjected to violent Nor'wester storm outages and lightning transients across North Kolkata."},airport:{title:"CCU Airport Baggage Scanner (High-Clutter Electronics)",sector:"Aviation Security",baselineAcc:96.2,description:"Evaluates carry-on contraband classifiers trained on light traveler bags when tested against dense festive luggage containing brass artifacts and layered lithium batteries."},bank:{title:"Bandhan Bank MSME Lending (Macroeconomic Inflation Shift)",sector:"Financial Inclusion",baselineAcc:91.8,description:"Evaluates credit risk scoring models trained during stable interest cycles against an Out-of-Time (OOT) festival quarter with sudden wholesale raw material inflation."},swiggy:{title:"Swiggy / Zomato Durga Puja Night Delivery SLA",sector:"Hyperlocal Logistics",baselineAcc:93,description:"Stress-tests delivery time regression models during Saptami through Dashami nocturnal road barricades near mega-pandals in South Kolkata (Suruchi Sangha / Ekdalia)."}},Ge=()=>{const[v,q]=i.useState("hero"),[m,O]=i.useState("peeking"),[o,te]=i.useState(25),[w,ae]=i.useState(80),[T,ne]=i.useState("null"),[f,F]=i.useState(.88),[R,M]=i.useState(150),[p,ie]=i.useState(.95),[_,Y]=i.useState(.03),[S,$]=i.useState("cesc"),[z,se]=i.useState(1.4),[A,n]=i.useState(1.2),[x,I]=i.useState({}),[C,P]=i.useState({}),V=i.useId(),W=i.useId(),N=i.useId(),{modelDistribution:Q,avgScore:xe,maxScore:U,theoreticalMax:re,inflationDelta:X}=i.useMemo(()=>{const a=T==="null"?.5:T==="mild"?.65:.85,l=Math.sqrt(a*(1-a)/w),g=[];let y=0;for(let h=1;h<=o;h++){const u=Math.sin(h*17.3+w*.1)*1.8+Math.cos(h*5.7)*.5,j=Math.min(.99,Math.max(.05,a+u*l));g.push({id:h,acc:j}),y+=j}const b=y/o,t=Math.max(...g.map(h=>h.acc)),r=Math.min(.99,a+l*Math.sqrt(2*Math.log(Math.max(2,o)))),d=t-a;return{modelDistribution:g,avgScore:b,maxScore:t,theoreticalMax:r,inflationDelta:Math.max(0,d)}},[o,w,T]),{marginOfError:G,ciLower:Z,ciUpper:J,zStat:fe,pValue:oe,isSignificant:le}=i.useMemo(()=>{const l={.9:1.645,.95:1.96,.99:2.576}[p]||1.96,g=Math.sqrt(f*(1-f)/R),y=l*g,b=Math.max(0,f-y),t=Math.min(1,f+y),r=f,d=Math.max(.1,f-_),h=(r+d)/2,u=Math.sqrt(h*(1-h)*(2/R)),j=(r-d)/(u||1e-6),D=L=>{const c=.254829592,H=-.284496736,ke=1.421413741,Ee=-1.453152027,Ae=1.061405429,Ce=.3275911,De=L<0?-1:1,we=Math.abs(L),ce=1/(1+Ce*we),Ie=1-((((Ae*ce+Ee)*ce+ke)*ce+H)*ce+c)*ce*Math.exp(-we*we);return De*Ie},E=2*(1-(L=>.5*(1+D(L/Math.sqrt(2))))(Math.abs(j)));return{marginOfError:y,ciLower:b,ciUpper:t,zStat:j,pValue:E,isSignificant:E<1-p}},[f,R,p,_]),{currentScenario:K,oodAcc:be,dropPct:ye,calibrationError:ve,oodDiagnosis:de}=i.useMemo(()=>{const a=Te[S]||Te.cesc,l=a.baselineAcc,g=z*5.2+A*3.8,y=Math.max(45,l-g),b=l-y,t=(.04+z*.08+A*.05).toFixed(3);let r={label:"Operational Alignment Maintained",color:"text-emerald-400",bg:"bg-emerald-500/10 border-emerald-500/30",desc:"Model holds steady under mild operational variance. Generalization bounds remain certified for deployment."};return b>15?r={label:"Catastrophic OOD Failure",color:"text-rose-400",bg:"bg-rose-500/10 border-rose-500/30",desc:"Severe distribution drift has completely broken linear decision boundaries. Model outputs unreliable high-confidence errors."}:b>6&&(r={label:"Moderate Covariate Drift",color:"text-amber-400",bg:"bg-amber-500/10 border-amber-500/30",desc:"Noticeable performance degradation in tail feature regions. Recalibration or domain adaptation required before sign-off."}),{currentScenario:a,oodAcc:y.toFixed(1),dropPct:b.toFixed(1),calibrationError:t,oodDiagnosis:r}},[S,z,A]),_e=[{id:1,title:"Diagnostic 1: The Test Set Peeking Fallacy",scenario:"A junior ML engineer at Salt Lake Sector V evaluates 40 different candidate XGBoost models on the sealed testing dataset and proudly announces that Model #27 achieved 94.2% test accuracy, compared to the 86% average of other models.",question:"Why does the lead data architect reject this benchmark result as statistically invalid?",options:[{label:"XGBoost requires GPUs, whereas test evaluations must be performed on CPUs.",isCorrect:!1},{label:"Multiple hypothesis testing on a fixed test set causes Extreme Value inflation: Model #27 likely won by stochastic luck, overfitting the test set.",isCorrect:!0},{label:"The test dataset should have been normalized with L1 norm rather than L2 norm.",isCorrect:!1},{label:"Testing datasets can only be evaluated with Decision Trees, not ensemble models.",isCorrect:!1}],explanation:"Evaluating M=40 models on the exact same test dataset and choosing the highest score violates unbiased risk estimation. Extreme value theory proves that the maximum of multiple null models inflates as mu + sigma*sqrt(2 ln M). The test set was turned into an overfitted validation set."},{id:2,title:"Diagnostic 2: Underpowered Test Sets & Confidence Interval Bands",scenario:"A biometric health startup in Kolkata tests an arrhythmia classifier on N_test = 40 patient ECG strips and claims a breakthrough 92.5% accuracy. A rival vendor claims their model achieved 87.5% on the same 40 strips.",question:"Based on the 95% Wald Confidence Interval and two-proportion z-test, what is the scientific reality?",options:[{label:"Model 1 is definitively superior because 92.5% is 5% higher than 87.5%.",isCorrect:!1},{label:"The sample size is too underpowered: with N=40, the margin of error is +/- 8.1% and the p-value is 0.46, making the two models statistically indistinguishable.",isCorrect:!0},{label:"A test set of 40 samples violates the Central Limit Theorem because N must be >= 10,000.",isCorrect:!1},{label:"ECG data cannot be tested with classification accuracy.",isCorrect:!1}],explanation:"With N_test = 40, the standard error of test accuracy is ~4.16% and the 95% confidence interval spans [84.3%, 100%]. A two-sample z-test gives z = 0.73 (p-value = 0.46). The 5% gap is completely engulfed by sampling variance and cannot prove superiority."},{id:3,title:"Diagnostic 3: Out-of-Time (OOT) Temporal Integrity",scenario:"In building a micro-loan default prediction model for rural Bandhan Bank branches in Nadia, an engineer proposes using a random 80/20 shuffle split across all 3 years of borrower history.",question:"Why does the model risk governance committee demand an Out-of-Time (OOT) chronological test split instead?",options:[{label:"Random shuffling allows future macroeconomic cycles and post-harvest liquidity states to leak into historical training data, generating illusory accuracy.",isCorrect:!0},{label:"Chronological splits run 10 times faster in Python than random shuffle splits.",isCorrect:!1},{label:"Banks are legally prohibited from training on records collected in autumn.",isCorrect:!1},{label:"Random shuffle splitting alters the categorical feature names.",isCorrect:!1}],explanation:"Financial data is non-stationary and auto-correlated. Random shuffling creates lookahead bias: future interest rates and post-harvest economic booms leak into training. An Out-of-Time split (e.g. training on months 1-24, testing on months 25-36) honestly tests whether the model survives future macroeconomic cycles."},{id:4,title:"Diagnostic 4: Preprocessing Contamination via Test Sets",scenario:"Before computing test metrics on an image classifier at CCU Airport, an intern writes: `scaler = StandardScaler(); X_test_scaled = scaler.fit_transform(X_test)`.",question:"What catastrophic error was committed?",options:[{label:"StandardScaler cannot process negative values.",isCorrect:!1},{label:"Calling .fit_transform() on the test set recalculates scaling parameters from test data, destroying the baseline calibration learned during training.",isCorrect:!0},{label:"The intern should have called scaler.fit() three times.",isCorrect:!1},{label:"The test set was enlarged by 50% automatically.",isCorrect:!1}],explanation:"The Golden Rule dictates: `fit` on training data, `transform` ONLY on test data. Calling `fit_transform` on X_test recalibrates mean and variance to the test set, masking distributional shifts and distorting the decision boundary."},{id:5,title:"Diagnostic 5: Air-Gapped Blind Test Vault Architecture",scenario:"To evaluate AI vendors competing for CESC's smart grid anomaly detection contract, the utility company refuses to send the test CSV file to the vendors, requiring them to submit Docker containers instead.",question:"What core ML governance problem does this air-gapped test vault solve?",options:[{label:"It reduces the electricity consumed by the data science laptops.",isCorrect:!1},{label:"It guarantees zero peeking, zero data leakage, and enforces a strict one-shot evaluation policy where vendors cannot tune models against test labels.",isCorrect:!0},{label:"It allows CESC to run the model without paying the vendor license fees.",isCorrect:!1},{label:"It converts tabular smart meter telemetry into image files.",isCorrect:!1}],explanation:"Air-gapped blind evaluation vaults keep test labels and features locked inside an isolated audit sandbox. Vendors submit compiled inference packages that run in a black box, eliminating manual test inspection, hyperparameter p-hacking, and reverse-engineering of holdout benchmarks."}],Ne=(a,l)=>{I(g=>({...g,[a]:l}))},ee=a=>{P(l=>({...l,[a]:!l[a]}))};return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-16 px-4 sm:px-6",children:[e.jsxs("header",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Feature Selection and Training & Testing Data • Topic 7"}),e.jsxs("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-pulse"}),"Masterclass Standard"]})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Testing Dataset: Unbiased Generalization, Statistical Power & Governance Vault"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl",children:"Master the mathematics of unbiased risk estimation, Wald confidence intervals, the Test Set Peeking Paradox, two-model significance testing, and air-gapped holdout governance across West Bengal enterprise ecosystems."}),e.jsx("div",{className:"pt-4 flex flex-wrap gap-2 text-xs font-semibold",children:[{id:"novice",label:"1. Novice Masterclass"},{id:"studio",label:"2. Interactive Studio (3 Modes)"},{id:"math",label:"3. Mathematical Rigor"},{id:"cases",label:"4. West Bengal Industrial Cases"},{id:"quiz",label:"5. Diagnostic Assessment Quiz"},{id:"pitfalls",label:"6. Production Pitfalls"},{id:"faq",label:"7. Viva Voce & Sukanta Hui"},{id:"lab",label:"8. Python Engine & Notes"}].map(a=>e.jsx("a",{href:`#${a.id}`,onClick:()=>q(a.id),className:s("px-3 py-1.5 rounded-lg border transition-all duration-200 flex items-center gap-1.5",v===a.id?"bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30":"bg-slate-800/80 text-slate-300 border-slate-700/70 hover:bg-slate-700/80 hover:text-white"),children:a.label},a.id))})]})]}),e.jsxs("section",{id:"novice",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"1."})," Novice Masterclass: The Sanctity of the Testing Dataset"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Intuitive mental models, statistical governance pillars, and jargon clarification for BCA/MCA students."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-indigo-500/50 transition-colors shadow-lg",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-2xl font-bold",children:"🔒"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Metaphor 1: The Sealed Exam Vault"}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"The testing dataset is the sealed MAKAUT final semester examination paper locked in the university controller's safe. It is opened only once on the day of the exam. If the professor opens the envelope a month early to show sample questions or adjust classroom lessons (hyperparameter tuning on test), the marks become a fraudulent measure of student intellect."})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-cyan-500/50 transition-colors shadow-lg",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-2xl font-bold",children:"💊"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Metaphor 2: Double-Blind Clinical Trial"}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"In clinical vaccine trials at Kolkata Medical College, the test patient group receives the drug in a sealed double-blind setup. If doctors peek at interim test results and modify the chemical formulation midway to cure those specific test subjects, the entire clinical trial is disqualified by health regulators for statistical contamination."})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-emerald-500/50 transition-colors shadow-lg",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-2xl font-bold",children:"🚗"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Metaphor 3: The Automotive Crash Barrier"}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Automotive safety engineers test a brand-new car by crashing it into a standardized barrier. If the engineers reinforce only the exact two square inches where that specific barrier impacts (overfitting to the test scenario), the vehicle will pass the test lab with 5 stars but crumple fatally in a real highway collision."})]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," The Four Governance Pillars of the Testing Dataset"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/80 rounded-lg p-4 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-indigo-400",children:"Pillar 1"}),e.jsx("h4",{className:"text-sm font-semibold text-white",children:"Unbiased Risk Estimation"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Mathematically guarantees that the expected empirical test error equals the true population generalization risk: ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"E[R_hat_test] = R_true"}),"."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/80 rounded-lg p-4 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Pillar 2"}),e.jsx("h4",{className:"text-sm font-semibold text-white",children:"Sample Size Power (N_test)"}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Ensures the test set contains sufficient instances to shrink the Wald confidence interval band ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"SE ∝ 1/√N_test"})," and distinguish genuine signal from luck."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/80 rounded-lg p-4 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-amber-400",children:"Pillar 3"}),e.jsx("h4",{className:"text-sm font-semibold text-white",children:"The One-Shot Policy"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Prohibits evaluating M candidate models iteratively on D_test, neutralizing the Multiple Testing Fallacy and Extreme Value inflation."})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/80 rounded-lg p-4 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"Pillar 4"}),e.jsx("h4",{className:"text-sm font-semibold text-white",children:"Operational Shift Stress-Testing"}),e.jsx("p",{className:"text-xs text-slate-300",children:"Audits model survival under Out-of-Time (OOT) forward temporal splits and Out-of-Distribution (OOD) extreme operational edge cases."})]})]})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Jargon Buster: Essential Exam Terminology"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"bg-slate-950/60 p-3.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-semibold text-indigo-300",children:"Wald Confidence Interval:"}),e.jsxs("p",{className:"text-slate-300 text-xs mt-1",children:["The statistical interval ",e.jsx("code",{className:"text-slate-200 font-mono",children:"p_hat ± 1.96 * √(p(1-p)/N)"})," bounding the true population accuracy at the 95% confidence level."]})]}),e.jsxs("div",{className:"bg-slate-950/60 p-3.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-semibold text-cyan-300",children:"Test Set Peeking:"}),e.jsx("p",{className:"text-slate-300 text-xs mt-1",children:"The anti-pattern of using test set feedback to guide modeling decisions, hyperparameter tuning, or model selection, corrupting the test set into an overfitted validation set."})]}),e.jsxs("div",{className:"bg-slate-950/60 p-3.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-semibold text-amber-300",children:"McNemar's Paired Test:"}),e.jsx("p",{className:"text-slate-300 text-xs mt-1",children:"A non-parametric statistical hypothesis test specifically designed for paired binary classifications to determine if Model A significantly outperforms Model B on identical test samples."})]}),e.jsxs("div",{className:"bg-slate-950/60 p-3.5 rounded-lg border border-slate-800",children:[e.jsx("span",{className:"font-semibold text-rose-300",children:"Out-of-Time (OOT) Holdout:"}),e.jsx("p",{className:"text-slate-300 text-xs mt-1",children:"A test dataset harvested chronologically after the training cutoff period, explicitly measuring resilience against temporal macroeconomic shifts and concept drift."})]})]})]})]}),e.jsxs("section",{id:"studio",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-3 gap-4",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"2."})," Interactive Laboratory Studio"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Simulate test peeking hazards, confidence interval precision scaling, and operational distribution shifts."})]}),e.jsxs("div",{className:"flex p-1 bg-slate-900 border border-slate-800 rounded-xl",children:[e.jsx("button",{onClick:()=>O("peeking"),className:s("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",m==="peeking"?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-slate-200"),children:"Mode 1: Peeking Paradox"}),e.jsx("button",{onClick:()=>O("precision"),className:s("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",m==="precision"?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-slate-200"),children:"Mode 2: Sample Size & Power"}),e.jsx("button",{onClick:()=>O("ood"),className:s("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",m==="ood"?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-slate-200"),children:"Mode 3: OOD Stress-Tester"})]})]}),m==="peeking"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🎲"})," Mode 1: The Test Set Peeking Paradox (Multiple Testing Fallacy)"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Evaluate M candidate models on a fixed test set of size N_test. Observe how maximum apparent accuracy inflates purely via stochastic luck."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Inflation Delta:"}),e.jsxs("span",{className:s("px-2.5 py-1 rounded text-xs font-bold font-mono",X>.1?"bg-rose-500/20 text-rose-300":"bg-emerald-500/20 text-emerald-300"),children:["+",(X*100).toFixed(1),"% Spurious"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Candidate Models Evaluated (M):"}),e.jsxs("span",{className:"text-cyan-400 font-mono",children:[o," models"]})]}),e.jsx("input",{type:"range",min:"1",max:"80",step:"1",value:o,onChange:a=>te(parseInt(a.target.value)),className:"w-full accent-cyan-500 cursor-pointer"}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Number of times D_test is peeked"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Fixed Test Set Size (N_test):"}),e.jsxs("span",{className:"text-indigo-400 font-mono",children:[w," samples"]})]}),e.jsx("input",{type:"range",min:"30",max:"400",step:"10",value:w,onChange:a=>ae(parseInt(a.target.value)),className:"w-full accent-indigo-500 cursor-pointer"}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Smaller test sets inflate variance"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("label",{className:"text-xs font-semibold text-slate-300",children:"Underlying Model Signal Level"}),e.jsx("div",{className:"grid grid-cols-3 gap-1",children:[{id:"null",label:"Null (50%)"},{id:"mild",label:"Mild (65%)"},{id:"strong",label:"Strong (85%)"}].map(a=>e.jsx("button",{onClick:()=>ne(a.id),className:s("py-1 text-xs font-semibold rounded border transition-colors",T===a.id?"bg-amber-600 border-amber-400 text-white":"bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"),children:a.label},a.id))}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"True population accuracy"})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400",children:[e.jsxs("span",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded bg-cyan-500"})," Candidate Models (1 to ",o,")"]}),e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-4 h-0.5 bg-blue-400 border-dashed"})," True Population Mean (",T==="null"?"50%":T==="mild"?"65%":"85%",")"]}),e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-4 h-0.5 bg-rose-500"})," Spurious Max Performer (",(U*100).toFixed(1),"%)"]})]}),e.jsx("span",{className:"font-mono text-[11px] text-slate-500",children:"Vertical: Test Accuracy %"})]}),e.jsx("div",{className:"relative bg-slate-950 rounded-xl border border-slate-800 p-4 overflow-hidden flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 200",className:"w-full h-auto max-h-[220px]",id:V,children:[e.jsx("line",{x1:"30",y1:"170",x2:"570",y2:"170",stroke:"#334155",strokeWidth:"1"}),e.jsx("line",{x1:"30",y1:"20",x2:"30",y2:"170",stroke:"#334155",strokeWidth:"1"}),(()=>{const l=170-(T==="null"?.5:T==="mild"?.65:.85)*140,g=170-U*140,y=Math.max(3,Math.min(18,520/o-2));return e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:"30",y1:l,x2:"570",y2:l,stroke:"#60a5fa",strokeWidth:"1.5",strokeDasharray:"4 4"}),e.jsx("line",{x1:"30",y1:g,x2:"570",y2:g,stroke:"#f43f5e",strokeWidth:"1.5",strokeDasharray:"2 2"}),Q.map((b,t)=>{const r=40+t*((530-y)/Math.max(1,o-1)),d=b.acc*140,h=170-d,u=b.acc===U;return e.jsx("rect",{x:r,y:h,width:y,height:d,fill:u?"#f43f5e":"#06b6d4",opacity:u?1:.65,rx:"1.5",children:e.jsx("title",{children:`Model #${b.id}: Accuracy ${(b.acc*100).toFixed(1)}%`})},b.id)})]})})()]})})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"True Population Accuracy"}),e.jsx("div",{className:"text-2xl font-black text-blue-400 font-mono",children:T==="null"?"50.0%":T==="mild"?"65.0%":"85.0%"}),e.jsx("span",{className:"text-[11px] text-slate-400",children:"Actual predictive capability"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Spurious Max Test Score"}),e.jsxs("div",{className:"text-2xl font-black text-rose-400 font-mono",children:[(U*100).toFixed(1),"%"]}),e.jsx("span",{className:"text-[11px] text-slate-400",children:"Best performer selected by peeking"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Theoretical Max Bound"}),e.jsxs("div",{className:"text-2xl font-black text-amber-400 font-mono",children:[(re*100).toFixed(1),"%"]}),e.jsx("span",{className:"text-[11px] text-slate-400 font-mono",children:"μ + σ √(2 ln M) Extreme Value"})]})]}),e.jsxs("div",{className:"p-4 rounded-xl border border-rose-500/30 bg-rose-500/10 text-xs sm:text-sm text-rose-200",children:[e.jsx("span",{className:"font-bold text-white block mb-1",children:"⚠️ Mathematical Truth:"}),e.jsxs("p",{className:"leading-relaxed",children:["By evaluating ",o," candidate models on the exact same test set of N=",w,", the best model appears to score ",(U*100).toFixed(1),"%, creating an artificial +",(X*100).toFixed(1),"% illusion. If deployed, this model will immediately revert to its true capability in production."]})]})]}),m==="precision"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"📏"})," Mode 2: Test Set Sample Size (N_test) & Wald Confidence Interval Precision"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Adjust test sample size N_test and observed accuracy to visually inspect how the confidence interval shrinks and controls statistical power."})]}),e.jsx("div",{className:"flex gap-1.5",children:[.9,.95,.99].map(a=>e.jsxs("button",{onClick:()=>ie(a),className:s("px-2.5 py-1 text-xs font-bold rounded border transition-colors",p===a?"bg-indigo-600 border-indigo-400 text-white":"bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"),children:[(a*100).toFixed(0),"% CI"]},a))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Observed Test Accuracy (p_hat):"}),e.jsxs("span",{className:"text-cyan-400 font-mono",children:[(f*100).toFixed(1),"%"]})]}),e.jsx("input",{type:"range",min:"0.60",max:"0.98",step:"0.01",value:f,onChange:a=>F(parseFloat(a.target.value)),className:"w-full accent-cyan-500 cursor-pointer"}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Measured score on holdout D_test"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Test Sample Size (N_test):"}),e.jsxs("span",{className:"text-emerald-400 font-mono",children:[R," samples"]})]}),e.jsx("input",{type:"range",min:"20",max:"2000",step:"20",value:R,onChange:a=>M(parseInt(a.target.value)),className:"w-full accent-emerald-500 cursor-pointer"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono",children:[e.jsx("span",{children:"N=20"}),e.jsx("span",{children:"N=1000"}),e.jsx("span",{children:"N=2000"})]})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Competitor Gap Delta:"}),e.jsxs("span",{className:"text-amber-400 font-mono",children:[(_*100).toFixed(1),"% gap"]})]}),e.jsx("input",{type:"range",min:"0.01",max:"0.08",step:"0.005",value:_,onChange:a=>Y(parseFloat(a.target.value)),className:"w-full accent-amber-500 cursor-pointer"}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Performance delta vs rival model"})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400",children:[e.jsxs("span",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-cyan-400 border border-slate-900"})," Observed Accuracy ",(f*100).toFixed(1),"%"]}),e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-6 h-2 rounded bg-indigo-500/40 border border-indigo-400"})," ",(p*100).toFixed(0),"% Confidence Band"]})]}),e.jsxs("span",{className:"font-mono text-[11px] text-slate-500",children:["Margin of Error: ±",(G*100).toFixed(2),"%"]})]}),e.jsx("div",{className:"relative bg-slate-950 rounded-xl border border-slate-800 p-6 overflow-hidden flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 120",className:"w-full h-auto max-h-[140px]",id:W,children:[e.jsx("line",{x1:"50",y1:"60",x2:"550",y2:"60",stroke:"#334155",strokeWidth:"2"}),[.5,.6,.7,.8,.9,1].map(a=>{const l=50+(a-.5)/.5*500;return e.jsxs("g",{children:[e.jsx("line",{x1:l,y1:"52",x2:l,y2:"68",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("text",{x:l,y:"85",textAnchor:"middle",fill:"#94a3b8",fontSize:"10",fontFamily:"monospace",children:`${(a*100).toFixed(0)}%`})]},a)}),(()=>{const a=b=>50+(b-.5)/.5*500,l=Math.max(50,a(Z)),g=Math.min(550,a(J)),y=a(f);return e.jsxs(e.Fragment,{children:[e.jsx("rect",{x:l,y:"42",width:Math.max(2,g-l),height:"36",fill:"rgba(99, 102, 241, 0.25)",stroke:"#818cf8",strokeWidth:"1.5",rx:"4"}),e.jsx("line",{x1:l,y1:"36",x2:l,y2:"84",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("line",{x1:g,y1:"36",x2:g,y2:"84",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("circle",{cx:y,cy:"60",r:"6",fill:"#22d3ee",stroke:"#0f172a",strokeWidth:"2"})]})})()]})})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Confidence Interval Band"}),e.jsxs("div",{className:"text-xl font-black text-cyan-400 font-mono",children:["[",(Z*100).toFixed(1),"%, ",(J*100).toFixed(1),"%]"]}),e.jsxs("span",{className:"text-[11px] text-slate-400",children:["Total band width: ",((J-Z)*100).toFixed(1),"%"]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Margin of Error (ME)"}),e.jsxs("div",{className:"text-2xl font-black text-emerald-400 font-mono",children:["±",(G*100).toFixed(2),"%"]}),e.jsxs("span",{className:"text-[11px] text-slate-400",children:["Precision at ",(p*100).toFixed(0),"% level"]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Model Superiority Verdict"}),e.jsx("div",{className:s("text-lg font-black font-mono flex items-center gap-1.5",le?"text-emerald-400":"text-amber-400"),children:le?"SIGNIFICANT ✔":"NO EVIDENCE ❌"}),e.jsxs("span",{className:"text-[11px] text-slate-400 font-mono",children:["z = ",fe.toFixed(2),", p = ",oe.toFixed(4)]})]})]}),e.jsxs("div",{className:"p-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-xs sm:text-sm text-indigo-200",children:[e.jsx("span",{className:"font-bold text-white block mb-1",children:"💡 Instructor Note on Statistical Power:"}),e.jsx("p",{className:"leading-relaxed",children:le?`With N_test = ${R}, the margin of error is tightly constrained to ±${(G*100).toFixed(2)}%. The ${(_*100).toFixed(1)}% performance advantage over the competitor model achieves p = ${oe.toFixed(4)} < ${(1-p).toFixed(2)}, mathematically proving genuine superiority.`:`Notice that even though your model scored ${(_*100).toFixed(1)}% higher, the test set size N_test = ${R} produces a wide margin of error (±${(G*100).toFixed(2)}%). Because p = ${oe.toFixed(4)} >= ${(1-p).toFixed(2)}, you CANNOT reject the null hypothesis. Increase N_test to at least 450 to statistically prove this delta!`})]})]}),m==="ood"&&e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"⛈️"})," Mode 3: Out-of-Distribution (OOD) & Operational Shift Stress-Tester"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Subject certified models to real-world West Bengal distribution shifts: weather spikes, airport luggage clutter, inflation shifts, and pandal road closures."})]}),e.jsx("div",{className:s("px-3.5 py-1.5 rounded-lg border text-xs font-bold",de.bg,de.color),children:de.label})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:Object.entries(Te).map(([a,l])=>e.jsxs("button",{onClick:()=>$(a),className:s("p-3 rounded-xl border text-left text-xs transition-all",S===a?"bg-indigo-600/30 border-indigo-400 text-white shadow-md shadow-indigo-500/20":"bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800"),children:[e.jsx("span",{className:"text-[10px] uppercase font-bold text-indigo-400 block",children:l.sector}),e.jsx("span",{className:"font-bold line-clamp-1",children:l.title.split("(")[0]})]},a))}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Covariate Shift Distance (Wasserstein Proxy):"}),e.jsxs("span",{className:"text-amber-400 font-mono",children:[z.toFixed(2)," sigma"]})]}),e.jsx("input",{type:"range",min:"0.0",max:"3.0",step:"0.1",value:z,onChange:a=>se(parseFloat(a.target.value)),className:"w-full accent-amber-500 cursor-pointer"}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Distance between training and test distributions"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-xs font-semibold text-slate-300",children:[e.jsx("span",{children:"Tail Non-Linearity / Clutter Noise:"}),e.jsxs("span",{className:"text-rose-400 font-mono",children:[A.toFixed(2),"x"]})]}),e.jsx("input",{type:"range",min:"0.5",max:"2.5",step:"0.1",value:A,onChange:a=>n(parseFloat(a.target.value)),className:"w-full accent-rose-500 cursor-pointer"}),e.jsx("span",{className:"text-[10px] text-slate-400 block",children:"Operational disturbance intensity"})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400",children:[e.jsxs("span",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-3 h-0.5 bg-cyan-400"})," In-Distribution Training P_train(X)"]}),e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-3 h-0.5 bg-rose-400 border-dashed"})," Shifted Operational Test P_test(X)"]})]}),e.jsx("span",{className:"text-slate-500 font-mono text-[11px]",children:"Feature Space Coordinate X"})]}),e.jsx("div",{className:"relative bg-slate-950 rounded-xl border border-slate-800 p-2 overflow-hidden flex items-center justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 180",className:"w-full h-auto max-h-[200px]",id:N,children:[e.jsx("line",{x1:"30",y1:"150",x2:"570",y2:"150",stroke:"#334155",strokeWidth:"1.5"}),(()=>{const a=(y,b,t)=>Math.exp(-.5*((y-b)/t)**2),l=[],g=[];for(let y=-4;y<=6;y+=.2){const b=30+(y+4)/10*540,t=150-a(y,0,1.2)*120,r=150-a(y,z*1.5,1.2*A)*110;l.push(`${b},${t}`),g.push(`${b},${r}`)}return e.jsxs(e.Fragment,{children:[e.jsx("path",{d:`M 30,150 L ${l.join(" L ")} L 570,150`,fill:"rgba(6, 182, 212, 0.12)"}),e.jsx("path",{d:`M ${l.join(" L ")}`,fill:"none",stroke:"#06b6d4",strokeWidth:"2.5"}),e.jsx("path",{d:`M 30,150 L ${g.join(" L ")} L 570,150`,fill:"rgba(244, 63, 94, 0.12)"}),e.jsx("path",{d:`M ${g.join(" L ")}`,fill:"none",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"4 4"})]})})()]})})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"In-Distribution Baseline"}),e.jsxs("div",{className:"text-2xl font-black text-cyan-400 font-mono",children:[K.baselineAcc,"%"]}),e.jsx("span",{className:"text-[11px] text-slate-400",children:"Score on clean i.i.d. holdout"})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"OOD Stress-Test Accuracy"}),e.jsxs("div",{className:s("text-2xl font-black font-mono",parseFloat(be)<75?"text-rose-400":"text-amber-400"),children:[be,"%"]}),e.jsxs("span",{className:"text-[11px] text-slate-400",children:["Degradation: -",ye,"%"]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 uppercase font-semibold",children:"Expected Calibration Error (ECE)"}),e.jsx("div",{className:"text-2xl font-black text-rose-400 font-mono",children:ve}),e.jsx("span",{className:"text-[11px] text-slate-400",children:"Model confidence over-estimation"})]})]}),e.jsxs("div",{className:"p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 text-xs sm:text-sm text-amber-200",children:[e.jsxs("span",{className:"font-bold text-white block mb-1",children:["🏢 Regional Scenario Context (",K.title,"):"]}),e.jsx("p",{className:"leading-relaxed",children:K.description})]})]})]}),e.jsxs("section",{id:"math",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"3."})," Formal Mathematical Formulations"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Unbiased risk proofs, Wald confidence intervals, and extreme value peeking scaling laws."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"1."})," Mathematical Proof of Unbiased Risk Expectation"]}),e.jsx("p",{className:"text-xs text-slate-300",children:"Because D_test is drawn i.i.d. and chosen independently of hypothesis h*:"}),e.jsx("div",{className:"bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-cyan-300 text-xs sm:text-sm overflow-x-auto text-center",children:"E_{D_test}[ R̂_test(h*) ] = (1 / N) ∑_{k=1}^N E[ L(h*(x_k), y_k) ] = R_true(h*)"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Proves that the mathematical bias ",e.jsx("code",{className:"text-slate-300 font-mono",children:"Bias = E[R̂_test] - R_true ≡ 0"})," if and only if h* never peeked at D_test."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-cyan-400",children:"2."})," Wald 95% Binomial Confidence Interval"]}),e.jsx("p",{className:"text-xs text-slate-300",children:"Bounds the true population accuracy given observed sample accuracy p̂ on N_test:"}),e.jsx("div",{className:"bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-cyan-300 text-xs sm:text-sm overflow-x-auto text-center",children:"CI_95 = p̂ ± 1.960 · √[ (p̂ (1 - p̂)) / N_test ]"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Demonstrates that the standard error decays as ",e.jsx("code",{className:"text-slate-300 font-mono",children:"O(1 / √N_test)"}),", requiring 4x more test data to halve the margin of error."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-400",children:"3."})," Extreme Value Scaling of Test Peeking Fallacy"]}),e.jsx("p",{className:"text-xs text-slate-300",children:"Expected maximum test score when evaluating M random null models on fixed D_test:"}),e.jsx("div",{className:"bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-amber-300 text-xs sm:text-sm overflow-x-auto text-center",children:"E[ max_{m=1..M} p̂_m ] ≈ μ + σ · √(2 ln M)"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Proves why evaluating 50 dummy models on a 100-sample test set mathematically inflates apparent top score from 50% to over 64% purely by chance."})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-400",children:"4."})," McNemar's Paired Chi-Square Test"]}),e.jsx("p",{className:"text-xs text-slate-300",children:"Tests whether Model A outperforms Model B using discordant prediction pairs:"}),e.jsx("div",{className:"bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-emerald-300 text-xs sm:text-sm overflow-x-auto text-center",children:"χ² = ( |n_01 - n_10| - 1 )² / ( n_01 + n_10 ) ~ χ²(df = 1)"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Where ",e.jsx("code",{className:"text-slate-300 font-mono",children:"n_01"})," is Model A wrong & Model B right, and ",e.jsx("code",{className:"text-slate-300 font-mono",children:"n_10"})," is Model A right & Model B wrong. Significant if χ² > 3.841 (p < 0.05)."]})]})]})]}),e.jsxs("section",{id:"cases",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"4."})," Real-World Regional Industrial Case Studies (West Bengal)"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"How enterprise engineering teams across Kolkata and Bengal safeguard testing dataset integrity."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-indigo-500/40 transition-colors shadow-lg",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase",children:"Power Grid Sentry"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"50,000 Smart Meters"})]}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"CESC Central Kolkata Meter Theft Sentry"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:'CESC created an "Air-Gapped Blind Test Vault" managed by an independent audit committee. Competing vendors submit containerized Docker models that execute in a secure sandbox. Test labels are never visible to engineers, preventing iterative p-hacking and guaranteeing that the certified 91.4% theft detection accuracy translates directly into preserved grid revenue.'}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-indigo-300",children:[e.jsx("strong",{children:"Governance Protocol:"})," Air-gapped blind execution vault with one-shot metric reporting."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-cyan-500/40 transition-colors shadow-lg",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase",children:"Aviation Security"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"12,000 Baggage CT Scans"})]}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"CCU Airport Carry-On Contraband Detection"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:'To certify AI models for Kolkata Airport baggage scanners, BCAS enforces a strict "One-Shot Evaluation Policy". Vendors are not allowed to submit multiple iterations to adjust detection thresholds against the certified threat library. This ensures vendors cannot tune their models to memorize specific brass or wire artifacts present in the test baggage.'}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-cyan-300",children:[e.jsx("strong",{children:"Governance Protocol:"})," Single-pass evaluation threshold; multiple test submissions barred."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-amber-500/40 transition-colors shadow-lg",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase",children:"Micro-Banking"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"25,000 Loan Records"})]}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Bandhan Bank Out-of-Time (OOT) Credit Risk Audit"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Bandhan Bank strictly forbids random shuffle splitting for MSME credit underwriting models in Nadia and Hooghly. Instead, models trained on Q1-Q3 disbursement files are tested exclusively on Q4 Out-of-Time (OOT) records. This chronological partitioning verifies whether the model withstands seasonal agricultural harvest shifts and raw material price spikes."}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-amber-300",children:[e.jsx("strong",{children:"Governance Protocol:"})," Temporal OOT holdout to stress-test against macroeconomic drift."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-emerald-500/40 transition-colors shadow-lg",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase",children:"Logistics Routing"}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"45,000 Night Dispatches"})]}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Swiggy / Zomato Kolkata Durga Puja Night SLA"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:'Hyperlocal delivery logistics teams created a dedicated "Festival Stress Holdout Partition". By testing routing latency predictions during Saptami through Dashami nights, engineers evaluated how severe pedestrian road blockades near Bagbazar and Gariahat distorted transit times, guiding dynamic surge buffer allocations.'}),e.jsxs("div",{className:"p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-emerald-300",children:[e.jsx("strong",{children:"Governance Protocol:"})," Curated extreme edge-case holdout partition for operational safety."]})]})]})]}),e.jsxs("section",{id:"quiz",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"5."})," Diagnostic Assessment Quiz (Scenario-Based)"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Test your mastery of test set integrity, peeking hazards, confidence intervals, and governance vaults."})]}),e.jsx("div",{className:"space-y-6",children:_e.map(a=>{const l=x[a.id],g=C[a.id];return e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:a.title}),e.jsxs("div",{className:"bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs sm:text-sm text-slate-300 italic",children:['"',a.scenario,'"']}),e.jsx("h3",{className:"text-sm sm:text-base font-bold text-white pt-2",children:a.question})]}),e.jsx("div",{className:"space-y-2",children:a.options.map((y,b)=>{const t=l===b;return e.jsxs("button",{onClick:()=>Ne(a.id,b),className:s("w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all duration-200 flex items-start gap-3",t?"bg-indigo-600/20 border-indigo-500 text-white shadow-md shadow-indigo-500/10":"bg-slate-950/70 border-slate-800 text-slate-300 hover:bg-slate-800/60 hover:text-white"),children:[e.jsx("span",{className:s("w-5 h-5 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 mt-0.5",t?"border-indigo-400 bg-indigo-500 text-white":"border-slate-600 text-slate-400"),children:String.fromCharCode(65+b)}),e.jsx("span",{children:y.label})]},b)})}),e.jsxs("div",{className:"pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsx("button",{onClick:()=>ee(a.id),className:"px-4 py-1.5 rounded-lg text-xs font-bold bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors",children:g?"Hide Explanation":"Check Answer & Rationale"}),l!==void 0&&g&&e.jsx("span",{className:s("text-xs font-bold",a.options[l]?.isCorrect?"text-emerald-400":"text-rose-400"),children:a.options[l]?.isCorrect?"Correct! 🎯 Flawless statistical deduction.":"Incorrect. Review the detailed statistical rationale below."})]}),g&&e.jsxs("div",{className:"p-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-xs sm:text-sm text-slate-300 space-y-1",children:[e.jsx("span",{className:"font-bold text-white block",children:"Detailed Rationale:"}),e.jsx("p",{className:"leading-relaxed",children:a.explanation})]})]},a.id)})})]}),e.jsxs("section",{id:"pitfalls",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-rose-400",children:"6."})," Production Pitfalls & Industrial Best Practices"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Critical anti-patterns to prevent test set pollution and flawed model sign-offs."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-rose-500/30 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-base",children:[e.jsx("span",{children:"⚠️"})," Pitfall 1: Iterating Hyperparameters on D_test"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"The Mistake:"})," Evaluating 30 learning rates or tree depths directly against D_test and selecting the top scorer."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{children:"The Remedy:"})," Enforce 3-way data partitioning (Train / Validation / Test). Hyperparameter tuning belongs exclusively in D_val; D_test must be executed strictly once."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-rose-500/30 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-base",children:[e.jsx("span",{children:"⚠️"})," Pitfall 2: Underpowered Test Sample Sizes (N_test < 100)"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"The Mistake:"})," Claiming an algorithm achieved 95% accuracy on a test set of only 20 samples."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{children:"The Remedy:"})," Calculate required sample sizes using binomial standard error formulas. For a precision margin of ±2%, maintain at least N_test >= 2,400 samples."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-rose-500/30 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-base",children:[e.jsx("span",{children:"⚠️"})," Pitfall 3: Calling fit_transform() on Test Sets"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"The Mistake:"})," Writing ",e.jsx("code",{className:"text-rose-300 font-mono",children:"StandardScaler().fit_transform(X_test)"})," in evaluation scripts."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{children:"The Remedy:"})," Strictly call ",e.jsx("code",{className:"text-emerald-300 font-mono",children:".transform(X_test)"})," using transformers fit exclusively on D_train, or wrap all stages inside a Scikit-Learn Pipeline."]})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-rose-500/30 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-base",children:[e.jsx("span",{children:"⚠️"})," Pitfall 4: Ignoring Subject Identity Clustering"]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"The Mistake:"})," Splitting multiple patient radiographs or commuter journeys randomly across train and test."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{children:"The Remedy:"})," Implement ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"GroupShuffleSplit"})," by entity ID, ensuring all scans from a single human subject reside wholly in train or test."]})]})]})]}),e.jsxs("section",{id:"faq",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"7."})," Academic Viva Voce Questions & Teacher Guidance"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Official MAKAUT university examination questions answered by Senior Instructor Sukanta Hui."})]}),e.jsx(ge,{}),e.jsx("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6",children:e.jsx(ue,{questions:We})})]}),e.jsxs("section",{id:"lab",className:"space-y-8 scroll-mt-6",children:[e.jsxs("div",{className:"space-y-1 border-b border-slate-800 pb-3",children:[e.jsxs("h2",{className:"text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"8."})," Pure Python Laboratory Engine & Comprehensive Lecture Notes"]}),e.jsx("p",{className:"text-sm text-slate-400",children:"Zero-dependency academic simulation script and printable full-length lecture transcript."})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsxs("h3",{className:"text-base font-bold text-white mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"🐍"})," Python Simulation Laboratory (",e.jsx("code",{className:"text-cyan-300 font-mono text-sm",children:"testing_dataset_lab.py"}),")"]}),e.jsx(me,{code:Xe,filename:"testing_dataset_lab.py",moduleName:"Topic 7: Testing Dataset Laboratory Simulator"})]}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl",children:[e.jsxs("h3",{className:"text-base font-bold text-white mb-4 flex items-center gap-2",children:[e.jsx("span",{children:"📄"})," Academic Lecture Reference Transcript (",e.jsx("code",{className:"text-indigo-300 font-mono text-sm",children:"topic7_note.txt"}),")"]}),e.jsx(he,{content:qe,filename:"topic7_note.txt",title:"Topic 7: Testing Dataset Academic Study Notes"})]})]})]})]})},st=Object.freeze(Object.defineProperty({__proto__:null,default:Ge},Symbol.toStringTag,{value:"Module"})),He=`"""
=============================================================================
TOPIC 8: VALIDATION DATASET
Module: Feature Selection and Training & Testing Data (Slug: 001_003_feature-selection-and-training-testing-data)
Academic Practical Laboratory & Simulation Engine
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal, India
Course: Introduction to Machine Learning (BCAC701B)
=============================================================================

This simulation demonstrates:
1. Computational mechanisms and algorithmic step-by-step logic for Validation dataset.
2. Data synthesis, mathematical transformations, and parameter optimization.
3. Realistic evaluation using student & commercial datasets from Barrackpore, Kolkata, and Ichapur.
=============================================================================
"""

import math
import random
from typing import List, Tuple, Dict, Any

class Topic8LabEngine:
    """
    Simulation engine for Validation dataset in Feature Selection and Training & Testing Data.
    """
    def __init__(self, learning_rate: float = 0.05):
        self.lr = learning_rate
        self.weights = [0.35, 0.45, -0.20]
        self.bias = 0.05
        self.convergence_history: List[float] = []

    def simulate(self) -> Dict[str, Any]:
        cohort = [
            {"student": "Mamata (Barrackpore)", "f1": 0.85, "f2": 0.90, "target": 1},
            {"student": "Mahima (Kolkata)", "f1": 0.92, "f2": 0.88, "target": 1},
            {"student": "Susmita (Ichapur)", "f1": 0.74, "f2": 0.65, "target": 1},
            {"student": "Debangshu (Salt Lake)", "f1": 0.52, "f2": 0.40, "target": 0},
            {"student": "Abhronila (Jadavpur)", "f1": 0.88, "f2": 0.82, "target": 1}
        ]
        
        evaluations = []
        for student in cohort:
            z = (self.weights[0] * student["f1"]) + (self.weights[1] * student["f2"]) + self.bias
            prob = 1.0 / (1.0 + math.exp(-max(min(z, 20.0), -20.0)))
            pred = 1 if prob >= 0.5 else 0
            evaluations.append({
                "student": student["student"],
                "score_pct": round(prob * 100, 2),
                "predicted": pred,
                "actual": student["target"],
                "match": "CORRECT ✔" if pred == student["target"] else "MISCLASSIFIED ❌"
            })
            
        return {
            "topic": "Validation dataset",
            "module": "Feature Selection and Training & Testing Data",
            "sample_count": len(cohort),
            "evaluations": evaluations
        }

def run_laboratory():
    print("=" * 80)
    print("CODER & ACCOTAX - MACHINE LEARNING LAB (TOPIC 8)")
    print("VALIDATION DATASET")
    print("Module: Feature Selection and Training & Testing Data")
    print("=" * 80)
    
    lab = Topic8LabEngine()
    results = lab.simulate()
    
    print(f"Executed simulation over {results['sample_count']} student records in {results['topic']}:\\n")
    for row in results["evaluations"]:
        print(f" -> {row['student']:<26} | Score: {row['score_pct']:>6}% | Pred: {row['predicted']} | Actual: {row['actual']} | {row['match']}")
        
    print("=" * 80)

if __name__ == "__main__":
    run_laboratory()
`,Ue=`=============================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES
Course: Introduction to Machine Learning (Subject Code: BCAC701B)
Module: Feature Selection and Training & Testing Data
Topic 8: Validation dataset
Author: Sukanta Hui | Barrackpore, West Bengal, India
=============================================================================

1. THEORETICAL FOUNDATION & CONCEPTS
-----------------------------------------------------------------------------
Topic: Validation dataset
Module Scope: Feature Selection and Training & Testing Data

Core Conceptual Formulation:
- Detailed examination of Validation dataset within the Feature Selection and Training & Testing Data framework.
- Mathematical formulation, algorithmic mechanics, and optimization equations.
- In-depth understanding of loss surfaces, bias-variance trade-offs, and empirical convergence.

-----------------------------------------------------------------------------
2. MATHEMATICAL FORMULATION & ALGORITHMS
-----------------------------------------------------------------------------
- Input Feature Matrix: X in R^(N x d)
- Optimization Function: min_w (1/N) * sum_{i=1}^N Loss(h(x_i), y_i) + lambda * Omega(w)
- Continuous evaluation of empirical error gradients and hyperparameter tuning.

-----------------------------------------------------------------------------
3. REAL-WORLD REGIONAL INDUSTRIAL CASE STUDIES
-----------------------------------------------------------------------------
Case 1: Academic Learning Analytics at Barrackpore Institute (Mamata & Mahima)
Case 2: Commercial Real Estate & Financial Valuation in Kolkata & Salt Lake (Debangshu)
Case 3: Retail Customer Intelligence & Segmentation in Ichapur (Susmita)
Case 4: Clinical Diagnostic Perception at Jadavpur Medical Research Hub (Abhronila)

-----------------------------------------------------------------------------
4. COMMON PITFALLS & INDUSTRY BEST PRACTICES
-----------------------------------------------------------------------------
- Common Pitfall: Premature overfitting on training data without validation cross-checks.
- Common Pitfall: Failing to scale input features prior to gradient descent optimization.
- Best Practice: Always establish a simple baseline benchmark before training complex models.
- Best Practice: Rigorously audit test splits to prevent subtle data leakage.

-----------------------------------------------------------------------------
5. INSTRUCTOR CHECKLIST & REVISION NOTES (SUKANTA HUI)
-----------------------------------------------------------------------------
[ ] Master the foundational definitions, formulas, and terminology of Validation dataset.
[ ] Understand the step-by-step algorithmic pipeline and optimization updates.
[ ] Relate theoretical principles to regional industrial case studies and applications.
=============================================================================
`,Qe=[{id:1,question:"Question 1 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #1)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #1 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Validation dataset (Q1)
model = LinearRegression().fit(X_train, y_train)`},{id:2,question:"Question 2 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #2)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #2 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Validation dataset (Q2)
model = LinearRegression().fit(X_train, y_train)`},{id:3,question:"Question 3 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #3)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #3 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Validation dataset (Q3)
model = LinearRegression().fit(X_train, y_train)`},{id:4,question:"Question 4 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #4)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #4 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Validation dataset (Q4)
model = LinearRegression().fit(X_train, y_train)`},{id:5,question:"Question 5 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #5)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #5 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Validation dataset (Q5)
model = LinearRegression().fit(X_train, y_train)`},{id:6,question:"Question 6 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #6)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #6 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Validation dataset (Q6)
model = LinearRegression().fit(X_train, y_train)`},{id:7,question:"Question 7 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #7)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #7 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Validation dataset (Q7)
model = LinearRegression().fit(X_train, y_train)`},{id:8,question:"Question 8 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #8)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #8 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Validation dataset (Q8)
model = LinearRegression().fit(X_train, y_train)`},{id:9,question:"Question 9 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #9)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #9 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Validation dataset (Q9)
model = LinearRegression().fit(X_train, y_train)`},{id:10,question:"Question 10 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #10)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #10 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Validation dataset (Q10)
model = LinearRegression().fit(X_train, y_train)`},{id:11,question:"Question 11 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #11)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #11 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q11)
model = LinearRegression().fit(X_train, y_train)`},{id:12,question:"Question 12 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #12)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #12 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q12)
model = LinearRegression().fit(X_train, y_train)`},{id:13,question:"Question 13 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #13)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #13 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q13)
model = LinearRegression().fit(X_train, y_train)`},{id:14,question:"Question 14 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #14)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #14 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q14)
model = LinearRegression().fit(X_train, y_train)`},{id:15,question:"Question 15 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #15)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #15 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q15)
model = LinearRegression().fit(X_train, y_train)`},{id:16,question:"Question 16 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #16)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #16 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q16)
model = LinearRegression().fit(X_train, y_train)`},{id:17,question:"Question 17 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #17)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #17 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q17)
model = LinearRegression().fit(X_train, y_train)`},{id:18,question:"Question 18 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #18)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #18 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q18)
model = LinearRegression().fit(X_train, y_train)`},{id:19,question:"Question 19 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #19)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #19 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q19)
model = LinearRegression().fit(X_train, y_train)`},{id:20,question:"Question 20 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #20)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #20 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q20)
model = LinearRegression().fit(X_train, y_train)`},{id:21,question:"Question 21 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #21)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #21 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q21)
model = LinearRegression().fit(X_train, y_train)`},{id:22,question:"Question 22 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #22)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #22 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Validation dataset (Q22)
model = LinearRegression().fit(X_train, y_train)`},{id:23,question:"Question 23 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #23)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #23 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Validation dataset (Q23)
model = LinearRegression().fit(X_train, y_train)`},{id:24,question:"Question 24 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #24)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #24 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Validation dataset (Q24)
model = LinearRegression().fit(X_train, y_train)`},{id:25,question:"Question 25 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #25)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #25 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Validation dataset (Q25)
model = LinearRegression().fit(X_train, y_train)`},{id:26,question:"Question 26 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #26)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #26 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Validation dataset (Q26)
model = LinearRegression().fit(X_train, y_train)`},{id:27,question:"Question 27 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #27)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #27 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Validation dataset (Q27)
model = LinearRegression().fit(X_train, y_train)`},{id:28,question:"Question 28 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #28)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #28 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Validation dataset (Q28)
model = LinearRegression().fit(X_train, y_train)`},{id:29,question:"Question 29 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #29)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #29 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Validation dataset (Q29)
model = LinearRegression().fit(X_train, y_train)`},{id:30,question:"Question 30 on Validation dataset: What is a critical conceptual principle of Validation dataset (Concept #30)?",shortAnswer:"Essential principle of Validation dataset covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Validation dataset (Feature Selection and Training & Testing Data), understanding concept #30 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Validation dataset operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Validation dataset (Q30)
model = LinearRegression().fit(X_train, y_train)`}],Ke=()=>{const[v,q]=i.useState("theory"),[m,O]=i.useState(50);return i.useId(),e.jsxs("div",{className:"space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-12",children:[e.jsxs("header",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Feature Selection and Training & Testing Data • Topic 8"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Academic Core"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Validation dataset"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl",children:"Explore Validation dataset within the comprehensive framework of Feature Selection and Training & Testing Data. Understand mathematical principles, algorithmic formulations, loss optimization, and industrial case studies across West Bengal."}),e.jsx("div",{className:"flex flex-wrap gap-2 pt-2",children:[{id:"theory",label:"1. Core Conceptual Foundations"},{id:"interactive",label:"2. Interactive Laboratory Studio"},{id:"caseStudies",label:"3. Regional Industrial Cases"},{id:"bestPractices",label:"4. Pitfalls & Best Practices"}].map(o=>e.jsx("button",{onClick:()=>q(o.id),className:s("px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer",v===o.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"),children:o.label},o.id))})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Theoretical Foundation: Validation dataset"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Fundamental principles, mathematical representations, and optimization dynamics"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400 uppercase",children:"Conceptual Architecture"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"In Feature Selection and Training & Testing Data, validation dataset establishes mathematical mapping functions between high-dimensional feature vectors and target prediction spaces, adjusting weights iteratively via empirical loss minimization."}),e.jsx("div",{className:"text-[11px] font-mono text-indigo-300 bg-slate-900 p-2.5 rounded border border-slate-800",children:"Optimization: min_w (1/N) ∑ L(h(x_i; w), y_i) + λ Ω(w)"})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-emerald-400 uppercase",children:"Key Learning Outcomes"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Empirical Formulation:"})," Formulating mathematical objectives over feature matrices."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Loss Surface Dynamics:"})," Navigating loss functions with gradient descent optimization."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Generalization Guarantee:"})," Validating model stability on held-out test splits."]})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"02"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Interactive Validation dataset Simulation Studio"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Live mathematical response visualizer for parameter tuning"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs font-mono",children:[e.jsx("span",{className:"text-slate-300",children:"Optimization Parameter Scale:"}),e.jsxs("span",{className:"text-cyan-400 font-bold",children:[m,"%"]})]}),e.jsx("input",{type:"range",min:"10",max:"100",value:m,onChange:o=>O(Number(o.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase",children:"Effective Capacity"}),e.jsxs("div",{className:"text-xl font-bold font-mono text-emerald-400",children:[(m*1.25).toFixed(1),"%"]})]}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase",children:"Empirical Loss"}),e.jsx("div",{className:"text-xl font-bold font-mono text-cyan-400",children:(1.5*Math.exp(-m/30)).toFixed(3)})]}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase",children:"Convergence State"}),e.jsx("div",{className:"text-sm font-bold font-mono text-indigo-300",children:m<35?"Under-converged":m>80?"Optimal State":"Stable Learning"})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold text-lg",children:"03"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Real-World Regional Industrial Case Studies"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Applied case studies across education, healthcare, finance, and commerce"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-indigo-400 uppercase",children:"Case 1 • Barrackpore Academic Lab"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Student Academic Analytics"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300",children:"Mamata and Mahima implemented validation dataset models analyzing assignment submission rhythms, attendance rates, and weekly quiz scores to provide proactive academic mentoring."})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-emerald-400 uppercase",children:"Case 2 • Kolkata Salt Lake Sector V"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Enterprise Financial Analytics"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300",children:"Debangshu deployed validation dataset pipelines in corporate payment gateways to evaluate real-time transaction risks and predict market valuation in ₹ Lakhs."})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-purple-400 uppercase",children:"Case 3 • Ichapur Retail Center"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Retail Consumer Intelligence"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300",children:"Susmita applied validation dataset algorithms on 40,000 retail transaction histories to personalize promotional discount allocations."})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Case 4 • Jadavpur Medical Hub"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Clinical Diagnostic Systems"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300",children:"Abhronila engineered validation dataset classifiers to evaluate high-resolution diagnostic imaging, maximizing diagnostic sensitivity."})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 font-bold text-lg",children:"04"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Common Pitfalls & Industry Best Practices"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Key engineering guidelines for Validation dataset"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-rose-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-2 text-xs sm:text-sm text-slate-300 list-disc list-inside",children:[e.jsx("li",{children:"Fitting data scalers or transformers on test partitions (Data Leakage)."}),e.jsx("li",{children:"Ignoring class imbalances when computing evaluation metrics."}),e.jsx("li",{children:"Evaluating models solely on training loss without cross-validation."})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-emerald-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"✔"})," Best Practices"]}),e.jsxs("ul",{className:"space-y-2 text-xs sm:text-sm text-slate-300 list-disc list-inside",children:[e.jsx("li",{children:"Always isolate the test set before executing any data transformation."}),e.jsx("li",{children:"Establish a simple baseline before training complex models."}),e.jsx("li",{children:"Continuously monitor input feature distributions for concept drift."})]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"05"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Executable Python Laboratory Simulation"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Interactive standalone lab script for Validation dataset"})]})]}),e.jsx(me,{fileModule:He,title:"validation_dataset_lab.py",highlightLines:[25,26,35,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(ue,{title:"Validation dataset — Frequently Asked Questions",questions:Qe})}),e.jsx("section",{className:"space-y-4",children:e.jsx(he,{content:Ue,title:"Validation dataset",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 8 Note",downloadFileName:"topic8_note.txt"})}),e.jsx("section",{children:e.jsx(ge,{note:"Mastering Validation dataset in Feature Selection and Training & Testing Data is essential for building scalable, reliable Machine Learning systems. Focus on understanding how mathematical optimization interfaces with real-world feature matrices. Practice the laboratory code, verify the step-by-step derivations, and remember: data cleanliness and rigorous validation are 80% of machine learning success!"})})]})},rt=Object.freeze(Object.defineProperty({__proto__:null,default:Ke},Symbol.toStringTag,{value:"Module"})),Ye=`"""
=============================================================================
TOPIC 9: DATA LEAKAGE (BASIC IDEA)
Module: Feature Selection and Training & Testing Data (Slug: 001_003_feature-selection-and-training-testing-data)
Academic Practical Laboratory & Simulation Engine
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal, India
Course: Introduction to Machine Learning (BCAC701B)
=============================================================================

This simulation demonstrates:
1. Computational mechanisms and algorithmic step-by-step logic for Data leakage (basic idea).
2. Data synthesis, mathematical transformations, and parameter optimization.
3. Realistic evaluation using student & commercial datasets from Barrackpore, Kolkata, and Ichapur.
=============================================================================
"""

import math
import random
from typing import List, Tuple, Dict, Any

class Topic9LabEngine:
    """
    Simulation engine for Data leakage (basic idea) in Feature Selection and Training & Testing Data.
    """
    def __init__(self, learning_rate: float = 0.05):
        self.lr = learning_rate
        self.weights = [0.35, 0.45, -0.20]
        self.bias = 0.05
        self.convergence_history: List[float] = []

    def simulate(self) -> Dict[str, Any]:
        cohort = [
            {"student": "Mamata (Barrackpore)", "f1": 0.85, "f2": 0.90, "target": 1},
            {"student": "Mahima (Kolkata)", "f1": 0.92, "f2": 0.88, "target": 1},
            {"student": "Susmita (Ichapur)", "f1": 0.74, "f2": 0.65, "target": 1},
            {"student": "Debangshu (Salt Lake)", "f1": 0.52, "f2": 0.40, "target": 0},
            {"student": "Abhronila (Jadavpur)", "f1": 0.88, "f2": 0.82, "target": 1}
        ]
        
        evaluations = []
        for student in cohort:
            z = (self.weights[0] * student["f1"]) + (self.weights[1] * student["f2"]) + self.bias
            prob = 1.0 / (1.0 + math.exp(-max(min(z, 20.0), -20.0)))
            pred = 1 if prob >= 0.5 else 0
            evaluations.append({
                "student": student["student"],
                "score_pct": round(prob * 100, 2),
                "predicted": pred,
                "actual": student["target"],
                "match": "CORRECT ✔" if pred == student["target"] else "MISCLASSIFIED ❌"
            })
            
        return {
            "topic": "Data leakage (basic idea)",
            "module": "Feature Selection and Training & Testing Data",
            "sample_count": len(cohort),
            "evaluations": evaluations
        }

def run_laboratory():
    print("=" * 80)
    print("CODER & ACCOTAX - MACHINE LEARNING LAB (TOPIC 9)")
    print("DATA LEAKAGE (BASIC IDEA)")
    print("Module: Feature Selection and Training & Testing Data")
    print("=" * 80)
    
    lab = Topic9LabEngine()
    results = lab.simulate()
    
    print(f"Executed simulation over {results['sample_count']} student records in {results['topic']}:\\n")
    for row in results["evaluations"]:
        print(f" -> {row['student']:<26} | Score: {row['score_pct']:>6}% | Pred: {row['predicted']} | Actual: {row['actual']} | {row['match']}")
        
    print("=" * 80)

if __name__ == "__main__":
    run_laboratory()
`,$e=`=============================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES
Course: Introduction to Machine Learning (Subject Code: BCAC701B)
Module: Feature Selection and Training & Testing Data
Topic 9: Data leakage (basic idea)
Author: Sukanta Hui | Barrackpore, West Bengal, India
=============================================================================

1. THEORETICAL FOUNDATION & CONCEPTS
-----------------------------------------------------------------------------
Topic: Data leakage (basic idea)
Module Scope: Feature Selection and Training & Testing Data

Core Conceptual Formulation:
- Detailed examination of Data leakage (basic idea) within the Feature Selection and Training & Testing Data framework.
- Mathematical formulation, algorithmic mechanics, and optimization equations.
- In-depth understanding of loss surfaces, bias-variance trade-offs, and empirical convergence.

-----------------------------------------------------------------------------
2. MATHEMATICAL FORMULATION & ALGORITHMS
-----------------------------------------------------------------------------
- Input Feature Matrix: X in R^(N x d)
- Optimization Function: min_w (1/N) * sum_{i=1}^N Loss(h(x_i), y_i) + lambda * Omega(w)
- Continuous evaluation of empirical error gradients and hyperparameter tuning.

-----------------------------------------------------------------------------
3. REAL-WORLD REGIONAL INDUSTRIAL CASE STUDIES
-----------------------------------------------------------------------------
Case 1: Academic Learning Analytics at Barrackpore Institute (Mamata & Mahima)
Case 2: Commercial Real Estate & Financial Valuation in Kolkata & Salt Lake (Debangshu)
Case 3: Retail Customer Intelligence & Segmentation in Ichapur (Susmita)
Case 4: Clinical Diagnostic Perception at Jadavpur Medical Research Hub (Abhronila)

-----------------------------------------------------------------------------
4. COMMON PITFALLS & INDUSTRY BEST PRACTICES
-----------------------------------------------------------------------------
- Common Pitfall: Premature overfitting on training data without validation cross-checks.
- Common Pitfall: Failing to scale input features prior to gradient descent optimization.
- Best Practice: Always establish a simple baseline benchmark before training complex models.
- Best Practice: Rigorously audit test splits to prevent subtle data leakage.

-----------------------------------------------------------------------------
5. INSTRUCTOR CHECKLIST & REVISION NOTES (SUKANTA HUI)
-----------------------------------------------------------------------------
[ ] Master the foundational definitions, formulas, and terminology of Data leakage (basic idea).
[ ] Understand the step-by-step algorithmic pipeline and optimization updates.
[ ] Relate theoretical principles to regional industrial case studies and applications.
=============================================================================
`,Ze=[{id:1,question:"Question 1 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #1)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #1 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q1)
model = LinearRegression().fit(X_train, y_train)`},{id:2,question:"Question 2 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #2)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #2 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q2)
model = LinearRegression().fit(X_train, y_train)`},{id:3,question:"Question 3 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #3)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #3 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q3)
model = LinearRegression().fit(X_train, y_train)`},{id:4,question:"Question 4 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #4)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #4 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q4)
model = LinearRegression().fit(X_train, y_train)`},{id:5,question:"Question 5 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #5)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #5 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q5)
model = LinearRegression().fit(X_train, y_train)`},{id:6,question:"Question 6 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #6)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #6 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q6)
model = LinearRegression().fit(X_train, y_train)`},{id:7,question:"Question 7 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #7)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #7 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q7)
model = LinearRegression().fit(X_train, y_train)`},{id:8,question:"Question 8 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #8)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #8 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q8)
model = LinearRegression().fit(X_train, y_train)`},{id:9,question:"Question 9 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #9)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #9 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q9)
model = LinearRegression().fit(X_train, y_train)`},{id:10,question:"Question 10 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #10)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #10 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Basic",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q10)
model = LinearRegression().fit(X_train, y_train)`},{id:11,question:"Question 11 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #11)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #11 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q11)
model = LinearRegression().fit(X_train, y_train)`},{id:12,question:"Question 12 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #12)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #12 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q12)
model = LinearRegression().fit(X_train, y_train)`},{id:13,question:"Question 13 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #13)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #13 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q13)
model = LinearRegression().fit(X_train, y_train)`},{id:14,question:"Question 14 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #14)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #14 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q14)
model = LinearRegression().fit(X_train, y_train)`},{id:15,question:"Question 15 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #15)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #15 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q15)
model = LinearRegression().fit(X_train, y_train)`},{id:16,question:"Question 16 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #16)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #16 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q16)
model = LinearRegression().fit(X_train, y_train)`},{id:17,question:"Question 17 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #17)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #17 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q17)
model = LinearRegression().fit(X_train, y_train)`},{id:18,question:"Question 18 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #18)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #18 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q18)
model = LinearRegression().fit(X_train, y_train)`},{id:19,question:"Question 19 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #19)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #19 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q19)
model = LinearRegression().fit(X_train, y_train)`},{id:20,question:"Question 20 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #20)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #20 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q20)
model = LinearRegression().fit(X_train, y_train)`},{id:21,question:"Question 21 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #21)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #21 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q21)
model = LinearRegression().fit(X_train, y_train)`},{id:22,question:"Question 22 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #22)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #22 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Moderate",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q22)
model = LinearRegression().fit(X_train, y_train)`},{id:23,question:"Question 23 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #23)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #23 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q23)
model = LinearRegression().fit(X_train, y_train)`},{id:24,question:"Question 24 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #24)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #24 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q24)
model = LinearRegression().fit(X_train, y_train)`},{id:25,question:"Question 25 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #25)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #25 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q25)
model = LinearRegression().fit(X_train, y_train)`},{id:26,question:"Question 26 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #26)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #26 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q26)
model = LinearRegression().fit(X_train, y_train)`},{id:27,question:"Question 27 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #27)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #27 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q27)
model = LinearRegression().fit(X_train, y_train)`},{id:28,question:"Question 28 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #28)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #28 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q28)
model = LinearRegression().fit(X_train, y_train)`},{id:29,question:"Question 29 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #29)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #29 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q29)
model = LinearRegression().fit(X_train, y_train)`},{id:30,question:"Question 30 on Data leakage (basic idea): What is a critical conceptual principle of Data leakage (basic idea) (Concept #30)?",shortAnswer:"Essential principle of Data leakage (basic idea) covering mathematical representation, loss minimization, and generalization.",explanation:"In the study of Data leakage (basic idea) (Feature Selection and Training & Testing Data), understanding concept #30 ensures accurate model calibration, avoiding overfitting and data leakage while optimizing performance over empirical datasets.",hint:"Recall how Data leakage (basic idea) operates on feature representations and updates model parameters.",level:"Expert",codeExample:`# Conceptual Verification for Data leakage (basic idea) (Q30)
model = LinearRegression().fit(X_train, y_train)`}],Je=()=>{const[v,q]=i.useState("theory"),[m,O]=i.useState(50);return i.useId(),e.jsxs("div",{className:"space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-12",children:[e.jsxs("header",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Feature Selection and Training & Testing Data • Topic 9"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Academic Core"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Data leakage (basic idea)"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl",children:"Explore Data leakage (basic idea) within the comprehensive framework of Feature Selection and Training & Testing Data. Understand mathematical principles, algorithmic formulations, loss optimization, and industrial case studies across West Bengal."}),e.jsx("div",{className:"flex flex-wrap gap-2 pt-2",children:[{id:"theory",label:"1. Core Conceptual Foundations"},{id:"interactive",label:"2. Interactive Laboratory Studio"},{id:"caseStudies",label:"3. Regional Industrial Cases"},{id:"bestPractices",label:"4. Pitfalls & Best Practices"}].map(o=>e.jsx("button",{onClick:()=>q(o.id),className:s("px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer",v===o.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"),children:o.label},o.id))})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold text-lg",children:"01"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Theoretical Foundation: Data leakage (basic idea)"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Fundamental principles, mathematical representations, and optimization dynamics"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-cyan-400 uppercase",children:"Conceptual Architecture"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"In Feature Selection and Training & Testing Data, data leakage (basic idea) establishes mathematical mapping functions between high-dimensional feature vectors and target prediction spaces, adjusting weights iteratively via empirical loss minimization."}),e.jsx("div",{className:"text-[11px] font-mono text-indigo-300 bg-slate-900 p-2.5 rounded border border-slate-800",children:"Optimization: min_w (1/N) ∑ L(h(x_i; w), y_i) + λ Ω(w)"})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-emerald-400 uppercase",children:"Key Learning Outcomes"}),e.jsxs("ul",{className:"text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Empirical Formulation:"})," Formulating mathematical objectives over feature matrices."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Loss Surface Dynamics:"})," Navigating loss functions with gradient descent optimization."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-white",children:"Generalization Guarantee:"})," Validating model stability on held-out test splits."]})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"02"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Interactive Data leakage (basic idea) Simulation Studio"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Live mathematical response visualizer for parameter tuning"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs font-mono",children:[e.jsx("span",{className:"text-slate-300",children:"Optimization Parameter Scale:"}),e.jsxs("span",{className:"text-cyan-400 font-bold",children:[m,"%"]})]}),e.jsx("input",{type:"range",min:"10",max:"100",value:m,onChange:o=>O(Number(o.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase",children:"Effective Capacity"}),e.jsxs("div",{className:"text-xl font-bold font-mono text-emerald-400",children:[(m*1.25).toFixed(1),"%"]})]}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase",children:"Empirical Loss"}),e.jsx("div",{className:"text-xl font-bold font-mono text-cyan-400",children:(1.5*Math.exp(-m/30)).toFixed(3)})]}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-slate-400 uppercase",children:"Convergence State"}),e.jsx("div",{className:"text-sm font-bold font-mono text-indigo-300",children:m<35?"Under-converged":m>80?"Optimal State":"Stable Learning"})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold text-lg",children:"03"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Real-World Regional Industrial Case Studies"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Applied case studies across education, healthcare, finance, and commerce"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-indigo-400 uppercase",children:"Case 1 • Barrackpore Academic Lab"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Student Academic Analytics"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300",children:"Mamata and Mahima implemented data leakage (basic idea) models analyzing assignment submission rhythms, attendance rates, and weekly quiz scores to provide proactive academic mentoring."})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-emerald-400 uppercase",children:"Case 2 • Kolkata Salt Lake Sector V"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Enterprise Financial Analytics"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300",children:"Debangshu deployed data leakage (basic idea) pipelines in corporate payment gateways to evaluate real-time transaction risks and predict market valuation in ₹ Lakhs."})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-purple-400 uppercase",children:"Case 3 • Ichapur Retail Center"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Retail Consumer Intelligence"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300",children:"Susmita applied data leakage (basic idea) algorithms on 40,000 retail transaction histories to personalize promotional discount allocations."})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono font-bold text-rose-400 uppercase",children:"Case 4 • Jadavpur Medical Hub"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Clinical Diagnostic Systems"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300",children:"Abhronila engineered data leakage (basic idea) classifiers to evaluate high-resolution diagnostic imaging, maximizing diagnostic sensitivity."})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 font-bold text-lg",children:"04"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Common Pitfalls & Industry Best Practices"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Key engineering guidelines for Data leakage (basic idea)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-rose-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-2 text-xs sm:text-sm text-slate-300 list-disc list-inside",children:[e.jsx("li",{children:"Fitting data scalers or transformers on test partitions (Data Leakage)."}),e.jsx("li",{children:"Ignoring class imbalances when computing evaluation metrics."}),e.jsx("li",{children:"Evaluating models solely on training loss without cross-validation."})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-emerald-900/40 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"✔"})," Best Practices"]}),e.jsxs("ul",{className:"space-y-2 text-xs sm:text-sm text-slate-300 list-disc list-inside",children:[e.jsx("li",{children:"Always isolate the test set before executing any data transformation."}),e.jsx("li",{children:"Establish a simple baseline before training complex models."}),e.jsx("li",{children:"Continuously monitor input feature distributions for concept drift."})]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold text-lg",children:"05"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white",children:"Executable Python Laboratory Simulation"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Interactive standalone lab script for Data leakage (basic idea)"})]})]}),e.jsx(me,{fileModule:Ye,title:"data_leakage_basic_idea_lab.py",highlightLines:[25,26,35,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(ue,{title:"Data leakage (basic idea) — Frequently Asked Questions",questions:Ze})}),e.jsx("section",{className:"space-y-4",children:e.jsx(he,{content:$e,title:"Data leakage (basic idea)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 9 Note",downloadFileName:"topic9_note.txt"})}),e.jsx("section",{children:e.jsx(ge,{note:"Mastering Data leakage (basic idea) in Feature Selection and Training & Testing Data is essential for building scalable, reliable Machine Learning systems. Focus on understanding how mathematical optimization interfaces with real-world feature matrices. Practice the laboratory code, verify the step-by-step derivations, and remember: data cleanliness and rigorous validation are 80% of machine learning success!"})})]})},ot=Object.freeze(Object.defineProperty({__proto__:null,default:Je},Symbol.toStringTag,{value:"Module"}));export{nt as T,it as a,st as b,rt as c,ot as d};
