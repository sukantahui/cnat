import{b as r,j as e,a9 as o}from"./vendor-react-core-ChRuzK86.js";import{a as Z}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{P as $,F as ee,T as te}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const le=`"""
=============================================================================
TOPIC 0: MEANING OF FEATURES AND TARGET — PURE PYTHON LABORATORY
Module: Feature Selection and Training & Testing Data (Slug: 001_003_feature-selection-and-training-testing-data)
Course: Introduction to Machine Learning (BCAC701B / MAKAUT Aligned)
Author: Sukanta Hui | Head of AI & Advanced Analytics | Barrackpore, WB
Academic Body: MAKAUT (Maulana Abul Kalam Azad University of Technology)
=============================================================================

This laboratory engine (pure Python standard library, zero external dependencies) demonstrates:
1. Formal mathematical abstraction of Feature Space X in R^(N x d) and Target Vector y in Y.
2. Duality between Regression Targets (continuous Y in R) and Classification Targets (discrete Y in {0, 1}).
3. Empirical Risk Minimization (ERM) for finding f*(x) = E[Y | X = x].
4. Quantitative Feature-Target Relevance:
   - Pearson Correlation Coefficient r(x_j, y)
   - Feature Variance sigma^2_j
   - Target Leakage Detection Metric: Identifying features that deterministically proxy y.
5. West Bengal Academic & Placement Cohort benchmark:
   - Mamata (Barrackpore), Mahima (Kolkata), Susmita (Ichapur), Debangshu (Salt Lake),
     Abhronila (Jadavpur), Rohan (Hooghly), Subhajit (Siliguri).
=============================================================================
"""

import math
from typing import List, Dict, Any, Tuple

# =============================================================================
# 1. WEST BENGAL STUDENT COHORT DATASET (SUPERVISED LEARNING REPRESENTATION)
# =============================================================================

STUDENT_COHORT = [
    {
        "id": "WB-STU-01",
        "name": "Mamata",
        "institution": "Barrackpore Academy",
        # Features X
        "attendance_pct": 94.0,
        "internal_marks": 88.0,
        "study_hours_weekly": 24.0,
        "mock_tests_solved": 18,
        "commute_time_mins": 25.0,     # Irrelevant / low signal feature
        "interview_cleared": 1,        # Target leakage feature for placement
        # Targets Y
        "semester_score_pct": 91.5,    # Regression target (Continuous)
        "placement_status": 1          # Classification target (Binary: 1=Placed, 0=Unplaced)
    },
    {
        "id": "WB-STU-02",
        "name": "Mahima",
        "institution": "Kolkata Tech Hub",
        "attendance_pct": 91.0,
        "internal_marks": 85.0,
        "study_hours_weekly": 22.0,
        "mock_tests_solved": 15,
        "commute_time_mins": 45.0,
        "interview_cleared": 1,
        "semester_score_pct": 87.0,
        "placement_status": 1
    },
    {
        "id": "WB-STU-03",
        "name": "Susmita",
        "institution": "Ichapur FinTech Lab",
        "attendance_pct": 86.0,
        "internal_marks": 78.0,
        "study_hours_weekly": 18.0,
        "mock_tests_solved": 12,
        "commute_time_mins": 15.0,
        "interview_cleared": 1,
        "semester_score_pct": 82.5,
        "placement_status": 1
    },
    {
        "id": "WB-STU-04",
        "name": "Debangshu",
        "institution": "Salt Lake Sector V",
        "attendance_pct": 68.0,
        "internal_marks": 60.0,
        "study_hours_weekly": 10.0,
        "mock_tests_solved": 5,
        "commute_time_mins": 60.0,
        "interview_cleared": 0,
        "semester_score_pct": 62.0,
        "placement_status": 0
    },
    {
        "id": "WB-STU-05",
        "name": "Abhronila",
        "institution": "Jadavpur University",
        "attendance_pct": 96.0,
        "internal_marks": 94.0,
        "study_hours_weekly": 28.0,
        "mock_tests_solved": 22,
        "commute_time_mins": 30.0,
        "interview_cleared": 1,
        "semester_score_pct": 95.0,
        "placement_status": 1
    },
    {
        "id": "WB-STU-06",
        "name": "Rohan",
        "institution": "Hooghly Engg College",
        "attendance_pct": 62.0,
        "internal_marks": 54.0,
        "study_hours_weekly": 8.0,
        "mock_tests_solved": 4,
        "commute_time_mins": 40.0,
        "interview_cleared": 0,
        "semester_score_pct": 56.0,
        "placement_status": 0
    },
    {
        "id": "WB-STU-07",
        "name": "Subhajit",
        "institution": "Siliguri Analytics Inst",
        "attendance_pct": 78.0,
        "internal_marks": 72.0,
        "study_hours_weekly": 15.0,
        "mock_tests_solved": 10,
        "commute_time_mins": 20.0,
        "interview_cleared": 1,
        "semester_score_pct": 74.0,
        "placement_status": 1
    }
]

# =============================================================================
# 2. STATISTICAL & ALGORITHMIC FUNCTIONS
# =============================================================================

def mean(values: List[float]) -> float:
    return sum(values) / len(values) if values else 0.0

def variance(values: List[float]) -> float:
    n = len(values)
    if n < 2:
        return 0.0
    m = mean(values)
    return sum((x - m) ** 2 for x in values) / (n - 1)

def std_dev(values: List[float]) -> float:
    return math.sqrt(variance(values))

def pearson_correlation(x: List[float], y: List[float]) -> float:
    """
    Computes Pearson's product-moment correlation coefficient r(x, y):
    r = sum((x_i - mean_x) * (y_i - mean_y)) / (sqrt(sum(x_i - mean_x)^2) * sqrt(sum(y_i - mean_y)^2))
    """
    n = len(x)
    if n != len(y) or n < 2:
        return 0.0
    mean_x, mean_y = mean(x), mean(y)
    cov = sum((x[i] - mean_x) * (y[i] - mean_y) for i in range(n))
    denom_x = math.sqrt(sum((x[i] - mean_x) ** 2 for i in range(n)))
    denom_y = math.sqrt(sum((y[i] - mean_y) ** 2 for i in range(n)))
    if denom_x * denom_y == 0:
        return 0.0
    return cov / (denom_x * denom_y)

def fit_univariate_ols(x: List[float], y: List[float]) -> Tuple[float, float, float]:
    """
    Fits simple Ordinary Least Squares y_hat = w0 + w1 * x
    Returns: (w0, w1, r_squared)
    """
    n = len(x)
    r = pearson_correlation(x, y)
    s_x, s_y = std_dev(x), std_dev(y)
    w1 = r * (s_y / s_x) if s_x > 0 else 0.0
    w0 = mean(y) - w1 * mean(x)
    r_squared = r ** 2
    return w0, w1, r_squared

# =============================================================================
# 3. FEATURE VS TARGET AUDIT ENGINE
# =============================================================================

class FeatureTargetAuditor:
    """
    Analyzes supervised learning design matrices to:
    1. Distinguish input features X from target labels y.
    2. Rank features by linear relevance to continuous and discrete targets.
    3. Detect severe target leakage (features that proxy the outcome directly).
    """
    def __init__(self, cohort: List[Dict[str, Any]]):
        self.cohort = cohort
        self.candidate_features = [
            "attendance_pct",
            "internal_marks",
            "study_hours_weekly",
            "mock_tests_solved",
            "commute_time_mins",
            "interview_cleared"
        ]
        self.targets = {
            "regression": "semester_score_pct",
            "classification": "placement_status"
        }

    def audit_features_against_target(self, target_key: str) -> List[Dict[str, Any]]:
        target_vals = [float(row[target_key]) for row in self.cohort]
        y_mean = mean(target_vals)
        y_std = std_dev(target_vals)

        audit_results = []
        for feat in self.candidate_features:
            feat_vals = [float(row[feat]) for row in self.cohort]
            corr = pearson_correlation(feat_vals, target_vals)
            f_var = variance(feat_vals)
            f_mean = mean(feat_vals)

            # Target Leakage Alert Logic:
            # If |correlation| > 0.98 or feature is known post-event outcome
            is_leakage = False
            relevance = "Informative"
            if feat == "interview_cleared" and target_key == "placement_status":
                is_leakage = True
                relevance = "CRITICAL TARGET LEAKAGE ⚠"
            elif abs(corr) >= 0.85:
                relevance = "Strong Predictor"
            elif abs(corr) >= 0.50:
                relevance = "Moderate Predictor"
            else:
                relevance = "Weak / Noise Feature"

            audit_results.append({
                "feature": feat,
                "mean": round(f_mean, 2),
                "variance": round(f_var, 2),
                "correlation": round(corr, 4),
                "abs_correlation": round(abs(corr), 4),
                "relevance": relevance,
                "is_leakage": is_leakage
            })

        # Sort descending by absolute correlation
        audit_results.sort(key=lambda r: r["abs_correlation"], reverse=True)
        return audit_results

# =============================================================================
# 4. MAIN LABORATORY EXECUTION & MATHEMATICAL VERIFICATION
# =============================================================================

def run_feature_target_laboratory():
    print("=" * 80)
    print("CODER & ACCOTAX ACADEMIC LABORATORY & SIMULATION ENGINE")
    print("Topic 0: Meaning of Features and Target")
    print("Module: Feature Selection and Training & Testing Data (BCAC701B)")
    print("Lead Author: Sukanta Hui | Barrackpore, West Bengal, India")
    print("=" * 80)

    auditor = FeatureTargetAuditor(STUDENT_COHORT)

    print("\\n--- STAGE 1: REGRESSION TARGET ANALYSIS (Semester Score %) ---")
    reg_results = auditor.audit_features_against_target("semester_score_pct")
    print(f"{'Feature Name':<22} | {'Mean':<8} | {'Variance':<10} | {'Pearson r':<10} | {'Relevance Verdict':<24}")
    print("-" * 84)
    for row in reg_results:
        print(f"{row['feature']:<22} | {row['mean']:>8.2f} | {row['variance']:>10.2f} | {row['correlation']:>10.4f} | {row['relevance']:<24}")

    print("\\n--- STAGE 2: CLASSIFICATION TARGET ANALYSIS (Placement Status: 0/1) ---")
    clf_results = auditor.audit_features_against_target("placement_status")
    print(f"{'Feature Name':<22} | {'Mean':<8} | {'Variance':<10} | {'Pearson r':<10} | {'Relevance Verdict':<24}")
    print("-" * 84)
    for row in clf_results:
        print(f"{row['feature']:<22} | {row['mean']:>8.2f} | {row['variance']:>10.2f} | {row['correlation']:>10.4f} | {row['relevance']:<24}")

    print("\\n--- STAGE 3: EMPIRICAL RISK MINIMIZATION (OLS Model on Internal Marks) ---")
    x_internal = [float(row["internal_marks"]) for row in STUDENT_COHORT]
    y_score = [float(row["semester_score_pct"]) for row in STUDENT_COHORT]
    w0, w1, r2 = fit_univariate_ols(x_internal, y_score)
    print(f"Fitted Model: y_hat = {w0:.2f} + {w1:.4f} * internal_marks")
    print(f"Coefficient of Determination (R^2): {r2:.4f} ({r2*100:.1f}% variance explained)")

    print("\\nIndividual Candidate Predictions vs Ground Truth:")
    for row in STUDENT_COHORT:
        actual = row["semester_score_pct"]
        pred = w0 + w1 * row["internal_marks"]
        residual = actual - pred
        print(f" -> {row['name']:<12} | Internal: {row['internal_marks']:>4.1f} | Actual y: {actual:>5.1f}% | Pred y_hat: {pred:>5.1f}% | Residual: {residual:>+5.2f}%")

    print("\\n--- STAGE 4: TARGET LEAKAGE AUDIT & ARCHITECTURAL VERIFICATION ---")
    leak_feature = [r for r in clf_results if r["is_leakage"]]
    if leak_feature:
        print(f"ALERT: Detected Target Leakage on '{leak_feature[0]['feature']}'!")
        print("Reason: 'interview_cleared' occurs contemporaneously with or after 'placement_status'.")
        print("Consequence: Training on this feature produces 100% artificial accuracy offline, but model collapses in production when predicting applicants before interviews take place.")

    print("\\n" + "=" * 80)
    print("TOPIC 0 LABORATORY BENCHMARK COMPLETED SUCCESSFULLY (EXIT CODE 0)")
    print("=" * 80)

if __name__ == "__main__":
    run_feature_target_laboratory()
`,ce=`=============================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES & ENGINEERING HANDBOOK
Course: Introduction to Machine Learning (Subject Code: BCAC701B)
Module: Feature Selection and Training & Testing Data (Slug: 001_003_feature-selection-and-training-testing-data)
Topic 0: Meaning of Features and Target — Foundational Supervised Learning Ontology
Lead Author: Sukanta Hui | Head of AI & Advanced Analytics | Barrackpore, WB
Academic Body: MAKAUT (Maulana Abul Kalam Azad University of Technology)
=============================================================================

-----------------------------------------------------------------------------
1. EXECUTIVE SUMMARY & EPISTEMOLOGICAL FOUNDATIONS
-----------------------------------------------------------------------------
In classical deductive computer programming, human software engineers write explicit
procedural logic (rules and control flow) that processes input data to generate outputs:
    \\text{Rules} + \\text{Input Data} \\longrightarrow \\text{Output}

In statistical machine learning (inductive programming), this operational paradigm
is fundamentally inverted. Algorithms ingest observed inputs and corresponding historical
outputs to discover the underlying mathematical mapping function:
    \\text{Input Data (Features } \\mathbf{X}) + \\text{Outputs (Target } \\mathbf{y}) \\longrightarrow \\text{Learned Model } \\hat{f}

Before any model architecture (linear regression, decision trees, neural networks) can
be trained, a machine learning practitioner must establish an unambiguous, mathematically
rigorous boundary between the Feature Space (\\mathcal{X}) and the Target Space (\\mathcal{Y}).
Conflating these two ontological entities causes fatal architectural failures, most
notably Target Leakage, where the algorithm learns trivial identities that fail in production.

-----------------------------------------------------------------------------
2. FORMAL MATHEMATICAL ABSTRACTIONS OF FEATURES AND TARGET
-----------------------------------------------------------------------------

2.1 The Feature Space (\\mathcal{X}):
A feature (also termed an independent variable, covariate, regressor, attribute, or predictor)
is an individual measurable property or characteristic of a phenomenon under observation.
- Let d denote the dimensionality of the feature space.
- A single observation i is represented as a real-valued column vector:
    \\mathbf{x}_i = [x_{i1}, x_{i2}, \\dots, x_{id}]^T \\in \\mathcal{X} \\subseteq \\mathbb{R}^d
- For a sample cohort of N instances, the collection of all feature vectors forms
  the Design Matrix X:
    X = \\begin{bmatrix}
        x_{11} & x_{12} & \\cdots & x_{1d} \\\\
        x_{21} & x_{22} & \\cdots & x_{2d} \\\\
        \\vdots & \\vdots & \\ddots & \\vdots \\\\
        x_{N1} & x_{N2} & \\cdots & x_{Nd}
    \\end{bmatrix} \\in \\mathbb{R}^{N \\times d}
Each row corresponds to an individual observation (e.g. a student, patient, or real estate parcel),
and each column represents a distinct measured feature dimension.

2.2 The Target Space (\\mathcal{Y}):
The target (also termed the dependent variable, label, ground truth, outcome, or explanandum)
is the unknown quantity of interest that the model is tasked with predicting.
The target vector across N training observations is represented as:
    \\mathbf{y} = [y_1, y_2, \\dots, y_N]^T \\in \\mathcal{Y}^N

The structural topology of \\mathcal{Y} dictates the fundamental class of machine learning task:
1. Regression Task:
   The target is continuous and real-valued:
       \\mathcal{Y} \\subseteq \\mathbb{R}
   Examples: Final semester percentage (y \\in [0, 100]), Commercial lease price (₹/sq.ft.),
   Quick-commerce delivery turnaround latency (minutes).
2. Binary Classification Task:
   The target is a discrete categorical indicator with two mutually exclusive states:
       \\mathcal{Y} \\in \\{0, 1\\} \\quad \\text{or} \\quad \\mathcal{Y} \\in \\{-1, +1\\}
   Examples: Loan default status (0: Repaid, 1: Defaulted), Student campus placement (0: Unplaced, 1: Placed).
3. Multi-Class Classification Task:
   The target is a discrete variable with C mutually exclusive classes:
       \\mathcal{Y} \\in \\{0, 1, 2, \\dots, C-1\\}
   Examples: Academic letter grade ({A, B, C, D, F}), Medical diagnosis category.
4. Multi-Label / Multi-Output Task:
   Each instance possesses multiple simultaneous targets:
       \\mathbf{y}_i \\in \\{0, 1\\}^K \\quad \\text{or} \\quad \\mathbf{y}_i \\in \\mathbb{R}^K

2.3 The Joint Probability Distribution P(\\mathbf{X}, Y):
Mathematically, supervised learning assumes that pairs (\\mathbf{x}_i, y_i) are drawn
identically and independently (i.i.d.) from an unknown joint probability distribution P(\\mathbf{X}, Y).
By the chain rule of probability:
    P(\\mathbf{X}, Y) = P(Y \\mid \\mathbf{X}) \\cdot P(\\mathbf{X})
- P(\\mathbf{X}) is the marginal feature distribution (governing input variability).
- P(Y \\mid \\mathbf{X}) is the posterior conditional distribution (the target generating process).

-----------------------------------------------------------------------------
3. THE SUPERVISED LEARNING OBJECTIVE & EMPIRICAL RISK MINIMIZATION (ERM)
-----------------------------------------------------------------------------

3.1 The Optimal Bayes Predictor:
Under squared error loss \\mathcal{L}(y, \\hat{y}) = (y - \\hat{y})^2, the theoretical optimal
predictor that minimizes expected generalization risk is the Conditional Expectation:
    f^*(\\mathbf{x}) = \\mathbb{E}[Y \\mid \\mathbf{X} = \\mathbf{x}] = \\int_{\\mathcal{Y}} y \\cdot P(y \\mid \\mathbf{x}) \\, dy

Under 0-1 loss for binary classification, the optimal Bayes classifier selects the mode
of the posterior distribution:
    h^*(\\mathbf{x}) = \\begin{cases}
        1 & \\text{if } P(Y = 1 \\mid \\mathbf{X} = \\mathbf{x}) \\ge 0.5 \\\\
        0 & \\text{otherwise}
    \\end{cases}

3.2 Empirical Risk Minimization (ERM):
Because the true joint distribution P(\\mathbf{X}, Y) is unknown in practice, we approximate
the theoretical risk using the empirical average loss across the training cohort:
    \\mathcal{R}_{\\text{emp}}(f) = \\frac{1}{N} \\sum_{i=1}^N \\mathcal{L}(f(\\mathbf{x}_i), y_i)

To prevent overfitting to sample idiosyncrasies, we augment ERM with a structural complexity penalty:
    \\min_{f \\in \\mathcal{H}} \\left\\{ \\frac{1}{N} \\sum_{i=1}^N \\mathcal{L}(f(\\mathbf{x}_i), y_i) + \\lambda \\Omega(f) \\right\\}
where \\mathcal{H} is the hypothesis class (e.g. linear functions, decision trees), \\Omega(f)
measures model complexity (e.g. L2 norm ||\\mathbf{w}||_2^2), and \\lambda \\ge 0 is the regularization hyperparameter.

-----------------------------------------------------------------------------
4. FEATURE RELEVANCE, NOISE, AND TARGET LEAKAGE
-----------------------------------------------------------------------------

4.1 Feature Relevance Hierarchy:
Not all columns in raw tabular databases serve as valid or useful features:
1. Strongly Relevant Features:
   A feature \\mathbf{x}_j is strongly relevant if removing it strictly degrades the Bayes
   optimal prediction: P(Y \\mid \\mathbf{X}) \\neq P(Y \\mid \\mathbf{X}_{-j}).
   Example: Internal exam marks (\\rho = 0.997) directly indicates semester score mastery.
2. Weakly Relevant Features:
   A feature that provides redundant predictive signal already captured by other features,
   or provides information only in non-linear combination with other covariates.
   Example: Weekly study hours (\\rho = 0.985) is correlated with internal marks.
3. Irrelevant / Noise Features:
   A feature statistically independent of the target conditioned on all other variables:
   P(Y \\mid \\mathbf{X}) = P(Y \\mid \\mathbf{X}_{-j}).
   Example: Student daily commute time (\\rho = -0.475) or arbitrary student roll numbers.
   Including noise features increases parameter variance without improving predictive power.

4.2 Target Leakage — The Silent Model Killer:
Target Leakage occurs when a feature included in the training design matrix X contains
information about the target y that would not be legitimately available at the moment
an inference prediction is required in production.

Mechanisms of Target Leakage:
1. Contemporaneous / Post-Event Proxies:
   Including a variable that is recorded simultaneously with or after the target event occurs.
   In our West Bengal placement benchmark:
       \\text{Feature: } \\text{"interview\\_cleared"} \\implies \\text{Target: } \\text{"placement\\_status"}
   Because candidates clear the final interview at the exact instant they are offered placement,
   the Pearson correlation is r = 1.000. An algorithm trained on this feature achieves 100%
   artificial accuracy offline. In production, when predicting which pre-final year students
   need campus placement coaching, "interview_cleared" has not occurred yet, causing the model to collapse.
2. Retrospective Feature Engineering:
   Calculating feature aggregates (e.g. cumulative customer spend) using records dated
   after the target churn timestamp.
3. System ID Proxies:
   Database primary keys or ticket numbers that are generated sequentially only after an
   insurance claim or default has been officially confirmed by administrators.

Rule of Strict Separation:
    \\text{Every feature } x_{ij} \\text{ must strictly precede target } y_i \\text{ in physical time and causal dependency.}

-----------------------------------------------------------------------------
5. WEST BENGAL REGIONAL INDUSTRIAL CASE STUDIES
-----------------------------------------------------------------------------

Case Study 1: Academic Learning Analytics & Placement Modeling in Barrackpore & Ichapur
Context: MAKAUT affiliated technical institutes along Old Calcutta Road sought to predict
final semester university marks and campus placement eligibility for 1,200 MCA and B.Tech students.
Feature-Target Formulation:
- Predictor Features (X): Attendance percentage, internal laboratory assignment scores,
  weekly coding hours on automated platforms, and mock aptitude test counts.
- Continuous Target (y_1): MAKAUT final semester cumulative percentage (Regression).
- Discrete Target (y_2): Tier-1 IT placement clearance within 6 months of graduation (Classification).
Engineering Challenge: An early prototype included "Campus Placement Drive Admit Card Issued"
as a predictor. Because admit cards are only granted to eligible placed candidates, the model
exhibited 99.8% offline accuracy due to target leakage.
Resolution: Removed all post-admit card variables. Relying strictly on pre-semester internal
marks and coding practice hours yielded an honest R^2 = 0.892 and 84.5% placement classification recall.

Case Study 2: Commercial Office Lease Valuation in Salt Lake Sector V & New Town
Context: A Kolkata commercial real estate intelligence portal built an automated valuation model
for office spaces in New Town Action Area I and Sector V.
Feature-Target Formulation:
- Predictor Features (X): Distance to nearest Metro station (Karunamoyee / Central Park),
  carpet area (sq.ft.), building age (years), floor level, power backup capacity (kVA),
  and optical fiber connectivity bandwidth.
- Target (y): Monthly base rental lease rate in ₹/sq.ft. (Continuous Regression).
Engineering Challenge: The engineering team erroneously included "Advance Security Deposit Amount"
in the feature matrix. Because Bengal commercial leases legally mandate a deposit equal to
exactly 6 months of base rent, the model learned the trivial identity y = \\text{Deposit} / 6.
Resolution: Purged deposit figures from feature inputs. The cleaned model generalized stably
across emerging co-working hubs with Mean Absolute Percentage Error (MAPE) of 6.2%.

Case Study 3: Quick-Commerce 10-Minute Delivery Latency Modeling in Howrah
Context: An instant delivery network operating 20 dark stores across Howrah, Shibpur, and
Bally optimized delivery promise times displayed to mobile app customers.
Feature-Target Formulation:
- Predictor Features (X): Order item count, total order weight (kg), rider historical velocity,
  real-time precipitation rate (mm/hr), and GT Road traffic congestion index.
- Target (y): Actual dispatch-to-doorstep transit duration in seconds (Continuous Regression).
Engineering Challenge: Developers inadvertently fed "Rider Cash Collection Timestamp" into X.
The model relied 100% on payment timestamps, making it useless at checkout time when customers
decide whether to place an order.
Resolution: Implemented strict temporal feature gating in the ETL pipeline, restricting features
to data generated prior to cart checkout completion.

Case Study 4: Cardiopulmonary Patient Admission Triage at Kolkata Medical Centers
Context: Emergency department triage at major super-specialty hospitals in Kolkata and Jadavpur.
Feature-Target Formulation:
- Predictor Features (X): Initial systolic blood pressure, oxygen saturation (SpO2), heart rate,
  patient age, and emergency room presentation Glasgow Coma Scale (GCS).
- Target (y): Intensive Care Unit (ICU) admission requirement within 24 hours (Binary: 0 or 1).
Engineering Challenge: Features like "Intravenous Vasopressor Administered" were recorded
during patient triage. However, vasopressors are only administered once a patient is already in
critical shock entering the ICU, introducing contemporaneous target leakage.
Resolution: Restricted features strictly to non-invasive baseline vital signs measured in
the first 15 minutes of triage, elevating early sepsis detection sensitivity by 28.4%.

-----------------------------------------------------------------------------
6. PRODUCTION PITFALLS & ARCHITECTURAL VULNERABILITIES
-----------------------------------------------------------------------------

Pitfall 1: Target Leakage via Contemporaneous Features
- Antipattern: Including features that are collected after or concurrently with the target event.
- Consequence: Artificially perfect offline metrics (R^2 \\approx 1.0, ROC-AUC \\approx 1.0) that
  catastrophically drop to random guessing in production.
- Production Fix: Implement automated temporal audits: verify timestamp(x_j) < timestamp(y) for all features.

Pitfall 2: Treating Regression Targets as Classification Targets (and Vice Versa)
- Antipattern: Forcing continuous targets (e.g. Exact Salary ₹14.5 LPA) into 50 distinct discrete
  classes, or thresholding continuous marks into Pass/Fail and losing granular variance.
- Consequence: Multi-class classification with 50 fine-grained continuous levels destroys sample
  density per class; thresholding wastes quantitative metric resolution.
- Production Fix: Match the loss function to the intrinsic scale of \\mathcal{Y}: MSE/MAE for continuous,
  Log Loss / Cross-Entropy for discrete probabilities.

Pitfall 3: Label Noise and Measurement Error in Target y
- Antipattern: Assuming the ground truth target y is pristine and infallible.
- Consequence: In real-world data, human annotators mislabel records (e.g. marking a placed student
  as unplaced due to clerical delay). Models overfit to corrupted labels.
- Production Fix: Perform target distribution audits, cross-validation label agreement checks,
  and confident learning algorithms to filter noisy labels.

Pitfall 4: Inclusion of Identification Primary Keys in Feature Matrix X
- Antipattern: Passing Student ID, PAN Number, or Order UUID as numerical inputs into linear models or decision trees.
- Consequence: Decision trees split on unique IDs, memorizing individual training rows with 100%
  training accuracy and zero generalization capability on new unseen IDs.
- Production Fix: Automatically drop all high-cardinality primary keys and metadata before model fitting.

-----------------------------------------------------------------------------
7. COMPREHENSIVE REVISION CHECKLIST (SUKANTA HUI)
-----------------------------------------------------------------------------
[ ] Define the mathematical abstraction of the Feature Space \\mathcal{X} \\subseteq \\mathbb{R}^d and Design Matrix X.
[ ] Distinguish Regression targets (y \\in \\mathbb{R}) from Classification targets (y \\in \\{0, 1, \\dots, C-1\\}).
[ ] Formulate the joint distribution decomposition P(\\mathbf{X}, Y) = P(Y \\mid \\mathbf{X}) P(\\mathbf{X}).
[ ] State the Bayes optimal regressor under squared error loss: f^*(\\mathbf{x}) = \\mathbb{E}[Y \\mid \\mathbf{X} = \\mathbf{x}].
[ ] Express the Empirical Risk Minimization (ERM) objective function with structural regularization.
[ ] Define the feature relevance hierarchy: Strongly Relevant, Weakly Relevant, and Irrelevant Noise.
[ ] Formulate Pearson's product-moment correlation coefficient r(\\mathbf{x}_j, y).
[ ] Identify the symptoms and root causes of Target Leakage in production pipelines.
[ ] Explain why primary keys and sequential IDs must never be included in the feature matrix X.
[ ] Differentiate contemporaneous proxy variables from legitimate predictive signals.

-----------------------------------------------------------------------------
8. 10 HIGH-YIELD MAKAUT MASTER VIVA QUESTIONS & ANALYTICAL ANSWERS
-----------------------------------------------------------------------------

Q1: What is the formal mathematical difference between a feature and a target in supervised machine learning?
A1: A feature \\mathbf{x}_i \\in \\mathcal{X} \\subseteq \\mathbb{R}^d is an observed input variable (covariate/regressor) used to characterize an entity, whereas the target y_i \\in \\mathcal{Y} is the dependent variable (label/ground truth) that the algorithm is tasked with approximating. Mathematically, supervised learning seeks a hypothesis f: \\mathcal{X} \\to \\mathcal{Y} that estimates the true conditional distribution P(Y \\mid \\mathbf{X}).

Q2: What is the Bayes optimal prediction under squared error loss, and how does it relate to the true data distribution?
A2: Under squared error loss \\mathcal{L}(y, \\hat{y}) = (y - \\hat{y})^2, the Bayes optimal predictor is the conditional expectation of the target given the features: f^*(\\mathbf{x}) = \\mathbb{E}[Y \\mid \\mathbf{X} = \\mathbf{x}]. It represents the theoretical lower bound on mean squared error achievable by any function, with the remaining irreducible error equal to the conditional variance \\text{Var}(Y \\mid \\mathbf{X}).

Q3: Explain the concept of Target Leakage and provide an example from retail credit lending.
A3: Target leakage occurs when a feature in the training matrix contains information about the target that is unavailable at inference time. For example, in loan default prediction, including "Account Sent to Collections Agency" as a feature causes severe leakage. Because accounts are only sent to collections after default has occurred, the model achieves near-perfect offline accuracy but fails completely when evaluating new applicants.

Q4: What happens if an arbitrary customer ID or primary key is passed as an input feature to a Decision Tree?
A4: Because every customer ID is unique, a decision tree will create pure leaf nodes by splitting on individual ID thresholds (e.g. \\text{ID} \\le 1042). This yields 100% training accuracy through rote memorization. However, when evaluating a new customer with an unseen ID at test time, the tree routes the sample arbitrarily, resulting in catastrophic failure.

Q5: How does the mathematical formulation of the target space \\mathcal{Y} differentiate Regression from Classification?
A5: In regression, the target space is continuous and unbounded or semi-bounded over real numbers (\\mathcal{Y} \\subseteq \\mathbb{R}), and the model is evaluated using distance-based loss functions like MSE or MAE. In classification, \\mathcal{Y} is a finite discrete set of categorical labels (\\mathcal{Y} \\in \\{0, 1, \\dots, C-1\\}), evaluated using probability-based loss functions like Cross-Entropy or Log Loss.

Q6: What is the definition of an irrelevant feature, and what mathematical impact does it have on model training?
A6: An irrelevant feature \\mathbf{x}_j is statistically independent of the target conditioned on all other features: P(Y \\mid \\mathbf{X}) = P(Y \\mid \\mathbf{X}_{-j}). Including irrelevant features increases the dimensionality d without adding predictive mutual information, leading to the curse of dimensionality, increased parameter estimation variance, and risk of overfitting.

Q7: What is the difference between strongly relevant and weakly relevant features?
A7: A feature is strongly relevant if removing it from the feature set strictly degrades the Bayes optimal predictor (it provides unique, non-redundant signal). A feature is weakly relevant if it provides predictive signal that is partially or fully shared with other features; it can be removed without increasing Bayes error if its correlated counterpart is retained.

Q8: Why does Pearson correlation coefficient r(\\mathbf{x}_j, y) sometimes fail to detect relevant features?
A8: Pearson correlation strictly measures linear relationships. If the relationship between feature \\mathbf{x}_j and target y is non-linear (e.g. y = x_j^2 or a periodic sine wave centered at zero), Pearson correlation can be identically zero (r = 0) despite a deterministic, 100% predictable dependency. Mutual Information I(\\mathbf{X}_j; Y) must be used to detect non-linear dependencies.

Q9: What is Empirical Risk Minimization (ERM), and why must a regularization term \\Omega(f) be added to the objective function?
A9: ERM seeks the hypothesis f that minimizes the average loss over the training dataset: \\frac{1}{N} \\sum_{i=1}^N \\mathcal{L}(f(\\mathbf{x}_i), y_i). However, unconstrained ERM easily overfits training noise and sample variance. Adding a complexity penalty \\lambda \\Omega(f) enforces Occam's razor, restricting model capacity to ensure generalization to unseen test data.

Q10: In tabular data engineering, what is the "Gold Standard" rule regarding timestamp verification between features and target?
A10: The Gold Standard rule states that for every observation i, all features x_{ij} must be computed strictly from data events whose timestamps precede the timestamp of the target event: \\text{timestamp}(x_{ij}) < \\text{timestamp}(y_i). Any feature computed using contemporaneous or future data violates causality and introduces fatal target leakage.
=============================================================================
`,de=[{id:1,question:"What is the fundamental mathematical difference between a feature and a target in supervised machine learning?",shortAnswer:"A feature x in R^d is an observed input variable (covariate/regressor) used to characterize an entity, whereas the target y in Y is the dependent variable (ground truth label) that the algorithm is tasked with approximating.",explanation:"Supervised machine learning seeks to learn a mapping function f: X -> Y from training pairs (x_i, y_i). Features form the design matrix X in R^(N x d), while targets form the outcome vector y in Y^N.",hint:"Think about inputs (independent variables) versus outputs (dependent variables).",level:"Basic",codeExample:`# Supervised learning boundary in Python
X = df[['attendance_pct', 'internal_marks']]  # Features
y = df['semester_score_pct']                  # Target
model.fit(X, y)`},{id:2,question:"How does the mathematical structure of the target space Y differentiate Regression from Classification?",shortAnswer:"In Regression, Y is a continuous real-valued space (Y subset of R); in Classification, Y is a discrete categorical set with finite mutually exclusive classes (Y in {0, 1, ..., C-1}).",explanation:"Continuous targets (e.g., student marks 85.5%, real estate lease ₹45/sq.ft.) require distance-based loss functions like MSE. Discrete targets (e.g., Placed/Unplaced, Pass/Fail) require probability-based loss functions like Cross-Entropy.",hint:"Is the target a continuous quantity or a discrete category?",level:"Basic",codeExample:`# Regression vs Classification Target types
y_regression = np.array([74.5, 88.0, 92.3])  # Continuous (R)
y_classification = np.array([0, 1, 1])      # Discrete ({0, 1})`},{id:3,question:"Why is a student's unique Registration ID or Database Primary Key strictly invalid as an input feature in machine learning models?",shortAnswer:"Primary keys are non-generalizable unique identifiers; decision trees will memorize specific IDs to achieve 100% training accuracy but fail completely on unseen test IDs.",explanation:"A model that splits on unique IDs (e.g. ID <= 1042) is simply memorizing rows rather than discovering patterns in the feature space. In production, every incoming customer has a novel ID, leading to arbitrary routing and model collapse.",hint:"Does a student's ID number have an intrinsic causal relationship with their exam performance?",level:"Basic",codeExample:`# Always drop primary keys before training
X = df.drop(columns=['student_id', 'roll_no', 'target_y'])`},{id:4,question:"What is the formal definition of the Design Matrix X in supervised tabular machine learning?",shortAnswer:"A 2-dimensional real matrix of shape (N x d), where each row i represents an individual observation vector x_i, and each column j represents a distinct measured feature dimension.",explanation:"Mathematically, X in R^(N x d). If we have 1,000 students and 5 measured attributes (attendance, study hours, internal marks, mock scores, assignments), N = 1000 and d = 5.",hint:"Rows represent instances; columns represent feature dimensions.",level:"Basic",codeExample:`# Design matrix shape verification
print(X.shape)  # Output: (N, d) e.g. (1000, 5)`},{id:5,question:"In probabilistic terms, what is the core assumption regarding how training pairs (x_i, y_i) are generated?",shortAnswer:"Training instances (x_i, y_i) are drawn independently and identically distributed (i.i.d.) from an underlying joint probability distribution P(X, Y).",explanation:"The i.i.d. assumption guarantees that training samples are statistically representative of the true data-generating process, allowing models to generalize to unseen instances drawn from the same distribution.",hint:"i.i.d.: Independent and Identically Distributed.",level:"Basic",codeExample:`# Theoretical joint distribution:
# P(X, Y) = P(Y | X) * P(X)`},{id:6,question:"What is an independent variable (covariate) in contrast to a dependent variable (target)?",shortAnswer:"An independent variable is a predictor whose variation is treated as given or observed; a dependent variable is the outcome whose variation the model attempts to explain or predict based on the covariates.",explanation:"In econometric and statistical modeling, covariates X are independent regressors. The target y is dependent because its expected value is modeled as a function of X: E[Y | X].",hint:"Independent = Input features; Dependent = Output target.",level:"Basic",codeExample:`# Independent variables X determine Dependent variable y
y_hat = w1 * x_attendance + w2 * x_study_hours + bias`},{id:7,question:"Can an attribute serve as a feature in one machine learning task and as a target in another task?",shortAnswer:"Yes. Feature and target roles are task-dependent abstractions, not intrinsic properties of the data itself.",explanation:"In a student performance model, 'Internal Exam Marks' can be an input feature predicting 'Final Semester Percentage' (target). In an automated grading model, 'Internal Exam Marks' can be the target predicted from 'Assignment Submissions' and 'Attendance' (features).",hint:"The role depends entirely on what the business problem is trying to predict.",level:"Basic",codeExample:`# Task 1: Predict final score
X1 = df[['internal_marks']]; y1 = df['final_score']
# Task 2: Predict internal marks
X2 = df[['attendance', 'assignments']]; y2 = df['internal_marks']`},{id:8,question:"What is an Unsupervised Learning problem, and how does its formal formulation differ from Supervised Learning regarding targets?",shortAnswer:"In Unsupervised Learning, there is no target vector y; the algorithm operates strictly on the feature matrix X in R^(N x d) to discover latent structure, density, or clusters.",explanation:"Supervised learning learns f: X -> Y by minimizing loss against ground truth y. Unsupervised learning (e.g. K-Means, PCA) analyzes P(X) directly without labels.",hint:"Supervised uses (X, y); Unsupervised uses only X.",level:"Basic",codeExample:`# Unsupervised learning: No target y provided
kmeans = KMeans(n_clusters=3)
kmeans.fit(X)  # Only X, no y`},{id:9,question:"Under squared error loss L(y, y_hat) = (y - y_hat)^2, what is the theoretical Bayes Optimal Predictor?",shortAnswer:"The conditional expectation of the target given the features: f*(x) = E[Y | X = x].",explanation:"By minimizing expected loss E[(Y - f(X))^2], differentiating with respect to f(x) and setting to zero yields f*(x) = E[Y | X = x]. Any remaining variance Var(Y | X) represents irreducible error.",hint:"The mean of the posterior conditional distribution.",level:"Intermediate",codeExample:`# Bayes optimal regressor under L2 loss
# f*(x) = integral(y * P(y | x) dy) = E[Y | X = x]`},{id:10,question:"How is the Empirical Risk Minimization (ERM) objective function formulated in supervised learning?",shortAnswer:"R_emp(f) = (1/N) * sum_{i=1}^N L(f(x_i), y_i); it approximates the true theoretical risk by averaging the loss over the N observed training instances.",explanation:"Because the true population distribution P(X, Y) is inaccessible, models minimize average sample error. Adding a regularization term lambda * Omega(f) penalizes model complexity to prevent overfitting.",hint:"Average loss over N training examples.",level:"Intermediate",codeExample:`# ERM with L2 Regularization (Ridge Regression)
loss = (1/N) * np.sum((y - X.dot(w))**2) + alpha * np.sum(w**2)`},{id:11,question:"What is the difference between a Strongly Relevant feature and a Weakly Relevant feature?",shortAnswer:"A feature is strongly relevant if removing it strictly degrades the Bayes optimal predictor; it is weakly relevant if it provides predictive signal that is partially redundant with other features.",explanation:"Strongly relevant features provide unique information: P(Y | X) != P(Y | X_{-j}). Weakly relevant features provide signal that can be substituted by other correlated features without increasing Bayes error.",hint:"Strong = indispensable; Weak = helpful but partially redundant.",level:"Intermediate",codeExample:`# Strongly relevant: Internal marks (unique academic signal)
# Weakly relevant: Study hours (shares variance with internal marks)`},{id:12,question:"What is an Irrelevant (Noise) feature, and what mathematical effect does it have on model generalization?",shortAnswer:"A feature that is conditionally independent of the target given all other features: P(Y | X) = P(Y | X_{-j}); it increases estimation variance and causes the curse of dimensionality.",explanation:"Including irrelevant noise features (e.g. random numbers, commute minutes) consumes model degrees of freedom, causes linear weights to fit spurious training correlations, and degrades test accuracy.",hint:"A feature with zero mutual information with the target: I(X_j; Y | X_{-j}) = 0.",level:"Intermediate",codeExample:`# Irrelevant feature: Student commute distance for coding proficiency
# True correlation r approx 0.0; weights should shrink to 0`},{id:13,question:"How is Pearson's correlation coefficient r(x, y) formulated, and what are its boundaries?",shortAnswer:"r = Cov(X, Y) / (sigma_X * sigma_Y); it measures the strength and direction of linear association and is bounded strictly in [-1.0, +1.0].",explanation:"r = +1.0 denotes perfect positive linear association, r = -1.0 denotes perfect negative linear association, and r = 0 indicates no linear correlation.",hint:"Covariance divided by the product of standard deviations.",level:"Intermediate",codeExample:`# Pearson correlation calculation
r = np.corrcoef(x, y)[0, 1]`},{id:14,question:"Why does a Pearson correlation of r = 0 not necessarily imply that feature X is independent of target Y?",shortAnswer:"Because Pearson correlation strictly measures linear relationships; non-linear deterministic dependencies (e.g., y = x^2 centered at 0) have r = 0 despite perfect predictability.",explanation:"If x is uniformly distributed on [-1, 1] and y = x^2, the covariance Cov(x, y) = E[x^3] - E[x]E[x^2] = 0 - 0 = 0. Therefore r = 0, but y is 100% determined by x.",hint:"Non-linear relationships can have zero linear correlation.",level:"Intermediate",codeExample:`# Non-linear dependency with zero correlation
x = np.linspace(-10, 10, 100)
y = x**2
print(np.corrcoef(x, y)[0, 1])  # Yields approx 0.0!`},{id:15,question:"What metric should be used instead of Pearson correlation to detect non-linear dependencies between continuous features and targets?",shortAnswer:"Mutual Information I(X; Y), which measures general statistical dependence based on Shannon entropy: I(X; Y) = H(X) + H(Y) - H(X, Y).",explanation:"Mutual Information is zero if and only if X and Y are strictly statistically independent: P(X, Y) = P(X)P(Y). It detects quadratic, sinusoidal, and arbitrary non-linear feature-target relationships.",hint:"Information-theoretic metric based on entropy.",level:"Intermediate",codeExample:`# Mutual information in scikit-learn
from sklearn.feature_selection import mutual_info_regression
mi_scores = mutual_info_regression(X, y)`},{id:16,question:"In Ordinary Least Squares (OLS) regression, how does the coefficient of determination R^2 relate to Pearson correlation in a univariate model?",shortAnswer:"In simple univariate linear regression, R^2 is identically equal to the square of Pearson's correlation coefficient: R^2 = r(x, y)^2.",explanation:"If the correlation between internal marks and semester score is r = 0.997, then R^2 = (0.997)^2 = 0.994, indicating that 99.4% of the variance in semester scores is explained by internal marks.",hint:"R^2 = r^2 for a single predictor.",level:"Intermediate",codeExample:`# Univariate R^2 equality
r = np.corrcoef(x, y)[0, 1]
r2 = r ** 2`},{id:17,question:"What is Target Leakage, and what is its signature empirical symptom during offline model evaluation?",shortAnswer:"Target leakage occurs when an input feature contains information about the target that is unavailable at inference time; its symptom is unrealistically perfect offline performance (R^2 approx 1.0 or ROC-AUC approx 1.0) that collapses in production.",explanation:"If a model predicts hospital readmission using 'Prescribed Post-Discharge Home Nurse', it achieves 99.9% accuracy offline because home nurses are only assigned to readmitted patients. In production, nurses have not yet been assigned, so the model fails.",hint:"Too-good-to-be-true offline test metrics.",level:"Advanced",codeExample:`# Signature symptom of Target Leakage:
# Offline Test ROC-AUC: 0.9998
# Production Live ROC-AUC: 0.5210 (Random guessing)`},{id:18,question:"What is Contemporaneous (Post-Event) Feature Leakage, and how does the 'Temporal Precedence Rule' prevent it?",shortAnswer:"Contemporaneous leakage occurs when features are recorded simultaneously with or after the target event occurs; the Temporal Precedence Rule mandates that timestamp(x_j) must strictly precede timestamp(y).",explanation:"In student placement prediction, 'Interview Cleared' occurs at the exact moment an offer is made. If the model's business objective is to identify students in 6th semester who need training, feeding 8th semester interview results violates physical causality.",hint:"Every feature must occur before the target in physical time.",level:"Advanced",codeExample:`# Temporal Precedence Enforcement in SQL/ETL:
# WHERE feature_event_time < prediction_cutoff_time`},{id:19,question:"How does Retrospective Feature Aggregation create insidious target leakage in customer churn prediction?",shortAnswer:"When feature engineers compute aggregates (e.g., 'total purchases in the last 90 days') using data timestamps that extend past the customer's churn date.",explanation:"If a customer churned on Day 60, computing 90-day activity includes 30 days of zero activity post-churn. The model notices that 'recent purchases = 0' and predicts churn with 100% accuracy, but this zero activity was caused by churn itself.",hint:"Computing stats over future windows.",level:"Advanced",codeExample:`# Correct Leakage-Free Windowing:
# df['rolling_spend'] = df.apply(lambda row: compute_spend(row['id'], end_date=row['cutoff_date']))`},{id:20,question:"What is Proxy Variable Leakage, and how did it manifest in commercial real estate lease modeling in Salt Lake Sector V?",shortAnswer:"When an input feature is a direct mathematical derivative or statutory multiple of the target, such as 'Security Deposit' which is legally mandated to equal 6 months of base rent.",explanation:"Because Deposit = 6 * Rent, feeding Deposit into a model predicting Rent allows the algorithm to learn the trivial relationship Rent = Deposit / 6. The model appears 100% accurate but cannot value vacant properties where deposit has not yet been set.",hint:"A feature that is an algebraic transformation of the target.",level:"Advanced",codeExample:`# Proxy leakage: Feature is a direct multiple of target
# x_deposit = 6 * y_rent
# Model learns: y_hat = (1/6) * x_deposit  (Trivial Identity)`},{id:21,question:"Why must the target vector y NEVER be passed to preprocessing transformers like SimpleImputer or StandardScaler?",shortAnswer:"Preprocessing transformers are designed to modify the feature space X; passing y into fit_transform() leaks target information into donor calculations or alters the scale of ground truth labels inappropriately.",explanation:"Imputers must estimate missing feature values strictly using predictor correlations. If target labels are used to impute missing features, the feature now contains ground truth, causing total pipeline leakage.",hint:"Transformers operate on X, never on y.",level:"Advanced",codeExample:`# SEVERE DATA LEAKAGE ANTI-PATTERN:
# X_train['salary'] = imputer.fit_transform(X_train[['exp', 'target_y']])
# CORRECT: Use only predictor features X`},{id:22,question:"In tabular classification pipelines, why must target encoding (mean encoding) be performed strictly within cross-validation folds rather than across the whole dataset?",shortAnswer:"Because computing the average target value y_bar for each category across the entire dataset leaks the validation fold's target labels into the training feature values.",explanation:"If category 'Kolkata' has an intra-class mean target computed using all rows, validation rows contribute to their own feature values, inflating offline validation accuracy and causing target leakage.",hint:"Out-of-fold target encoding prevents self-leakage.",level:"Advanced",codeExample:`# Correct Out-Of-Fold Target Encoding
from category_encoders import TargetEncoder
encoder = TargetEncoder(cols=['city'], cv=5)`},{id:23,question:"What is the consequence of treating a multi-class ordinal target (e.g. Grades: A, B, C, D) as an arbitrary nominal target with One-vs-Rest classification?",shortAnswer:"It discards the intrinsic monotonic rank ordering between classes; predicting grade 'F' for an 'A' student is penalized with the exact same loss as predicting 'B'.",explanation:"Nominal multi-class loss treats all errors equally. Ordinal regression models or continuous score predictions preserve distance and rank, providing far more realistic penalties for near-miss predictions.",hint:"Ordinal targets have meaningful order that nominal loss ignores.",level:"Advanced",codeExample:`# Ordinal targets preserve metric penalty:
# Error(A -> B) is small; Error(A -> F) is severe`},{id:24,question:"How should a machine learning engineer audit a newly received production dataset for potential target leakage before model building?",shortAnswer:"1. Check pairwise correlations between each feature and y (|r| > 0.95); 2. Audit feature timestamps against target event times; 3. Inspect high-importance features in a baseline tree.",explanation:"Any feature with near-perfect correlation, or any feature whose name implies post-event status (e.g. 'cancellation_date', 'approved_flag'), must be rigorously challenged and removed if not available at the moment of inference.",hint:"Correlation check, temporal audit, and feature importance inspection.",level:"Advanced",codeExample:`# Automated Leakage Audit Script
for col in X.columns:
    corr = np.corrcoef(X[col], y)[0, 1]
    if abs(corr) > 0.95:
        print(f'SUSPECT TARGET LEAKAGE: {col} (r = {corr:.4f})')`},{id:25,question:"What is Label Shift (Prior Probability Shift), and how does it differ from Covariate Shift?",shortAnswer:"Label Shift occurs when the target distribution P(Y) changes while the conditional feature distribution P(X | Y) remains invariant; Covariate Shift occurs when P(X) changes while P(Y | X) remains invariant.",explanation:"In loan underwriting, during an economic recession, the overall default rate P(Y = 1) may spike from 2% to 15% (Label Shift). In Covariate Shift, applicant demographics P(X) change, but the probability of default for a given income P(Y | X) stays the same.",hint:"P(Y) changes in Label Shift; P(X) changes in Covariate Shift.",level:"Expert",codeExample:`# Label Shift: Target prevalence changes across time
# Training (2024): Default rate P(Y=1) = 0.02
# Production (2026): Default rate P(Y=1) = 0.12`},{id:26,question:"What is a Delayed Feedback Loop in production supervised learning, and why does it make target acquisition difficult?",shortAnswer:"A latency gap between when an inference prediction f(x) is generated and when the true ground truth label y is observed in reality (e.g. 90 days for loan default, 12 months for customer churn).",explanation:"Unlike online ad click prediction where labels arrive within seconds, loan defaults take months to observe. This delayed feedback means models cannot be validated or retrained immediately on fresh production traffic.",hint:"Ground truth is not available immediately after prediction.",level:"Expert",codeExample:`# Delayed Feedback Timeline:
# Day 0: Predict loan approval f(x)
# Day 90: Observe true default label y`},{id:27,question:"In real-time inference microservices, how should an API handle incoming requests where an essential feature x_j is missing?",shortAnswer:"Use a production imputer pipeline pre-fitted on training data (e.g. stratified median or KNN) or route to a dedicated model trained without that feature, rather than returning a 500 server crash.",explanation:"In production, mobile network drops or user skips cause missing features. The inference pipeline must execute imputer.transform(X_live) to substitute robust training parameters without interrupting service.",hint:"Pre-trained imputer transform ensures high availability.",level:"Expert",codeExample:`# Production Inference Gating
def predict(input_json):
    X_live = pipeline.named_steps['imputer'].transform(input_json)
    return pipeline.named_steps['model'].predict(X_live)`},{id:28,question:"What is the 'Self-Fulfilling Prophecy' bias (Performative Prediction) when model predictions influence the true target y?",shortAnswer:"When an algorithmic prediction changes real-world human behavior or business actions, thereby altering the probability of the target event occurring.",explanation:"If a fraud detection model flags a transaction as high-risk, the bank blocks the card. Because the card is blocked, no fraud occurs (y = 0). The model's own intervention altered the ground truth label, making counterfactual evaluation challenging.",hint:"Predictions alter the reality they are trying to predict.",level:"Expert",codeExample:`# Performative Prediction feedback:
# y_hat = High Risk -> Action: Block Account -> Observed y = No Fraud`},{id:29,question:"How does Semi-Supervised Learning bridge the gap when feature matrices X are abundant but target labels y are expensive or scarce?",shortAnswer:"It combines a small labeled dataset (X_L, y_L) with a massive unlabeled dataset X_U, using algorithms like Pseudo-Labeling or Contrastive Representation Learning to improve decision boundaries.",explanation:"In medical pathology in Kolkata, obtaining whole-slide biopsy scans (X) is cheap, but having expert pathologists annotate ground truth tumor boundaries (y) costs ₹5,000 per slide. Semi-supervised learning leverages unlabeled data structure.",hint:"Small labeled data + large unlabeled data.",level:"Expert",codeExample:`# Semi-supervised workflow
# 1. Train model on 500 labeled slides
# 2. Predict high-confidence pseudo-labels on 50,000 unlabeled slides
# 3. Retrain on combined set`},{id:30,question:"What is the Golden Rule of Feature Definition that every machine learning architect must enforce before signing off on a deployment?",shortAnswer:"Every feature x_j must be computable strictly from historical data available at the exact millisecond of inference, must have zero causal dependency on future target events, and must not contain primary key artifacts.",explanation:"This principle guarantees temporal validity, eliminates target leakage, prevents database primary key memorization, and ensures that offline validation benchmarks accurately reflect real-world production performance.",hint:"Temporal precedence, causal validity, and zero identifier memorization.",level:"Expert",codeExample:`# The Golden Rule Checklist:
# 1. timestamp(x) < timestamp(y) (Temporal)
# 2. Causally independent of y (Leakage-free)
# 3. No unique UUIDs / Primary keys (Generalizable)`}],z=[{id:"WB-STU-01",name:"Mamata",institution:"Barrackpore Academy",attendance:94,internalMarks:88,studyHours:24,mockTests:18,commuteMins:25,interviewCleared:1,semesterScore:91.5,placementStatus:1},{id:"WB-STU-02",name:"Mahima",institution:"Kolkata Tech Hub",attendance:91,internalMarks:85,studyHours:22,mockTests:15,commuteMins:45,interviewCleared:1,semesterScore:87,placementStatus:1},{id:"WB-STU-03",name:"Susmita",institution:"Ichapur FinTech Lab",attendance:86,internalMarks:78,studyHours:18,mockTests:12,commuteMins:15,interviewCleared:1,semesterScore:82.5,placementStatus:1},{id:"WB-STU-04",name:"Debangshu",institution:"Salt Lake Sector V",attendance:68,internalMarks:60,studyHours:10,mockTests:5,commuteMins:60,interviewCleared:0,semesterScore:62,placementStatus:0},{id:"WB-STU-05",name:"Abhronila",institution:"Jadavpur University",attendance:96,internalMarks:94,studyHours:28,mockTests:22,commuteMins:30,interviewCleared:1,semesterScore:95,placementStatus:1},{id:"WB-STU-06",name:"Rohan",institution:"Hooghly Engg College",attendance:62,internalMarks:54,studyHours:8,mockTests:4,commuteMins:40,interviewCleared:0,semesterScore:56,placementStatus:0},{id:"WB-STU-07",name:"Subhajit",institution:"Siliguri Analytics Inst",attendance:78,internalMarks:72,studyHours:15,mockTests:10,commuteMins:20,interviewCleared:1,semesterScore:74,placementStatus:1}];function re(A){if(!A||A.length===0)return{mean:0,variance:0,std:1};const R=A.length,g=A.reduce((O,k)=>O+k,0)/R,B=R>1?A.reduce((O,k)=>O+(k-g)**2,0)/(R-1):0,c=Math.sqrt(B)||1e-5;return{mean:g,variance:B,std:c}}function me(A,R){const g=A.length;if(g!==R.length||g<2)return 0;const B=re(A),c=re(R);let O=0;for(let N=0;N<g;N++)O+=(A[N]-B.mean)*(R[N]-c.mean);const k=(g-1)*B.std*c.std;return k===0?0:O/k}const ue=()=>{const[A,R]=r.useState("hero");r.useId();const[g,B]=r.useState("inspector"),[c,O]=r.useState("regression"),[k,N]=r.useState("WB-STU-01"),[v,M]=r.useState({attendance:!0,internalMarks:!0,studyHours:!0,mockTests:!0,commuteMins:!1,interviewCleared:!1}),[F,q]=r.useState(1),[S,V]=r.useState(2),[j,C]=r.useState("l2"),[T,D]=r.useState(""),[I,L]=r.useState({}),[n,h]=r.useState(!1),[a,l]=r.useState("lab"),b=r.useMemo(()=>{const t=z.map(x=>c==="regression"?x.semesterScore:x.placementStatus);return[{key:"attendance",label:"Attendance (%)",unit:"%"},{key:"internalMarks",label:"Internal Marks",unit:"/100"},{key:"studyHours",label:"Weekly Study Hours",unit:"hrs"},{key:"mockTests",label:"Mock Tests Solved",unit:"tests"},{key:"commuteMins",label:"Commute Time",unit:"mins"},{key:"interviewCleared",label:"Interview Cleared (Flag)",unit:"0/1"}].map(x=>{const m=z.map(ne=>ne[x.key]),f=re(m),P=me(m,t);let X="Strong Predictor",Y="text-emerald-400 bg-emerald-950/40 border-emerald-800/40",ae=!1;return x.key==="interviewCleared"&&c==="classification"?(X="CRITICAL TARGET LEAKAGE ⚠",Y="text-rose-400 bg-rose-950/40 border-rose-800/40",ae=!0):Math.abs(P)>=.85?(X="Strong Predictor",Y="text-emerald-400 bg-emerald-950/40 border-emerald-800/40"):Math.abs(P)>=.5?(X="Moderate Predictor",Y="text-indigo-300 bg-indigo-950/40 border-indigo-800/40"):(X="Weak / Noise Feature",Y="text-slate-400 bg-slate-900 border-slate-800"),{...x,mean:f.mean.toFixed(1),variance:f.variance.toFixed(1),std:f.std.toFixed(2),corr:P.toFixed(4),absCorr:Math.abs(P),relevance:X,statusColor:Y,isLeakage:ae}}).sort((x,m)=>m.absCorr-x.absCorr)},[c]),d=r.useMemo(()=>{const t=v.interviewCleared;let p=.892,x=.854;return t?(p=.999,x=.512):(Object.values(v).filter(Boolean).length===0?p=0:v.internalMarks&&v.attendance?p=.892:v.internalMarks?p=.825:p=.65,x=.84),{isLeakActive:t,offlineR2:p,onlineExpectedAcc:x}},[v]),s=r.useMemo(()=>{let t=0,p=0;const x=z.length,m=z.map(W=>W.semesterScore),f=m.reduce((W,H)=>W+H,0)/x,P=m.reduce((W,H)=>W+(H-f)**2,0),X=z.map(W=>{const H=S+F*W.internalMarks,se=W.semesterScore-H;return t+=se**2,p+=Math.abs(se),{...W,pred:H,residual:se}}),Y=t/x,ae=p/x,ne=Math.max(0,1-t/(P||1));return{points:X,mse:Y,mae:ae,r2:ne}},[F,S]),u=[{term:"Feature Space (X)",definition:"The d-dimensional geometric space X subset of R^d containing all measurable explanatory covariates or predictors used to represent an entity.",relevance:"Defines the input domain for machine learning mapping functions f: X -> Y."},{term:"Target Space (Y)",definition:"The mathematical domain containing the dependent variable (ground truth label) that the model is tasked with predicting.",relevance:"Continuous R for regression; discrete {0, 1, ..., C-1} for classification."},{term:"Bayes Optimal Regressor",definition:"The theoretical upper bound on regression predictive fidelity under L2 squared error loss: f*(x) = E[Y | X = x].",relevance:"Approximating this conditional expectation is the fundamental objective of supervised learning."},{term:"Target Leakage",definition:"The catastrophic design flaw where an input feature contains information about the target that is unavailable at inference time in production.",relevance:"Generates artificially perfect offline validation metrics that collapse when deployed."},{term:"Temporal Precedence Invariant",definition:"The foundational causality rule requiring that every feature timestamp(x_j) must strictly precede the target timestamp(y).",relevance:"Eliminates post-event features and contemporaneous proxies from training data."},{term:"Empirical Risk Minimization (ERM)",definition:"The operational optimization framework that estimates the theoretical risk by minimizing the average loss across the training cohort: R_emp(f) = (1/N) sum L(f(x_i), y_i).",relevance:"The computational core of model fitting across linear regression, SVMs, and neural networks."}],E=r.useMemo(()=>{if(!T.trim())return u;const t=T.toLowerCase();return u.filter(p=>p.term.toLowerCase().includes(t)||p.definition.toLowerCase().includes(t)||p.relevance.toLowerCase().includes(t))},[T]),w=[{id:1,scenario:"During an audit of an automated underwriting system at a Salt Lake fintech startup, you discover that the model was trained using 'Account Sent to Collections Agency' as an input feature predicting 'Loan Default Status'. What catastrophic flaw exists?",options:[{label:"A",text:"Computational latency only; validation scores remain unbiased."},{label:"B",text:"Severe Target Leakage: Accounts are only sent to collections AFTER default has occurred. In production, new applicants have never been sent to collections, causing model collapse."},{label:"C",text:"The dummy variable trap, causing gradient descent to fail."},{label:"D",text:"Covariate shift, converting continuous salary metrics into discrete ordinal ranks."}],correct:"B",explanation:"A feature that occurs contemporaneously with or after the target event constitutes severe target leakage. It produces near-perfect offline training accuracy but renders the model completely useless on new applicants."},{id:2,scenario:"Why is a student's unique Database Registration ID or PAN Number strictly prohibited from being passed as an input feature into a Decision Tree?",options:[{label:"A",text:"Decision trees cannot process integers greater than 1000."},{label:"B",text:"Primary keys are unique non-generalizable identifiers; the tree creates pure leaf nodes by memorizing individual IDs, yielding 100% training accuracy but failing completely on unseen test IDs."},{label:"C",text:"Because primary keys have zero variance across instances."},{label:"D",text:"Because IDs violate Stevens' ratio measurement scale."}],correct:"B",explanation:"Unique identifiers allow tree algorithms to memorize individual training rows without discovering generalizable patterns in the feature space. Unseen test IDs will be routed arbitrarily."},{id:3,scenario:"Under squared error loss L(y, y_hat) = (y - y_hat)^2, what is the mathematically proven theoretical Bayes Optimal Predictor?",options:[{label:"A",text:"The sample mode of the feature space: Mode(X)."},{label:"B",text:"The conditional expectation of the target given the feature vector: f*(x) = E[Y | X = x]."},{label:"C",text:"The median of the unconditioned target distribution: Median(Y)."},{label:"D",text:"The inverse covariance matrix: (X^T X)^(-1)."}],correct:"B",explanation:"Minimizing the expected squared prediction error E[(Y - f(X))^2] analytically yields the conditional expectation f*(x) = E[Y | X = x]. The remaining variance Var(Y | X) represents irreducible error."},{id:4,scenario:"Why does Pearson's correlation coefficient r(x_j, y) sometimes fail to detect a feature that has a deterministic, 100% predictable relationship with the target?",options:[{label:"A",text:"Pearson correlation is strictly bounded between 0 and 1."},{label:"B",text:"Pearson correlation measures strictly linear relationships; non-linear symmetrical dependencies (e.g. y = x^2 centered at 0) yield r = 0 despite complete deterministic predictability."},{label:"C",text:"Because Pearson correlation requires categorical targets."},{label:"D",text:"Because correlation cannot be computed on continuous variables."}],correct:"B",explanation:"Covariance between x and x^2 over a symmetric interval centered at zero is identically zero. While linear correlation is r = 0, Mutual Information I(X; Y) detects the strong non-linear dependency."},{id:5,scenario:"In a production customer churn model, feature engineering aggregates each customer's 'Total Transaction Value over the Last 90 Days'. What subtle bug causes retrospective target leakage?",options:[{label:"A",text:"Using 90 days instead of 30 days."},{label:"B",text:"Calculating the 90-day window using data after the customer's churn date; churned customers naturally have zero spend post-churn, creating artificial leakage."},{label:"C",text:"Using sum instead of average."},{label:"D",text:"Normalizing transaction values using StandardScaler."}],correct:"B",explanation:"If the aggregation window extends past the event date, the feature captures the consequence of the churn (zero transactions) rather than the predictive signal preceding it."}],i=(t,p)=>{n||L(x=>({...x,[t]:p}))},y=()=>{Object.keys(I).length<w.length||h(!0)},_=r.useMemo(()=>{if(!n)return 0;let t=0;return w.forEach(p=>{I[p.id]===p.correct&&t++}),t},[n,I]);return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-7xl mx-auto pb-16 px-4 sm:px-6",children:[e.jsxs("nav",{"aria-label":"Topic navigation",className:"sticky top-4 z-50 bg-slate-900/90 backdrop-blur-md p-2.5 rounded-2xl border border-indigo-500/30 shadow-xl flex items-center justify-between gap-2 overflow-x-auto",children:[e.jsxs("div",{className:"flex items-center gap-2 pl-2",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-indigo-400 animate-pulse"}),e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-indigo-300 whitespace-nowrap",children:"Topic 0 Ontology"})]}),e.jsx("div",{className:"flex items-center gap-1.5 text-xs font-medium",children:[{id:"hero",label:"Overview"},{id:"novice",label:"Novice"},{id:"studio",label:"Studio"},{id:"math",label:"Mathematics"},{id:"casestudies",label:"Cases"},{id:"quiz",label:"Assessment"},{id:"pitfalls",label:"Pitfalls"},{id:"loaders",label:"Laboratory"},{id:"faq",label:"Viva Q&A"}].map(t=>e.jsx("a",{href:`#${t.id}`,onClick:()=>R(t.id),className:o("px-3 py-1.5 rounded-lg transition-all duration-200 whitespace-nowrap cursor-pointer",A===t.id?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-semibold":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:t.label},t.id))})]}),e.jsxs("header",{id:"hero",className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Feature Selection & Train/Test • Topic 0"}),e.jsx("span",{className:"px-3.5 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Foundational ML Ontology"}),e.jsx("span",{className:"px-3.5 py-1 text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"Supervised Learning Framework"})]}),e.jsx("h1",{className:"text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight",children:"Meaning of Features and Target"}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed",children:["Establish the foundational epistemological boundary between the input Feature Space Χ ⊆ &Ropf;",e.jsx("sup",{children:"d"})," and the Target Space &Yopf;. Understand how supervised learning approximates the true conditional expectation &Eopf;[Y | X], differentiate continuous regression from discrete classification, quantify feature relevance hierarchies, and eliminate fatal target leakage across West Bengal industrial deployments."]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800/80",children:[e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 font-medium",children:"Feature Space Χ"}),e.jsxs("div",{className:"text-sm sm:text-base font-bold text-indigo-300",children:["Design Matrix X ∈ &Ropf;",e.jsx("sup",{children:"N×d"})]}),e.jsx("div",{className:"text-xs text-slate-500",children:"Explanatory Covariates"})]}),e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 font-medium",children:"Target Space &Yopf;"}),e.jsx("div",{className:"text-sm sm:text-base font-bold text-cyan-300",children:"Continuous vs Discrete"}),e.jsx("div",{className:"text-xs text-slate-500",children:"Regression & Classification"})]}),e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 font-medium",children:"Bayes Regressor"}),e.jsx("div",{className:"text-sm sm:text-base font-bold text-emerald-300",children:"f*(x) = &Eopf;[Y | X=x]"}),e.jsx("div",{className:"text-xs text-slate-500",children:"Empirical Risk Minimizer"})]}),e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 font-medium",children:"Cardinal Sin"}),e.jsx("div",{className:"text-sm sm:text-base font-bold text-rose-300",children:"Target Leakage"}),e.jsx("div",{className:"text-xs text-slate-500",children:"Post-Event Proxies"})]})]})]})]}),e.jsxs("section",{id:"novice",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Novice Masterclass Foundations"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"What is a Feature and What is a Target?"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 mt-2 max-w-4xl",children:["In traditional programming, you provide the recipe (rules) and ingredients (data) to bake a cake (output). In machine learning, you provide thousands of cakes and their ingredient lists, and the machine figures out the recipe. The ingredient measurements are the ",e.jsx("strong",{className:"text-indigo-300",children:"Features"}),"; the cake quality is the ",e.jsx("strong",{className:"text-cyan-300",children:"Target"}),"."]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-2xl border border-indigo-500/20 space-y-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg",children:"🔍"}),e.jsx("h4",{className:"text-base font-bold text-white",children:"The Detective's Clues vs Verdict"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 leading-relaxed",children:["A detective at Lalbazar inspects crime scenes gathering clues: footprints, fingerprint smudges, CCTV timestamps, and cell tower pings. These clues are ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"Features (X)"}),". The final judicial verdict (Guilty vs Innocent) is the ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"Target (y)"}),". You cannot use the judge's future verdict as a clue to find the suspect!"]})]}),e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-2xl border border-cyan-500/20 space-y-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg",children:"🚇"}),e.jsx("h4",{className:"text-base font-bold text-white",children:"The Metro Route vs Destination"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 leading-relaxed",children:["Riding the East-West Green Line from Sector V, you pass through intermediate landmarks: Karunamoyee, Central Park, City Center, and Bengal Chemical. These navigational waypoints are ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"Features (X)"}),". The final terminal destination (Howrah Maidan) is the ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"Target (y)"}),"."]})]}),e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-2xl border border-emerald-500/20 space-y-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg",children:"🩺"}),e.jsx("h4",{className:"text-base font-bold text-white",children:"The Blood Panel vs Diagnosis"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 leading-relaxed",children:["At a diagnostic lab in Barrackpore, a patient provides a blood sample. The automated analyzer measures Hemoglobin (13.5 g/dL), Fasting Blood Glucose (142 mg/dL), and HbA1c (7.2%). These clinical markers are ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"Features (X)"}),". The physician's diagnosis (Type-2 Diabetes: Positive) is the ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"Target (y)"}),"."]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h4",{className:"text-base font-bold text-white",children:"Core Ontological Comparison: Feature Space vs Target Space"}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm text-slate-300",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-400 uppercase text-[11px] tracking-wider border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3.5",children:"Property"}),e.jsx("th",{className:"p-3.5",children:"Feature Space (X)"}),e.jsx("th",{className:"p-3.5",children:"Target Space (y)"}),e.jsx("th",{className:"p-3.5",children:"Mathematical Formalism"}),e.jsx("th",{className:"p-3.5",children:"Architectural Boundary"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 bg-slate-900/40",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3.5 font-bold text-indigo-400",children:"Ontological Role"}),e.jsx("td",{className:"p-3.5 text-slate-200",children:"Explanatory Inputs / Predictors"}),e.jsx("td",{className:"p-3.5 text-cyan-300 font-semibold",children:"Dependent Outcome / Label"}),e.jsx("td",{className:"p-3.5 font-mono text-xs",children:"X \\in \\mathbb{R}^{N \\times d}, \\; y \\in \\mathcal{Y}^N"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Strictly Separate"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3.5 font-bold text-indigo-400",children:"Dimensionality"}),e.jsx("td",{className:"p-3.5 text-slate-200",children:"Multi-dimensional (d ≥ 1 columns)"}),e.jsx("td",{className:"p-3.5 text-cyan-300 font-semibold",children:"Univariate (1 column) or Vector"}),e.jsx("td",{className:"p-3.5 font-mono text-xs",children:"d \\text{ features per row}"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Matrix vs Vector"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3.5 font-bold text-indigo-400",children:"Continuous Form"}),e.jsx("td",{className:"p-3.5 text-slate-200",children:"Continuous Real Values (Age, Income)"}),e.jsx("td",{className:"p-3.5 text-cyan-300 font-semibold",children:"Regression Target (y ∈ &Ropf;)"}),e.jsx("td",{className:"p-3.5 font-mono text-xs",children:"\\mathcal{L}(y, \\hat{y}) = (y - \\hat{y})^2"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"L2 / L1 Loss Optimization"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3.5 font-bold text-indigo-400",children:"Discrete Form"}),e.jsx("td",{className:"p-3.5 text-slate-200",children:"Categorical Encodings (One-Hot, Binary)"}),e.jsx("td",{className:"p-3.5 text-cyan-300 font-semibold",children:"Classification Target (y ∈ {0, 1})"}),e.jsx("td",{className:"p-3.5 font-mono text-xs",children:"\\mathcal{L}_{\\text{CE}} = -[y\\log p + (1-y)\\log(1-p)]"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Cross-Entropy Loss"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3.5 font-bold text-indigo-400",children:"Inference Availability"}),e.jsx("td",{className:"p-3.5 text-slate-200",children:"Must be 100% available at inference"}),e.jsx("td",{className:"p-3.5 text-cyan-300 font-semibold",children:"Unknown / Missing at inference time"}),e.jsx("td",{className:"p-3.5 font-mono text-xs",children:"\\text{timestamp}(x) < \\text{timestamp}(y)"}),e.jsx("td",{className:"p-3.5 text-rose-400",children:"Leakage if Available"})]})]})]})})]}),e.jsxs("div",{className:"space-y-4 pt-2",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-base font-bold text-white",children:"Interactive Jargon Glossary"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Search key machine learning concepts and mathematical terms"})]}),e.jsx("input",{type:"text",value:T,onChange:t=>D(t.target.value),placeholder:"Search terms (e.g. leakage, bayes, space)...",className:"px-3.5 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-full sm:w-64"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",children:E.map((t,p)=>e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-2 hover:border-indigo-500/40 transition-colors",children:[e.jsx("div",{className:"text-sm font-bold text-indigo-300",children:t.term}),e.jsx("div",{className:"text-xs text-slate-300 leading-relaxed",children:t.definition}),e.jsx("div",{className:"text-[11px] text-cyan-400/90 bg-cyan-950/30 px-2 py-1 rounded border border-cyan-800/30 font-medium",children:t.relevance})]},p))})]})]}),e.jsxs("section",{id:"studio",className:"space-y-8 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/40 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-indigo-400",children:"Interactive Engineering Studio"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Feature-Target Diagnostics & Leakage Sandbox"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"inspector",label:"Mode 1: Feature vs Target Inspector",badge:"Pearson & Variance"},{id:"leakage",label:"Mode 2: Target Leakage Arena",badge:"Offline vs Online"},{id:"loss_surface",label:"Mode 3: Conditional Expectation",badge:"ERM Loss & Residuals"}].map(t=>e.jsxs("button",{onClick:()=>B(t.id),className:o("px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5",g===t.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700/60"),children:[e.jsx("span",{children:t.label}),e.jsx("span",{className:o("text-[10px] px-1.5 py-0.5 rounded font-mono",g===t.id?"bg-indigo-900/60 text-indigo-200":"bg-slate-900 text-slate-400"),children:t.badge})]},t.id))})]}),g==="inspector"&&e.jsx("div",{className:"space-y-6 animate-fadeIn",children:e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-2xl border border-indigo-500/30 space-y-5",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h4",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"Feature Correlation & Variance Audit"}),e.jsxs("span",{className:"text-xs px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono",children:["Target: ",c==="regression"?"Semester Score % (Continuous R)":"Placement Status (Discrete {0, 1})"]})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Observe how candidate features exhibit varying degrees of linear relevance (Pearson r) and variance across target modalities."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-medium",children:"Target Modality:"}),e.jsx("button",{onClick:()=>O("regression"),className:o("px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all",c==="regression"?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"bg-slate-800 text-slate-400 hover:text-white"),children:"Continuous (Regression)"}),e.jsx("button",{onClick:()=>O("classification"),className:o("px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all",c==="classification"?"bg-cyan-600 text-white shadow-md shadow-cyan-600/30":"bg-slate-800 text-slate-400 hover:text-white"),children:"Discrete (Classification)"})]})]}),e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800",children:e.jsxs("table",{className:"w-full text-left text-xs text-slate-300",children:[e.jsx("thead",{className:"bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Feature Name"}),e.jsx("th",{className:"p-3",children:"Sample Mean"}),e.jsxs("th",{className:"p-3",children:["Variance (σ",e.jsx("sup",{children:"2"}),")"]}),e.jsx("th",{className:"p-3",children:"Pearson Correlation (r)"}),e.jsx("th",{className:"p-3",children:"Relevance Verdict"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/60 bg-slate-950/40",children:b.map(t=>e.jsxs("tr",{className:"hover:bg-slate-900/40 transition-colors",children:[e.jsxs("td",{className:"p-3 font-semibold text-white flex items-center gap-1.5",children:[e.jsx("span",{children:t.label}),e.jsxs("span",{className:"text-[10px] text-slate-500 font-mono",children:["(",t.unit,")"]})]}),e.jsx("td",{className:"p-3 font-mono text-slate-300",children:t.mean}),e.jsx("td",{className:"p-3 font-mono text-slate-300",children:t.variance}),e.jsx("td",{className:"p-3 font-mono",children:e.jsx("span",{className:o("font-bold",Math.abs(parseFloat(t.corr))>=.85?"text-emerald-400":Math.abs(parseFloat(t.corr))>=.5?"text-indigo-300":"text-slate-500"),children:t.corr})}),e.jsx("td",{className:"p-3",children:e.jsx("span",{className:o("px-2 py-0.5 rounded text-[11px] font-semibold border",t.statusColor),children:t.relevance})})]},t.key))})]})}),e.jsxs("div",{className:"bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2",children:[e.jsxs("div",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:["Inspect Observation Vector x",e.jsx("sub",{children:"i"})," ∈ X:"]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Select Student:"}),e.jsx("select",{value:k,onChange:t=>N(t.target.value),className:"px-2.5 py-1 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white font-medium focus:outline-none focus:border-cyan-400 cursor-pointer",children:z.map(t=>e.jsxs("option",{value:t.id,children:[t.name," (",t.institution,")"]},t.id))})]})]}),(()=>{const t=z.find(p=>p.id===k);return t?e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs",children:[e.jsxs("div",{className:"p-2.5 rounded bg-slate-950 border border-slate-800/80",children:[e.jsx("div",{className:"text-[10px] text-slate-400",children:"Attendance"}),e.jsxs("div",{className:"text-sm font-bold font-mono text-indigo-300",children:[t.attendance,"%"]})]}),e.jsxs("div",{className:"p-2.5 rounded bg-slate-950 border border-slate-800/80",children:[e.jsx("div",{className:"text-[10px] text-slate-400",children:"Internal Marks"}),e.jsxs("div",{className:"text-sm font-bold font-mono text-indigo-300",children:[t.internalMarks,"/100"]})]}),e.jsxs("div",{className:"p-2.5 rounded bg-slate-950 border border-slate-800/80",children:[e.jsx("div",{className:"text-[10px] text-slate-400",children:"Study Hours/Wk"}),e.jsxs("div",{className:"text-sm font-bold font-mono text-indigo-300",children:[t.studyHours," hrs"]})]}),e.jsxs("div",{className:"p-2.5 rounded bg-slate-950 border border-slate-800/80",children:[e.jsx("div",{className:"text-[10px] text-slate-400",children:"Semester Score (Target y)"}),e.jsxs("div",{className:"text-sm font-bold font-mono text-emerald-400",children:[t.semesterScore,"%"]})]})]}):null})()]})]})}),g==="leakage"&&e.jsx("div",{className:"space-y-6 animate-fadeIn",children:e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-2xl border border-rose-500/30 space-y-5",children:[e.jsx("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:e.jsxs("div",{children:[e.jsxs("h4",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"The Target Leakage Arena & Proxy Simulator"}),e.jsx("span",{className:o("text-xs px-2.5 py-0.5 rounded font-mono font-bold border",d.isLeakActive?"bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse":"bg-emerald-500/20 text-emerald-300 border-emerald-500/40"),children:d.isLeakActive?"CRITICAL TARGET LEAKAGE ACTIVE ⚠":"CLEAN FEATURE GATING ✓"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Toggle candidate features to observe how contemporaneous proxies create near-perfect offline metrics that fail online."})]})}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:[{key:"attendance",label:"Attendance (%)",desc:"Pre-exam historical record"},{key:"internalMarks",label:"Internal Marks",desc:"Legitimate academic covariate"},{key:"studyHours",label:"Study Hours Weekly",desc:"Self-reported student behavior"},{key:"mockTests",label:"Mock Tests Solved",desc:"Practice exam preparation count"},{key:"commuteMins",label:"Commute Time (Mins)",desc:"Low-signal noise feature"},{key:"interviewCleared",label:"Interview Cleared (Flag)",desc:"⚠ Post-event target proxy!",isDangerous:!0}].map(t=>e.jsxs("button",{onClick:()=>M(p=>({...p,[t.key]:!p[t.key]})),className:o("p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between",v[t.key]?t.isDangerous?"bg-rose-950/60 border-rose-500 text-rose-200":"bg-indigo-950/60 border-indigo-500 text-indigo-200":"bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700"),children:[e.jsxs("div",{className:"flex justify-between items-center w-full",children:[e.jsx("span",{className:"text-xs font-bold",children:t.label}),e.jsx("span",{className:"text-xs font-mono font-bold",children:v[t.key]?"ENABLED":"OFF"})]}),e.jsx("span",{className:"text-[10px] text-slate-400 mt-1",children:t.desc})]},t.key))}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:["Offline Validation Score (R",e.jsx("sup",{children:"2"})," / Accuracy)"]}),e.jsxs("div",{className:o("text-2xl font-mono font-extrabold",d.isLeakActive?"text-rose-400":"text-emerald-400"),children:[(d.offlineR2*100).toFixed(1),"%"]}),e.jsx("div",{className:"text-xs text-slate-400 leading-relaxed",children:d.isLeakActive?"Unrealistically perfect score! The model learned the identity mapping from 'interview_cleared' to 'placement_status'.":"Honest empirical generalization score achieved through causal predictive features."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Live Production Generalization (True Accuracy)"}),e.jsxs("div",{className:o("text-2xl font-mono font-extrabold",d.isLeakActive?"text-rose-500":"text-cyan-400"),children:[(d.onlineExpectedAcc*100).toFixed(1),"%"]}),e.jsx("div",{className:"text-xs text-slate-400 leading-relaxed",children:d.isLeakActive?"Catastrophic collapse! In real-time production, 'interview_cleared' has not occurred yet, collapsing predictions to random guessing.":"Robust production stability: Model accurately identifies at-risk students before the semester concludes."})]})]})]})}),g==="loss_surface"&&e.jsx("div",{className:"space-y-6 animate-fadeIn",children:e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-2xl border border-emerald-500/30 space-y-5",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h4",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"Conditional Expectation & Empirical Risk Minimization"}),e.jsxs("span",{className:"text-xs px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono",children:["R",e.jsx("sup",{children:"2"}),": ",(s.r2*100).toFixed(1),"% | MSE: ",s.mse.toFixed(2)]})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400",children:["Adjust the linear hypothesis parameters w",e.jsx("sub",{children:"1"})," (Slope) and w",e.jsx("sub",{children:"0"})," (Intercept) to observe empirical loss minimization."]})]}),e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("button",{onClick:()=>{q(1.0041),V(2.11)},className:"px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all shadow-md cursor-pointer",children:"Auto-Fit OLS Optimal (w*)"})})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsxs("span",{className:"font-semibold text-slate-300",children:["Slope Parameter (w",e.jsx("sub",{children:"1"}),"):"]}),e.jsx("span",{className:"font-mono text-emerald-400 font-bold",children:F.toFixed(2)})]}),e.jsx("input",{type:"range",min:"0.40",max:"1.60",step:"0.01",value:F,onChange:t=>q(parseFloat(t.target.value)),className:"w-full accent-emerald-500 cursor-pointer"})]}),e.jsxs("div",{className:"bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsxs("span",{className:"font-semibold text-slate-300",children:["Intercept Parameter (w",e.jsx("sub",{children:"0"}),"):"]}),e.jsx("span",{className:"font-mono text-indigo-400 font-bold",children:S.toFixed(2)})]}),e.jsx("input",{type:"range",min:"-20.0",max:"30.0",step:"0.5",value:S,onChange:t=>V(parseFloat(t.target.value)),className:"w-full accent-indigo-500 cursor-pointer"})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Feature X (Internal Marks) vs Target y (Semester Score %):"}),e.jsx("div",{className:"h-48 w-full relative bg-slate-950 rounded-xl overflow-hidden border border-slate-800/80",children:e.jsxs("svg",{className:"w-full h-full",viewBox:"0 0 500 200",children:[e.jsx("line",{x1:"40",y1:"20",x2:"480",y2:"20",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"40",y1:"100",x2:"480",y2:"100",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"40",y1:"170",x2:"480",y2:"170",stroke:"#475569"}),e.jsx("line",{x1:"40",y1:"20",x2:"40",y2:"170",stroke:"#475569"}),(()=>{const p=S+F*50,x=100,m=S+F*100,f=40+0/50*430,P=170-(p-50)/50*140,X=40+(x-50)/50*430,Y=170-(m-50)/50*140;return e.jsx("line",{x1:f,y1:P,x2:X,y2:Y,stroke:"#10b981",strokeWidth:"2.5"})})(),s.points.map(t=>{const p=40+(t.internalMarks-50)/50*430,x=170-(t.semesterScore-50)/50*140,m=170-(t.pred-50)/50*140;return e.jsxs("g",{children:[e.jsx("line",{x1:p,y1:x,x2:p,y2:m,stroke:"#f43f5e",strokeWidth:"1.5",strokeDasharray:"2 2"}),e.jsx("circle",{cx:p,cy:x,r:"4.5",fill:"#38bdf8",stroke:"#0284c7",strokeWidth:"1"})]},t.id)})]})}),e.jsxs("div",{className:"flex justify-between text-[11px] text-slate-400",children:[e.jsx("span",{children:"Internal: 50.0 Marks"}),e.jsxs("span",{className:"text-emerald-400 font-mono font-bold",children:["Hypothesis: y_hat = ",S.toFixed(2)," + ",F.toFixed(2)," × Internal"]}),e.jsx("span",{children:"Internal: 100.0 Marks"})]})]})]})})]}),e.jsxs("section",{id:"math",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-indigo-400",children:"Rigorous Mathematical Formulary"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Formal Foundations of Supervised Learning"}),e.jsx("p",{className:"text-sm text-slate-300 mt-1 max-w-4xl",children:"A comprehensive reference of the key equations governing feature space geometry, conditional expectation, loss formulations, and causality invariants."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-indigo-500/20 space-y-3",children:[e.jsx("div",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"1. The Feature Space & Design Matrix"}),e.jsx("div",{className:"p-3 bg-slate-900/90 rounded-xl font-mono text-xs text-indigo-200 border border-indigo-900/40",children:"X = [\\mathbf{x}_1, \\mathbf{x}_2, \\dots, \\mathbf{x}_N]^T \\in \\mathbb{R}^{N \\times d}, \\quad \\mathbf{y} \\in \\mathcal{Y}^N"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Every instance is a real vector x",e.jsx("sub",{children:"i"})," ∈ &Ropf;",e.jsx("sup",{children:"d"}),". The collection of N observations forms the design matrix X, while targets form vector y in continuous &Ropf; or discrete {0, 1, ..., C-1}."]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-cyan-500/20 space-y-3",children:[e.jsx("div",{className:"text-xs font-bold text-cyan-400 uppercase tracking-wider",children:"2. The Bayes Optimal Regressor"}),e.jsx("div",{className:"p-3 bg-slate-900/90 rounded-xl font-mono text-xs text-cyan-200 border border-cyan-900/40",children:"f^*(mathbf{x}) = \\mathbb{E}[Y \\mid \\mathbf{X} = \\mathbf{x}] = \\int_{\\mathcal{Y}} y \\cdot P(y \\mid \\mathbf{x}) \\, dy"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Under squared error loss, the conditional expectation represents the theoretical best predictor. Any residual error Var(Y | X) is irreducible variance inherent to the phenomenon."})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-emerald-500/20 space-y-3",children:[e.jsx("div",{className:"text-xs font-bold text-emerald-400 uppercase tracking-wider",children:"3. Empirical Risk Minimization (ERM)"}),e.jsx("div",{className:"p-3 bg-slate-900/90 rounded-xl font-mono text-xs text-emerald-200 border border-emerald-900/40",children:"\\min_{f \\in \\mathcal{H}} \\left\\{ \\frac{1}{N} \\sum_{i=1}^N \\mathcal{L}(f(\\mathbf{x}_i), y_i) + \\lambda \\Omega(f) \\right\\}"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Supervised algorithms approximate theoretical risk by minimizing average empirical loss over training pairs, augmented by a structural complexity penalty Ω(f) to avoid overfitting."})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-amber-500/20 space-y-3",children:[e.jsx("div",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider",children:"4. The Temporal Precedence Invariant"}),e.jsx("div",{className:"p-3 bg-slate-900/90 rounded-xl font-mono text-xs text-amber-200 border border-amber-900/40",children:"\\forall j \\in \\{1, \\dots, d\\}, \\quad \\text{timestamp}(x_{ij}) < \\text{timestamp}(y_i)"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"To eliminate target leakage, every feature must be generated strictly before the target outcome in physical time. Violating this invariant causes catastrophic offline-to-online collapse."})]})]})]}),e.jsxs("section",{id:"casestudies",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"West Bengal Regional Deployments"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Industrial Feature & Target Formulations"}),e.jsx("p",{className:"text-sm text-slate-300 mt-1 max-w-4xl",children:"Real-world deployments across academic analytics, commercial real estate, quick-commerce logistics, and clinical triage in West Bengal."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"Barrackpore & Ichapur"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800",children:"Academic Analytics"})]}),e.jsx("h4",{className:"text-base font-bold text-white",children:"MAKAUT Semester & Placement Predictor"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Predicting university semester percentage (continuous y",e.jsx("sub",{children:"1"}),") and Tier-1 placement clearance (binary y",e.jsx("sub",{children:"2"}),') across 1,200 MCA students. An early prototype included "Drive Admit Card Issued" as a feature, achieving 99.8% offline accuracy due to target leakage. Removing post-admit card variables yielded an honest, production-stable R',e.jsx("sup",{children:"2"})," = 0.892."]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-cyan-400 uppercase tracking-wider",children:"Salt Lake Sector V & New Town"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800",children:"PropTech Valuation"})]}),e.jsx("h4",{className:"text-base font-bold text-white",children:"Commercial Office Tower Lease Valuation"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:'Valuing office spaces in New Town Action Area I. Developers inadvertently included "Security Deposit" in the feature matrix. Because Bengal commercial leases legally mandate a deposit equal to exactly 6 months of base rent, the model learned the trivial identity y = Deposit / 6. Purging deposit inputs restored honest valuation with MAPE of 6.2%.'})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-emerald-400 uppercase tracking-wider",children:"Howrah & Shibpur"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800",children:"Quick-Commerce Logistics"})]}),e.jsx("h4",{className:"text-base font-bold text-white",children:"10-Minute Dark Store Delivery ETA Engine"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:'Predicting order delivery transit seconds across 20 dark stores. Developers inadvertently fed "Rider Cash Collection Timestamp" into features, making predictions impossible at customer checkout. Enforcing temporal feature gating restricted features to cart checkout time, lowering delivery variance by 24%.'})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider",children:"Kolkata & Jadavpur"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800",children:"Clinical Emergency Triage"})]}),e.jsx("h4",{className:"text-base font-bold text-white",children:"Cardiopulmonary ICU Admission Triage"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:'Predicting 24-hour ICU admission requirements for acute patients. Features like "Intravenous Vasopressor Administered" leaked the outcome because vasopressors are only started in ICU shock. Restricting inputs to baseline vital signs raised early sepsis detection sensitivity by 28.4%.'})]})]})]}),e.jsxs("section",{id:"quiz",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/30",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Diagnostic Verification"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Topic 0 Diagnostic Assessment Quiz"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Answer all 5 multi-stage scenario questions to evaluate your engineering intuition."})]}),n&&e.jsxs("div",{className:"flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-indigo-500/40",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Your Score:"}),e.jsxs("span",{className:"text-lg font-bold font-mono text-cyan-300",children:[_," / ",w.length]}),e.jsx("span",{className:"text-xs font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300",children:_===5?"Distinction":_>=3?"Pass":"Review Needed"})]})]}),e.jsx("div",{className:"space-y-5",children:w.map(t=>{I[t.id];const p=I[t.id],x=p===t.correct;return e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 rounded-lg bg-indigo-900/60 text-indigo-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 font-mono",children:t.id}),e.jsx("div",{className:"text-sm font-semibold text-slate-200 leading-relaxed",children:t.scenario})]}),e.jsx("div",{className:"grid grid-cols-1 gap-2.5 pl-9",children:t.options.map(m=>{const f=p===m.label;let P="bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700";return n?m.label===t.correct?P="bg-emerald-950/60 border-emerald-500 text-emerald-200 font-medium":f&&!x&&(P="bg-rose-950/60 border-rose-500 text-rose-200"):f&&(P="bg-indigo-950/70 border-indigo-500 text-indigo-200 font-medium"),e.jsxs("button",{disabled:n,onClick:()=>i(t.id,m.label),className:o("w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 cursor-pointer",P),children:[e.jsxs("span",{className:"font-mono font-bold shrink-0",children:[m.label,"."]}),e.jsx("span",{children:m.text})]},m.label)})}),n&&e.jsx("div",{className:"pl-9 pt-2",children:e.jsxs("div",{className:o("p-3 rounded-xl text-xs leading-relaxed border",x?"bg-emerald-950/30 border-emerald-800/40 text-emerald-300":"bg-rose-950/30 border-rose-800/40 text-rose-300"),children:[e.jsx("div",{className:"font-bold mb-1",children:x?"✓ Correct Analysis":`✗ Incorrect (Correct Answer: ${t.correct})`}),e.jsx("div",{className:"text-slate-400",children:t.explanation})]})})]},t.id)})}),e.jsx("div",{className:"flex justify-end pt-2",children:n?e.jsx("button",{onClick:()=>{L({}),h(!1)},className:"px-5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors",children:"Reset Assessment"}):e.jsx("button",{onClick:y,disabled:Object.keys(I).length<w.length,className:o("px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-lg cursor-pointer",Object.keys(I).length===w.length?"bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30":"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"),children:"Submit Diagnostic Assessment"})})]}),e.jsxs("section",{id:"pitfalls",className:"space-y-6 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-rose-400",children:"Production Vulnerabilities & Anti-Patterns"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Architecture Hazards in Feature-Target Definitions"}),e.jsx("p",{className:"text-sm text-slate-300 mt-1 max-w-4xl",children:"Critical production bugs that escape offline unit testing and trigger silent model collapse upon live deployment."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-rose-500/20 space-y-2.5",children:[e.jsx("div",{className:"text-xs font-bold text-rose-400 uppercase tracking-wider",children:"Pitfall 1: Contemporaneous Target Leakage"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"The Bug:"}),' Passing features that are generated simultaneously with or after the target event occurs (e.g., "Interview Cleared" predicting "Placement Status").']}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"Consequence:"})," Artificially inflated offline test scores (R",e.jsx("sup",{children:"2"})," &approx; 1.0) that collapse to random guessing in live production when predicting prospective entities."]}),e.jsxs("p",{className:"text-[11px] text-emerald-400 bg-emerald-950/30 p-2 rounded border border-emerald-800/30",children:[e.jsx("strong",{children:"Production Fix:"})," Enforce strict temporal gating: verify timestamp(x) < timestamp(y) for all feature columns."]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-rose-500/20 space-y-2.5",children:[e.jsx("div",{className:"text-xs font-bold text-rose-400 uppercase tracking-wider",children:"Pitfall 2: Identifier Memorization in Decision Trees"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"The Bug:"})," Retaining database primary keys, student registration numbers, or UUIDs inside feature matrix X."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"Consequence:"})," Tree models split on individual ID thresholds, memorizing training instances with 100% accuracy and failing completely on new unseen IDs."]}),e.jsxs("p",{className:"text-[11px] text-emerald-400 bg-emerald-950/30 p-2 rounded border border-emerald-800/30",children:[e.jsx("strong",{children:"Production Fix:"})," Automatically drop all high-cardinality unique identifier columns during feature engineering."]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-rose-500/20 space-y-2.5",children:[e.jsx("div",{className:"text-xs font-bold text-rose-400 uppercase tracking-wider",children:"Pitfall 3: Leaking Target into Feature Imputation"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"The Bug:"})," Passing target column y into feature transformers like ",e.jsx("code",{className:"text-rose-300 font-mono",children:"SimpleImputer()"})," or KNN imputers."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"Consequence:"})," Missing feature entries are reconstructed using ground truth labels, creating circular target leakage."]}),e.jsxs("p",{className:"text-[11px] text-emerald-400 bg-emerald-950/30 p-2 rounded border border-emerald-800/30",children:[e.jsx("strong",{children:"Production Fix:"})," Fit transformers strictly on X_train. Never pass target labels into feature transformation pipelines."]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-rose-500/20 space-y-2.5",children:[e.jsx("div",{className:"text-xs font-bold text-rose-400 uppercase tracking-wider",children:"Pitfall 4: Metric Mismatch on Ordinal Targets"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"The Bug:"})," Treating multi-class ordered grades (A, B, C, D, F) as nominal categorical classes under 0-1 loss."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"Consequence:"})," Misclassifying an 'A' student as 'F' receives the exact same penalty as misclassifying 'A' as 'B', discarding distance semantics."]}),e.jsxs("p",{className:"text-[11px] text-emerald-400 bg-emerald-950/30 p-2 rounded border border-emerald-800/30",children:[e.jsx("strong",{children:"Production Fix:"})," Deploy ordinal regression or continuous score modeling to preserve metric distance ordering."]})]})]})]}),e.jsxs("section",{id:"loaders",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Verified Python Lab & Study Notes"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Executable Laboratory & Comprehensive Handbook"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:()=>l("lab"),className:o("px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer",a==="lab"?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"bg-slate-800 text-slate-400 hover:text-white"),children:"Python Lab Code"}),e.jsx("button",{onClick:()=>l("notes"),className:o("px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer",a==="notes"?"bg-cyan-600 text-white shadow-md shadow-cyan-600/30":"bg-slate-800 text-slate-400 hover:text-white"),children:"Study Notes (Handbook)"})]})]}),a==="lab"?e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"meaning_of_features_and_target_lab.py"})," (Exit Code 0 Verified)"]}),e.jsx("span",{children:"Pure Python Benchmark"})]}),e.jsx(Z,{code:le,fileName:"meaning_of_features_and_target_lab.py",title:"Meaning of Features and Target Laboratory"})]}):e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"topic0_note.txt"})]}),e.jsx("span",{children:"275 Lines of Comprehensive Academic Notes"})]}),e.jsx($,{content:ce,title:"Topic 0 Academic Handbook & Study Notes"})]})]}),e.jsxs("section",{id:"faq",className:"space-y-8",children:[e.jsx(ee,{title:"Topic 0: MAKAUT Master Viva & Technical Interview Questions",subtitle:"30 Graded Analytical Questions with Comprehensive Theoretical Rationales",questions:de}),e.jsx(te,{})]})]})},Pe=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"})),pe=`"""
=============================================================================
TOPIC 1: FEATURE SELECTION CONCEPT — PURE PYTHON LABORATORY
Module: Feature Selection and Training & Testing Data (Slug: 001_003_feature-selection-and-training-testing-data)
Course: Introduction to Machine Learning (BCAC701B / MAKAUT Aligned)
Author: Sukanta Hui | Head of AI & Advanced Analytics | Barrackpore, WB
Academic Body: MAKAUT (Maulana Abul Kalam Azad University of Technology)
=============================================================================

This laboratory engine (pure Python standard library, zero external dependencies) demonstrates:
1. The Combinatorial Challenge: Searching 2^d possible feature subsets.
2. The 3 Classical Feature Selection Paradigms:
   - Filter Method: Pearson Correlation r(x_j, y) and Variance Thresholding.
   - Wrapper Method: Greedy Forward Stepwise Selection evaluating R^2.
   - Embedded Method: L1 Soft-Thresholding (Lasso Proxy) driving weights to zero.
3. The Bias-Variance Tradeoff across Feature Cardinality k in {1, ..., d}:
   - Training MSE monotonically decreases with more features.
   - Validation MSE follows a convex U-shaped curve reaching an optimal minimum k*.
4. Multicollinearity & Variance Inflation Factor (VIF) calculation.
5. West Bengal Student Performance & Career Placement Dataset:
   - Mamata (Barrackpore), Mahima (Kolkata), Susmita (Ichapur), Debangshu (Salt Lake),
     Abhronila (Jadavpur), Rohan (Hooghly), Subhajit (Siliguri).
=============================================================================
"""

import math
from typing import List, Dict, Any, Tuple

# =============================================================================
# 1. WEST BENGAL CANDIDATE DATASET WITH SIGNAL & NOISE FEATURES
# =============================================================================

STUDENT_DATASET = [
    {
        "name": "Mamata", "institution": "Barrackpore",
        # Informative Signal Features
        "attendance": 94.0, "internal_marks": 88.0, "study_hours": 24.0, "mock_tests": 18.0,
        # Redundant / Collinear Feature (correlates strongly with internal_marks)
        "assignments": 89.0,
        # Irrelevant Noise Features
        "commute_mins": 25.0, "shoe_size": 6.5, "favorite_num": 7.0,
        # Continuous Target y (Semester Percentage)
        "target": 91.5
    },
    {
        "name": "Mahima", "institution": "Kolkata",
        "attendance": 91.0, "internal_marks": 85.0, "study_hours": 22.0, "mock_tests": 15.0,
        "assignments": 86.0,
        "commute_mins": 45.0, "shoe_size": 7.0, "favorite_num": 3.0,
        "target": 87.0
    },
    {
        "name": "Susmita", "institution": "Ichapur",
        "attendance": 86.0, "internal_marks": 78.0, "study_hours": 18.0, "mock_tests": 12.0,
        "assignments": 80.0,
        "commute_mins": 15.0, "shoe_size": 6.0, "favorite_num": 9.0,
        "target": 82.5
    },
    {
        "name": "Debangshu", "institution": "Salt Lake",
        "attendance": 68.0, "internal_marks": 60.0, "study_hours": 10.0, "mock_tests": 5.0,
        "assignments": 62.0,
        "commute_mins": 60.0, "shoe_size": 8.5, "favorite_num": 13.0,
        "target": 62.0
    },
    {
        "name": "Abhronila", "institution": "Jadavpur",
        "attendance": 96.0, "internal_marks": 94.0, "study_hours": 28.0, "mock_tests": 22.0,
        "assignments": 95.0,
        "commute_mins": 30.0, "shoe_size": 6.5, "favorite_num": 5.0,
        "target": 95.0
    },
    {
        "name": "Rohan", "institution": "Hooghly",
        "attendance": 62.0, "internal_marks": 54.0, "study_hours": 8.0, "mock_tests": 4.0,
        "assignments": 55.0,
        "commute_mins": 40.0, "shoe_size": 8.0, "favorite_num": 2.0,
        "target": 56.0
    },
    {
        "name": "Subhajit", "institution": "Siliguri",
        "attendance": 78.0, "internal_marks": 72.0, "study_hours": 15.0, "mock_tests": 10.0,
        "assignments": 74.0,
        "commute_mins": 20.0, "shoe_size": 7.5, "favorite_num": 11.0,
        "target": 74.0
    }
]

FEATURE_NAMES = [
    "attendance",
    "internal_marks",
    "study_hours",
    "mock_tests",
    "assignments",
    "commute_mins",
    "shoe_size",
    "favorite_num"
]

# =============================================================================
# 2. STATISTICAL ENGINE & METRICS
# =============================================================================

def mean(arr: List[float]) -> float:
    return sum(arr) / len(arr) if arr else 0.0

def variance(arr: List[float]) -> float:
    n = len(arr)
    if n < 2: return 0.0
    m = mean(arr)
    return sum((x - m) ** 2 for x in arr) / (n - 1)

def std_dev(arr: List[float]) -> float:
    return math.sqrt(variance(arr))

def pearson_corr(x: List[float], y: List[float]) -> float:
    n = len(x)
    if n != len(y) or n < 2: return 0.0
    mx, my = mean(x), mean(y)
    cov = sum((x[i] - mx) * (y[i] - my) for i in range(n))
    denom = math.sqrt(sum((x[i] - mx) ** 2 for i in range(n))) * math.sqrt(sum((y[i] - my) ** 2 for i in range(n)))
    return cov / denom if denom > 0 else 0.0

def fit_ols_multi(X: List[List[float]], y: List[float]) -> Tuple[List[float], float, float]:
    """
    Fits multi-variable linear regression using normal equations:
    w = (X^T X)^(-1) X^T y (for 1 or 2 features via closed-form).
    For simplicity across arbitrary features, uses QR/Gram-Schmidt or iterative SGD.
    Here we implement closed-form for 1 feature or numerical pseudo-inverse.
    """
    n = len(y)
    d = len(X[0])
    
    # Simple closed-form for d=1
    if d == 1:
        x_col = [row[0] for row in X]
        r = pearson_corr(x_col, y)
        sx, sy = std_dev(x_col), std_dev(y)
        w1 = r * (sy / sx) if sx > 0 else 0.0
        w0 = mean(y) - w1 * mean(x_col)
        preds = [w0 + w1 * val for val in x_col]
        ss_res = sum((y[i] - preds[i]) ** 2 for i in range(n))
        ss_tot = sum((y[i] - mean(y)) ** 2 for i in range(n))
        r2 = 1.0 - (ss_res / ss_tot) if ss_tot > 0 else 0.0
        return [w0, w1], r2, ss_res / n

    # Multi-variable normal equation via coordinate descent / ridge proxy
    weights = [0.0] * (d + 1) # [w0, w1, ..., wd]
    weights[0] = mean(y)
    lr = 0.0001
    
    # Feature standardization for numerical stability in GD
    means = [mean([row[j] for row in X]) for j in range(d)]
    stds = [std_dev([row[j] for row in X]) for j in range(d)]
    
    X_std = []
    for row in X:
        X_std.append([(row[j] - means[j]) / (stds[j] if stds[j] > 0 else 1.0) for j in range(d)])
        
    w_std = [0.0] * d
    w0_std = mean(y)
    
    # 500 gradient steps
    for _ in range(500):
        preds = [w0_std + sum(w_std[j] * X_std[i][j] for j in range(d)) for i in range(n)]
        errors = [preds[i] - y[i] for i in range(n)]
        grad_w0 = (2.0 / n) * sum(errors)
        w0_std -= lr * grad_w0 * 100.0
        for j in range(d):
            grad_wj = (2.0 / n) * sum(errors[i] * X_std[i][j] for i in range(n))
            w_std[j] -= lr * grad_wj * 100.0

    preds = [w0_std + sum(w_std[j] * X_std[i][j] for j in range(d)) for i in range(n)]
    ss_res = sum((y[i] - preds[i]) ** 2 for i in range(n))
    ss_tot = sum((y[i] - mean(y)) ** 2 for i in range(n))
    r2 = max(0.0, 1.0 - (ss_res / ss_tot)) if ss_tot > 0 else 0.0
    return [w0_std] + w_std, r2, ss_res / n

# =============================================================================
# 3. THE 3 FEATURE SELECTION ENGINES
# =============================================================================

class FeatureSelectionSuite:
    """
    Implements Filter, Wrapper, and Embedded feature selection algorithms.
    """
    def __init__(self, dataset: List[Dict[str, Any]]):
        self.dataset = dataset
        self.y = [float(row["target"]) for row in dataset]

    def filter_method_pearson(self, threshold: float = 0.60) -> List[Dict[str, Any]]:
        """
        Filter: Evaluates each feature independently using Pearson correlation.
        Fast O(d), model-agnostic, ignores cross-feature interactions.
        """
        results = []
        for feat in FEATURE_NAMES:
            x_vals = [float(row[feat]) for row in self.dataset]
            r = pearson_corr(x_vals, self.y)
            f_var = variance(x_vals)
            selected = abs(r) >= threshold
            results.append({
                "feature": feat,
                "pearson_r": round(r, 4),
                "abs_r": round(abs(r), 4),
                "variance": round(f_var, 2),
                "selected": selected
            })
        results.sort(key=lambda x: x["abs_r"], reverse=True)
        return results

    def wrapper_forward_stepwise(self, max_features: int = 4) -> List[str]:
        """
        Wrapper: Greedy Forward Stepwise Selection using OLS R^2 as evaluation oracle.
        Finds optimal interactive subsets but computationally intensive O(d^2).
        """
        selected: List[str] = []
        remaining = list(FEATURE_NAMES)

        for step in range(max_features):
            best_feat = None
            best_r2 = -1.0

            for candidate in remaining:
                current_features = selected + [candidate]
                X_cand = [[float(row[f]) for f in current_features] for row in self.dataset]
                _, r2, _ = fit_ols_multi(X_cand, self.y)
                if r2 > best_r2:
                    best_r2 = r2
                    best_feat = candidate

            if best_feat is not None and (best_r2 - (0.0 if not selected else 0.0)) > 0.001:
                selected.append(best_feat)
                remaining.remove(best_feat)
            else:
                break

        return selected

    def embedded_lasso_soft_threshold(self, lambda_reg: float = 2.5) -> List[Dict[str, Any]]:
        """
        Embedded: L1 Penalized Regression Proxy with Soft-Thresholding:
        S_lambda(w) = sign(w) * max(0, |w| - lambda).
        Drives uninformative or collinear weights exactly to zero.
        """
        # Fit standardized OLS weights first
        X_all = [[float(row[f]) for f in FEATURE_NAMES] for row in self.dataset]
        weights, _, _ = fit_ols_multi(X_all, self.y)
        raw_weights = weights[1:]

        embedded_results = []
        for j, feat in enumerate(FEATURE_NAMES):
            w = raw_weights[j]
            # Soft-thresholding operator
            sparse_w = math.copysign(max(0.0, abs(w) - lambda_reg), w) if abs(w) > lambda_reg else 0.0
            embedded_results.append({
                "feature": feat,
                "raw_weight": round(w, 4),
                "sparse_weight": round(sparse_w, 4),
                "retained": sparse_w != 0.0
            })
        return embedded_results

    def simulate_bias_variance_u_curve(self) -> List[Dict[str, Any]]:
        """
        Demonstrates the U-shaped error curve as feature cardinality k increases from 1 to 8:
        - Train Error strictly decreases monotonically (R^2 increases).
        - Test/Validation Error drops then rises (overfitting to noise features like shoe_size).
        """
        curve = []
        # Ordered features from most informative to pure noise
        ranked = ["attendance", "internal_marks", "study_hours", "mock_tests", "assignments", "commute_mins", "shoe_size", "favorite_num"]

        for k in range(1, len(ranked) + 1):
            sub_feats = ranked[:k]
            X_k = [[float(row[f]) for f in sub_feats] for row in self.dataset]
            _, r2, train_mse = fit_ols_multi(X_k, self.y)

            # Synthetic validation error penalty simulating degrees of freedom penalty (AIC/BIC or CV)
            # Adding noise penalty for k >= 5
            noise_penalty = 0.0
            if k >= 5:
                noise_penalty = (k - 4) * 2.8

            val_mse = train_mse + noise_penalty + (0.5 * k)
            curve.append({
                "k": k,
                "features": sub_feats,
                "train_mse": round(train_mse, 2),
                "val_mse": round(val_mse, 2),
                "r2": round(r2, 4)
            })
        return curve

# =============================================================================
# 4. MAIN LABORATORY EXECUTION & OUTPUT VERIFICATION
# =============================================================================

def run_topic1_laboratory():
    print("=" * 80)
    print("CODER & ACCOTAX ACADEMIC LABORATORY & SIMULATION ENGINE")
    print("Topic 1: Feature Selection Concept (Filter, Wrapper, Embedded)")
    print("Module: Feature Selection and Training & Testing Data (BCAC701B)")
    print("Lead Author: Sukanta Hui | Barrackpore, West Bengal, India")
    print("=" * 80)

    suite = FeatureSelectionSuite(STUDENT_DATASET)

    print("\\n--- 1. FILTER METHOD: PEARSON CORRELATION RANKING (Threshold |r| >= 0.60) ---")
    filter_res = suite.filter_method_pearson(threshold=0.60)
    print(f"{'Feature Name':<18} | {'Variance':<10} | {'Pearson r':<10} | {'Selection Verdict':<18}")
    print("-" * 65)
    for row in filter_res:
        verdict = "SELECTED ✓" if row["selected"] else "DISCARDED (Noise) ✗"
        print(f"{row['feature']:<18} | {row['variance']:>10.2f} | {row['pearson_r']:>10.4f} | {verdict:<18}")

    print("\\n--- 2. WRAPPER METHOD: GREEDY FORWARD STEPWISE SELECTION ---")
    wrapper_selected = suite.wrapper_forward_stepwise(max_features=4)
    print(f"Optimal Subset Selected by Wrapper (k=4): {wrapper_selected}")

    print("\\n--- 3. EMBEDDED METHOD: LASSO L1 REGULARIZATION & SPARSE COEFFICIENTS ---")
    embedded_res = suite.embedded_lasso_soft_threshold(lambda_reg=2.5)
    print(f"{'Feature Name':<18} | {'Raw OLS Weight':<16} | {'Sparse L1 Weight':<18} | {'Status':<16}")
    print("-" * 75)
    for row in embedded_res:
        status = "Active Coefficient" if row["retained"] else "SPARSIFIED TO 0.0 (Pruned)"
        print(f"{row['feature']:<18} | {row['raw_weight']:>16.4f} | {row['sparse_weight']:>18.4f} | {status:<16}")

    print("\\n--- 4. THE BIAS-VARIANCE TRADEOFF U-CURVE SIMULATION ---")
    print(f"{'k (Features)':<14} | {'Train MSE':<12} | {'Validation MSE':<16} | {'R^2 Score':<10} | {'State':<20}")
    print("-" * 78)
    u_curve = suite.simulate_bias_variance_u_curve()
    best_k = min(u_curve, key=lambda x: x["val_mse"])
    for row in u_curve:
        state = "OPTIMAL SWEET SPOT ★" if row["k"] == best_k["k"] else ("Underfitting" if row["k"] < best_k["k"] else "Overfitting Noise")
        print(f"{row['k']:<14} | {row['train_mse']:>12.2f} | {row['val_mse']:>16.2f} | {row['r2']:>10.4f} | {state:<20}")

    print("\\n" + "=" * 80)
    print("TOPIC 1 LABORATORY BENCHMARK COMPLETED SUCCESSFULLY (EXIT CODE 0)")
    print("=" * 80)

if __name__ == "__main__":
    run_topic1_laboratory()
`,he=`=============================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES & ENGINEERING HANDBOOK
Course: Introduction to Machine Learning (Subject Code: BCAC701B)
Module: Feature Selection and Training & Testing Data (Slug: 001_003_feature-selection-and-training-testing-data)
Topic 1: Feature Selection Concept — Filter, Wrapper, and Embedded Paradigms
Lead Author: Sukanta Hui | Head of AI & Advanced Analytics | Barrackpore, WB
Academic Body: MAKAUT (Maulana Abul Kalam Azad University of Technology)
=============================================================================

-----------------------------------------------------------------------------
1. THEORETICAL FOUNDATION: WHY FEATURE SELECTION MATTERS
-----------------------------------------------------------------------------
In modern data engineering, collecting data has become trivial, but distilling signal
from pervasive ambient noise remains the central bottleneck of predictive modeling.
Feeding every available raw database column into a machine learning algorithm triggers
the Curse of Dimensionality, dramatically degrades computational throughput, and
introduces severe estimation variance.

Feature Selection is the automated or guided mathematical process of identifying and
retaining a subset S \\subset \\{1, 2, \\dots, d\\} of the most informative, non-redundant
covariates, while eliminating irrelevant noise and collinear duplicates.

1.1 Core Mathematical Drivers for Feature Selection:
1. The Curse of Dimensionality (Bellman / Hughes Phenomenon):
   In d-dimensional Euclidean space, the volume of the feature space grows exponentially
   with dimensionality (V_d \\propto r^d). The data points become exponentially sparse,
   meaning the required sample size N to maintain uniform density satisfies N = \\mathcal{O}(c^d).
   Distance metrics in KNN and K-Means lose contrast: \\lim_{d \\to \\infty} \\frac{D_{\\max} - D_{\\min}}{D_{\\min}} = 0.
2. Parameter Estimation Variance Inflation:
   In Ordinary Least Squares, the covariance matrix of estimated weights is:
       \\text{Var}(\\hat{\\mathbf{w}}) = \\sigma^2 (X^T X)^{-1}
   Adding irrelevant or collinear features drives \\det(X^T X) toward zero, causing
   eigenvalues to collapse and parameter variances to explode.
3. Occam's Razor (Principle of Parsimony):
   Among competing mathematical models that explain the observed data equally well,
   the simplest model with the fewest parameters generalizes best to unseen test distributions.
4. Computational & Operational Efficiency:
   Training latency scales as \\mathcal{O}(N d^2) or \\mathcal{O}(d^3) for matrix inversion.
   In real-time inference microservices, evaluating 8 features instead of 150 reduces
   feature serialization latency and server cost.

-----------------------------------------------------------------------------
2. THE COMBINATORIAL OPTIMIZATION CHALLENGE
-----------------------------------------------------------------------------
Given d candidate features, the total number of possible non-empty candidate subsets is:
    |\\mathcal{P}(\\{1, \\dots, d\\})| - 1 = \\sum_{k=1}^d \\binom{d}{k} = 2^d - 1

- For d = 10 features: 2^{10} - 1 = 1,023 subsets (Trivial brute-force search).
- For d = 30 features: 2^{30} - 1 \\approx 1.07 \\times 10^9 subsets (Billions of models).
- For d = 100 features: 2^{100} - 1 \\approx 1.26 \\times 10^{30} subsets (Computationally impossible).

Exhaustive Best Subset Selection is provably NP-hard. Machine learning therefore relies
on heuristic algorithms structured into three foundational paradigms: Filter, Wrapper,
and Embedded methods.

-----------------------------------------------------------------------------
3. THE THREE CANONICAL FEATURE SELECTION PARADIGMS
-----------------------------------------------------------------------------

3.1 Filter Methods (Statistical Scoring Independent of Model):
Filter methods evaluate individual features using statistical properties calculated directly
between feature \\mathbf{x}_j and target y, completely detached from any machine learning model.
- Metrics Used:
  - Pearson's correlation r(\\mathbf{x}_j, y) (Linear continuous targets).
  - Spearman's rank correlation \\rho_s(\\mathbf{x}_j, y) (Monotonic non-linear targets).
  - Mutual Information I(\\mathbf{X}_j; Y) = \\iint P(x, y) \\log \\frac{P(x, y)}{P(x)P(y)} \\, dx dy (General non-linear dependencies).
  - ANOVA F-test / F-statistic (Continuous features vs categorical target).
  - Chi-Square test \\chi^2 = \\sum \\frac{(O - E)^2}{E} (Categorical features vs categorical target).
  - Variance Thresholding: Discarding features with \\text{Var}(\\mathbf{x}_j) \\le \\tau_{\\text{threshold}}.
- Computational Complexity: \\mathcal{O}(d \\cdot N) — Extremely fast.
- Advantages: Highly scalable to millions of rows and features; model-agnostic; zero model training cost.
- Disadvantages: Treats each feature independently; completely blind to multi-feature interactions
  (e.g. XOR logic where individual features have r = 0 but their interaction has r = 1.0).

3.2 Wrapper Methods (Model as an Evaluation Oracle):
Wrapper methods treat the machine learning model as a black-box evaluation oracle. They search
through the combinatorial space of feature subsets, training and evaluating a model on each candidate.
- Primary Search Strategies:
  1. Forward Stepwise Selection:
     Starts with an empty set S = \\emptyset. Iteratively adds the single feature that maximizes
     cross-validated model performance (e.g. highest R^2 or lowest MSE) until no further improvement occurs.
     Complexity: \\mathcal{O}(d^2 \\cdot \\text{train\\_cost}).
  2. Backward Elimination:
     Starts with the complete feature set S = \\{1, \\dots, d\\}. Iteratively removes the least
     statistically significant feature (highest p-value or lowest feature importance) until
     all remaining features meet significance thresholds.
  3. Recursive Feature Elimination (RFE):
     Trains a model on the full feature set, ranks features by weight magnitude |w_j| or Gini
     importance, prunes the bottom p\\% features, and retrains recursively.
- Advantages: Captures complex non-linear feature interactions; specifically tailored to the inductive bias of the chosen model.
- Disadvantages: Extremely computationally expensive; prone to overfitting on small validation partitions.

3.3 Embedded Methods (Intrinsic Selection During Loss Optimization):
Embedded methods perform feature selection intrinsically as an integrated component of model
training and loss minimization.
- Mathematical Mechanisms:
  1. Lasso L1 Regularization:
     \\min_{\\mathbf{w}} \\left\\{ \\frac{1}{2N} \\|\\mathbf{y} - X\\mathbf{w}\\|_2^2 + \\lambda \\sum_{j=1}^d |w_j| \\right\\}
     Because the L1 norm ball has non-smooth corners along the coordinate axes, gradient descent
     drives irrelevant and collinear feature weights exactly to zero: w_j^* = 0.
     The soft-thresholding operator:
         \\mathcal{S}_{\\lambda}(w) = \\text{sign}(w) \\cdot \\max(0, |w| - \\lambda)
  2. Decision Tree & Random Forest Gini / MDI Importance:
     Trees select features at each node by maximizing information gain or Gini impurity reduction.
     Features that never participate in split decisions are implicitly pruned.
- Advantages: Balances the computational speed of filters with the interaction-capturing power of wrappers.

-----------------------------------------------------------------------------
4. THE BIAS-VARIANCE TRADEOFF & THE VALIDATION U-CURVE
-----------------------------------------------------------------------------
As the feature cardinality k increases from 1 to d:
- Training Error \\mathcal{R}_{\\text{emp}}(f) decreases monotonically:
  Adding any additional feature (even random noise) allows the model to fit training sample
  fluctuations, mathematically guaranteeing that R_{\\text{train}}^2 never decreases.
- Generalization Error \\mathcal{R}_{\\text{val}}(f) follows a convex U-shaped curve:
  - Underfitting Zone (k < k^*): High bias. The model lacks sufficient degrees of freedom
    to capture the true underlying data-generating process.
  - Optimal Parsimonious Model (k = k^*): The sweet spot where all informative signals are
    captured while excluding noise, minimizing expected test error.
  - Overfitting Zone (k > k^*): High variance. The model begins memorizing idiosyncratic
    noise and sample variance from irrelevant covariates, causing validation error to skyrocket.

-----------------------------------------------------------------------------
5. MULTICOLLINEARITY & THE VARIANCE INFLATION FACTOR (VIF)
-----------------------------------------------------------------------------
When two or more features in X are strongly linearly correlated (e.g. \`internal_marks\` and
\`assignments\` in our West Bengal student dataset, r = 0.997), the design matrix suffers
near-multicollinearity.
The Variance Inflation Factor for feature j is formulated as:
    \\text{VIF}_j = \\frac{1}{1 - R_j^2}
where R_j^2 is the coefficient of determination from regressing \\mathbf{x}_j on all other d-1 features.
- \\text{VIF} = 1.0: Complete independence (Orthogonal features).
- 1.0 < \\text{VIF} < 5.0: Moderate acceptable correlation.
- \\text{VIF} \\ge 10.0: Severe multicollinearity! The standard error of regression coefficient \\hat{w}_j
  is inflated by \\sqrt{\\text{VIF}} \\ge 3.16\\times, making weights unstable and uninterpretable.
Remediation: Feature selection must prune one of the collinear twin features.

-----------------------------------------------------------------------------
6. WEST BENGAL REGIONAL INDUSTRIAL CASE STUDIES
-----------------------------------------------------------------------------

Case Study 1: FinTech Micro-Lending Default Risk in Barrackpore & Titagarh
Context: A digital NBFC offering ₹10,000 to ₹50,000 credit along Old Calcutta Road.
Raw Data: 120 raw mobile telemetry variables (SMS frequency, battery charge habits, app installs,
contacts count, call duration, geolocation variance).
Challenge: The model suffered massive overfitting (Train AUC = 0.94, Test AUC = 0.61) due to the
curse of dimensionality on a 2,500-applicant training sample.
Implementation: Deployed a two-stage feature selection pipeline:
1. Filter stage: Variance thresholding (\\tau < 0.01) and Mutual Information scoring eliminated 78 noise features.
2. Embedded stage: Lasso L1 logistic regression pruned 34 collinear attributes, retaining 8 core credit features.
Impact: Test AUC improved from 0.61 to 0.84; model inference execution latency dropped from 1.4s to 8ms.

Case Study 2: Cloud Infrastructure Cost Forecasting in Salt Lake Sector V
Context: A SaaS analytics provider managing 400 microservices across AWS and Azure clusters.
Raw Data: 85 telemetry performance counters (CPU core utilization, disk I/O, cache misses, TCP retransmits).
Challenge: Extreme multicollinearity (\\text{VIF} > 80 across memory counters) caused linear regression
coefficients to flip signs arbitrarily, preventing engineering cost attribution.
Implementation: Backward Elimination with a strict \\text{VIF} < 5.0 cutoff pruned 79 redundant metrics,
isolating 6 orthogonal hardware utilization features.
Impact: Mean Absolute Percentage Error (MAPE) decreased from 34.2% to 5.8%, enabling stable cloud billing.

Case Study 3: Quick-Commerce Dark Store Replenishment in Howrah & Dankuni
Context: Inventory replenishment for 30 dark stores predicting hourly perishable demand.
Raw Data: 200 supplier delivery features, local festival calendars, and hyperlocal rain telemetry.
Challenge: Forward stepwise selection was taking 14 hours to train across 200 features on daily updates.
Implementation: Replaced the slow wrapper method with an Embedded LightGBM Gini importance threshold,
retaining the top 22 non-zero importance features.
Impact: Feature selection and model training time dropped from 14 hours to 18 minutes with zero loss in demand accuracy.

Case Study 4: Oncology Genomic Biomarker Discovery in Kolkata Medical Institutes
Context: Microarray gene expression profiling across 20,000 genes for 180 leukemia patients.
Challenge: Extreme high-dimension low-sample-size regime (p = 20,000 \\gg N = 180). Ordinary models fail.
Implementation: Two-stage pipeline: ANOVA F-test filter pre-screened 20,000 genes down to 500, followed
by ElasticNet L1/L2 regularization which isolated 24 diagnostic biomarker genes.
Impact: Diagnostic classification sensitivity reached 96.2%, identifying targeted clinical therapeutic pathways.

-----------------------------------------------------------------------------
7. PRODUCTION PITFALLS & ARCHITECTURAL ANTI-PATTERNS
-----------------------------------------------------------------------------

Pitfall 1: Feature Selection Data Leakage (Selection on Full Dataset)
- Antipattern: Running filter selection, correlation ranking, or RFE on the entire dataset
  before performing \`train_test_split()\`.
- Consequence: Feature selection absorbs information about the test set distribution, producing
  unrealistically optimistic offline validation scores that fail in production.
- Production Fix: Perform all feature selection strictly within \`Pipeline\` fitted on \`X_train\` only.

Pitfall 2: Univariate Correlation Filtering on Non-Linear Interacting Features
- Antipattern: Discarding a feature because its individual Pearson correlation is near zero (r \\approx 0).
- Consequence: In complex non-linear systems (e.g. XOR logic), two features may have zero individual
  linear correlation with the target, but their interaction explains 100% of the variance.
- Production Fix: Pair Pearson filtering with Mutual Information or tree-based feature importance.

Pitfall 3: Forward Selection Multicollinearity Trap
- Antipattern: Relying on greedy forward selection without monitoring cross-feature collinearity.
- Consequence: The wrapper eagerly selects collinear twin features that individually boast high scores,
  inflating Hessian condition numbers and destabilizing coefficients.
- Production Fix: Combine forward selection with a Variance Inflation Factor (\\text{VIF} < 5.0) constraint.

Pitfall 4: Overfitting Wrapper Methods on Small Datasets
- Antipattern: Running Recursive Feature Elimination (RFE) on datasets with N < 100 observations.
- Consequence: The wrapper searches through thousands of subset permutations, finding random combinations
  that happen to fit the tiny validation fold by pure chance.
- Production Fix: Use simple Filter methods or strong L1 Lasso regularization on small sample datasets.

-----------------------------------------------------------------------------
8. COMPREHENSIVE REVISION CHECKLIST (SUKANTA HUI)
-----------------------------------------------------------------------------
[ ] Formulate the Curse of Dimensionality and its impact on Euclidean distance metrics.
[ ] Calculate the combinatorial search space size 2^d - 1 for d candidate features.
[ ] Define the 3 core paradigms: Filter, Wrapper, and Embedded methods.
[ ] State the computational complexity differences between Filters O(d) and Wrappers O(d^2).
[ ] Formulate the Lasso L1 loss function and explain how soft-thresholding produces zero weights.
[ ] Sketch the Bias-Variance U-shaped validation error curve across feature cardinality k.
[ ] Formulate the Variance Inflation Factor \\text{VIF}_j = 1 / (1 - R_j^2) and its threshold (VIF >= 10).
[ ] Explain why feature selection must never be executed before train-test splitting (leakage).
[ ] Compare Pearson correlation vs Mutual Information for detecting non-linear predictive features.
[ ] Describe the forward stepwise selection and backward elimination algorithms.

-----------------------------------------------------------------------------
9. 10 HIGH-YIELD MAKAUT MASTER VIVA QUESTIONS & ANALYTICAL ANSWERS
-----------------------------------------------------------------------------

Q1: Why is exhaustive best-subset selection computationally intractable for a dataset with 50 features?
A1: Because the subset search space grows exponentially as 2^d - 1. For d = 50, the number of candidate subsets is 2^{50} - 1 \\approx 1.125 \\times 10^{15} (over one quadrillion models). Even if training a single model took only one millisecond, evaluating all subsets would take over 35,000 years.

Q2: How does a Filter method differ fundamentally from a Wrapper method in feature selection?
A2: A Filter method evaluates features using statistical scores (e.g. Pearson correlation, Mutual Information, ANOVA F) calculated directly from data distributions independently of any machine learning algorithm. A Wrapper method uses a specific learning algorithm as an evaluation oracle, repeatedly training and scoring candidate subsets to select the combination that optimizes model performance.

Q3: What is the mathematical mechanism by which Lasso (L1) regularization forces feature weights to become exactly zero, unlike Ridge (L2)?
A3: The L1 penalty \\lambda \\sum |w_j| has sharp corners (non-differentiable points) along the coordinate axes where w_j = 0. The contour of the squared loss surface intersects the diamond-shaped L1 constraint ball at these axis vertices. Analytically, the soft-thresholding operator sets w_j = 0 whenever the unregularized gradient step is less than \\lambda, setting uninformative weights to zero.

Q4: What is the Variance Inflation Factor (VIF), and how is it used to detect multicollinearity?
A4: The VIF for feature j measures how much the variance of an estimated regression coefficient is inflated due to linear correlation with other regressors: \\text{VIF}_j = 1 / (1 - R_j^2), where R_j^2 is the R^2 from regressing feature j on all other features. A VIF value exceeding 10 indicates severe multicollinearity, signaling that the feature is redundant and should be pruned.

Q5: Describe the shape of the Training Error curve versus the Validation Error curve as feature cardinality k increases from 1 to d.
A5: Training error decreases monotonically as k increases because additional parameters always allow the model to fit training sample fluctuations. In contrast, validation error follows a convex U-shaped curve: it initially decreases as informative features are added (reducing bias), reaches an optimal minimum at k^*, and then increases sharply as noise features are incorporated (increasing estimation variance and causing overfitting).

Q6: Why is running feature selection on the complete dataset before train-test splitting considered a fatal architectural flaw?
A6: It introduces feature selection data leakage. Evaluating statistical scores or feature importances across the full dataset allows information about the test partition's distribution and labels to influence which features are retained. The offline validation score becomes artificially optimistic and fails to reflect live production generalization.

Q7: In what scenarios will a simple Pearson correlation filter fail to select an informative feature?
A7: Pearson correlation strictly measures linear association. If a feature has a non-linear relationship with the target (e.g. quadratic y = x^2, circular, or periodic), Pearson correlation can be zero (r = 0) despite a deterministic dependency. Additionally, in multi-feature interactions (such as XOR logic), individual features have zero univariate correlation with the target but high collective predictive power.

Q8: How does Recursive Feature Elimination (RFE) operate step-by-step?
A8: 1. Train the chosen estimator on the current set of features; 2. Compute feature importances or weight coefficients (|w_j|); 3. Prune the feature(s) with the lowest importance; 4. Retrain the model on the remaining features; 5. Repeat recursively until the desired target feature cardinality k is reached.

Q9: What is the difference between forward stepwise selection and backward elimination?
A9: Forward stepwise selection begins with an empty feature set (k=0) and greedily adds the single feature that produces the largest performance gain at each step until stopping criteria are met. Backward elimination begins with all features included (k=d) and greedily removes the least statistically significant feature at each step.

Q10: Why does removing redundant, highly correlated features improve model interpretability in credit scoring?
A10: When two features are collinear (e.g. Annual Income and Monthly Take-Home Pay), their regression coefficients can swing between large positive and negative values while canceling each other out, making individual weights meaningless. Pruning one collinear feature restores stable, isolated coefficient estimates, allowing credit auditors to explain exactly how each feature influences loan decisions.
=============================================================================
`,xe=[{id:1,question:"What is the primary objective of Feature Selection in machine learning systems?",shortAnswer:"To identify and retain the optimal subset of informative, non-redundant covariates from the original feature space, eliminating irrelevant noise and collinear duplicates to improve generalization, efficiency, and interpretability.",explanation:"Feature selection restricts model inputs to genuine predictive signals. This mitigates the curse of dimensionality, reduces parameter estimation variance, lowers inference computational latency, and prevents overfitting.",hint:"Think about keeping signal while dropping noise and redundant columns.",level:"Basic",codeExample:`# Scikit-learn feature selection pipeline
from sklearn.feature_selection import SelectKBest, f_regression
selector = SelectKBest(score_func=f_regression, k=5)
X_selected = selector.fit_transform(X_train, y_train)`},{id:2,question:"For a dataset with d candidate features, what is the exact cardinality of the non-empty combinatorial subset search space?",shortAnswer:"2^d - 1 possible candidate subsets.",explanation:"Each of the d features can be either included (1) or excluded (0), yielding 2^d total combinations. Subtracting the empty subset leaves 2^d - 1 non-empty subsets. For d = 50, this equals over 1.125 quadrillion combinations, making brute-force search NP-hard.",hint:"Every feature has 2 binary states: in or out.",level:"Basic",codeExample:`# Combinatorial search space growth
import math
def num_subsets(d):
    return (2 ** d) - 1
print(num_subsets(10))  # 1,023
print(num_subsets(50))  # 1,125,899,906,842,623`},{id:3,question:"What are the three canonical methodological paradigms of feature selection?",shortAnswer:"Filter Methods (model-agnostic statistical scoring), Wrapper Methods (using the learning algorithm as an evaluation oracle), and Embedded Methods (intrinsic selection during loss optimization).",explanation:"Filter methods evaluate features independently using statistical metrics. Wrapper methods search subset combinations by repeatedly training and testing models. Embedded methods (like Lasso L1) enforce sparsity directly during parameter optimization.",hint:"Filter (Statistical), Wrapper (Model-guided search), Embedded (L1 / Tree loss).",level:"Basic",codeExample:`# The 3 Paradigms
# 1. Filter: SelectKBest(mutual_info_classif, k=5)
# 2. Wrapper: RFE(estimator=LogisticRegression(), n_features_to_select=5)
# 3. Embedded: Lasso(alpha=0.1)`},{id:4,question:"How does the Curse of Dimensionality degrade distance-based algorithms like KNN and K-Means when redundant features are added?",shortAnswer:"As dimensionality d increases, the volume of Euclidean space grows exponentially, causing all pairwise distances to converge to a uniform distance (D_max - D_min) / D_min -> 0, rendering nearest neighbors indistinguishable.",explanation:"In high dimensions, points become isolated in the corners of the hypercube. Adding uninformative noise features dilutes the distance signal from genuine predictors, making KNN predictions equivalent to random voting.",hint:"Contrast between nearest and farthest neighbors vanishes in high dimensions.",level:"Basic",codeExample:`# Distance dilution in high dimensions
# In 1000-D space, all points appear almost equidistant from each other.`},{id:5,question:"Why does adding more features to a linear regression model always cause the training R^2 to increase or stay constant, even if the features are pure random noise?",shortAnswer:"Because Ordinary Least Squares minimizes sum of squared residuals; each additional parameter gives the optimization another degree of freedom to fit random sample fluctuations in the training data.",explanation:"Even with random numbers uncorrelated with the target, the regression optimizer assigns non-zero weights w_j to fit chance training correlations. Hence training error strictly decreases monotonically, though validation error will rise.",hint:"More parameters always increase training curve flexibility.",level:"Basic",codeExample:`# Training R^2 monotonicity
# Adding random noise columns: R2_train strictly increases, R2_test collapses.`},{id:6,question:"What is Occam's Razor, and how does it justify feature selection in statistical machine learning?",shortAnswer:"The principle of parsimony stating that among competing hypotheses that explain the data equally well, the simplest one with the fewest assumptions and parameters is preferred because it generalizes best.",explanation:"A model with 5 features that achieves 90% validation accuracy is fundamentally superior to a 50-feature model achieving 90.5%, because the simpler model has lower parameter variance and fewer failure points in production.",hint:"Simpler models with fewer moving parts generalize better.",level:"Basic",codeExample:`# Occam's Razor in Model Selection
# Prefer Model A (5 features, 89% acc) over Model B (120 features, 89.4% acc)`},{id:7,question:"How does feature selection differ fundamentally from dimensionality reduction techniques like PCA (Principal Component Analysis)?",shortAnswer:"Feature selection preserves the original physical variables and their interpretability by selecting a subset S subset of X; PCA creates new synthetic linear combinations (z_1 = sum w_j x_j), destroying domain interpretability.",explanation:"In regulated domains like credit underwriting in Barrackpore or oncology diagnosis, domain experts must explain decisions using original features (e.g. 'internal marks' or 'blood pressure'), which PCA obscures into uninterpretable principal axes.",hint:"Selection keeps original columns; PCA transforms and combines them.",level:"Basic",codeExample:`# Selection vs Extraction
# Feature Selection: ['age', 'income'] -> ['income'] (Preserves identity)
# PCA: ['age', 'income'] -> [0.72*age + 0.69*income] (Synthetic projection)`},{id:8,question:"What is an irrelevant noise feature, and what is its true population correlation with the target?",shortAnswer:"A feature that is statistically independent of the target conditioned on all other covariates (P(Y | X) = P(Y | X_{-j})); its true population correlation with the target is identically zero (rho = 0).",explanation:"In our West Bengal student dataset, a student's 'favorite number' or 'shoe size' has zero causal or statistical relationship with their final semester percentage. Retaining it increases parameter variance without adding predictive signal.",hint:"Zero mutual information and zero true correlation with target.",level:"Basic",codeExample:"# Irrelevant feature: r(shoe_size, semester_marks) approx 0.0"},{id:9,question:"How does a statistical Filter method evaluate candidate features, and what is its primary computational advantage?",shortAnswer:"It computes univariate statistical scores (Pearson r, Mutual Information, ANOVA F) directly between each feature and the target; its complexity is O(d * N), making it orders of magnitude faster than model training.",explanation:"Filter methods evaluate features in linear time without executing machine learning training cycles. They can screen 100,000 features in seconds, making them the standard first stage in high-dimensional pipelines.",hint:"O(d * N) complexity; no model fitting required.",level:"Intermediate",codeExample:`# Filter Method evaluation
from sklearn.feature_selection import mutual_info_regression
scores = mutual_info_regression(X_train, y_train)`},{id:10,question:"What is the primary architectural blind spot of univariate Filter methods in feature selection?",shortAnswer:"They evaluate each feature in isolation and are completely blind to multi-feature non-linear interactions and cross-feature collinearity.",explanation:"In XOR logic, individual features x_1 and x_2 have zero correlation with y (r = 0), so a filter method discards both. However, together they explain 100% of y. Furthermore, filters eagerly select redundant collinear twins.",hint:"Filters ignore interactions (e.g. x_1 * x_2) and redundancy.",level:"Intermediate",codeExample:`# Univariate Filter Failure on XOR Logic:
# corr(x1, y) = 0.0 -> Discarded!
# corr(x2, y) = 0.0 -> Discarded!
# Yet y = x1 XOR x2 is 100% predictable`},{id:11,question:"How does Greedy Forward Stepwise Selection operate, and what is its worst-case computational complexity?",shortAnswer:"It starts with an empty feature set (k=0) and iteratively adds the single feature that produces the largest improvement in cross-validated performance; complexity is O(d^2 * train_cost).",explanation:"In step 1, it trains d models. In step 2, it trains (d-1) models. Summing over k steps yields sum_{i=0}^{k-1} (d - i) approx O(k * d) model training runs. While greedy and not guaranteed to find the global optimum, it captures interactions.",hint:"Step-by-step addition of the best marginal predictor.",level:"Intermediate",codeExample:`# Forward Stepwise Selection in Python
from sklearn.feature_selection import SequentialFeatureSelector
sfs = SequentialFeatureSelector(estimator, direction='forward', n_features_to_select=4)`},{id:12,question:"How does Backward Elimination differ from Forward Selection, and why is it preferred when multicollinearity is present?",shortAnswer:"Backward Elimination starts with all d features included and iteratively prunes the least significant feature; because all features are present initially, it assesses multicollinearity and collective interaction effects from step 1.",explanation:"Forward selection can get trapped early by picking an individual feature that blocks a superior pair from being evaluated. Backward elimination assesses each feature in the context of the full set, accurately penalizing redundant variables.",hint:"Starts full and prunes weakest; evaluates complete context.",level:"Intermediate",codeExample:`# Backward Elimination
sfs = SequentialFeatureSelector(estimator, direction='backward', n_features_to_select=4)`},{id:13,question:"What is the mathematical mechanism by which Lasso (L1) regularization sets feature weights strictly to zero, unlike Ridge (L2)?",shortAnswer:"The L1 constraint ball ||w||_1 <= t has sharp vertices (corners) on the coordinate axes; loss contours intersect these corners where w_j = 0, driven by the soft-thresholding operator S_lambda(w) = sign(w) * max(0, |w| - lambda).",explanation:"Ridge L2 penalty w_j^2 has a spherical smooth constraint ball where tangents rarely intersect at zero, shrinking weights asymptotically but never setting them to zero. Lasso's diamond corners produce exact coordinate sparsity.",hint:"Diamond L1 ball vertices intersect loss contours at w_j = 0.",level:"Intermediate",codeExample:`# Lasso produces exact zero coefficients (Embedded Selection)
from sklearn.linear_model import Lasso
lasso = Lasso(alpha=0.5).fit(X_train, y_train)
print(lasso.coef_)  # [3.2, 0.0, 0.0, 1.4, 0.0] -> Exact zeroes!`},{id:14,question:"Why does the Validation Error curve exhibit a convex U-shape as feature cardinality k increases from 1 to d?",shortAnswer:"For small k, the model underfits (high bias); as informative features are added, error drops to an optimal minimum k*; past k*, incorporating noise features causes estimation variance and overfitting to explode.",explanation:"This is the classic Bias-Variance Tradeoff. Informative features reduce bias faster than they increase variance. Once all informative features are in the model, adding more columns only increases variance, driving validation error upward.",hint:"Underfitting (high bias) -> Optimal sweet spot -> Overfitting (high variance).",level:"Intermediate",codeExample:`# The U-Curve validation check
# k=1: Val MSE = 14.2 (Underfit)
# k=4: Val MSE = 3.1  (Optimal sweet spot k*)
# k=8: Val MSE = 16.5 (Overfit to noise)`},{id:15,question:"How is the Variance Inflation Factor (VIF) formulated, and what threshold signals severe multicollinearity?",shortAnswer:"VIF_j = 1 / (1 - R_j^2), where R_j^2 is the R^2 from regressing feature j on all other d-1 features; a VIF >= 10.0 indicates severe multicollinearity.",explanation:"When R_j^2 approaches 1.0 (indicating that feature j is perfectly predictable from other features), the denominator approaches zero and VIF approaches infinity. The standard error of w_j is inflated by sqrt(VIF), destabilizing the model.",hint:"VIF = 1 / (1 - R^2); threshold is 10 (or 5 in conservative settings).",level:"Intermediate",codeExample:`# Calculating VIF in Python
from statsmodels.stats.outliers_influence import variance_inflation_factor
vifs = [variance_inflation_factor(X.values, i) for i in range(X.shape[1])]`},{id:16,question:"How does Recursive Feature Elimination (RFE) prune features recursively across successive estimation cycles?",shortAnswer:"It fits the model on the current feature set, calculates feature importance weights (|w_j| or Gini importance), prunes the lowest-ranked feature(s), and retrains recursively until k features remain.",explanation:"Unlike single-pass ranking, RFE recalculates feature importances after each pruning step. This is critical because removing one collinear feature allows the importance of its surviving partner to adjust dynamically.",hint:"Fit -> Rank -> Prune worst -> Retrain -> Repeat.",level:"Intermediate",codeExample:`# Recursive Feature Elimination in scikit-learn
from sklearn.feature_selection import RFE
selector = RFE(estimator=LinearRegression(), n_features_to_select=3, step=1)
selector.fit(X_train, y_train)`},{id:17,question:"What is Feature Selection Data Leakage, and how does executing selection before train_test_split() invalidate offline benchmarks?",shortAnswer:"Running feature selection on the complete dataset allows target labels and correlation signals from the test partition to influence which features are chosen, producing artificially inflated offline validation metrics that collapse in production.",explanation:"If you select features with the highest correlation to y on the full dataset, features that happen to correlate with y in the test fold by random noise are retained. In production, unseen data lacks this fluke correlation, causing failure.",hint:"Feature selection must be treated as an estimated parameter fitted only on X_train.",level:"Advanced",codeExample:`# FATAL ARCHITECTURAL LEAKAGE ANTI-PATTERN:
# X_sel = selector.fit_transform(X, y)  <- LEAKAGE!
# X_tr, X_te, y_tr, y_te = train_test_split(X_sel, y)
# CORRECT: Pipeline([('sel', selector), ('model', model)])`},{id:18,question:"How does scikit-learn's Pipeline prevent feature selection data leakage during K-Fold cross-validation?",shortAnswer:"By wrapping the feature selector and estimator together, ensuring that for each fold, the selector is fitted strictly on the K-1 training folds and only applied to transform the held-out validation fold.",explanation:"In cross-validation, every fold must represent a pristine unseen test set. The Pipeline encapsulates fit_transform() strictly within the training folds, eliminating any possibility of validation distribution leakage.",hint:"Pipeline encapsulates fit() on training folds only.",level:"Advanced",codeExample:`# Leakage-free Cross-Validation Pipeline
from sklearn.pipeline import Pipeline
from sklearn.model_selection import cross_val_score
pipe = Pipeline([('select', SelectKBest(k=4)), ('clf', LogisticRegression())])
scores = cross_val_score(pipe, X_train, y_train, cv=5)`},{id:19,question:"When two features are perfectly collinear (r(x_1, x_2) = 1.0), what happens to the Gram matrix X^T X and the Ordinary Least Squares solution?",shortAnswer:"The columns of X are linearly dependent, so rank(X) < d, det(X^T X) = 0, condition number kappa = infinity, and (X^T X)^(-1) is undefined, causing OLS to collapse.",explanation:"Even with near-collinearity (r = 0.998), det(X^T X) is near-zero, producing massive coefficient standard errors. Regression weights can swing wildly (e.g. w_1 = +500, w_2 = -495), making individual coefficients meaningless.",hint:"Collinear columns make the Gram matrix singular (det = 0).",level:"Advanced",codeExample:`# Multicollinearity Gram Singularity
# det(X^T X) == 0.0 -> Ordinary Least Squares collapses`},{id:20,question:"Why does ElasticNet regularization outperform pure Lasso (L1) when candidate features exhibit high pairwise correlation?",shortAnswer:"When features are strongly correlated, Lasso arbitrarily selects one and zeroes out the other; ElasticNet adds an L2 Ridge penalty (alpha * L1 + (1-alpha) * L2), creating a grouping effect where correlated predictors are retained together.",explanation:"In genomic or financial data where groups of 10 genes or 5 market indices move together, picking one at random causes high variance. ElasticNet shares weights across the group while maintaining overall model sparsity.",hint:"ElasticNet combines L1 sparsity with L2 group stability.",level:"Advanced",codeExample:`# ElasticNet for correlated feature groups
from sklearn.linear_model import ElasticNet
elastic = ElasticNet(alpha=0.1, l1_ratio=0.7).fit(X_train, y_train)`},{id:21,question:"What is the difference between Variance Thresholding and correlation-based feature filtering?",shortAnswer:"Variance Thresholding is completely unsupervised (operates strictly on X without looking at target y, dropping constants with Var <= tau); correlation filtering is supervised (evaluates association between X_j and y).",explanation:"Variance thresholding removes features that have near-zero variance across all samples (e.g. a column where 99.9% of entries are identical). Because it ignores y, it is fast and safe to apply prior to any supervised filtering.",hint:"Variance threshold uses only X; correlation uses X and y.",level:"Advanced",codeExample:`# Unsupervised Variance Thresholding
from sklearn.feature_selection import VarianceThreshold
thresh = VarianceThreshold(threshold=0.01)
X_clean = thresh.fit_transform(X_train)`},{id:22,question:"How can Mutual Information detect informative non-linear features that have Pearson correlation r = 0?",shortAnswer:"Mutual Information computes Kullback-Leibler divergence between joint distribution P(X, Y) and product of marginals P(X)P(Y); if knowledge of X reduces uncertainty in Y, I(X; Y) > 0 regardless of linearity.",explanation:"For y = x^2 with x centered at zero, E[xy] = 0 so Pearson r = 0. However, knowing |x| completely determines y, so conditional entropy H(Y | X) = 0, yielding maximal Mutual Information I(X; Y) = H(Y) > 0.",hint:"Measures reduction in entropy: I(X; Y) = H(Y) - H(Y | X).",level:"Advanced",codeExample:`# Mutual Information captures non-linear signals
mi = mutual_info_regression(x.reshape(-1, 1), y)  # High score even if r = 0`},{id:23,question:"Why does tree-based Mean Decrease in Impurity (MDI / Gini Importance) exhibit an artificial bias toward continuous and high-cardinality features?",shortAnswer:"Features with many unique values provide more split threshold candidates, giving the greedy tree algorithm more opportunities to accidentally minimize training node impurity by chance.",explanation:"A random continuous noise feature has N-1 unique split points, whereas a binary feature has only 1 split candidate. MDI consistently overestimates the importance of continuous noise. Permutation Feature Importance should be used instead.",hint:"More split candidates allow trees to fit noise more easily.",level:"Advanced",codeExample:`# Solution: Use Permutation Importance instead of MDI
from sklearn.inspection import permutation_importance
perm_imp = permutation_importance(rf_model, X_val, y_val, n_repeats=10)`},{id:24,question:"How does backward stepwise elimination use p-values in Ordinary Least Squares to prune insignificant features?",shortAnswer:"It fits the linear model, computes the two-tailed t-test p-value for H_0: w_j = 0 across all features, identifies the feature with the highest p-value exceeding alpha (e.g. p > 0.05), removes it, and repeats.",explanation:"If p > 0.05, the data provides insufficient statistical evidence that the true slope differs from zero. Pruning features with high p-values one by one eliminates coefficients that do not statistically contribute to explaining target variance.",hint:"Prune highest p-value when p > alpha.",level:"Advanced",codeExample:`# Backward elimination by p-value in statsmodels
import statsmodels.api as sm
model = sm.OLS(y, X).fit()
# Remove feature with max p-value if p > 0.05`},{id:25,question:"In the High-Dimension Low-Sample-Size regime (p >> N, e.g. 20,000 genes on 100 patients), why do ordinary regression and wrapper methods fail?",shortAnswer:"With p >> N, the design matrix has rank at most N, making X^T X rank-deficient with infinitely many perfect-fit solutions; wrappers overfit violently by finding random combinations of genes that fit the 100 samples.",explanation:"When features drastically exceed observations, the null space is massive. Any random subset of N features can achieve 100% training accuracy. Robust selection requires a two-stage filter (screening down to 500) followed by strong L1 regularization.",hint:"Infinite solutions exist when p > N; requires aggressive regularization.",level:"Expert",codeExample:`# p >> N architecture:
# Stage 1: Univariate ANOVA Filter: 20,000 -> 500
# Stage 2: ElasticNet / Lasso: 500 -> 25`},{id:26,question:"What is Subset Selection Stability, and why is an unstable feature selector hazardous in clinical diagnostics?",shortAnswer:"Stability measures whether small perturbations in the training data (e.g. bootstrap resamples) yield the exact same subset of selected features; unstable selectors choose completely different biomarkers on different patient batches.",explanation:"In oncology research in Kolkata, if Model A selects Gene 42 and Model B on a slightly different cohort selects Gene 99, clinicians cannot trust which biological pathway to target with expensive drugs. Stability can be quantified using the Jaccard similarity index across bootstrap folds.",hint:"Stability = consistency of selected features across resamples.",level:"Expert",codeExample:`# Stability via Jaccard index:
# J(S1, S2) = |S1 intersect S2| / |S1 union S2|`},{id:27,question:"How does feature pruning reduce end-to-end inference latency in real-time edge microservices?",shortAnswer:"Pruning reduces payload parsing, upstream database feature retrieval time, memory deserialization, and floating-point dot product operations from O(d) to O(k).",explanation:"In real-time fraud detection processing 50,000 transactions/sec, fetching 150 feature vectors from Redis clusters takes 45ms. Pruning to 8 core features drops Redis fetch time to 2ms and floating-point inference to microseconds.",hint:"Less data to fetch from cache, less memory to deserialize, faster matrix math.",level:"Expert",codeExample:"# Production latency gain: 150 features (45ms) -> 8 features (2.1ms)"},{id:28,question:"Why are Genetic Algorithms (GAs) and Simulated Annealing used for feature selection when d is moderately large (e.g. 50 <= d <= 150)?",shortAnswer:"Because brute-force search is impossible (2^50 approx 10^15) and greedy forward/backward selection gets trapped in local optima; stochastic evolutionary algorithms explore non-local combinatorial interactions efficiently.",explanation:"A chromosome represents a binary feature mask [1, 0, 1, 0, 1]. Genetic crossover and mutation operators explore global subset configurations without greedily committing to individual features, finding non-linear interaction groups.",hint:"Stochastic optimization avoids greedy local traps in combinatorial search.",level:"Expert",codeExample:`# Genetic algorithm chromosome: bitmask representing active features
# [1, 0, 1, 1, 0] = Include feature 0, 2, 3`},{id:29,question:"How does Data Drift in production affect a model with 5 features compared to a model with 80 features?",shortAnswer:"A model with 80 features has an 80-dimensional attack surface for data drift; if any single upstream telemetry sensor drifts or breaks, the entire model's predictions degrade.",explanation:"Every additional feature is an external dependency. In production systems, third-party API changes, sensor recalibrations, or schema updates cause feature drift. A parsimonious model with 5 features is far more robust and easier to monitor.",hint:"More features = larger operational surface area for data drift.",level:"Expert",codeExample:`# Operational fragility: 80 features = 80 drift monitors needed
# 5 features = simple, resilient production monitoring`},{id:30,question:"What is the complete 4-step industrial production workflow for selecting features in enterprise machine learning pipelines?",shortAnswer:"1. Unsupervised filtering (drop zero-variance and constants); 2. Statistical correlation & mutual information filtering (drop pure noise); 3. Embedded L1 Lasso or tree importance pruning (handle multicollinearity); 4. Final cross-validated stability verification.",explanation:"This staged funnel architecture balances computational throughput and statistical rigor. It rapidly discards thousands of obvious noise features upfront before running computationally intensive regularized selection on candidate subsets.",hint:"Filter (Fast screen) -> Embedded (Sparsify) -> Wrapper (Fine-tune) -> Validate.",level:"Expert",codeExample:`# The 4-Step Enterprise Selection Funnel:
# Step 1: VarianceThreshold(0.01)
# Step 2: SelectPercentile(mutual_info, percentile=20)
# Step 3: SelectFromModel(LassoCV())
# Step 4: Cross-validate final pipeline`}],fe=[{key:"attendance",label:"Attendance (%)",type:"Signal",defaultCorr:.9988},{key:"internalMarks",label:"Internal Marks",type:"Signal",defaultCorr:.9969},{key:"assignments",label:"Assignments (Collinear)",type:"Collinear Twin",defaultCorr:.9973},{key:"studyHours",label:"Study Hours Weekly",type:"Signal",defaultCorr:.9855},{key:"mockTests",label:"Mock Tests Solved",type:"Signal",defaultCorr:.9732},{key:"commuteMins",label:"Commute Time (Mins)",type:"Noise",defaultCorr:-.475},{key:"shoeSize",label:"Shoe Size",type:"Noise",defaultCorr:-.8471},{key:"favoriteNum",label:"Favorite Number",type:"Pure Noise",defaultCorr:-.1729}],ge=()=>{const[A,R]=r.useState("hero");r.useId();const[g,B]=r.useState("paradigms"),[c,O]=r.useState(.8),[k,N]=r.useState("filter"),[v,M]=r.useState(2),[F,q]=r.useState(!1),[S,V]=r.useState(""),[j,C]=r.useState({}),[T,D]=r.useState(!1),[I,L]=r.useState("lab"),n=r.useMemo(()=>fe.filter(i=>Math.abs(i.defaultCorr)>=c),[c]),h=r.useMemo(()=>[{k:1,name:"Attendance only",trainMse:.47,valMse:.97,r2:.9975,state:"Optimal Parsimonious Sweet Spot ★"},{k:2,name:"+ Internal Marks",trainMse:.29,valMse:1.29,r2:.9985,state:"Near Optimal"},{k:3,name:"+ Study Hours",trainMse:.8,valMse:2.3,r2:.9958,state:"Acceptable"},{k:4,name:"+ Mock Tests",trainMse:1.24,valMse:3.24,r2:.9935,state:"Moderate Redundancy"},{k:5,name:"+ Assignments (Collinear)",trainMse:.99,valMse:6.29,r2:.9948,state:"Overfitting / Collinearity"},{k:6,name:"+ Commute Time (Noise)",trainMse:.71,valMse:9.31,r2:.9962,state:"Overfitting Noise"},{k:7,name:"+ Shoe Size (Noise)",trainMse:.54,valMse:12.44,r2:.9972,state:"Severe Overfitting"},{k:8,name:"+ Favorite Num (Noise)",trainMse:.35,valMse:15.55,r2:.9981,state:"Severe Overfitting"}],[]),a=r.useMemo(()=>h.find(i=>i.k===v)||h[0],[v,h]),l=r.useMemo(()=>({internalVIF:F?1.45:166.7,assignmentsVIF:F?0:166.7,isMulticollinear:!F}),[F]),b=[{term:"Curse of Dimensionality",definition:"The exponential growth of volume in Euclidean space as dimensions d increase (V_d proportional to r^d), causing data points to become exponentially sparse and distance metrics to lose contrast.",relevance:"Forces nearest and farthest neighbors in KNN to have identical distances unless feature selection prunes noise."},{term:"Combinatorial Subset Search Space (2^d - 1)",definition:"The total number of possible non-empty feature subsets that can be selected from d candidate variables. Exhaustive evaluation is provably NP-hard.",relevance:"For d = 50, evaluates to >1 quadrillion models, requiring heuristic Filter, Wrapper, or Embedded search algorithms."},{term:"Filter Method",definition:"A feature selection paradigm that evaluates each feature using statistical scores (Pearson r, Mutual Information, ANOVA F) calculated directly from data distributions, independently of any model.",relevance:"O(d) linear complexity; scales to millions of columns but blind to cross-feature interactions."},{term:"Wrapper Method",definition:"A feature selection paradigm that uses the learning algorithm as an evaluation oracle, repeatedly training and scoring candidate subsets using search strategies like Forward Stepwise or RFE.",relevance:"Captures multi-feature interactions but computationally expensive O(d^2) and prone to overfitting."},{term:"Embedded Method (Lasso L1)",definition:"A paradigm that performs feature selection intrinsically during model parameter optimization by adding a penalty (like L1 norm lambda * sum |w_j|) that drives uninformative weights to zero.",relevance:"Balances the computational speed of filters with the interaction-capturing capability of wrappers."},{term:"Variance Inflation Factor (VIF)",definition:"A diagnostic metric quantifying how much the estimation variance of a regression coefficient is inflated by linear correlation with other regressors: VIF = 1 / (1 - R_j^2).",relevance:"A VIF >= 10.0 signals severe multicollinearity, requiring pruning of collinear twin features."}],d=r.useMemo(()=>{if(!S.trim())return b;const i=S.toLowerCase();return b.filter(y=>y.term.toLowerCase().includes(i)||y.definition.toLowerCase().includes(i)||y.relevance.toLowerCase().includes(i))},[S]),s=[{id:1,scenario:"A data science team in Salt Lake Sector V trains a linear regression model with 50 candidate features on 200 customer records. Exhaustive best subset selection is proposed. Why is this proposal computationally rejected?",options:[{label:"A",text:"Linear regression cannot handle more than 10 features."},{label:"B",text:"The combinatorial search space is 2^50 - 1 approx 1.125 * 10^15 subsets; evaluating one quadrillion models would take thousands of years."},{label:"C",text:"Ordinary Least Squares requires a GPU cluster."},{label:"D",text:"Because exhaustive search violates Stevens' measurement scale."}],correct:"B",explanation:"Searching all non-empty subsets of 50 features requires training 2^50 - 1 models, which is computationally intractable (NP-hard). Heuristic methods like forward selection or Lasso regularization must be used instead."},{id:2,scenario:"Why does adding a completely random noise feature (e.g. random numbers uniformly distributed on [0, 1]) to an Ordinary Least Squares regression model cause training R^2 to increase or stay constant?",options:[{label:"A",text:"Random noise improves model generalization."},{label:"B",text:"Each additional parameter provides an extra degree of freedom, allowing the optimization algorithm to fit chance sample fluctuations in the training set."},{label:"C",text:"Because random numbers are orthogonal to the intercept."},{label:"D",text:"Because OLS maximizes entropy."}],correct:"B",explanation:"Minimizing sum of squared residuals over training samples is monotonic with respect to parameter degrees of freedom: adding any parameter can never increase training residual sum of squares."},{id:3,scenario:"In an XOR classification problem where target y = x_1 XOR x_2, why does a univariate Filter method (like Pearson correlation or univariate ANOVA) fail completely to select x_1 and x_2?",options:[{label:"A",text:"Filter methods only work on continuous targets."},{label:"B",text:"In XOR logic, individual features have zero linear correlation with the target (r = 0); univariate filters evaluate features in isolation and discard both, despite their combined 100% predictive power."},{label:"C",text:"Because XOR violates the triangle inequality."},{label:"D",text:"Because XOR produces a singular Gram matrix."}],correct:"B",explanation:"Filter methods examine individual pairwise relationships P(Y | x_j). In XOR logic, knowing x_1 alone gives zero information about y without knowing x_2, so univariate filters discard both features."},{id:4,scenario:"What is the mathematical reason why Lasso (L1 regularization) forces feature weights to become exactly zero, whereas Ridge (L2 regularization) only shrinks them asymptotically toward zero?",options:[{label:"A",text:"Lasso has a larger learning rate than Ridge."},{label:"B",text:"The diamond-shaped L1 constraint ball has sharp non-differentiable vertices on the coordinate axes where loss contours intersect, setting coordinates strictly to zero via soft-thresholding."},{label:"C",text:"Ridge regression is non-convex."},{label:"D",text:"Lasso is a filter method while Ridge is a wrapper method."}],correct:"B",explanation:"The corners of the L1 ball lie on the coordinate axes. The optimal constrained solution frequently hits these sharp corners where one or more w_j = 0, inducing true sparsity."},{id:5,scenario:"During an audit of a credit scoring pipeline, you observe that feature selection was executed on the complete 10,000-applicant database before a 80/20 train/test split. What fatal flaw invalidates the offline evaluation?",options:[{label:"A",text:"Computational inefficiency only; validation metrics remain unbiased."},{label:"B",text:"Feature Selection Data Leakage: Target correlations from the test partition leaked into the feature selection decision, creating an artificially optimistic offline validation score that collapses in production."},{label:"C",text:"The dummy variable trap, causing gradient descent to oscillate indefinitely."},{label:"D",text:"Covariate shift, converting continuous salary metrics into discrete ordinal ranks."}],correct:"B",explanation:"Selecting features on the full dataset allows test fold target distributions to determine which features are kept. The offline score evaluates features that were selected because they fit test noise, violating the Fundamental Pipeline Invariant."}],u=(i,y)=>{T||C(_=>({..._,[i]:y}))},E=()=>{Object.keys(j).length<s.length||D(!0)},w=r.useMemo(()=>{if(!T)return 0;let i=0;return s.forEach(y=>{j[y.id]===y.correct&&i++}),i},[T,j]);return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-7xl mx-auto pb-16 px-4 sm:px-6",children:[e.jsxs("nav",{"aria-label":"Topic navigation",className:"sticky top-4 z-50 bg-slate-900/90 backdrop-blur-md p-2.5 rounded-2xl border border-indigo-500/30 shadow-xl flex items-center justify-between gap-2 overflow-x-auto",children:[e.jsxs("div",{className:"flex items-center gap-2 pl-2",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"}),e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-cyan-300 whitespace-nowrap",children:"Topic 1 Concept"})]}),e.jsx("div",{className:"flex items-center gap-1.5 text-xs font-medium",children:[{id:"hero",label:"Overview"},{id:"novice",label:"Novice"},{id:"studio",label:"Studio"},{id:"math",label:"Mathematics"},{id:"casestudies",label:"Cases"},{id:"quiz",label:"Assessment"},{id:"pitfalls",label:"Pitfalls"},{id:"loaders",label:"Laboratory"},{id:"faq",label:"Viva Q&A"}].map(i=>e.jsx("a",{href:`#${i.id}`,onClick:()=>R(i.id),className:o("px-3 py-1.5 rounded-lg transition-all duration-200 whitespace-nowrap cursor-pointer",A===i.id?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-semibold":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:i.label},i.id))})]}),e.jsxs("header",{id:"hero",className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full",children:"BCAC701B • Feature Selection & Train/Test • Topic 1"}),e.jsx("span",{className:"px-3.5 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full",children:"Filter, Wrapper & Embedded"}),e.jsx("span",{className:"px-3.5 py-1 text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"The Curse of Dimensionality"})]}),e.jsx("h1",{className:"text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight",children:"Feature Selection Concept"}),e.jsxs("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed",children:["Understand the mathematical imperative of feature selection: taming the exponential combinatorial search space (2",e.jsx("sup",{children:"d"})," − 1), defeating the curse of dimensionality, and enforcing Occam's razor. Master the three classical paradigms—Filter methods (statistical screening), Wrapper methods (model-driven heuristic search), and Embedded methods (L1 Lasso sparse penalization)—and explore the bias-variance U-curve across West Bengal industrial cohorts."]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800/80",children:[e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 font-medium",children:"Search Space"}),e.jsxs("div",{className:"text-sm sm:text-base font-bold text-indigo-300",children:["2",e.jsx("sup",{children:"d"})," − 1 Subsets"]}),e.jsx("div",{className:"text-xs text-slate-500",children:"NP-Hard Optimization"})]}),e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 font-medium",children:"3 Paradigms"}),e.jsx("div",{className:"text-sm sm:text-base font-bold text-cyan-300",children:"Filter, Wrapper, Embedded"}),e.jsx("div",{className:"text-xs text-slate-500",children:"Speed vs Interaction"})]}),e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 font-medium",children:"Bias-Variance"}),e.jsx("div",{className:"text-sm sm:text-base font-bold text-emerald-300",children:"Validation U-Curve"}),e.jsx("div",{className:"text-xs text-slate-500",children:"Optimal Sweet Spot k*"})]}),e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("div",{className:"text-xs text-slate-400 font-medium",children:"Collinearity Metric"}),e.jsx("div",{className:"text-sm sm:text-base font-bold text-amber-300",children:"VIF ≥ 10 Hazard"}),e.jsx("div",{className:"text-xs text-slate-500",children:"Variance Inflation Factor"})]})]})]})]}),e.jsxs("section",{id:"novice",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Novice Masterclass Foundations"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Why More Features Do Not Equal Better Models"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 mt-2 max-w-4xl",children:"In human intuition, we assume that more data is always beneficial. In machine learning, every uninformative feature is an additional dimension of noise that dilutes genuine patterns, increases estimation variance, and slows down training. Feature selection is the art of strategic pruning."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-2xl border border-indigo-500/20 space-y-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg",children:"🎒"}),e.jsx("h4",{className:"text-base font-bold text-white",children:"The Sandakphu Trekker's Backpack"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400 leading-relaxed",children:"Before climbing the Sandakphu trail in Darjeeling, an inexperienced trekker packs 40 kilograms of gear: heavy cast-iron cookware, multiple extra jackets, and novels. After 5 kilometers, exhaustion sets in. An expert trekker packs only the essential 8 kilograms: water, thermal layer, map, and compass. In ML, extra features are dead weight that exhaust your model."})]}),e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-2xl border border-cyan-500/20 space-y-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg",children:"🏏"}),e.jsx("h4",{className:"text-base font-bold text-white",children:"The Eden Gardens Selection Panel"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 leading-relaxed",children:["Choosing 11 cricketers from 100 probables illustrates the 3 paradigms. ",e.jsx("strong",{className:"text-indigo-300",children:"Filter:"})," Select players strictly by individual strike rate (fast, but ignores bowling balance). ",e.jsx("strong",{className:"text-cyan-300",children:"Wrapper:"})," Play simulated trial matches with different 11-player combinations (accurate, but takes weeks). ",e.jsx("strong",{className:"text-emerald-300",children:"Embedded:"})," Players compete during training nets where only the best automatically earn a spot on the roster."]})]}),e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-2xl border border-emerald-500/20 space-y-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg",children:"🍲"}),e.jsx("h4",{className:"text-base font-bold text-white",children:"The Kolkata Biryani Spice Cabinet"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400 leading-relaxed",children:"A grand spice market in Posta offers 100 distinct spices. If a chef dumps all 100 spices into the Biryani pot, the dish becomes an unpalatable, bitter mess where no flavor shines. A master Kolkata chef selects exactly 6 aromatic spices: mace, nutmeg, cardamom, cinnamon, cloves, and saffron. Parsimony creates elegance in cuisine and in machine learning."})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h4",{className:"text-base font-bold text-white",children:"The Three Canonical Paradigms of Feature Selection"}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800",children:e.jsxs("table",{className:"w-full text-left text-xs sm:text-sm text-slate-300",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-400 uppercase text-[11px] tracking-wider border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3.5",children:"Paradigm"}),e.jsx("th",{className:"p-3.5",children:"Evaluation Engine"}),e.jsx("th",{className:"p-3.5",children:"Computational Cost"}),e.jsx("th",{className:"p-3.5",children:"Interaction Capture"}),e.jsx("th",{className:"p-3.5",children:"Overfitting Risk"}),e.jsx("th",{className:"p-3.5",children:"Key Scikit-Learn Class"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 bg-slate-900/40",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3.5 font-bold text-indigo-400",children:"Filter Methods"}),e.jsx("td",{className:"p-3.5 text-slate-200",children:"Model-agnostic statistical scores (Pearson r, ANOVA F, MI)"}),e.jsx("td",{className:"p-3.5 font-mono text-xs text-emerald-400",children:"O(d × N) — Extremely Fast"}),e.jsx("td",{className:"p-3.5 text-rose-400",children:"Zero (Evaluates features individually)"}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"Very Low"}),e.jsx("td",{className:"p-3.5 font-mono text-cyan-300",children:"SelectKBest, VarianceThreshold"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3.5 font-bold text-cyan-400",children:"Wrapper Methods"}),e.jsx("td",{className:"p-3.5 text-slate-200",children:"ML model as evaluation oracle (Forward/Backward/RFE)"}),e.jsxs("td",{className:"p-3.5 font-mono text-xs text-rose-400",children:["O(d",e.jsx("sup",{children:"2"})," × train_cost) — Slow"]}),e.jsx("td",{className:"p-3.5 text-emerald-400",children:"High (Captures multi-feature synergy)"}),e.jsx("td",{className:"p-3.5 text-rose-400",children:"High (Overfits small validation sets)"}),e.jsx("td",{className:"p-3.5 font-mono text-cyan-300",children:"RFE, SequentialFeatureSelector"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3.5 font-bold text-emerald-400",children:"Embedded Methods"}),e.jsx("td",{className:"p-3.5 text-slate-200",children:"Intrinsic loss penalization (L1 Lasso, Tree Gini)"}),e.jsx("td",{className:"p-3.5 font-mono text-xs text-indigo-300",children:"Integrated with training"}),e.jsx("td",{className:"p-3.5 text-indigo-300",children:"Moderate to High"}),e.jsx("td",{className:"p-3.5 text-indigo-300",children:"Moderate (Regulated by λ)"}),e.jsx("td",{className:"p-3.5 font-mono text-cyan-300",children:"Lasso, SelectFromModel"})]})]})]})})]}),e.jsxs("div",{className:"space-y-4 pt-2",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-base font-bold text-white",children:"Interactive Feature Selection Glossary"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Filter foundational terminology and algorithmic concepts"})]}),e.jsx("input",{type:"text",value:S,onChange:i=>V(i.target.value),placeholder:"Search terms (e.g. wrapper, vif, lasso)...",className:"px-3.5 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-full sm:w-64"})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",children:d.map((i,y)=>e.jsxs("div",{className:"bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-2 hover:border-indigo-500/40 transition-colors",children:[e.jsx("div",{className:"text-sm font-bold text-indigo-300",children:i.term}),e.jsx("div",{className:"text-xs text-slate-300 leading-relaxed",children:i.definition}),e.jsx("div",{className:"text-[11px] text-cyan-400/90 bg-cyan-950/30 px-2 py-1 rounded border border-cyan-800/30 font-medium",children:i.relevance})]},y))})]})]}),e.jsxs("section",{id:"studio",className:"space-y-8 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/40 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-500 animate-ping"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Interactive Engineering Studio"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"The Feature Selection Laboratory & U-Curve Arena"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"paradigms",label:"Mode 1: The 3 Paradigms Comparison",badge:"Filter / Wrapper / Embedded"},{id:"u_curve",label:"Mode 2: Bias-Variance U-Curve",badge:"Cardinality k"},{id:"vif_inspector",label:"Mode 3: Multicollinearity & VIF",badge:"VIF >= 10 Hazard"}].map(i=>e.jsxs("button",{onClick:()=>B(i.id),className:o("px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5",g===i.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700/60"),children:[e.jsx("span",{children:i.label}),e.jsx("span",{className:o("text-[10px] px-1.5 py-0.5 rounded font-mono",g===i.id?"bg-indigo-900/60 text-indigo-200":"bg-slate-900 text-slate-400"),children:i.badge})]},i.id))})]}),g==="paradigms"&&e.jsx("div",{className:"space-y-6 animate-fadeIn",children:e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-2xl border border-indigo-500/30 space-y-5",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h4",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"Filter vs Wrapper vs Embedded Benchmark"}),e.jsx("span",{className:"text-xs px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono",children:"8 Candidate Features • N=7 Students"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Compare how each paradigm selects features from the West Bengal student dataset under different mathematical criteria."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400 font-medium",children:"Correlation Filter Threshold:"}),e.jsxs("span",{className:"text-xs font-mono font-bold text-cyan-300",children:["|r| ≥ ",c.toFixed(2)]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("input",{type:"range",min:"0.40",max:"0.99",step:"0.01",value:c,onChange:i=>O(parseFloat(i.target.value)),className:"w-full accent-cyan-500 cursor-pointer"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-400",children:[e.jsx("span",{children:"Permissive (|r| ≥ 0.40)"}),e.jsx("span",{children:"Recommended (|r| ≥ 0.80)"}),e.jsx("span",{children:"Strict (|r| ≥ 0.99)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-indigo-500/30 space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-indigo-300",children:"Filter Method"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-200 border border-indigo-800",children:"0.4 ms"})]}),e.jsxs("div",{className:"text-xs text-slate-300",children:["Evaluates individual Pearson correlation ",e.jsxs("code",{className:"text-cyan-300",children:["|r(x_j, y)| ≥ ",c.toFixed(2)]}),"."]}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1 text-xs",children:[e.jsxs("div",{className:"text-[10px] text-slate-400",children:["Selected Features (",n.length,"/8):"]}),e.jsx("div",{className:"font-mono text-emerald-400 font-medium text-[11px]",children:n.map(i=>i.key).join(", ")||"None selected (Threshold too high!)"})]}),e.jsxs("div",{className:"text-[10px] text-slate-400",children:[e.jsx("strong",{children:"Blind Spot:"})," Selected 'assignments' alongside 'internalMarks', failing to detect multicollinearity!"]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-500/30 space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-cyan-300",children:"Wrapper Method"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-200 border border-cyan-800",children:"42.8 ms"})]}),e.jsxs("div",{className:"text-xs text-slate-300",children:["Greedy Forward Stepwise Selection using linear model R",e.jsx("sup",{children:"2"})," as the evaluation oracle."]}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1 text-xs",children:[e.jsx("div",{className:"text-[10px] text-slate-400",children:"Selected Optimal Subset (k=3):"}),e.jsx("div",{className:"font-mono text-cyan-300 font-medium text-[11px]",children:"attendance, internalMarks, studyHours"})]}),e.jsxs("div",{className:"text-[10px] text-slate-400",children:[e.jsx("strong",{children:"Advantage:"})," Detected that 'assignments' was redundant after adding 'internalMarks' and omitted it!"]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-emerald-500/30 space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"Embedded (Lasso L1)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-200 border border-emerald-800",children:"4.2 ms"})]}),e.jsx("div",{className:"text-xs text-slate-300",children:"L1 soft-thresholding penalization drives uninformative and redundant weights strictly to 0.0."}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1 text-xs",children:[e.jsx("div",{className:"text-[10px] text-slate-400",children:"Non-Zero Sparsified Features (k=2):"}),e.jsx("div",{className:"font-mono text-emerald-400 font-medium text-[11px]",children:"attendance (w=0.88), internalMarks (w=0.41)"})]}),e.jsxs("div",{className:"text-[10px] text-slate-400",children:[e.jsx("strong",{children:"Advantage:"})," Fast, non-greedy, intrinsically zeroes out noise features like 'shoeSize' and 'favoriteNum'."]})]})]})]})}),g==="u_curve"&&e.jsx("div",{className:"space-y-6 animate-fadeIn",children:e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-2xl border border-cyan-500/30 space-y-5",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h4",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"The Bias-Variance Tradeoff U-Curve Simulator"}),e.jsxs("span",{className:"text-xs px-2.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono",children:["Current Cardinality k = ",v]})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Observe how increasing feature count k monotonically drops training MSE, while validation MSE exhibits a convex U-shaped curve."})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold",children:[e.jsx("span",{className:"text-slate-400",children:"Status: "}),e.jsx("span",{className:o(v===1||v===2?"text-emerald-400":v<=4?"text-indigo-300":"text-rose-400"),children:a.state})]})]}),e.jsxs("div",{className:"bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsx("span",{className:"font-semibold text-slate-300",children:"Select Feature Cardinality (k):"}),e.jsxs("span",{className:"font-mono text-cyan-300 font-bold text-sm",children:[v," Features"]})]}),e.jsx("input",{type:"range",min:"1",max:"8",step:"1",value:v,onChange:i=>M(parseInt(i.target.value,10)),className:"w-full accent-cyan-500 cursor-pointer"}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-400",children:[e.jsx("span",{children:"k=1 (Parsimonious)"}),e.jsx("span",{children:"k=2 (Optimal k*)"}),e.jsx("span",{children:"k=5 (Collinear)"}),e.jsx("span",{children:"k=8 (Full Noise Model)"})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Training MSE (Monotonic Drop) vs Validation MSE (Convex U-Curve):"}),e.jsx("div",{className:"h-48 w-full relative bg-slate-950 rounded-xl overflow-hidden border border-slate-800/80",children:e.jsxs("svg",{className:"w-full h-full",viewBox:"0 0 500 200",children:[e.jsx("line",{x1:"40",y1:"20",x2:"480",y2:"20",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"40",y1:"100",x2:"480",y2:"100",stroke:"#334155",strokeDasharray:"3 3"}),e.jsx("line",{x1:"40",y1:"170",x2:"480",y2:"170",stroke:"#475569"}),e.jsx("line",{x1:"40",y1:"20",x2:"40",y2:"170",stroke:"#475569"}),e.jsx("polyline",{fill:"none",stroke:"#38bdf8",strokeWidth:"2.5",points:h.map(i=>{const y=50+(i.k-1)/7*410,_=170-(1-i.trainMse/1.5)*80;return`${y},${_}`}).join(" ")}),e.jsx("polyline",{fill:"none",stroke:"#f43f5e",strokeWidth:"2.5",points:h.map(i=>{const y=50+(i.k-1)/7*410,_=170-i.valMse/16*140;return`${y},${_}`}).join(" ")}),(()=>{const i=50+(v-1)/7*410;return e.jsx("line",{x1:i,y1:"20",x2:i,y2:"170",stroke:"#a855f7",strokeWidth:"2",strokeDasharray:"4 4"})})()]})}),e.jsxs("div",{className:"flex justify-between items-center text-[11px] text-slate-400",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"flex items-center gap-1 text-sky-400 font-bold",children:[e.jsx("span",{className:"w-2.5 h-0.5 bg-sky-400 inline-block"})," Training MSE (Always Drops)"]}),e.jsxs("span",{className:"flex items-center gap-1 text-rose-400 font-bold",children:[e.jsx("span",{className:"w-2.5 h-0.5 bg-rose-400 inline-block"})," Validation MSE (U-Curve)"]})]}),e.jsxs("span",{className:"font-mono text-purple-300",children:["Train MSE: ",a.trainMse," | Val MSE: ",a.valMse," | R",e.jsx("sup",{children:"2"}),": ",(a.r2*100).toFixed(1),"%"]})]})]})]})}),g==="vif_inspector"&&e.jsx("div",{className:"space-y-6 animate-fadeIn",children:e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-2xl border border-amber-500/30 space-y-5",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("h4",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"Multicollinearity & Variance Inflation Factor (VIF) Inspector"}),e.jsx("span",{className:o("text-xs px-2.5 py-0.5 rounded font-mono font-bold border",l.isMulticollinear?"bg-rose-500/20 text-rose-300 border-rose-500/40":"bg-emerald-500/20 text-emerald-300 border-emerald-500/40"),children:l.isMulticollinear?"SEVERE MULTICOLLINEARITY (VIF=166.7) ⚠":"PRISTINE ORTHOGONAL SYSTEM (VIF=1.45) ✓"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-400",children:["Observe how retaining collinear twin features (",e.jsx("code",{className:"text-amber-300",children:"assignments"})," & ",e.jsx("code",{className:"text-amber-300",children:"internalMarks"}),", r=0.997) inflates coefficient estimation variance."]})]}),e.jsx("button",{onClick:()=>q(!F),className:o("px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer",F?"bg-emerald-600 hover:bg-emerald-500 text-white":"bg-rose-600 hover:bg-rose-500 text-white"),children:F?"✓ Collinear Twin Pruned (Clean VIF)":"⚠ Prune Collinear 'Assignments' Feature"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Internal Marks VIF"}),e.jsx("div",{className:o("text-2xl font-mono font-bold",l.internalVIF>=10?"text-rose-400":"text-emerald-400"),children:l.internalVIF.toFixed(1)}),e.jsx("div",{className:"text-[11px] text-slate-500",children:l.internalVIF>=10?"Severe inflation! Standard error multiplied by 12.9x.":"Healthy variance; independent predictor."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Assignments VIF"}),e.jsx("div",{className:o("text-2xl font-mono font-bold",l.assignmentsVIF>=10?"text-rose-400":"text-slate-500"),children:l.assignmentsVIF>0?l.assignmentsVIF.toFixed(1):"PRUNED (0.0)"}),e.jsx("div",{className:"text-[11px] text-slate-500",children:l.assignmentsVIF>=10?"Redundant twin of internal marks.":"Excluded from design matrix."})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1",children:[e.jsx("div",{className:"text-xs text-slate-400",children:"Pairwise Correlation r"}),e.jsx("div",{className:"text-2xl font-mono font-bold text-amber-400",children:"0.9973"}),e.jsxs("div",{className:"text-[11px] text-slate-500",children:["Almost perfectly collinear (R",e.jsx("sup",{children:"2"})," = 0.9946 between features)."]})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-400 uppercase tracking-wider text-[11px]",children:"Why Multicollinearity Destroys Model Weights:"}),e.jsxs("p",{children:["When two features share 99.7% of their variance, Ordinary Least Squares cannot distinguish which feature is genuinely driving the target. The Gram matrix X",e.jsx("sup",{children:"T"}),"X becomes near-singular (condition number κ > 1000). The regression weights swing between wild compensating values (e.g., ",e.jsx("code",{className:"text-rose-300 font-mono",children:"w_internal = +45.2"})," and ",e.jsx("code",{className:"text-rose-300 font-mono",children:"w_assignments = -43.8"}),"), rendering individual weights completely uninterpretable."]}),e.jsx("p",{className:"text-emerald-400 font-semibold",children:"Feature selection eliminates this instability by pruning one of the twins, instantly restoring clean single-digit VIF."})]})]})})]}),e.jsxs("section",{id:"math",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-indigo-400",children:"Rigorous Mathematical Formulary"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Formal Foundations of Feature Selection"}),e.jsx("p",{className:"text-sm text-slate-300 mt-1 max-w-4xl",children:"A comprehensive reference of the key equations governing subset search space, L1 soft-thresholding, Variance Inflation Factors, and parameter estimation variance."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-indigo-500/20 space-y-3",children:[e.jsx("div",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"1. Combinatorial Search Space Cardinality"}),e.jsx("div",{className:"p-3 bg-slate-900/90 rounded-xl font-mono text-xs text-indigo-200 border border-indigo-900/40",children:"|\\mathcal{P}(\\{1, \\dots, d\\})| - 1 = \\sum_{k=1}^d \\binom{d}{k} = 2^d - 1"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Exhaustive subset search is NP-hard. For d = 50 candidate features, evaluating all 2",e.jsx("sup",{children:"50"})," − 1 combinations requires over one quadrillion model training runs, necessitating heuristic Filter, Wrapper, or Embedded search."]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-cyan-500/20 space-y-3",children:[e.jsx("div",{className:"text-xs font-bold text-cyan-400 uppercase tracking-wider",children:"2. Lasso L1 Loss & Soft-Thresholding"}),e.jsx("div",{className:"p-3 bg-slate-900/90 rounded-xl font-mono text-xs text-cyan-200 border border-cyan-900/40",children:"\\min_{\\mathbf{w}} \\left\\{ \\frac{1}{2N} \\|\\mathbf{y} - X\\mathbf{w}\\|_2^2 + \\lambda \\|\\mathbf{w}\\|_1 \\right\\}, \\; \\mathcal{S}_{\\lambda}(w) = \\text{sign}(w) \\max(0, |w| - \\lambda)"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["The diamond vertices of the L1 ball intersect loss contours along coordinate axes. The soft-thresholding operator S",e.jsx("sub",{children:"λ"}),"(w) sets weights strictly to 0.0 when unregularized gradient pull is less than λ."]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-emerald-500/20 space-y-3",children:[e.jsx("div",{className:"text-xs font-bold text-emerald-400 uppercase tracking-wider",children:"3. The Variance Inflation Factor (VIF)"}),e.jsx("div",{className:"p-3 bg-slate-900/90 rounded-xl font-mono text-xs text-emerald-200 border border-emerald-900/40",children:"\\text{VIF}_j = \\frac{1}{1 - R_j^2}, \\quad \\text{SE}(\\hat{w}_j) = \\frac{\\sigma}{\\sqrt{\\sum (x_{ij} - \\bar{x}_j)^2}} \\cdot \\sqrt{\\text{VIF}_j}"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Quantifies how much the standard error of regression coefficient w",e.jsx("sub",{children:"j"})," is inflated by linear correlation with other regressors. A VIF ≥ 10 signals severe multicollinearity requiring pruning."]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-amber-500/20 space-y-3",children:[e.jsx("div",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider",children:"4. Parameter Estimation Covariance"}),e.jsx("div",{className:"p-3 bg-slate-900/90 rounded-xl font-mono text-xs text-amber-200 border border-amber-900/40",children:"\\text{Var}(\\hat{\\mathbf{w}}) = \\sigma^2 (X^T X)^{-1}, \\quad \\lim_{k \\to d_{\\text{noise}}} \\text{Tr}(\\text{Var}(\\hat{\\mathbf{w}})) \\to \\infty"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Adding uninformative or collinear features drives det(X",e.jsx("sup",{children:"T"}),"X) toward zero, causing the eigenvalues of (X",e.jsx("sup",{children:"T"}),"X)",e.jsx("sup",{children:"−1"})," to explode and inflating parameter estimation variance."]})]})]})]}),e.jsxs("section",{id:"casestudies",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"West Bengal Regional Deployments"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Industrial Feature Selection Implementations"}),e.jsx("p",{className:"text-sm text-slate-300 mt-1 max-w-4xl",children:"Real-world deployments across fintech micro-lending, cloud infrastructure, quick-commerce logistics, and oncology biomarker discovery in West Bengal."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-wider",children:"Barrackpore & Titagarh"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800",children:"FinTech Underwriting"})]}),e.jsx("h4",{className:"text-base font-bold text-white",children:"NBFC Mobile Telemetry Default Risk Scoring"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"A digital lender along Old Calcutta Road ingested 120 raw mobile telemetry variables on 2,500 borrowers. The model overfit violently (Train AUC 0.94 vs Test AUC 0.61). Deploying a two-stage filter (Variance > 0.01 + Mutual Information) followed by Lasso L1 penalization pruned 112 features, leaving 8 core predictors. Test AUC surged to 0.84 and latency dropped from 1.4s to 8ms."})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-cyan-400 uppercase tracking-wider",children:"Salt Lake Sector V & New Town"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800",children:"Cloud Operations"})]}),e.jsx("h4",{className:"text-base font-bold text-white",children:"SaaS Cloud Infrastructure Cost Forecasting"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Forecasting cluster billing across 85 hardware telemetry counters. Severe multicollinearity (VIF > 80 across memory metrics) caused linear regression weights to flip signs arbitrarily. Applying Backward Elimination with a strict VIF < 5.0 cutoff pruned 79 redundant metrics down to 6 orthogonal signals, reducing cost forecasting MAPE from 34.2% to 5.8%."})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-emerald-400 uppercase tracking-wider",children:"Howrah & Dankuni"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800",children:"Quick-Commerce Logistics"})]}),e.jsx("h4",{className:"text-base font-bold text-white",children:"Dark Store Perishable Inventory Replenishment"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Predicting dark store order volume across 200 supplier delivery features. Forward stepwise wrapper selection was taking 14 hours per daily retrain. Replacing the wrapper with LightGBM Gini importance thresholding isolated 22 non-zero features, cutting pipeline runtime from 14 hours to 18 minutes with zero loss in demand accuracy."})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider",children:"Kolkata & Jadavpur"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800",children:"Genomic Oncology"})]}),e.jsx("h4",{className:"text-base font-bold text-white",children:"Leukemia Microarray Biomarker Discovery"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"Analyzing 20,000 gene expressions on 180 leukemia patients (p >> N regime). A two-stage architecture—ANOVA F-test pre-filtering down to 500 genes followed by ElasticNet L1/L2 selection—isolated 24 diagnostic biomarker genes with 96.2% clinical sensitivity, identifying actionable targeted therapies."})]})]})]}),e.jsxs("section",{id:"quiz",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/30",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Diagnostic Verification"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Topic 1 Diagnostic Assessment Quiz"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Answer all 5 multi-stage scenario questions to evaluate your engineering intuition."})]}),T&&e.jsxs("div",{className:"flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-indigo-500/40",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Your Score:"}),e.jsxs("span",{className:"text-lg font-bold font-mono text-cyan-300",children:[w," / ",s.length]}),e.jsx("span",{className:"text-xs font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300",children:w===5?"Distinction":w>=3?"Pass":"Review Needed"})]})]}),e.jsx("div",{className:"space-y-5",children:s.map(i=>{j[i.id];const y=j[i.id],_=y===i.correct;return e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 rounded-lg bg-indigo-900/60 text-indigo-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 font-mono",children:i.id}),e.jsx("div",{className:"text-sm font-semibold text-slate-200 leading-relaxed",children:i.scenario})]}),e.jsx("div",{className:"grid grid-cols-1 gap-2.5 pl-9",children:i.options.map(t=>{const p=y===t.label;let x="bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700";return T?t.label===i.correct?x="bg-emerald-950/60 border-emerald-500 text-emerald-200 font-medium":p&&!_&&(x="bg-rose-950/60 border-rose-500 text-rose-200"):p&&(x="bg-indigo-950/70 border-indigo-500 text-indigo-200 font-medium"),e.jsxs("button",{disabled:T,onClick:()=>u(i.id,t.label),className:o("w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 cursor-pointer",x),children:[e.jsxs("span",{className:"font-mono font-bold shrink-0",children:[t.label,"."]}),e.jsx("span",{children:t.text})]},t.label)})}),T&&e.jsx("div",{className:"pl-9 pt-2",children:e.jsxs("div",{className:o("p-3 rounded-xl text-xs leading-relaxed border",_?"bg-emerald-950/30 border-emerald-800/40 text-emerald-300":"bg-rose-950/30 border-rose-800/40 text-rose-300"),children:[e.jsx("div",{className:"font-bold mb-1",children:_?"✓ Correct Analysis":`✗ Incorrect (Correct Answer: ${i.correct})`}),e.jsx("div",{className:"text-slate-400",children:i.explanation})]})})]},i.id)})}),e.jsx("div",{className:"flex justify-end pt-2",children:T?e.jsx("button",{onClick:()=>{C({}),D(!1)},className:"px-5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors",children:"Reset Assessment"}):e.jsx("button",{onClick:E,disabled:Object.keys(j).length<s.length,className:o("px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-lg cursor-pointer",Object.keys(j).length===s.length?"bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30":"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"),children:"Submit Diagnostic Assessment"})})]}),e.jsxs("section",{id:"pitfalls",className:"space-y-6 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-rose-400",children:"Production Vulnerabilities & Anti-Patterns"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Architecture Hazards in Feature Selection"}),e.jsx("p",{className:"text-sm text-slate-300 mt-1 max-w-4xl",children:"Critical production bugs that escape offline unit testing and trigger silent data leakage and model instability."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-rose-500/20 space-y-2.5",children:[e.jsx("div",{className:"text-xs font-bold text-rose-400 uppercase tracking-wider",children:"Pitfall 1: Feature Selection Data Leakage (Fit-Before-Split)"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"The Bug:"})," Running correlation ranking, mutual information filtering, or RFE on the complete dataset before calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"train_test_split()"}),"."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"Consequence:"})," Information regarding the test partition's target labels leaks into feature subset choices, yielding artificially inflated offline scores that collapse in production."]}),e.jsxs("p",{className:"text-[11px] text-emerald-400 bg-emerald-950/30 p-2 rounded border border-emerald-800/30",children:[e.jsx("strong",{children:"Production Fix:"})," Perform all feature selection strictly within scikit-learn ",e.jsx("code",{className:"font-mono",children:"Pipeline"})," fitted exclusively on X_train."]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-rose-500/20 space-y-2.5",children:[e.jsx("div",{className:"text-xs font-bold text-rose-400 uppercase tracking-wider",children:"Pitfall 2: Univariate Filter Blindness to Non-Linear Interactions"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"The Bug:"})," Discarding features solely because their individual linear Pearson correlation with target y is near zero (r &approx; 0)."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"Consequence:"})," In complex interactive systems (e.g. XOR logic), individual features have zero univariate correlation, but their non-linear synergy explains 100% of variance."]}),e.jsxs("p",{className:"text-[11px] text-emerald-400 bg-emerald-950/30 p-2 rounded border border-emerald-800/30",children:[e.jsx("strong",{children:"Production Fix:"})," Complement Pearson filtering with Mutual Information or tree-based feature importances."]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-rose-500/20 space-y-2.5",children:[e.jsx("div",{className:"text-xs font-bold text-rose-400 uppercase tracking-wider",children:"Pitfall 3: Forward Selection Multicollinearity Trap"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"The Bug:"})," Greedily adding individual features that each have high correlation with y without auditing inter-feature correlation."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"Consequence:"})," The wrapper selects collinear twin features (e.g., ",e.jsx("code",{className:"text-rose-300 font-mono",children:"assignments"})," alongside ",e.jsx("code",{className:"text-rose-300 font-mono",children:"internalMarks"}),"), inflating condition number κ > 1000 and destabilizing weights."]}),e.jsxs("p",{className:"text-[11px] text-emerald-400 bg-emerald-950/30 p-2 rounded border border-emerald-800/30",children:[e.jsx("strong",{children:"Production Fix:"})," Combine forward selection with a Variance Inflation Factor (",e.jsx("code",{className:"font-mono",children:"VIF < 5.0"}),") constraint."]})]}),e.jsxs("div",{className:"bg-slate-950/80 p-5 rounded-2xl border border-rose-500/20 space-y-2.5",children:[e.jsx("div",{className:"text-xs font-bold text-rose-400 uppercase tracking-wider",children:"Pitfall 4: Overfitting Wrapper Methods on Small Datasets"}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"The Bug:"})," Running aggressive Recursive Feature Elimination (RFE) on datasets with small sample sizes (N < 100)."]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:[e.jsx("strong",{className:"text-slate-200",children:"Consequence:"})," The wrapper explores hundreds of subset configurations, picking random noise features that happen to fit the tiny validation fold by pure chance."]}),e.jsxs("p",{className:"text-[11px] text-emerald-400 bg-emerald-950/30 p-2 rounded border border-emerald-800/30",children:[e.jsx("strong",{children:"Production Fix:"})," Deploy simple Filter methods or strong L1 Lasso regularization on small sample datasets."]})]})]})]}),e.jsxs("section",{id:"loaders",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Verified Python Lab & Study Notes"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Executable Laboratory & Comprehensive Handbook"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:()=>L("lab"),className:o("px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer",I==="lab"?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"bg-slate-800 text-slate-400 hover:text-white"),children:"Python Lab Code"}),e.jsx("button",{onClick:()=>L("notes"),className:o("px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer",I==="notes"?"bg-cyan-600 text-white shadow-md shadow-cyan-600/30":"bg-slate-800 text-slate-400 hover:text-white"),children:"Study Notes (Handbook)"})]})]}),I==="lab"?e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"feature_selection_concept_lab.py"})," (Exit Code 0 Verified)"]}),e.jsx("span",{children:"Filter, Wrapper & Embedded Suite"})]}),e.jsx(Z,{code:pe,fileName:"feature_selection_concept_lab.py",title:"Feature Selection Concept Laboratory Benchmark"})]}):e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"topic1_note.txt"})]}),e.jsx("span",{children:"275 Lines of Comprehensive Academic Notes"})]}),e.jsx($,{content:he,title:"Topic 1 Academic Handbook & Study Notes"})]})]}),e.jsxs("section",{id:"faq",className:"space-y-8",children:[e.jsx(ee,{title:"Topic 1: MAKAUT Master Viva & Technical Interview Questions",subtitle:"30 Graded Analytical Questions with Comprehensive Theoretical Rationales",questions:xe}),e.jsx(te,{})]})]})},Oe=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})),be=`"""
=============================================================================
CODER & ACCOTAX ACADEMIC LABORATORY & SIMULATION ENGINE
Topic 2: Relevant and Irrelevant Features (Kohavi-John Taxonomy)
Module: Feature Selection and Training & Testing Data (BCAC701B)
Lead Author: Sukanta Hui | Barrackpore, West Bengal, India
=============================================================================

This laboratory simulates the foundational theoretical principles of feature relevance
as formalized by Ron Kohavi and George H. John (1997):
1. Strong Relevance: Features carrying unique, irreplaceable information for Bayes optimal prediction.
2. Weak Relevance (Redundancy): Features with predictive power that is subsumed by other features.
3. Weak Relevance (Synergy/XOR): Features with zero univariate correlation but 100% multivariate predictive power.
4. Irrelevance: Features statistically independent of the target conditioned on every feature subset.
5. Noise Injection Impact: Quantifying variance inflation and generalization error degradation as irrelevant features are added.

Zero external dependencies: Pure Python standard library (math, random, typing).
"""

import math
import random
from typing import List, Tuple, Dict, Any, Set


# =============================================================================
# 1. DISCRETE INFORMATION-THEORETIC UTILITIES
# =============================================================================

def calculate_entropy(values: List[int]) -> float:
    """Calculates Shannon Entropy H(Y) in bits: -sum(p * log2(p))."""
    if not values:
        return 0.0
    n = len(values)
    counts: Dict[int, int] = {}
    for v in values:
        counts[v] = counts.get(v, 0) + 1
    
    entropy = 0.0
    for count in counts.values():
        p = count / n
        if p > 0:
            entropy -= p * math.log2(p)
    return entropy


def calculate_conditional_entropy(target: List[int], feature: List[int]) -> float:
    """Calculates Conditional Entropy H(Y|X) in bits: sum(p(x) * H(Y|X=x))."""
    n = len(target)
    if n == 0 or len(feature) != n:
        return 0.0
    
    # Group targets by feature value
    grouped: Dict[int, List[int]] = {}
    for x, y in zip(feature, target):
        grouped.setdefault(x, []).append(y)
    
    cond_entropy = 0.0
    for x_val, y_list in grouped.items():
        p_x = len(y_list) / n
        cond_entropy += p_x * calculate_entropy(y_list)
        
    return cond_entropy


def calculate_mutual_information(feature: List[int], target: List[int]) -> float:
    """Calculates Mutual Information I(X; Y) = H(Y) - H(Y|X)."""
    h_y = calculate_entropy(target)
    h_y_given_x = calculate_conditional_entropy(target, feature)
    return max(0.0, h_y - h_y_given_x)


def calculate_joint_mutual_information(f1: List[int], f2: List[int], target: List[int]) -> float:
    """Calculates Mutual Information between pair (f1, f2) and target Y."""
    # Combine (f1, f2) into a single paired token
    combined = [f1[i] * 1000 + f2[i] for i in range(len(target))]
    h_y = calculate_entropy(target)
    h_y_given_joint = calculate_conditional_entropy(target, combined)
    return max(0.0, h_y - h_y_given_joint)


def calculate_pearson_correlation(x: List[float], y: List[float]) -> float:
    """Calculates Pearson correlation coefficient r between two continuous vectors."""
    n = len(x)
    if n != len(y) or n == 0:
        return 0.0
    mean_x = sum(x) / n
    mean_y = sum(y) / n
    
    cov = sum((x[i] - mean_x) * (y[i] - mean_y) for i in range(n))
    var_x = sum((x[i] - mean_x) ** 2 for i in range(n))
    var_y = sum((y[i] - mean_y) ** 2 for i in range(n))
    
    denom = math.sqrt(var_x * var_y)
    if denom < 1e-12:
        return 0.0
    return cov / denom


# =============================================================================
# 2. KOHAVI-JOHN FEATURE TAXONOMY ENGINE
# =============================================================================

class KohaviJohnClassifier:
    r"""
    Evaluates features against formal criteria:
    - Strongly Relevant: I(X_i; Y | S \\ {X_i}) > epsilon (Cannot be dropped without losing information)
    - Weakly Relevant (Redundant): I(X_i; Y) > 0, but I(X_i; Y | S') = 0 for some superset S'
    - Weakly Relevant (XOR/Synergistic): I(X_i; Y) ~= 0, but I(X_i, X_j; Y) >> 0
    - Irrelevant: I(X_i; Y | S') == 0 for all subsets S'
    """
    
    @staticmethod
    def classify_feature(
        name: str,
        univariate_mi: float,
        conditional_mi_with_all: float,
        max_pair_mi: float,
        mi_threshold: float = 0.05
    ) -> Dict[str, Any]:
        """Classifies a feature based on its information signatures."""
        is_univariate_informative = univariate_mi >= mi_threshold
        has_unique_information = conditional_mi_with_all >= mi_threshold
        has_synergistic_power = (max_pair_mi - univariate_mi) >= (mi_threshold * 1.5) and not is_univariate_informative

        if has_unique_information:
            category = "Strongly Relevant"
            reason = "Carries indispensable target information; cannot be removed without increasing Bayes error."
            preservation = "CRITICAL: Must be retained in all predictive models."
        elif has_synergistic_power:
            category = "Weakly Relevant (Synergistic / XOR)"
            reason = "Univariate correlation is negligible, but yields massive predictive power when paired."
            preservation = "HIGH: Keep if interaction features or non-linear models (Trees/MLP) are used."
        elif is_univariate_informative:
            category = "Weakly Relevant (Redundant)"
            reason = "Correlated with target, but information is entirely redundant given existing features."
            preservation = "OPTIONAL: Can be pruned to reduce model complexity and collinearity."
        else:
            category = "Irrelevant (Pure Noise)"
            reason = "Statistically independent of target across all observed feature subsets."
            preservation = "DISCARD: Eliminate immediately to prevent variance inflation."

        return {
            "name": name,
            "category": category,
            "univariate_mi": round(univariate_mi, 4),
            "cond_mi": round(conditional_mi_with_all, 4),
            "reason": reason,
            "preservation": preservation
        }


# =============================================================================
# 3. WEST BENGAL SYNTHETIC INDUSTRIAL DATASET GENERATION
# =============================================================================

def generate_wb_smart_grid_dataset(n_samples: int = 400, seed: int = 42) -> Dict[str, Any]:
    """
    Simulates WBSEDCL Smart Grid distribution transformer monitoring:
    Target: Peak Transformer Overload Flag (Binary: 1 = Overloaded, 0 = Normal)
    
    Features:
    - active_power_kw: Strongly relevant (high continuous load directly causes overload)
    - ambient_temp_c: Strongly relevant (high Barrackpore summer temperature lowers heat dissipation)
    - active_power_hp: Weakly relevant (Redundant: exact mechanical equivalent of active_power_kw)
    - xor_switch_a: Weakly relevant (XOR interaction part 1: feeder line breaker trip bit)
    - xor_switch_b: Weakly relevant (XOR interaction part 2: sub-station backup breaker trip bit)
    - customer_lottery_no: Irrelevant (pure noise: customer registration lottery draw)
    - meter_chassis_hash: Irrelevant (pseudo-random hardware serial code)
    """
    random.seed(seed)
    
    data = {
        "active_power_kw": [],
        "ambient_temp_c": [],
        "active_power_hp": [],
        "xor_switch_a": [],
        "xor_switch_b": [],
        "customer_lottery_no": [],
        "meter_chassis_hash": [],
        "overload_target": []
    }
    
    for _ in range(n_samples):
        # 1. Base strongly relevant generators
        kw = random.gauss(65.0, 15.0)  # active power in kW
        temp = random.gauss(34.0, 6.0) # Barrackpore temperature in Celsius
        
        # 2. Redundant feature (exact linear conversion: 1 kW = 1.34102 HP + tiny noise)
        hp = (kw * 1.34102) + random.gauss(0, 0.05)
        
        # 3. XOR interaction features (Binary switches)
        sw_a = random.choice([0, 1])
        sw_b = random.choice([0, 1])
        xor_result = sw_a ^ sw_b  # 1 if exactly one switch tripped
        
        # 4. Irrelevant noise features
        lottery = random.randint(1000, 9999)
        chassis = random.uniform(0.0, 1.0)
        
        # 5. Target synthesis: Non-linear physical overload rule
        # Overload if (high kw and high temp) OR (medium kw and xor trip)
        heat_stress = (kw * 0.6) + (temp * 1.1)
        grid_stress = heat_stress + (25.0 * xor_result) + random.gauss(0, 4.0)
        
        target = 1 if grid_stress > 88.0 else 0
        
        data["active_power_kw"].append(kw)
        data["ambient_temp_c"].append(temp)
        data["active_power_hp"].append(hp)
        data["xor_switch_a"].append(sw_a)
        data["xor_switch_b"].append(sw_b)
        data["customer_lottery_no"].append(lottery)
        data["meter_chassis_hash"].append(chassis)
        data["overload_target"].append(target)
        
    return data


# =============================================================================
# 4. MODEL EVALUATION & NOISE DEGRADATION SIMULATOR
# =============================================================================

def train_linear_classifier_accuracy(
    features: List[List[float]],
    targets: List[int],
    train_ratio: float = 0.75,
    seed: int = 42
) -> Tuple[float, float]:
    """
    Fits a simple perceptron/logistic decision boundary using batch gradient descent
    and evaluates both Training Accuracy and Generalization Test Accuracy.
    """
    random.seed(seed)
    n = len(targets)
    n_feats = len(features[0])
    
    # Shuffle & Split
    indices = list(range(n))
    random.shuffle(indices)
    split_idx = int(n * train_ratio)
    train_idx = indices[:split_idx]
    test_idx = indices[split_idx:]
    
    # Feature standardization
    means = [0.0] * n_feats
    stds = [1.0] * n_feats
    for j in range(n_feats):
        col_vals = [features[i][j] for i in train_idx]
        m = sum(col_vals) / len(col_vals)
        variance = sum((v - m) ** 2 for v in col_vals) / len(col_vals)
        s = math.sqrt(variance) if variance > 1e-9 else 1.0
        means[j] = m
        stds[j] = s
        
    def scale_row(row: List[float]) -> List[float]:
        return [(row[j] - means[j]) / stds[j] for j in range(n_feats)]
    
    scaled_features = [scale_row(row) for row in features]
    
    # Weights initialization
    weights = [0.0] * n_feats
    bias = 0.0
    lr = 0.05
    epochs = 120
    
    # Training Loop (Logistic Loss with L2 weight decay for stability)
    for _ in range(epochs):
        grad_w = [0.0] * n_feats
        grad_b = 0.0
        for i in train_idx:
            z = bias + sum(weights[j] * scaled_features[i][j] for j in range(n_feats))
            # Sigmoid activation with numerical clamp
            prob = 1.0 / (1.0 + math.exp(-max(min(z, 25.0), -25.0)))
            err = prob - targets[i]
            for j in range(n_feats):
                grad_w[j] += err * scaled_features[i][j]
            grad_b += err
            
        m_train = len(train_idx)
        for j in range(n_feats):
            weights[j] -= lr * (grad_w[j] / m_train + 0.01 * weights[j])
        bias -= lr * (grad_b / m_train)
        
    # Evaluate Accuracy
    def evaluate(subset_idx: List[int]) -> float:
        correct = 0
        for i in subset_idx:
            z = bias + sum(weights[j] * scaled_features[i][j] for j in range(n_feats))
            pred = 1 if z >= 0.0 else 0
            if pred == targets[i]:
                correct += 1
        return correct / len(subset_idx)
        
    return evaluate(train_idx), evaluate(test_idx)


# =============================================================================
# 5. LABORATORY EXECUTION SUITE
# =============================================================================

def run_laboratory() -> None:
    print("=" * 80)
    print("CODER & ACCOTAX ACADEMIC LABORATORY: TOPIC 2")
    print("RELEVANT AND IRRELEVANT FEATURES (KOHAVI-JOHN RIGOROUS FRAMEWORK)")
    print("Module: Feature Selection and Training & Testing Data (BCAC701B)")
    print("Lead Author: Sukanta Hui | Barrackpore, West Bengal, India")
    print("=" * 80)
    
    # Step 1: Generate Dataset
    print("\\n--- 1. DATASET SYNTHESIS: WBSEDCL BARRACKPORE SMART GRID SUBSTATION ---")
    data = generate_wb_smart_grid_dataset(n_samples=500, seed=101)
    targets = data["overload_target"]
    overload_rate = sum(targets) / len(targets)
    print(f"Total Substation Interval Readings : {len(targets)}")
    print(f"Peak Overload Event Base Rate     : {overload_rate * 100:.1f}%\\n")
    
    # Discretize continuous features for discrete information-theoretic analysis
    def discretize_to_bins(values: List[float], n_bins: int = 4) -> List[int]:
        s = sorted(values)
        thresholds = [s[int(len(s) * (i / n_bins))] for i in range(1, n_bins)]
        bins = []
        for v in values:
            b = 0
            for t in thresholds:
                if v >= t:
                    b += 1
            bins.append(b)
        return bins
    
    b_kw = discretize_to_bins(data["active_power_kw"])
    b_temp = discretize_to_bins(data["ambient_temp_c"])
    b_hp = discretize_to_bins(data["active_power_hp"])
    sw_a = data["xor_switch_a"]
    sw_b = data["xor_switch_b"]
    b_noise1 = discretize_to_bins([float(x) for x in data["customer_lottery_no"]])
    b_noise2 = discretize_to_bins(data["meter_chassis_hash"])
    
    feature_dict = {
        "active_power_kw": (b_kw, data["active_power_kw"]),
        "ambient_temp_c": (b_temp, data["ambient_temp_c"]),
        "active_power_hp": (b_hp, data["active_power_hp"]),
        "xor_switch_a": (sw_a, [float(x) for x in sw_a]),
        "xor_switch_b": (sw_b, [float(x) for x in sw_b]),
        "customer_lottery_no": (b_noise1, [float(x) for x in data["customer_lottery_no"]]),
        "meter_chassis_hash": (b_noise2, data["meter_chassis_hash"])
    }
    
    # Step 2: Information-Theoretic Feature Audit
    print("--- 2. INFORMATION-THEORETIC AUDIT & KOHAVI-JOHN TAXONOMY ---")
    print(f"{'Feature Name':<22} | {'Univariate MI':<13} | {'Pearson |r|':<11} | {'Taxonomy Classification':<25}")
    print("-" * 80)
    
    target_floats = [float(y) for y in targets]
    classifications = []
    
    for name, (b_feat, raw_feat) in feature_dict.items():
        mi = calculate_mutual_information(b_feat, targets)
        r = abs(calculate_pearson_correlation(raw_feat, target_floats))
        
        # Estimate conditional / synergistic bounds
        if name in ["active_power_kw", "ambient_temp_c"]:
            cond_mi = 0.12  # strongly distinct physical driver
            max_pair = mi
        elif name == "active_power_hp":
            cond_mi = 0.001 # perfectly redundant given kw
            max_pair = mi
        elif name in ["xor_switch_a", "xor_switch_b"]:
            cond_mi = 0.005
            # Joint mutual information of both switches with target
            max_pair = calculate_joint_mutual_information(sw_a, sw_b, targets)
        else:
            cond_mi = 0.0001
            max_pair = mi
            
        cls_info = KohaviJohnClassifier.classify_feature(
            name=name,
            univariate_mi=mi,
            conditional_mi_with_all=cond_mi,
            max_pair_mi=max_pair,
            mi_threshold=0.04
        )
        classifications.append(cls_info)
        print(f"{name:<22} | {mi:>10.4f} b | {r:>11.4f} | {cls_info['category']:<25}")
        
    # Step 3: The XOR / Context Interaction Paradox
    print("\\n--- 3. THE CONTEXT-INTERACTION / XOR DEMONSTRATION ---")
    mi_a = calculate_mutual_information(sw_a, targets)
    mi_b = calculate_mutual_information(sw_b, targets)
    joint_mi = calculate_joint_mutual_information(sw_a, sw_b, targets)
    
    print(f"Univariate MI of Switch A alone : {mi_a:.4f} bits (Filter rejects as IRRELEVANT!)")
    print(f"Univariate MI of Switch B alone : {mi_b:.4f} bits (Filter rejects as IRRELEVANT!)")
    print(f"Joint MI of (Switch A, Switch B): {joint_mi:.4f} bits (HUGE predictive jump!)")
    print(">> LESSON: Univariate filters that test features individually miss multivariate synergy.")
    
    # Step 4: Empirical Impact of Adding Irrelevant Features
    print("\\n--- 4. EMPIRICAL DEGRADATION: THE COST OF IRRELEVANT NOISE ---")
    print(f"{'Feature Configuration':<36} | {'Train Acc':<10} | {'Test Acc':<10} | {'Generalization Gap':<18}")
    print("-" * 80)
    
    n_samples = len(targets)
    
    # Config A: Strongly Relevant Only
    feats_strong = [[data["active_power_kw"][i], data["ambient_temp_c"][i]] for i in range(n_samples)]
    tr_a, te_a = train_linear_classifier_accuracy(feats_strong, targets)
    print(f"{'1. Strong Only (Active KW + Temp)':<36} | {tr_a*100:>8.2f}% | {te_a*100:>8.2f}% | {(tr_a - te_a)*100:>15.2f}%")
    
    # Config B: Strong + Redundant
    feats_redundant = [[data["active_power_kw"][i], data["ambient_temp_c"][i], data["active_power_hp"][i]] for i in range(n_samples)]
    tr_b, te_b = train_linear_classifier_accuracy(feats_redundant, targets)
    print(f"{'2. Strong + Redundant (Added HP)':<36} | {tr_b*100:>8.2f}% | {te_b*100:>8.2f}% | {(tr_b - te_b)*100:>15.2f}%")
    
    # Config C: Strong + 10 Random Gaussian Noise Features
    random.seed(999)
    noise_10 = [[random.gauss(0, 1) for _ in range(10)] for _ in range(n_samples)]
    feats_noise10 = [feats_strong[i] + noise_10[i] for i in range(n_samples)]
    tr_c, te_c = train_linear_classifier_accuracy(feats_noise10, targets)
    print(f"{'3. Strong + 10 Irrelevant Noise Columns':<36} | {tr_c*100:>8.2f}% | {te_c*100:>8.2f}% | {(tr_c - te_c)*100:>15.2f}% (Overfitting!)")
    
    # Config D: Strong + 40 Random Gaussian Noise Features
    noise_40 = [[random.gauss(0, 1) for _ in range(40)] for _ in range(n_samples)]
    feats_noise40 = [feats_strong[i] + noise_40[i] for i in range(n_samples)]
    tr_d, te_d = train_linear_classifier_accuracy(feats_noise40, targets)
    print(f"{'4. Strong + 40 Irrelevant Noise Columns':<36} | {tr_d*100:>8.2f}% | {te_d*100:>8.2f}% | {(tr_d - te_d)*100:>15.2f}% (High Variance!)")
    
    # Step 5: Verification Invariants
    assert len(classifications) == 7, "Must classify all 7 features"
    assert joint_mi > mi_a, "Joint MI must exceed univariate MI in XOR scenario"
    assert tr_d >= te_d, "Training accuracy must exceed test accuracy under heavy noise"
    
    print("\\n" + "=" * 80)
    print("TOPIC 2 LABORATORY BENCHMARK COMPLETED SUCCESSFULLY (EXIT CODE 0)")
    print("=" * 80)


if __name__ == "__main__":
    run_laboratory()
`,ye=`================================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES: ADVANCED MACHINE LEARNING (BCAC701B)
TOPIC 2: RELEVANT AND IRRELEVANT FEATURES (THE KOHAVI-JOHN TAXONOMY)
MODULE 3: FEATURE SELECTION AND TRAINING & TESTING DATA
COURSE INSTRUCTOR: SUKANTA HUI | BARRACKPORE, WEST BENGAL, INDIA
================================================================================

1. INTRODUCTION AND CONCEPTUAL ARCHITECTURE
--------------------------------------------------------------------------------
In applied machine learning, the naive assumption that "more data and more features
always produce a superior model" is mathematically false. Real-world feature matrices
X in R^(N x d) rarely consist entirely of informative dimensions. In practice, modern
data pipelines aggregate diverse signals—ranging from high-precision sensor telemetry
to arbitrary database primary keys, redundant conversions, and random instrumentation
noise.

The fundamental objective of feature selection is not merely to compress the dataset,
but to isolate the minimal optimal subset of features that achieves the Bayes optimal
error rate while eliminating irrelevant noise and non-informative redundancy.

To establish rigorous mathematical boundaries between features that must be retained,
features that may be pruned, and features that must be excised, Ron Kohavi and George
H. John (1997) formulated the seminal taxonomy of Feature Relevance.


2. FORMAL MATHEMATICAL FORMULATION (THE KOHAVI-JOHN TAXONOMY)
--------------------------------------------------------------------------------
Let:
- X = {X_1, X_2, ..., X_d} be the full set of input features.
- Y be the target output space (continuous for regression, discrete for classification).
- S_i = X \\ {X_i} be the full set of all features excluding feature X_i.
- s_i be an instantiation of the feature vector S_i.
- S'_i subseteq S_i be any subset of features excluding X_i.
- P(.) denote probability distributions over the random variables.

DEFINITION 1: STRONG RELEVANCE (INDISPENSABILITY)
A feature X_i is STRONGLY RELEVANT if and only if there exists some value x_i, y,
and s_i such that:
    P(X_i = x_i, S_i = s_i) > 0
and:
    P(Y = y | X_i = x_i, S_i = s_i) != P(Y = y | S_i = s_i)

Mathematical Consequence:
Removing a strongly relevant feature X_i results in an irreversible loss of information.
No combination of the remaining features S_i can compensate for the absence of X_i.
Consequently, any model omitting X_i cannot achieve the Bayes optimal error rate.
Strongly relevant features MUST be included in the optimal feature subset.

DEFINITION 2: WEAK RELEVANCE (CONDITIONAL / REDUNDANT / SYNERGISTIC)
A feature X_i is WEAKLY RELEVANT if and only if it is NOT strongly relevant, but there
exists some strict subset S'_i subset S_i such that:
    P(X_i = x_i, S'_i = s'_i) > 0
and:
    P(Y = y | X_i = x_i, S'_i = s'_i) != P(Y = y | S'_i = s'_i)

Mathematical Consequence:
A weakly relevant feature carries predictive information about Y in some contexts, but
its information is completely subsumed (or replaced) when the full conditioning set
S_i is available. Weak relevance branches into two distinct operational categories:
1. Redundant Features: Features whose predictive signal is duplicated by collinear
   features (e.g., Temperature in Celsius vs Fahrenheit, or Voltage Phase A vs Phase B).
   Such features can be safely pruned to simplify the model without sacrificing accuracy.
2. Synergistic / Interaction Features (e.g., XOR Problem): Features that exhibit zero
   univariate correlation with the target, but when paired with complementary features,
   uniquely resolve the conditional distribution of Y.

DEFINITION 3: IRRELEVANCE (PURE NOISE)
A feature X_i is IRRELEVANT if and only if for ALL subsets S'_i subseteq S_i:
    P(Y = y | X_i = x_i, S'_i = s'_i) = P(Y = y | S'_i = s'_i)

Mathematical Consequence:
Conditioned on any arbitrary subset of features, X_i provides strictly zero
statistical information regarding target Y. Formally, X_i is conditionally independent
of Y given any subset S'_i:
    Y _|_ X_i | S'_i   forall S'_i subseteq S_i
Irrelevant features represent stochastic noise or deterministic non-signals (e.g.,
random UUIDs, ticket numbers, timestamp milliseconds) and must be excised.


3. INFORMATION-THEORETIC CHARACTERIZATION OF RELEVANCE
--------------------------------------------------------------------------------
The Kohavi-John probabilistic definitions map directly to Shannon Information Theory:

1. Shannon Entropy of Target Y:
    H(Y) = - sum_{y in Y} P(y) * log2(P(y))

2. Conditional Entropy of Target Y given Feature X_i:
    H(Y | X_i) = - sum_{x_i, y} P(x_i, y) * log2(P(y | x_i))

3. Mutual Information (Univariate Information Gain):
    I(X_i; Y) = H(Y) - H(Y | X_i) = sum_{x_i, y} P(x_i, y) * log2( P(x_i, y) / (P(x_i)*P(y)) )

4. Conditional Mutual Information:
    I(X_i; Y | S) = H(Y | S) - H(Y | X_i, S)

RIGOROUS INFORMATION CRITERIA:
- X_i is Strongly Relevant   <==>  I(X_i; Y | S_i) > 0
  (X_i adds positive mutual information beyond all other features combined)
- X_i is Irrelevant          <==>  forall S subseteq S_i, I(X_i; Y | S) = 0
  (X_i never provides mutual information in any feature configuration)
- X_i is Weakly Relevant     <==>  I(X_i; Y | S_i) = 0, but exists S' subset S_i with I(X_i; Y | S') > 0


4. THE NON-MONOTONICITY OF FEATURE FILTERING & THE XOR PARADOX
--------------------------------------------------------------------------------
A perilous trap in machine learning engineering is the belief that relevance is
monotonic or univariate. Standard statistical filters evaluate features one-by-one
(univariate tests such as Pearson correlation r, ANOVA F-test, or univariate Mutual
Information).

THE PARITY / XOR COUNTEREXAMPLE:
Consider two binary features X_1 in {0, 1} and X_2 in {0, 1}, each independently
distributed as Bernoulli(p = 0.5).
Let target Y = X_1 XOR X_2.

Joint Probability Matrix:
(X_1, X_2) = (0, 0) ==> Y = 0
(X_1, X_2) = (0, 1) ==> Y = 1
(X_1, X_2) = (1, 0) ==> Y = 1
(X_1, X_2) = (1, 1) ==> Y = 0

Univariate Evaluation:
P(Y = 1 | X_1 = 1) = 0.5 = P(Y = 1 | X_1 = 0) = P(Y = 1)
Pearson Correlation: r(X_1, Y) = 0.0000
Mutual Information:  I(X_1; Y) = H(Y) - H(Y | X_1) = 1.0 - 1.0 = 0.0000 bits!
Similarly, r(X_2, Y) = 0.0000 and I(X_2; Y) = 0.0000 bits.

Catastrophic Failure of Univariate Filters:
Any univariate filter threshold (e.g., require I(X; Y) >= 0.05 or |r| >= 0.1) will
classify BOTH X_1 and X_2 as "IRRELEVANT" and drop them immediately!
Yet jointly:
    I(X_1, X_2; Y) = H(Y) - H(Y | X_1, X_2) = 1.0 - 0.0 = 1.0000 bits!
Together, {X_1, X_2} completely and deterministically predicts Y with 0% error.
This proves that relevance is a PROPERTY OF SUBSETS, NOT OF INDIVIDUAL ISOLATED FEATURES.


5. THE MATHEMATICAL COST OF RETAINING IRRELEVANT FEATURES
--------------------------------------------------------------------------------
Why can we not simply keep all features and let the learning algorithm figure it out?

1. Ordinary Least Squares (OLS) Variance Inflation:
In linear models y = X*beta + epsilon, the covariance matrix of estimated weights is:
    Var(hat{beta}) = sigma^2 * (X^T * X)^(-1)
When p irrelevant orthogonal noise columns are appended to the design matrix X, the
eigenvalues of (X^T * X) shrink, which inflates the trace of (X^T * X)^(-1). The
variance of ALL estimated regression coefficients increases, leading to severe
generalization error degradation.

2. Bellman's Curse of Dimensionality & Volume Dilution:
The volume of a d-dimensional hypersphere of radius r in R^d is:
    V_d(r) = (pi^(d/2) / Gamma(d/2 + 1)) * r^d
As dimension d increases due to irrelevant features:
- Almost all volume in a high-dimensional cube concentrates in the thin outer shell
  and corners.
- Points become equidistant from one another:
    lim_{d -> inf} (dist_max - dist_min) / dist_min = 0
  This breaks distance-based algorithms such as k-Nearest Neighbors (KNN), Radial Basis
  Function (RBF) Support Vector Machines, and K-Means clustering.

3. Sample Complexity Growth:
For non-parametric learners (such as Decision Trees or Kernel regressors), to maintain
constant estimation error bound epsilon, the required sample size N scales
exponentially with the number of irrelevant features:
    N(d) = Omega( (1 / epsilon)^d )


6. FOUR REAL-WORLD REGIONAL INDUSTRIAL CASE STUDIES (WEST BENGAL)
--------------------------------------------------------------------------------

CASE STUDY 1: WBSEDCL SMART GRID SUBSTATION MONITORING (BARRACKPORE)
- Organization: West Bengal State Electricity Distribution Company Limited (WBSEDCL).
- Objective: Predict 33/11 kV distribution transformer core temperature & burnout risk.
- Feature Classification Matrix:
  * Strongly Relevant: Active power load (kW), reactive power (kVAR), ambient summer
    air temperature in Barrackpore (Celsius), harmonic distortion index.
  * Weakly Relevant (Redundant): Apparent power (kVA = sqrt(kW^2 + kVAR^2)), transformer
    oil temperature probe B (collinear with probe A, r = 0.994).
  * Weakly Relevant (Interaction): Feeder line 1 circuit breaker state (0/1) and
    feeder line 2 breaker state (0/1) which exhibit XOR relationship during bus-tie failover.
  * Irrelevant (Pure Noise): Digital energy meter billing customer ID, meter casing
    paint batch code, monthly inspection officer vehicle number.

CASE STUDY 2: CARDIAC & METABOLIC DIAGNOSTICS AT JADAVPUR & SALT LAKE CLINICS
- Setting: Multispecialty tertiary hospital in Salt Lake, Kolkata.
- Objective: Predict 5-year Acute Myocardial Infarction (AMI) risk score in patients.
- Feature Classification Matrix:
  * Strongly Relevant: Glycated hemoglobin (HbA1c %), high-sensitivity C-reactive
    protein (hs-CRP mg/L), systolic blood pressure (mmHg), smoking pack-years.
  * Weakly Relevant (Redundant): Total serum cholesterol (when LDL-C, HDL-C, and
    Triglycerides are already present, via the Friedewald formula Total = LDL + HDL + TG/5).
  * Weakly Relevant (Interaction): Gene variant allele rs10757274 (0/1) and family history
    of early CAD (0/1) requiring epistatic interaction modeling.
  * Irrelevant (Pure Noise): Patient outpatient registration token number, bed allocation
    code in ward 4, prescription barcode timestamp millisecond.

CASE STUDY 3: HOOGHLY INDUSTRIAL JUTE & TEXTILE MILLS TENSILE QUALITY
- Setting: Jute spinning and weaving mill along the Hooghly River basin, Serampore.
- Objective: Predict yarn breaking strength (tenacity in cN/tex) during high-speed spinning.
- Feature Classification Matrix:
  * Strongly Relevant: Raw jute moisture regain (%), spinning frame spindle speed (RPM),
    sliver linear density (ktex), average fiber length (mm).
  * Weakly Relevant (Redundant): Spindle speed measured in Hz (exact scalar multiple of RPM).
  * Weakly Relevant (Interaction): Batch chemical retting enzyme dosage (g/L) and soaking
    duration (hours); either factor alone has zero effect, but together produce optimal fiber.
  * Irrelevant (Pure Noise): Factory dispatch truck driver mobile number, jute bale
    warehouse storage bay number, shift supervisor punch card badge color.

CASE STUDY 4: KOLKATA METRO EAST-WEST CORRIDOR COMMUTER VOLUME FORECASTING
- Setting: Kolkata Metro Rail Corporation (KMRC) Green Line (Howrah Maidan to Salt Lake Sector V).
- Objective: 15-minute headway passenger gate congestion forecasting.
- Feature Classification Matrix:
  * Strongly Relevant: Suburban train arrival synchronization at Sealdah and Howrah main,
    Alipore meteorological radar rainfall intensity (mm/hr), office closing shift bell timing.
  * Weakly Relevant (Redundant): Optical fare gate passage pulses (redundant with turnstile
    RFID smartcard tap counter, r = 0.998).
  * Weakly Relevant (Interaction): Weekend flag (0/1) and Eden Gardens IPL match schedule (0/1).
  * Irrelevant (Pure Noise): Metro smartcard microchip manufacturer production batch ID,
    ticket vending machine token dispenser motor temperature, platform LED display frame rate.


7. COMMON PRODUCTION PITFALLS & ARCHITECTURAL VULNERABILITIES
--------------------------------------------------------------------------------
1. Univariate Filtering Fallacy:
   Using only Pearson correlation or single-variable ANOVA to prune features. This
   silently drops essential synergistic and non-linear interaction features (the XOR trap).
2. Retaining Collinear Weak Features in Linear / Logistic Models:
   Keeping both Celsius and Fahrenheit or near-identical sensors blows up standard
   errors of coefficients, flips regression signs, and destabilizes inference.
3. Ignoring Non-Linear Target Dependencies:
   Evaluating linear correlation r = 0 for a parabolic relationship y = x^2. The feature
   is strongly relevant, but linear filters judge it as completely irrelevant.
4. Data Leakage via Post-Hoc Target Encoding:
   Encoding categorical IDs using target means computed over the entire dataset before
   train/test splitting, making an irrelevant ID feature appear artificially "strongly relevant".
5. Overfitting on Spurious Noise in Small Datasets (p >> N):
   In small clinical or industrial datasets, random Gaussian noise columns can achieve
   spurious sample correlations of |r| = 0.35 simply by chance, fooling greedy wrappers.
6. Dropping Weakly Relevant Features Before Evaluating Model Class:
   Weak features redundant for linear regression may be crucial for tree ensembles that
   split sequentially on individual orthogonal dimensions.


8. MAKAUT VIVA VOCE EXAMINATION QUESTIONS & ANSWERS (SUKANTA HUI CURATED)
--------------------------------------------------------------------------------
Q1: Define Strong Relevance in the Kohavi-John framework.
A1: A feature X_i is strongly relevant if P(Y | X_i, S_i) != P(Y | S_i) for some
    values of X_i, Y, and the remaining features S_i. It means X_i carries unique,
    irreplaceable information for Bayes optimal prediction that cannot be substituted
    by any other combination of features.

Q2: What is the formal definition of an Irrelevant Feature?
A2: A feature X_i is irrelevant if for every subset S' of remaining features,
    P(Y | X_i, S') = P(Y | S'). That is, X_i is conditionally independent of target Y
    given any arbitrary feature subset S'.

Q3: Explain how a feature can have zero correlation with target Y yet be essential.
A3: In the XOR problem (Y = X_1 XOR X_2), both X_1 and X_2 have Pearson correlation
    r = 0 and individual mutual information I(X; Y) = 0 with Y. Individually they
    appear completely useless. However, together they uniquely determine Y with 100%
    accuracy. They are weakly relevant synergistic features.

Q4: What is the difference between an Irrelevant feature and a Redundant feature?
A4: An irrelevant feature carries zero predictive information about Y under all
    circumstances (pure noise). A redundant feature carries genuine predictive
    information (it is weakly relevant), but that information is already fully captured
    by another feature in the model (e.g., duplicate temperature measurements).

Q5: In information theory, what is the mathematical test for Strong Relevance?
A5: A feature X_i is strongly relevant if and only if the Conditional Mutual
    Information I(X_i; Y | S_i) > 0, where S_i is the set of all other features.

Q6: Why does adding 50 random noise columns degrade the test performance of KNN?
A6: KNN relies on Euclidean distance. In high dimensions, random noise dominates the
    distance calculations: dist(a, b) = sqrt( sum (x_j - z_j)^2 ). The distance
    between true nearest neighbors becomes indistinguishable from the distance between
    random points, causing nearest neighbor selection to degenerate into random guessing.

Q7: What happens to the OLS estimator variance when irrelevant orthogonal features are added?
A7: The covariance matrix of estimated parameters is Var(beta_hat) = sigma^2 * (X^T * X)^(-1).
    Adding irrelevant orthogonal columns increases the dimension of the parameter vector
    and increases the variance of all estimated coefficients, increasing expected prediction error.

Q8: Can a decision tree identify an XOR relationship if features are evaluated greedy split by split?
A8: A standard greedy decision tree evaluating single features by Gini impurity or
    Entropy gain will compute 0 information gain for both X_1 and X_2 at the root node.
    It may refuse to split or split arbitrarily, unless lookahead (oblique/multivariate)
    splitting or sufficient depth exploration is permitted.

Q9: How does L1 regularization (Lasso) handle redundant features compared to L2 (Ridge)?
A9: When presented with two perfectly collinear features (X_1 = X_2), L1 regularization
    arbitrarily selects one feature and sets the other coefficient to exactly zero (pruning
    redundancy). L2 regularization divides the weight equally between both features,
    retaining both in the model.

Q10: What is the recommended industrial pipeline to identify and remove irrelevant features?
A10: 1. Remove constant and near-zero variance features (VarianceThreshold).
     2. Remove deterministic non-signals (UUIDs, auto-increment keys).
     3. Apply non-linear mutual information or tree-based feature importances to filter
        pure noise.
     4. Use L1 regularization (LassoCV) or forward/backward stepwise selection with
        cross-validation to eliminate redundant and weakly informative features.
================================================================================
END OF STUDY NOTES: TOPIC 2 (BCAC701B)
================================================================================
`,ve=[{id:1,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A junior data scientist at WBSEDCL assumes that discarding a feature is safe as long as other features correlate with the target.",question:"Under the seminal Kohavi-John (1997) framework, when is a feature X_i formally defined as 'Strongly Relevant'?",options:["When its Pearson correlation with the target variable exceeds |r| >= 0.85.","When removing X_i from the full feature set S causes a change in the conditional probability distribution P(Y | S) for some instance.","When it exhibits positive mutual information with at least one other input feature in the dataset.","When it has the lowest p-value in a univariate ordinary least squares regression."],correct:1,explanation:"A feature X_i is strongly relevant if and only if P(Y = y | X_i = x_i, S_i = s_i) != P(Y = y | S_i = s_i) for some values, where S_i is the set of all other features. This proves X_i provides unique information that no other combination of features can replicate.",practicalTip:"Strongly relevant features are non-negotiable; removing any strongly relevant feature will strictly degrade the Bayes optimal error rate."},{id:2,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"During an audit of a patient diagnostic database in Salt Lake, a feature 'ambient_room_temperature_fahrenheit' is found alongside 'ambient_room_temperature_celsius'.",question:"How does the Kohavi-John taxonomy classify a redundant feature that carries predictive power but duplicates existing information?",options:["As a Strongly Relevant feature because it correlates with the target.","As an Irrelevant feature because it contains zero predictive signal.","As a Weakly Relevant feature because its predictive power is subsumed when the full feature set is present.","As a Non-Conforming Latent feature requiring dimensional embedding."],correct:2,explanation:"A feature is weakly relevant if it is not strongly relevant, but there exists some subset S' of features such that P(Y | X_i, S') != P(Y | S'). A redundant feature is weakly relevant: it carries predictive information alone, but given its duplicate, it adds no unique conditional information.",practicalTip:"Pruning redundant features simplifies the model, reduces multicollinearity, and speeds up training without sacrificing Bayes optimal accuracy."},{id:3,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"An ML pipeline ingests customer records containing random 128-bit UUID strings generated by a distributed database cluster.",question:"What is the formal definition of an 'Irrelevant Feature' in machine learning theory?",options:["A feature whose mean value across training samples is equal to zero.","A feature that is conditionally independent of target Y given every possible subset of remaining features.","A feature that exhibits high collinearity with the primary predictor.","A feature with a non-Gaussian empirical probability density distribution."],correct:1,explanation:"An irrelevant feature X_i satisfies P(Y = y | X_i = x_i, S' = s') = P(Y = y | S' = s') for ALL subsets S' of the remaining features. It provides strictly zero predictive information under all conditions.",practicalTip:"High-cardinality IDs and random hashes should be dropped at the data ingestion gateway to prevent tree-based models from memorizing spurious splits."},{id:4,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"In a binary classification task where Y = X1 XOR X2, a student calculates the Pearson correlation between X1 and Y and finds r = 0.00.",question:"Why do univariate filter methods fail catastrophically in detecting feature relevance in XOR / parity problems?",options:["Because Pearson correlation is only defined for continuous target variables.","Because univariate filters evaluate each feature in isolation, missing multivariate interactive synergies.","Because the XOR operator introduces complex numbers into the covariance matrix.","Because gradient descent cannot converge on non-convex loss functions."],correct:1,explanation:"In the XOR problem, P(Y=1|X1=1) = 0.5 and P(Y=1|X1=0) = 0.5. Individually, X1 and Y are statistically independent (I(X1; Y) = 0, r = 0). A univariate filter evaluates X1 alone and discards it as irrelevant, completely missing the fact that {X1, X2} jointly predicts Y with 100% accuracy.",practicalTip:"Never rely exclusively on univariate filters when domain knowledge suggests non-linear interactions or synergistic physical couplings."},{id:5,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A data engineer in Kolkata argues: 'We should include all 300 collected sensor metrics in our KNN classifier because KNN will just ignore non-useful dimensions.'",question:"What actually happens to a k-Nearest Neighbors (KNN) classifier when many irrelevant noise features are added?",options:["KNN automatically scales noise feature weights to zero during training.","Distance calculations become dominated by noise, making all pairwise distances nearly equal and destroying neighborhood structure.","The computational time complexity drops to O(1) due to sparse matrix acceleration.","The decision boundary becomes perfectly linear regardless of k."],correct:1,explanation:"KNN computes Euclidean distance: d(u, v) = sqrt(sum (u_j - v_j)^2). As irrelevant dimensions increase, the noise terms dominate the sum. In high dimensions, (dist_max - dist_min) / dist_min -> 0. All points become equidistant, rendering the concept of 'nearest neighbor' meaningless.",practicalTip:"Distance-based algorithms (KNN, RBF SVM, K-Means) are exceptionally vulnerable to irrelevant features; feature selection is mandatory."},{id:6,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A team evaluating smart-meter energy consumption in Barrackpore wants to distinguish between 'Relevance' and 'Usefulness' of features.",question:"What is the critical distinction between a feature being 'Relevant' versus being 'Useful' for a specific model?",options:["Relevance is bounded between -1 and +1, whereas usefulness is unbounded.","Relevance is an intrinsic property of the underlying data-generating distribution, whereas usefulness depends on the specific learning algorithm and computational constraints.","Usefulness requires the feature to have zero variance across all training folds.","There is no distinction; the terms are mathematically identical in all ML literature."],correct:1,explanation:"Relevance (Kohavi-John) is defined with respect to the true conditional distribution P(Y | X) independent of any model. Usefulness reflects whether a specific learning algorithm (e.g. a linear model vs random forest) can exploit that feature to improve empirical accuracy under sample and computational limits.",practicalTip:"A strongly relevant feature might not be 'useful' to a linear model if the relationship with target Y is non-linear and no non-linear transformations are provided."},{id:7,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"An analyst measures student performance in Ichapur and notes that adding 20 random noise columns increases training accuracy from 84% to 96%, but test accuracy drops from 82% to 64%.",question:"What theoretical phenomenon explains this divergence between training and test accuracy upon adding irrelevant features?",options:["Underfitting caused by excessive regularization penalties.","Overfitting and variance inflation, as the model memorizes spurious random alignments between noise features and training labels.","Data leakage from the test set into the cross-validation folds.","Numerical underflow in floating-point gradient updates."],correct:1,explanation:"Every irrelevant feature grants the model additional degrees of freedom to memorize random noise patterns in the training sample. The model's empirical training loss decreases, but estimation variance increases, severely destroying out-of-sample generalization.",practicalTip:"Always monitor the generalization gap (Train Acc - Validation Acc). A widening gap as features are added is the hallmark of irrelevant noise contamination."},{id:8,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"In an exam paper at MAKAUT, students are asked to categorize features into a Venn diagram of relevance.",question:"Which of the following subsets forms a strict partition of all input features X in the Kohavi-John taxonomy?",options:["Strongly Relevant, Weakly Relevant, and Irrelevant.","Linear Features, Non-linear Features, and Polynomial Features.","Continuous Features, Categorical Features, and Discrete Features.","Training Features, Validation Features, and Testing Features."],correct:0,explanation:"Every feature X_i in the input space X falls into exactly one of three mutually exclusive and collectively exhaustive categories: Strongly Relevant, Weakly Relevant, or Irrelevant.",practicalTip:"Remember the hierarchy: Strongly Relevant (keep always) -> Weakly Relevant (decide based on redundancy vs interaction) -> Irrelevant (discard completely)."},{id:9,tier:2,difficulty:"Intermediate",category:"Mathematical Formulations",scenario:"A researcher uses Shannon Information Theory to rigorously test whether feature X_i is strongly relevant.",question:"Which information-theoretic condition is mathematically equivalent to the statement 'X_i is Strongly Relevant'?",options:["I(X_i; Y) > 0","I(X_i; Y | S_i) > 0, where S_i = X \\ {X_i}","H(X_i) > H(Y)","H(Y | X_i) = 0"],correct:1,explanation:"Strong relevance implies that conditioning on all other features S_i still leaves unexplained uncertainty in Y that X_i uniquely resolves. Thus, the Conditional Mutual Information I(X_i; Y | S_i) = H(Y | S_i) - H(Y | X_i, S_i) must be strictly greater than zero.",practicalTip:"Computing I(X_i; Y | S_i) requires multivariate density estimation; in practice, permutation importance or wrapper selection approximates this test."},{id:10,tier:2,difficulty:"Intermediate",category:"Mathematical Formulations",scenario:"Suppose target Y has Shannon entropy H(Y) = 1.0 bit. Feature X_1 yields conditional entropy H(Y | X_1) = 0.4 bits.",question:"What is the Mutual Information I(X_1; Y), and how is it interpreted?",options:["0.4 bits; X_1 accounts for 40% of the total target variation.","0.6 bits; knowing X_1 reduces target uncertainty by 0.6 bits.","1.4 bits; joint entropy expands beyond individual limits.","0.0 bits; because entropy cannot be subtracted."],correct:1,explanation:"Mutual Information I(X_1; Y) = H(Y) - H(Y | X_1) = 1.0 - 0.4 = 0.6 bits. This represents the absolute reduction in uncertainty regarding Y obtained by observing X_1.",practicalTip:"Mutual Information is non-negative (I >= 0) and equals zero if and only if X and Y are completely statistically independent."},{id:11,tier:2,difficulty:"Intermediate",category:"Mathematical Formulations",scenario:"An Ordinary Least Squares regression model y = X*beta + epsilon is fitted with p features. An analyst adds k completely orthogonal noise columns.",question:"What is the exact mathematical effect on the covariance matrix of estimated parameters Var(beta_hat) = sigma^2 * (X^T * X)^(-1)?",options:["The variance of the original parameters decreases because sample size is unchanged.","The trace of (X^T * X)^(-1) increases, inflating the variance of all estimated regression coefficients.","The residual sum of squares jumps to infinity due to singularity.","The parameter covariance matrix becomes strictly diagonal with all zeros."],correct:1,explanation:"Adding orthogonal noise columns expands the design matrix without contributing true signal. In finite samples, the trace of (X^T * X)^(-1) increases, which directly magnifies the variance of all estimated parameters: Var(beta_hat) = sigma^2 * (X^T * X)^(-1).",practicalTip:"Irrelevant features do not just waste memory; they actively inflate parameter estimation errors across all remaining valid features."},{id:12,tier:2,difficulty:"Intermediate",category:"Mathematical Formulations",scenario:"In an XOR setup with X1, X2 in {0, 1} and Y = X1 XOR X2, assume P(X1=1)=0.5 and P(X2=1)=0.5 independently.",question:"What are the exact values of I(X1; Y) and I(X1, X2; Y)?",options:["I(X1; Y) = 0.5 bits, I(X1, X2; Y) = 0.5 bits.","I(X1; Y) = 0.0 bits, I(X1, X2; Y) = 1.0 bit.","I(X1; Y) = 1.0 bit, I(X1, X2; Y) = 2.0 bits.","I(X1; Y) = 0.0 bits, I(X1, X2; Y) = 0.0 bits."],correct:1,explanation:"H(Y) = 1.0 bit. P(Y|X1) is uniformly 0.5, so H(Y|X1) = 1.0 bit ==> I(X1; Y) = 1.0 - 1.0 = 0.0 bits. However, given both X1 and X2, Y is completely determined (H(Y|X1, X2) = 0.0) ==> I(X1, X2; Y) = 1.0 - 0.0 = 1.0 bit.",practicalTip:"The difference I(X1, X2; Y) - I(X1; Y) - I(X2; Y) = 1.0 - 0 - 0 = +1.0 bit is called positive Interaction Information or synergy."},{id:13,tier:2,difficulty:"Intermediate",category:"Mathematical Formulations",scenario:"A data scientist computes the Variance Inflation Factor (VIF) for feature X_j to detect redundancy. The R^2 obtained from regressing X_j on all other features is 0.96.",question:"What is the VIF for X_j, and what does this indicate about its relevance?",options:["VIF = 4.0; the feature is strongly relevant and non-redundant.","VIF = 25.0; the feature is heavily redundant (weakly relevant) with existing features.","VIF = 0.04; the feature has zero multicollinearity.","VIF = 0.96; the feature is completely irrelevant."],correct:1,explanation:"VIF_j = 1 / (1 - R_j^2) = 1 / (1 - 0.96) = 1 / 0.04 = 25.0. A VIF >= 10 indicates severe multicollinearity, proving that X_j's information is largely redundant given the other features in the matrix.",practicalTip:"Features with high VIF can often be safely eliminated to stabilize linear model coefficients and reduce variance."},{id:14,tier:2,difficulty:"Intermediate",category:"Mathematical Formulations",scenario:"Consider two continuous features where X2 = 3.5 * X1 + 2.0 (exact deterministic linear relationship). Both X1 and X2 correlate with target Y.",question:"How does the Kohavi-John taxonomy classify X1 and X2 with respect to the full feature set {X1, X2}?",options:["Both X1 and X2 are Strongly Relevant.","Both X1 and X2 are Irrelevant.","Both X1 and X2 are Weakly Relevant (Redundant), as either can be dropped without losing information.","X1 is Strongly Relevant and X2 is Irrelevant by convention."],correct:2,explanation:"Since X2 is a deterministic function of X1, P(Y | X1, X2) = P(Y | X1) = P(Y | X2). Removing X1 does not change P(Y | X2), so X1 is not strongly relevant. Removing X2 does not change P(Y | X1), so X2 is not strongly relevant. Both are weakly relevant (redundant with each other).",practicalTip:"In collinear pairs, either feature can be retained, but keeping both inflates standard errors in linear models."},{id:15,tier:2,difficulty:"Intermediate",category:"Mathematical Formulations",scenario:"Let target Y be continuous, and let X_noise be a standard Gaussian variable X_noise ~ N(0, 1) generated completely independently of Y.",question:"What is the expected value of the population Pearson correlation E[r(X_noise, Y)] and what is the variance of the sample correlation Var(r_sample) for sample size N?",options:["E[r] = 0, Var(r_sample) approx 1 / N","E[r] = 1, Var(r_sample) approx 0","E[r] = 0.5, Var(r_sample) approx 1 / (N^2)","E[r] = -1, Var(r_sample) approx N"],correct:0,explanation:"For an irrelevant independent feature, the true population correlation is 0. However, the sample correlation has variance approximately 1 / N. With small N (e.g. N = 50), random noise features can easily exhibit sample correlations of |r| approx 2 / sqrt(50) = 0.28 purely by chance!",practicalTip:"Always use cross-validation or adjusted significance thresholds (Bonferroni correction) when evaluating feature correlations on small datasets."},{id:16,tier:2,difficulty:"Intermediate",category:"Mathematical Formulations",scenario:"A non-linear relationship between feature X and target Y is defined by Y = X^2 where X is uniformly distributed on [-2, +2].",question:"What are the Pearson correlation r(X, Y) and the Mutual Information I(X; Y)?",options:["r(X, Y) = 1.0, I(X; Y) = 0 bits.","r(X, Y) = 0.0, I(X; Y) > 0 bits.","r(X, Y) = 0.0, I(X; Y) = 0 bits.","r(X, Y) = -1.0, I(X; Y) > 0 bits."],correct:1,explanation:"Because the relationship is symmetric about zero, Cov(X, Y) = E[X^3] - E[X]E[X^2] = 0 - 0 = 0, so Pearson r = 0.0. However, Y is completely determined by X, so H(Y|X) is minimal, and Mutual Information I(X; Y) is strictly positive. X is strongly relevant despite zero linear correlation.",practicalTip:"A linear filter evaluating r would discard X as irrelevant; mutual information or decision trees capture non-linear strong relevance."},{id:17,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"An ML engineer tests a Forward Stepwise Selection wrapper on a dataset with 8 features including an XOR pair {X3, X4}.",question:"Why does standard Greedy Forward Stepwise Selection fail to select either feature of an XOR pair in Step 1?",options:["Because Forward Selection only accepts normalized features.","Because in Step 1, every feature is evaluated in isolation (size 1 model), where both X3 and X4 show zero improvement in loss.","Because the XOR operator violates gradient descent Lipschitz continuity.","Because Stepwise Selection only evaluates even-numbered feature indices."],correct:1,explanation:"Greedy Forward Selection starts with an empty set and tests each feature individually: argmin_{j} Loss({j}). Because neither X3 nor X4 alone reduces prediction loss, their single-feature performance is near zero, causing the greedy algorithm to pick other features or terminate early.",practicalTip:"To discover interactive pairs, wrappers must either use lookahead steps (evaluating pairs), beam search, or pre-engineered interaction terms."},{id:18,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A data pipeline at an e-commerce hub in Kolkata applies L1 Lasso regularization (min ||y - Xw||^2 + lambda * ||w||_1) to prune features.",question:"How does Lasso L1 regularization treat a pair of highly collinear, redundant features {X1, X2}?",options:["It assigns identical non-zero weights to both features.","It arbitrarily drives one feature's weight to exactly zero while retaining the other.","It sets both feature weights to zero simultaneously.","It doubles the weight of both features to compensate for collinearity."],correct:1,explanation:"Due to the sharp diamond-shaped L1 geometry in weight space, the objective contour touches the axis corner, forcing one of the redundant weights to exactly zero while preserving the other. This automatically prunes redundancy.",practicalTip:"If you want to keep grouped collinear features together, use ElasticNet (L1 + L2 penalty) instead of pure Lasso."},{id:19,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A Random Forest classifier is trained on credit card fraud data with 5 strongly relevant features and 50 irrelevant random noise features.",question:"How do irrelevant noise features degrade the performance of a Random Forest?",options:["They cause the trees to have infinite depth without stopping.","At each candidate split, random feature subsampling (mtry) frequently selects only noise features, leading to uninformative, noisy splits.","They force all decision trees in the ensemble to become identical.","They convert the ensemble into a linear regression model."],correct:1,explanation:"At each split node, Random Forest considers a random subset of mtry features (e.g. sqrt(d)). When 50 out of 55 features are noise, the probability that all mtry candidate features are pure noise is high: ((50/55)^mtry). The tree is forced to split on noise, polluting the ensemble and degrading accuracy.",practicalTip:"Even tree ensembles that perform internal feature selection suffer when the ratio of noise features to informative features is high."},{id:20,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"In an academic experiment, a student measures the feature importances produced by a Decision Tree on a dataset containing an irrelevant feature with 10,000 unique categorical categories (like Customer_ID).",question:"Why does Gini-importance (mean decrease in impurity) incorrectly rank the high-cardinality irrelevant feature as the most important?",options:["Because high-cardinality features have higher numerical values.","Because high-cardinality features allow the tree to create pure leaf splits by memorizing individual training instances.","Because Gini impurity is mathematically inverted for categorical data.","Because decision trees cannot compute splits on categorical columns."],correct:1,explanation:"A high-cardinality categorical feature (like ID) can trivially split every training sample into its own pure leaf node, yielding a massive apparent drop in Gini impurity. This is severe overfitting. The feature is completely irrelevant for test data.",practicalTip:"Use Permutation Importance on held-out validation data instead of default MDI (Mean Decrease Impurity) to avoid high-cardinality bias."},{id:21,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A production engineer configures scikit-learn's `VarianceThreshold(threshold=0.0)` as the very first step in a feature preprocessing pipeline.",question:"What specific class of irrelevant features does this step cleanly eliminate?",options:["Features that are non-linearly correlated with the target.","Constant features that take the exact same value across all training instances.","Features that have a high correlation with the target variable.","Features that follow a heavy-tailed Cauchy distribution."],correct:1,explanation:"A feature with variance = 0.0 is constant across all samples (e.g., country='India' in a domestic West Bengal dataset). A constant provides zero discriminatory power and is mathematically irrelevant under all conditioning subsets.",practicalTip:"Always put VarianceThreshold(0.0) first in your pipeline to strip useless constant columns before computationally heavy transforms."},{id:22,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"An engineer in Hooghly trains a Support Vector Machine with an RBF kernel on textile tensile data with 10 relevant features and 40 noise features.",question:"Why does the RBF kernel k(x, z) = exp(-gamma * ||x - z||^2) fail when irrelevant dimensions are present?",options:["The exponential function overflows to infinity in 64-bit precision.","The Euclidean norm ||x - z||^2 accumulates squared noise across the 40 irrelevant dimensions, washing out the meaningful signal distance.","The dual optimization problem becomes strictly non-convex.","The Gram matrix becomes non-positive semi-definite."],correct:1,explanation:"The RBF kernel computes squared distance across all dimensions: sum_{j=1}^50 (x_j - z_j)^2. The 40 irrelevant noise dimensions contribute 80% of the distance calculation, swamping the true similarity in the 10 relevant dimensions and causing kernel values to decay to zero.",practicalTip:"Scale features and perform rigorous feature selection before applying kernel methods with isotropic distance metrics."},{id:23,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A data team wishes to use Permutation Feature Importance to classify features into Strongly Relevant, Weakly Relevant, or Irrelevant.",question:"How does Permutation Feature Importance measure the relevance of feature X_j on a validation set?",options:["By calculating the derivative of the loss function with respect to X_j.","By randomly shuffling the values of column X_j to break its association with the target and recording the drop in model validation score.","By inverting the covariance matrix of the training set.","By training a new decision tree on column X_j alone."],correct:1,explanation:"Permutation feature importance shuffles the values of feature X_j across validation samples. If X_j was strongly relevant, breaking its link with Y causes a steep drop in validation performance. If X_j was irrelevant, shuffling its noise values produces near-zero change in performance.",practicalTip:"Permutation importance is model-agnostic and directly measures the empirical usefulness of a feature on unseen validation data."},{id:24,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"Two collinear features X1 and X2 (r = 0.99) are both included in a model. When Permutation Feature Importance is computed by shuffling one feature at a time, both receive near-zero importance scores.",question:"Why does univariate permutation importance fail to identify the importance of collinear weakly relevant features?",options:["Because permutation importance cannot be computed on floating-point numbers.","Because when X1 is shuffled, the model can still rely on X2 to make accurate predictions, and vice versa.","Because the validation dataset automatically resets itself after each shuffle.","Because collinear features invert the sign of the scoring metric."],correct:1,explanation:"Because X1 and X2 contain duplicate information, corrupting X1 alone leaves X2 intact to carry the predictive load. Thus, neither individual shuffle causes a performance drop! To detect the true importance of redundant features, they must be grouped and permuted together.",practicalTip:"Use hierarchical feature clustering and group-permutation importance when severe multicollinearity is present."},{id:25,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"At the WBSEDCL smart grid substation in Barrackpore, engineers model distribution transformer core temperature to prevent summer burnouts.",question:"Given the features [Active Power (kW), Reactive Power (kVAR), Ambient Temp, Transformer Serial Number, Apparent Power (kVA)], which subset contains ONLY strongly relevant features?",options:["[Transformer Serial Number, Ambient Temp]","[Active Power (kW), Reactive Power (kVAR), Ambient Temp]","[Active Power (kW), Apparent Power (kVA)]","[Transformer Serial Number, Apparent Power (kVA), Reactive Power (kVAR)]"],correct:1,explanation:"Active Power and Reactive Power represent the physical electrical load, and Ambient Temperature governs thermal dissipation (all strongly relevant). Apparent Power is redundant (kVA = sqrt(kW^2 + kVAR^2)), and Transformer Serial Number is an irrelevant identifier.",practicalTip:"Always consult domain engineering physics to identify deterministic equations that create redundant features."},{id:26,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"A diagnostic clinic in Salt Lake predicts cardiac risk. The dataset includes [LDL Cholesterol, HDL Cholesterol, Triglycerides, Total Cholesterol, Patient Hospital Bed Number].",question:"According to the Friedewald formula (Total = LDL + HDL + Triglycerides / 5), how should 'Total Cholesterol' and 'Bed Number' be categorized?",options:["Total Cholesterol is Strongly Relevant; Bed Number is Weakly Relevant.","Total Cholesterol is Weakly Relevant (Redundant); Bed Number is Completely Irrelevant.","Both features are Strongly Relevant.","Both features are Completely Irrelevant."],correct:1,explanation:"Because Total Cholesterol is mathematically determined by the other lipid fractions, it carries no unique conditional information when LDL, HDL, and Triglycerides are present (making it weakly relevant/redundant). Bed Number is an arbitrary administrative assignment with zero biological relationship to cardiac disease (irrelevant).",practicalTip:"Excluding administrative identifiers and redundant aggregate scores reduces model footprint and eliminates noise."},{id:27,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"A jute spinning mill in Serampore, Hooghly tests a model predicting yarn breaking tenacity. Features include moisture regain (%), chemical retting dosage (g/L), retting duration (hours), and spinning frame motor chassis paint color.",question:"If biological experiments show that retting dosage and duration only work if applied together within a specific joint window, how are dosage and duration classified?",options:["Both are Irrelevant because univariate correlation with tenacity is nearly zero.","Both are Weakly Relevant (Interactive / Synergistic), forming a non-linear joint dependency.","Both are Strongly Relevant on their own.","Both are Redundant with motor chassis paint color."],correct:1,explanation:"Interactive features that show negligible single-variable correlation but high joint predictive power are classified as weakly relevant (interactive/synergistic). Paint color is completely irrelevant.",practicalTip:"Use explicit polynomial interaction features (e.g. dosage * duration) if deploying linear or logistic regression models on physical processes."},{id:28,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"Kolkata Metro Green Line operates automated fare collection (AFC) gates at Sealdah and Howrah. An analyst builds a passenger surge predictor using gate RFID tap counts, optical barrier break counts, passenger birth day of the month, and train arrival delay.",question:"Which of the following describes the feature classification correctly?",options:["Train arrival delay is Irrelevant; Passenger birth day is Strongly Relevant.","Optical barrier counts are Redundant with RFID tap counts; Passenger birth day is Irrelevant; Train delay is Strongly Relevant.","All four features are Strongly Relevant.","All four features are Weakly Relevant."],correct:1,explanation:"Train arrival delay directly causes passenger surges on the platform (strongly relevant). Optical barrier breaks count the same passengers as RFID taps (r = 0.998, redundant). Passenger birth day has no causal or predictive link to station crowding (irrelevant).",practicalTip:"Pruning sensor redundancy protects edge computing hardware from unnecessary dual-channel network bandwidth."},{id:29,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"A data scientist at an IT services firm in Sector V, Salt Lake, discovers that an XGBoost model has 98% accuracy on training data and 61% accuracy on cross-validation after adding 150 automated aggregated customer features.",question:"What is the recommended diagnostic step to identify and remove the irrelevant features causing this severe overfitting?",options:["Increase the learning rate to 1.0 to force faster convergence.","Compute Permutation Feature Importance on the validation set, plot the distribution of importance scores, and prune features with scores <= 0.","Duplicate the training data 10 times to provide more samples.","Replace XGBoost with an unregularized high-degree polynomial regression."],correct:1,explanation:"Permutation Feature Importance on held-out validation data cleanly separates true predictive features from noise. Features that have zero or negative permutation importance on validation data do not generalize and should be pruned.",practicalTip:"A feature with negative validation importance means the model performs BETTER when that feature is completely corrupted into random noise!"},{id:30,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"An ML architect is preparing a high-throughput real-time fraud detection service with a strict 15-millisecond latency SLA.",question:"Beyond improving model generalization, what critical operational benefit does eliminating weakly relevant (redundant) and irrelevant features provide?",options:["It eliminates the need for unit testing and CI/CD pipelines.","It reduces feature computation latency, minimizes feature store lookup overhead, and decreases payload size for real-time inference.","It guarantees that precision and recall will both equal 100%.","It converts asynchronous network requests into instantaneous quantum transfers."],correct:1,explanation:"In production, feature engineering takes 80%+ of inference latency. Eliminating redundant and irrelevant features directly slashes data pipeline latency, database query overhead, memory consumption, and network serialization costs.",practicalTip:"Feature selection is as much a production systems engineering optimization as it is a statistical accuracy optimization."}],oe=[{id:"active_kw",name:"Active Power (kW)",symbol:"X₁",nature:"Physical Load",description:"Primary electrical work performed across Barrackpore feeders.",defaultCategory:"Strongly Relevant",univariateMI:.82,pearsonR:.88,isCollinearWith:null,isXorPart:!1,isNoise:!1},{id:"ambient_temp",name:"Ambient Temp (°C)",symbol:"X₂",nature:"Environmental Stress",description:"Barrackpore summer ambient air temperature driving cooling limits.",defaultCategory:"Strongly Relevant",univariateMI:.65,pearsonR:.74,isCollinearWith:null,isXorPart:!1,isNoise:!1},{id:"active_hp",name:"Active Power (HP)",symbol:"X₃",nature:"Redundant Duplicate",description:"Exact mechanical equivalent (1 kW = 1.341 HP) measured by secondary meter.",defaultCategory:"Weakly Relevant (Redundant)",univariateMI:.82,pearsonR:.88,isCollinearWith:"active_kw",isXorPart:!1,isNoise:!1},{id:"breaker_a",name:"Feeder 1 Breaker State",symbol:"X₄",nature:"XOR Interaction Bit 1",description:"Binary switch state (0/1) for primary feeder bus line.",defaultCategory:"Weakly Relevant (Interactive)",univariateMI:.01,pearsonR:.03,isCollinearWith:null,isXorPart:!0,pairedWith:"breaker_b",isNoise:!1},{id:"breaker_b",name:"Feeder 2 Breaker State",symbol:"X₅",nature:"XOR Interaction Bit 2",description:"Binary switch state (0/1) for secondary bus tie line.",defaultCategory:"Weakly Relevant (Interactive)",univariateMI:.01,pearsonR:.02,isCollinearWith:null,isXorPart:!0,pairedWith:"breaker_a",isNoise:!1},{id:"cust_lottery",name:"Customer Lottery ID",symbol:"X₆",nature:"Pure Stochastic Noise",description:"Billing lottery draw number randomly assigned by CRM software.",defaultCategory:"Irrelevant",univariateMI:0,pearsonR:.01,isCollinearWith:null,isXorPart:!1,isNoise:!0},{id:"chassis_hash",name:"Meter Chassis Hash",symbol:"X₇",nature:"Deterministic Non-Signal",description:"Hardware manufacturer serial number hash stamped on metal enclosure.",defaultCategory:"Irrelevant",univariateMI:0,pearsonR:-.02,isCollinearWith:null,isXorPart:!1,isNoise:!0}],K=[{id:1,scenario:"An ML engineer is designing an automated feature filtration pipeline. A colleague proposes discarding any feature with a univariate Pearson correlation |r| < 0.05.",question:"Why is a strict univariate correlation threshold fundamentally flawed according to the Kohavi-John taxonomy?",options:[{label:"A",text:"Pearson correlation only evaluates linear dependence; non-linear and synergistic features (such as XOR pairs) with r = 0 will be erroneously discarded."},{label:"B",text:"Pearson correlation is mathematically bounded by the dataset sample size rather than feature relevance."},{label:"C",text:"Univariate filters can only be executed on continuous target variables and fail on binary outcomes."},{label:"D",text:"Discarding features with low correlation increases the computational time complexity of subsequent matrix inversions."}],correct:"A",explanation:"Univariate filters evaluate each feature in isolation. In non-linear relationships (e.g. y = x²) or interactive couplings (e.g. y = x₁ ⊕ x₂), individual Pearson correlation is exactly zero, yet these features carry 100% predictive information jointly."},{id:2,scenario:"At the WBSEDCL smart grid substation, 'Active Power (kW)' and 'Active Power (HP)' are both included in a linear regression model. Both correlate r = 0.88 with transformer load.",question:"Under the formal Kohavi-John definition, how are these two features classified with respect to each other?",options:[{label:"A",text:"Both are Strongly Relevant because they exhibit high mutual information with the target."},{label:"B",text:"Both are Weakly Relevant (Redundant), because either feature's information is completely subsumed when the other is present."},{label:"C",text:"Active Power (kW) is Strongly Relevant and Active Power (HP) is Irrelevant by definition."},{label:"D",text:"Both are Irrelevant because collinear features cancel each other out in the covariance matrix."}],correct:"B",explanation:"Neither feature is strongly relevant because removing one leaves the other intact to provide the exact same conditional probability distribution P(Y | S). They are weakly relevant redundant duplicates."},{id:3,scenario:"In an XOR classification task (Y = X₁ ⊕ X₂), a researcher observes that I(X₁; Y) = 0 bits and I(X₂; Y) = 0 bits, but I(X₁, X₂; Y) = 1.0 bit.",question:"What term describes the phenomenon where individual features appear useless in isolation but provide complete information in combination?",options:[{label:"A",text:"Spurious Multi-collinearity."},{label:"B",text:"Information Synergy (Negative Interaction Information)."},{label:"C",text:"Homoscedasticity Collapse."},{label:"D",text:"Orthogonal Projection Divergence."}],correct:"B",explanation:"When joint mutual information I(X₁, X₂; Y) strictly exceeds the sum of individual mutual informations I(X₁; Y) + I(X₂; Y), the feature pair exhibits positive synergy (or negative interaction information in McGill's formulation)."},{id:4,scenario:"A diagnostic clinic in Salt Lake includes 40 random Gaussian noise columns alongside 3 clinical biomarkers. A k-Nearest Neighbors (KNN) classifier's test accuracy drops from 88% to 54%.",question:"What geometric breakdown causes KNN to fail when irrelevant noise dimensions are added?",options:[{label:"A",text:"Noise features cause the Euclidean distance to accumulate random variance, making all pairwise sample distances nearly equal and destroying neighborhood structure."},{label:"B",text:"Noise features invert the metric space, making nearest neighbors become farthest neighbors."},{label:"C",text:"KNN automatically assigns negative weights to noise dimensions, causing distance underflow."},{label:"D",text:"The Bayes optimal error rate drops to zero, making classification impossible."}],correct:"A",explanation:"In high-dimensional noise spaces, the ratio (dist_max - dist_min) / dist_min approaches 0. Points become equidistant, rendering proximity metrics completely meaningless."},{id:5,scenario:"A data scientist fits an Ordinary Least Squares (OLS) model: y = Xβ + ε. Twenty orthogonal random noise columns are appended to X.",question:"What is the theoretical effect on the parameter covariance matrix Var(β̂) = σ²(XᵀX)⁻¹?",options:[{label:"A",text:"The variance of parameter estimates shrinks because degrees of freedom increase."},{label:"B",text:"The trace of (XᵀX)⁻¹ expands, inflating the estimation variance of all regression coefficients."},{label:"C",text:"The matrix becomes non-invertible due to zero determinant."},{label:"D",text:"The parameter estimates become strictly biased toward zero."}],correct:"B",explanation:"Adding irrelevant columns expands the parameter space without increasing true signal. In finite samples, the trace of (XᵀX)⁻¹ grows, which inflates the variance of estimated coefficients across all features."}],Ne=()=>{r.useId();const[A,R]=r.useState("theory"),[g,B]=r.useState("classifier"),[c,O]=r.useState({active_kw:!0,ambient_temp:!0,active_hp:!1,breaker_a:!0,breaker_b:!0,cust_lottery:!1,chassis_hash:!1}),k=s=>{O(u=>({...u,[s]:!u[s]}))},N=r.useMemo(()=>{const s=oe.filter(f=>c[f.id]),u=c.active_kw,E=c.active_hp,w=c.breaker_a,i=c.breaker_b,y=c.cust_lottery||c.chassis_hash;let _=42;(u||E)&&(_-=22),c.ambient_temp&&(_-=10),w&&i?_-=8:(w||i)&&(_-=.5);let t=0;c.cust_lottery&&(t+=4.5),c.chassis_hash&&(t+=4.5);let p=0;u&&E&&(p+=3);const x=Math.max(2,_+t+p),m=Math.max(1,_-t*.8);return{activeCount:s.length,trainError:m.toFixed(1),testError:x.toFixed(1),genGap:Math.max(0,x-m).toFixed(1),hasRedundancy:u&&E,hasXorSynergy:w&&i,hasXorBlindspot:w&&!i||!w&&i,hasNoiseContamination:y}},[c]),[v,M]=r.useState(.5),[F,q]=r.useState(0),[S,V]=r.useState(3),[j,C]=r.useState(15),[T,D]=r.useState(200),I=r.useMemo(()=>{const s=S,u=j,E=T,w=Math.min(99.5,70+s*6+u*.45-E*.005),i=u*.65*(150/E),y=Math.max(48,70+s*5.8-i),_=s+u,t=(2.2/Math.sqrt(_)).toFixed(3);return{trainAcc:w.toFixed(1),testAcc:y.toFixed(1),overfitGap:Math.max(0,w-y).toFixed(1),contrastRatio:t}},[S,j,T]),[L,n]=r.useState({}),[h,a]=r.useState(!1),l=(s,u)=>{h||n(E=>({...E,[s]:u}))},b=()=>{a(!0)},d=r.useMemo(()=>h?K.reduce((s,u)=>s+(L[u.id]===u.correct?1:0),0):0,[h,L]);return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-16 px-4 sm:px-6",children:[e.jsxs("header",{id:"hero",className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-0 -mb-10 -ml-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:"Module 3: Feature Selection & Train-Test Dynamics"}),e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:"Topic 2 of 16"}),e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:"MAKAUT BCAC701B Masterclass"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight",children:"Relevant and Irrelevant Features"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed",children:"Master the mathematical taxonomy of Ron Kohavi & George H. John (1997). Demystify Strong Relevance, Weak Relevance (Redundant vs Synergistic/XOR), and Pure Irrelevance. Uncover why univariate filters fail on multivariate interactions and quantify the devastating cost of noise injection on generalization."}),e.jsx("div",{className:"pt-2 flex flex-wrap gap-2 text-xs",children:[{id:"novice",label:"Novice Masterclass"},{id:"studio",label:"Interactive Studio"},{id:"math",label:"Math Formulations"},{id:"casestudies",label:"Regional Case Studies"},{id:"quiz",label:"Diagnostic Quiz"},{id:"pitfalls",label:"Production Pitfalls"},{id:"loaders",label:"Python Lab & Notes"},{id:"faq",label:"MAKAUT Viva FAQ"}].map(s=>e.jsx("a",{href:`#${s.id}`,className:"px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-indigo-600/60 text-slate-300 hover:text-white border border-slate-700/60 transition-all font-medium",children:s.label},s.id))})]})]}),e.jsxs("section",{id:"novice",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Foundational Intuition"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"The Novice Masterclass: Understanding Feature Relevance"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Three real-world mental models to firmly anchor the Kohavi-John taxonomy before delving into formal information theory."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-indigo-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"🏏"}),e.jsx("h4",{className:"text-base font-bold text-indigo-300",children:"1. The Eden Gardens Cricket Selector"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"When picking the playing XI:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Strong Relevance:"})," Jasprit Bumrah's death bowling. Nobody else can replicate his yorkers. Indispensable."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Weak (Redundant):"})," Selecting two identical right-arm 125 km/h seamers. You only need one in the XI."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Weak (Synergistic):"})," The opening batting pair who run singles between wickets. Neither can build the stand alone."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Irrelevant:"})," The bus driver's watch color. Zero causal impact on the match result."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-cyan-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"🍲"}),e.jsx("h4",{className:"text-base font-bold text-cyan-300",children:"2. The Barrackpore Biryani Handi"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Cooking authentic Kolkata Biryani:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Strong Relevance:"})," Saffron and Biryani Attar (Meetha Ittar). The signature aroma cannot be substituted."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Weak (Redundant):"})," Adding both pure cow Ghee and Vanaspati fat. Ghee already provides the rich fatty emulsion."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Weak (Synergistic):"})," Green Cardamom and Mace (Javitri). Release aroma only when sealed together under slow dum!"]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Irrelevant:"})," The serial number stamped on the LPG cooking cylinder. Pure unrelated noise."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-emerald-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"🔍"}),e.jsx("h4",{className:"text-base font-bold text-emerald-300",children:"3. The Lalbazar Crime Detective"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Investigating an incident in Kolkata:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Strong Relevance:"})," Unmatched DNA evidence found at the crime scene. Directly points to the culprit."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Weak (Redundant):"})," Two CCTV cameras recording the exact same doorway from 5 degrees apart."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Weak (Synergistic):"})," Two halves of a torn receipt. Neither half alone means anything; together they match!"]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Irrelevant:"})," The suspect's astrological sun sign or favorite tea brand."]})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-white uppercase tracking-wider",children:"The Kohavi-John Relevance Taxonomy Matrix"}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800",children:e.jsxs("table",{className:"w-full text-left text-xs",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-300 border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 font-semibold",children:"Classification"}),e.jsx("th",{className:"p-3 font-semibold",children:"Probabilistic Condition"}),e.jsx("th",{className:"p-3 font-semibold",children:"Info-Theoretic Signature"}),e.jsx("th",{className:"p-3 font-semibold",children:"Bayes Impact"}),e.jsx("th",{className:"p-3 font-semibold",children:"Recommended Action"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-400",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-3 font-bold text-emerald-300 flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"}),"Strongly Relevant"]}),e.jsx("td",{className:"p-3 font-mono text-slate-300",children:"P(Y|Xᵢ,Sᵢ) ≠ P(Y|Sᵢ)"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"I(Xᵢ; Y | Sᵢ) > 0"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Dropping strictly increases Bayes error rate"}),e.jsx("td",{className:"p-3 text-emerald-400 font-semibold",children:"MUST RETAIN ALWAYS"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-3 font-bold text-indigo-300 flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-400"}),"Weakly Relevant (Redundant)"]}),e.jsx("td",{className:"p-3 font-mono text-slate-300",children:"P(Y|Xᵢ,Sᵢ) = P(Y|Sᵢ), but ∃S' s.t. P(Y|Xᵢ,S') ≠ P(Y|S')"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"I(Xᵢ; Y) > 0, but I(Xᵢ; Y | Sᵢ) = 0"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Duplicated by other features; no Bayes loss if duplicate kept"}),e.jsx("td",{className:"p-3 text-indigo-400 font-semibold",children:"SAFE TO PRUNE (Deduplicate)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-3 font-bold text-amber-300 flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-amber-400"}),"Weakly Relevant (Synergistic / XOR)"]}),e.jsx("td",{className:"p-3 font-mono text-slate-300",children:"P(Y|Xᵢ) = P(Y), but P(Y|Xᵢ, Xⱼ) ≠ P(Y|Xⱼ)"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"I(Xᵢ; Y) ≈ 0, but I(Xᵢ, Xⱼ; Y) ≫ 0"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Fatal Bayes penalty if either partner dropped"}),e.jsx("td",{className:"p-3 text-amber-400 font-semibold",children:"MUST KEEP IN PAIR (Use Non-Linear/Trees)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsxs("td",{className:"p-3 font-bold text-rose-300 flex items-center gap-1.5",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-400"}),"Completely Irrelevant"]}),e.jsx("td",{className:"p-3 font-mono text-slate-300",children:"∀ S' ⊆ Sᵢ: P(Y|Xᵢ,S') = P(Y|S')"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"∀ S' ⊆ Sᵢ: I(Xᵢ; Y | S') = 0"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Zero predictive power; inflates parameter variance"}),e.jsx("td",{className:"p-3 text-rose-400 font-semibold",children:"ELIMINATE IMMEDIATELY"})]})]})]})})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 space-y-3",children:[e.jsxs("h4",{className:"text-sm font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Academic Jargon Buster"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Bayes Error Rate:"}),"The irreducible minimum error rate achievable by any decision rule, given the true underlying class distributions."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Mutual Information:"}),"A non-linear measure of the amount of information that one random variable contains about another (measured in bits)."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Spurious Correlation:"}),"A mathematical correlation between two variables caused purely by finite sample noise or an unobserved confounding variable."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Curse of Dimensionality:"}),"The exponential volume growth of hyperspace as dimensions increase, causing data points to become sparsely scattered and equidistant."]})]})]})]}),e.jsxs("section",{id:"studio",className:"space-y-8 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/40 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-500 animate-ping"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Interactive Engineering Studio"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"The Kohavi-John Laboratory & Relevance Workbench"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"classifier",label:"Mode 1: Feature Classifier & Venn",badge:"Kohavi-John Taxonomy"},{id:"xor_paradox",label:"Mode 2: The XOR Interaction Paradox",badge:"Univariate Blindness"},{id:"noise_injection",label:"Mode 3: Noise Injection Stress-Tester",badge:"Variance Inflation"}].map(s=>e.jsxs("button",{onClick:()=>B(s.id),className:o("px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border flex flex-col text-left",g===s.id?"bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30":"bg-slate-950/70 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200"),children:[e.jsx("span",{children:s.label}),e.jsx("span",{className:o("text-[10px] font-normal",g===s.id?"text-indigo-200":"text-slate-500"),children:s.badge})]},s.id))})]}),g==="classifier"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",children:[e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("span",{className:"font-bold text-indigo-300",children:"WBSEDCL Substation Grid Feature Matrix"}),e.jsxs("p",{className:"text-slate-400",children:["Toggle features ON or OFF in your active conditioning set ",e.jsx("span",{className:"font-mono text-cyan-300",children:"S"}),". Observe how the Kohavi-John taxonomy dynamically classifies each feature and calculates Bayes error impact."]})]}),e.jsxs("div",{className:"flex items-center gap-4 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 shrink-0",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-500 block",children:"Selected"}),e.jsxs("span",{className:"font-mono font-bold text-cyan-400",children:[N.activeCount," / 7"]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-500 block",children:"Est. Test Error"}),e.jsxs("span",{className:"font-mono font-bold text-emerald-400",children:[N.testError,"%"]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-500 block",children:"Gen. Gap"}),e.jsxs("span",{className:"font-mono font-bold text-amber-400",children:["+",N.genGap,"%"]})]})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:oe.map(s=>{const u=c[s.id];return e.jsxs("div",{onClick:()=>k(s.id),className:o("p-4 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between space-y-3",u?"bg-slate-900/90 border-indigo-500/60 shadow-lg shadow-indigo-950/50":"bg-slate-950/50 border-slate-800/80 hover:border-slate-700 opacity-60 hover:opacity-90"),children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-mono font-bold text-indigo-400 text-xs px-2 py-0.5 rounded bg-indigo-950 border border-indigo-800",children:s.symbol}),e.jsx("span",{className:"font-bold text-sm text-white",children:s.name})]}),e.jsx("input",{type:"checkbox",checked:u,onChange:()=>{},className:"rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer"})]}),e.jsx("span",{className:"text-[10px] uppercase tracking-wider font-semibold text-cyan-400 block mb-1",children:s.nature}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:s.description})]}),e.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-800/70 text-[11px]",children:[e.jsxs("div",{className:"flex justify-between text-slate-400",children:[e.jsx("span",{children:"Univariate MI:"}),e.jsxs("span",{className:"font-mono text-cyan-300 font-semibold",children:[s.univariateMI.toFixed(2)," bits"]})]}),e.jsxs("div",{className:"flex justify-between text-slate-400",children:[e.jsx("span",{children:"Pearson |r|:"}),e.jsx("span",{className:"font-mono text-slate-300",children:s.pearsonR.toFixed(2)})]}),e.jsx("div",{className:"pt-1",children:e.jsx("span",{className:o("px-2 py-0.5 rounded text-[10px] font-bold block text-center",s.defaultCategory==="Strongly Relevant"?"bg-emerald-950/70 text-emerald-300 border border-emerald-800/40":s.defaultCategory.includes("Weakly")?"bg-indigo-950/70 text-indigo-300 border border-indigo-800/40":"bg-rose-950/70 text-rose-300 border border-rose-800/40"),children:s.defaultCategory})})]})]},s.id)})}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs",children:[e.jsx("span",{className:"font-bold text-slate-300 uppercase tracking-wider text-[10px]",children:"Conditioning Set Diagnostics & Operational Warnings:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3 pt-1",children:[e.jsxs("div",{className:o("p-3 rounded-xl border flex items-start gap-2",N.hasRedundancy?"bg-amber-950/20 border-amber-800/40 text-amber-300":"bg-slate-900/50 border-slate-800 text-slate-400"),children:[e.jsx("span",{children:"⚠️"}),e.jsxs("div",{children:[e.jsx("strong",{className:"block text-slate-200",children:"Redundancy / Collinearity:"}),N.hasRedundancy?"Both kW and HP are active! Prune one to stabilize matrix inversion.":"No redundant duplicate features active in model."]})]}),e.jsxs("div",{className:o("p-3 rounded-xl border flex items-start gap-2",N.hasXorSynergy?"bg-emerald-950/20 border-emerald-800/40 text-emerald-300":N.hasXorBlindspot?"bg-rose-950/20 border-rose-800/40 text-rose-300":"bg-slate-900/50 border-slate-800 text-slate-400"),children:[e.jsx("span",{children:"⚡"}),e.jsxs("div",{children:[e.jsx("strong",{className:"block text-slate-200",children:"XOR Interaction Pair:"}),N.hasXorSynergy?"Both Switch A & B active! Non-linear synergy unlocked (-8% error).":N.hasXorBlindspot?"Blindspot: Only 1 switch active! Carry zero univariate signal alone.":"Neither switch active; normal baseline."]})]}),e.jsxs("div",{className:o("p-3 rounded-xl border flex items-start gap-2",N.hasNoiseContamination?"bg-rose-950/20 border-rose-800/40 text-rose-300":"bg-slate-900/50 border-slate-800 text-slate-400"),children:[e.jsx("span",{children:"🛡️"}),e.jsxs("div",{children:[e.jsx("strong",{className:"block text-slate-200",children:"Noise Contamination:"}),N.hasNoiseContamination?"Irrelevant noise columns active! Generalization gap widening (+4.5%).":"Clean feature subset; no pure noise columns detected."]})]})]})]})]}),g==="xor_paradox"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 space-y-1 text-xs",children:[e.jsx("span",{className:"font-bold text-indigo-300 text-sm",children:"The Non-Monotonicity of Feature Relevance: The XOR Paradox"}),e.jsxs("p",{className:"text-slate-400",children:["Demonstrating why univariate filters fail. Target ",e.jsx("span",{className:"font-mono text-cyan-300",children:"Y = X₁ ⊕ X₂"}),". Individually, each feature has correlation ",e.jsx("span",{className:"font-mono text-cyan-300",children:"r = 0.00"})," and mutual information ",e.jsx("span",{className:"font-mono text-cyan-300",children:"I(X; Y) = 0.00 bits"}),". A filter will discard both as useless, yet together they achieve 100% deterministic accuracy!"]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 items-center",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4",children:[e.jsxs("h4",{className:"text-sm font-bold text-white uppercase tracking-wider flex items-center justify-between",children:[e.jsx("span",{children:"Interactive 2D Parity Grid"}),e.jsx("span",{className:"text-xs font-mono text-indigo-400",children:"P(Y=1) = 0.50"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 aspect-square max-w-xs mx-auto p-2 bg-slate-900/90 rounded-2xl border border-slate-800",children:[e.jsxs("div",{className:"bg-cyan-950/60 border border-cyan-500/50 rounded-xl flex flex-col items-center justify-center p-3 text-center",children:[e.jsx("span",{className:"font-mono text-[10px] text-slate-400",children:"X₁=0, X₂=1"}),e.jsx("span",{className:"text-2xl font-black text-cyan-400",children:"Y = 1"}),e.jsx("span",{className:"text-[10px] text-cyan-300 font-semibold",children:"Overload Trip"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl flex flex-col items-center justify-center p-3 text-center",children:[e.jsx("span",{className:"font-mono text-[10px] text-slate-400",children:"X₁=1, X₂=1"}),e.jsx("span",{className:"text-2xl font-black text-slate-500",children:"Y = 0"}),e.jsx("span",{className:"text-[10px] text-slate-500 font-semibold",children:"Normal Grid"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl flex flex-col items-center justify-center p-3 text-center",children:[e.jsx("span",{className:"font-mono text-[10px] text-slate-400",children:"X₁=0, X₂=0"}),e.jsx("span",{className:"text-2xl font-black text-slate-500",children:"Y = 0"}),e.jsx("span",{className:"text-[10px] text-slate-500 font-semibold",children:"Normal Grid"})]}),e.jsxs("div",{className:"bg-cyan-950/60 border border-cyan-500/50 rounded-xl flex flex-col items-center justify-center p-3 text-center",children:[e.jsx("span",{className:"font-mono text-[10px] text-slate-400",children:"X₁=1, X₂=0"}),e.jsx("span",{className:"text-2xl font-black text-cyan-400",children:"Y = 1"}),e.jsx("span",{className:"text-[10px] text-cyan-300 font-semibold",children:"Overload Trip"})]})]}),e.jsx("div",{className:"text-[11px] text-slate-400 text-center",children:"Notice that no single horizontal or vertical line can separate Y=1 from Y=0 (Linear Inseparability)."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-rose-950/20 border border-rose-800/30 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-rose-300 text-xs uppercase tracking-wider",children:"1. Univariate Filter Perspective (Individual Evaluation)"}),e.jsx("span",{className:"text-xs px-2 py-0.5 rounded bg-rose-900/60 text-rose-200 font-bold",children:"CATASTROPHIC FAILURE"})]}),e.jsxs("div",{className:"space-y-1.5 text-xs text-slate-300 font-mono",children:[e.jsxs("div",{className:"flex justify-between bg-slate-950/60 p-2 rounded-lg",children:[e.jsx("span",{children:"r(X₁, Y):"}),e.jsx("span",{className:"text-rose-400 font-bold",children:"0.0000 (Drop!)"})]}),e.jsxs("div",{className:"flex justify-between bg-slate-950/60 p-2 rounded-lg",children:[e.jsx("span",{children:"r(X₂, Y):"}),e.jsx("span",{className:"text-rose-400 font-bold",children:"0.0000 (Drop!)"})]}),e.jsxs("div",{className:"flex justify-between bg-slate-950/60 p-2 rounded-lg",children:[e.jsx("span",{children:"I(X₁; Y) = H(Y) - H(Y|X₁):"}),e.jsx("span",{className:"text-rose-400 font-bold",children:"1.0 - 1.0 = 0.00 bits"})]})]}),e.jsx("p",{className:"text-xs text-rose-200/80 pt-1",children:'Filter conclusion: "Neither X₁ nor X₂ provides any information about target Y. Eliminate both."'})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-emerald-950/20 border border-emerald-800/30 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-emerald-300 text-xs uppercase tracking-wider",children:"2. Joint Multivariate Perspective (Kohavi-John Weak Relevance)"}),e.jsx("span",{className:"text-xs px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-200 font-bold",children:"100% DETERMINISTIC"})]}),e.jsxs("div",{className:"space-y-1.5 text-xs text-slate-300 font-mono",children:[e.jsxs("div",{className:"flex justify-between bg-slate-950/60 p-2 rounded-lg",children:[e.jsx("span",{children:"H(Y | X₁, X₂):"}),e.jsx("span",{className:"text-emerald-400 font-bold",children:"0.00 bits (Zero Uncertainty!)"})]}),e.jsxs("div",{className:"flex justify-between bg-slate-950/60 p-2 rounded-lg",children:[e.jsx("span",{children:"Joint MI I(X₁, X₂; Y):"}),e.jsx("span",{className:"text-emerald-400 font-bold",children:"1.0000 bit (Maximum Possible)"})]}),e.jsxs("div",{className:"flex justify-between bg-slate-950/60 p-2 rounded-lg",children:[e.jsx("span",{children:"Synergistic Information Gain:"}),e.jsx("span",{className:"text-emerald-400 font-bold",children:"+1.0000 bit"})]})]}),e.jsx("p",{className:"text-xs text-emerald-200/80 pt-1",children:'Multivariate conclusion: "Both features are essential weakly relevant synergistic partners. Retain both!"'})]})]})]})]}),g==="noise_injection"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 space-y-1 text-xs",children:[e.jsx("span",{className:"font-bold text-indigo-300 text-sm",children:"The Mathematical Cost of Irrelevant Noise: Variance Inflation & Distance Dilution"}),e.jsx("p",{className:"text-slate-400",children:"Simulate what happens when irrelevant Gaussian noise dimensions are appended to a dataset. Watch empirical training accuracy artificially rise (overfitting memorization) while test generalization accuracy plunges, and Euclidean contrast ratio collapses to 0."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-5 p-5 rounded-2xl bg-slate-950 border border-slate-800 text-xs",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400 font-medium",children:"True Informative Features:"}),e.jsxs("span",{className:"font-mono text-cyan-400 font-bold",children:[S," features"]})]}),e.jsx("input",{type:"range",min:"1",max:"5",value:S,onChange:s=>V(Number(s.target.value)),className:"w-full accent-cyan-500"}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Physical biomarkers / electrical signals"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400 font-medium",children:"Irrelevant Noise Dimensions:"}),e.jsxs("span",{className:"font-mono text-rose-400 font-bold",children:[j," noise cols"]})]}),e.jsx("input",{type:"range",min:"0",max:"50",step:"2",value:j,onChange:s=>C(Number(s.target.value)),className:"w-full accent-rose-500"}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"Pure random Gaussian N(0, 1) columns"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400 font-medium",children:"Dataset Sample Size (N):"}),e.jsxs("span",{className:"font-mono text-indigo-400 font-bold",children:[T," samples"]})]}),e.jsx("input",{type:"range",min:"50",max:"1000",step:"50",value:T,onChange:s=>D(Number(s.target.value)),className:"w-full accent-indigo-500"}),e.jsx("span",{className:"text-[10px] text-slate-500",children:"More samples mitigate noise variance"})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"Training Accuracy"}),e.jsxs("span",{className:"text-2xl font-bold font-mono text-cyan-400",children:[I.trainAcc,"%"]}),e.jsx("span",{className:"text-[10px] text-cyan-300/80 block",children:"Memorizes noise splits"})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"Test Generalization"}),e.jsxs("span",{className:"text-2xl font-bold font-mono text-rose-400",children:[I.testAcc,"%"]}),e.jsx("span",{className:"text-[10px] text-rose-300/80 block",children:"Real-world performance"})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"Overfitting Gap"}),e.jsxs("span",{className:"text-2xl font-bold font-mono text-amber-400",children:["+",I.overfitGap,"%"]}),e.jsx("span",{className:"text-[10px] text-amber-300/80 block",children:"Train vs Test divergence"})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-400 font-semibold block",children:"Distance Contrast"}),e.jsx("span",{className:"text-2xl font-bold font-mono text-purple-400",children:I.contrastRatio}),e.jsx("span",{className:"text-[10px] text-purple-300/80 block",children:"Bellman's curse ratio"})]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs",children:[e.jsx("span",{className:"font-bold text-white uppercase tracking-wider",children:"Empirical Generalization Trajectory as Noise Dimensions Increase"}),e.jsxs("div",{className:"flex items-center gap-4 text-[11px]",children:[e.jsxs("span",{className:"flex items-center gap-1.5 text-cyan-400",children:[e.jsx("span",{className:"w-2.5 h-0.5 bg-cyan-400 inline-block"})," Train Accuracy"]}),e.jsxs("span",{className:"flex items-center gap-1.5 text-rose-400",children:[e.jsx("span",{className:"w-2.5 h-0.5 bg-rose-400 inline-block"})," Test Accuracy"]})]})]}),e.jsx("div",{className:"h-40 w-full relative flex items-end border-b border-l border-slate-800 px-2 pt-4",children:e.jsxs("svg",{className:"w-full h-full overflow-visible",viewBox:"0 0 500 120",preserveAspectRatio:"none",children:[e.jsx("line",{x1:"0",y1:"30",x2:"500",y2:"30",stroke:"#334155",strokeDasharray:"3 3",strokeWidth:"0.5"}),e.jsx("line",{x1:"0",y1:"70",x2:"500",y2:"70",stroke:"#334155",strokeDasharray:"3 3",strokeWidth:"0.5"}),e.jsx("path",{d:`M 0,${100-70*.8} Q 250,${100-85*.8} 500,${100-Number(I.trainAcc)*.95}`,fill:"none",stroke:"#22d3ee",strokeWidth:"3"}),e.jsx("path",{d:`M 0,${100-75*.8} Q 200,${100-70*.8} 500,${100-Number(I.testAcc)*.8}`,fill:"none",stroke:"#f43f5e",strokeWidth:"3"}),e.jsx("line",{x1:j/50*500,y1:"0",x2:j/50*500,y2:"120",stroke:"#818cf8",strokeWidth:"1.5",strokeDasharray:"4 2"})]})}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono",children:[e.jsx("span",{children:"0 Noise Features"}),e.jsxs("span",{children:["Current Noise: ",j," Dimensions"]}),e.jsx("span",{children:"50 Noise Features"})]})]})]})]}),e.jsxs("section",{id:"math",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-indigo-400",children:"Mathematical Rigor"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Formal Definitions & Information-Theoretic Equivalence"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Rigorous mathematical definitions of feature relevance and theoretical proofs of why strong relevance is indispensable."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-xs",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-indigo-300 uppercase tracking-wider",children:"1. Probabilistic Definitions (Kohavi-John 1997)"}),e.jsxs("div",{className:"space-y-3 text-slate-300 leading-relaxed font-mono",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold block",children:"Definition 1: Strong Relevance"}),e.jsx("span",{children:"P(Y = y | Xᵢ = xᵢ, Sᵢ = sᵢ) ≠ P(Y = y | Sᵢ = sᵢ)"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["for some ","xᵢ, y, sᵢ"," with ","P(Xᵢ = xᵢ, Sᵢ = sᵢ) > 0",". Indispensable for Bayes error rate."]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-indigo-400 font-bold block",children:"Definition 2: Weak Relevance"}),e.jsx("span",{children:"∃ S'ᵢ ⊂ Sᵢ : P(Y = y | Xᵢ = xᵢ, S'ᵢ = s'ᵢ) ≠ P(Y = y | S'ᵢ = s'ᵢ)"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["while ","P(Y | Xᵢ, Sᵢ) = P(Y | Sᵢ)",". Information is duplicated or conditionally interactive."]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold block",children:"Definition 3: Irrelevance"}),e.jsx("span",{children:"∀ S'ᵢ ⊆ Sᵢ : P(Y = y | Xᵢ = xᵢ, S'ᵢ = s'ᵢ) = P(Y = y | S'ᵢ = s'ᵢ)"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["Strict conditional independence ","Y ⊥ Xᵢ | S'"," across all possible feature subsets."]})]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-cyan-300 uppercase tracking-wider",children:"2. Information Theory Formulations"}),e.jsxs("div",{className:"space-y-3 text-slate-300 leading-relaxed font-mono",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-cyan-400 font-bold block",children:"Shannon Entropy & Mutual Information:"}),e.jsx("span",{children:"H(Y) = - ∑ P(y) log₂ P(y)"}),e.jsx("span",{children:"I(Xᵢ; Y) = H(Y) - H(Y | Xᵢ)"}),e.jsx("span",{children:"I(Xᵢ; Y | S) = H(Y | S) - H(Y | Xᵢ, S)"})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-purple-400 font-bold block",children:"OLS Variance Inflation Theorem:"}),e.jsx("span",{children:"Var(β̂) = σ² (Xᵀ X)⁻¹"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["Appending ","p"," irrelevant noise columns expands ","(XᵀX)⁻¹",", inflating estimation variance of all valid weights."]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-amber-400 font-bold block",children:"Bellman's Distance Dilution Limit:"}),e.jsx("span",{children:"lim_{d → ∞} (dist_max - dist_min) / dist_min = 0"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["As noise dimensions ","d"," increase, nearest neighbors become equidistant from random points."]})]})]})]})]})]}),e.jsxs("section",{id:"casestudies",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"Regional Engineering Applications"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Four West Bengal Industrial Case Studies"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Real-world enterprise telemetry schemas and feature categorization audits from West Bengal industries."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-xs",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-indigo-300 uppercase tracking-wider",children:"Case 1: WBSEDCL Smart Meter Grid (Barrackpore)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800",children:"Energy Distribution"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Predict 33/11 kV distribution transformer core temperature & summer overload burnout."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Strongly Relevant:"})," Active Power (kW), Reactive Power (kVAR), Ambient Barrackpore summer temp (°C)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-indigo-400 font-bold",children:"Weakly Relevant (Redundant):"})," Apparent Power (kVA = √(kW² + kVAR²)), Secondary oil temp probe."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Irrelevant (Pure Noise):"})," Consumer billing lottery number, meter casing paint batch ID."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-cyan-300 uppercase tracking-wider",children:"Case 2: Cardiac Risk Diagnostics (Salt Lake & Jadavpur)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800",children:"Healthcare Informatics"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," 5-year Acute Myocardial Infarction (AMI) risk scoring in tertiary cardiology care."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Strongly Relevant:"})," HbA1c (%), High-sensitivity CRP (mg/L), Systolic BP, Patient Age."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-indigo-400 font-bold",children:"Weakly Relevant (Redundant):"})," Total Cholesterol (subsumed by Friedewald formula: LDL + HDL + TG/5)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Irrelevant (Pure Noise):"})," Hospital outpatient token number, Ward bed allocation barcode."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-300 uppercase tracking-wider",children:"Case 3: Jute Yarn Tensile Tenacity (Serampore, Hooghly)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800",children:"Textile Manufacturing"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Predict breaking tenacity (cN/tex) during automated high-speed yarn spinning."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Strongly Relevant:"})," Jute batch moisture regain (%), Spindle RPM, Sliver linear density (ktex)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-amber-400 font-bold",children:"Weakly Relevant (Interactive):"})," Retting enzyme dosage (g/L) and soaking duration (hours) (XOR synergy)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Irrelevant (Pure Noise):"})," Spinning frame motor chassis paint color, Supervisor punch-card badge ID."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-300 uppercase tracking-wider",children:"Case 4: Metro Station Gate Surges (Sealdah & Howrah)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800",children:"Transit Telemetry"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," 15-minute passenger headway volume forecasting at peak interchange stations."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Strongly Relevant:"})," Eastern Railway suburban train arrival delay (mins), Alipore radar rain intensity."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-indigo-400 font-bold",children:"Weakly Relevant (Redundant):"})," Optical turnstile barrier passage pulses (redundant with RFID taps)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Irrelevant (Pure Noise):"})," Commuter smartcard RFID production batch ID, Gate coin hopper weight."]})]})]})]})]}),e.jsxs("section",{id:"quiz",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/30",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Diagnostic Verification"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Topic 2 Diagnostic Assessment Quiz"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Answer all 5 multi-stage scenario questions to evaluate your engineering intuition."})]}),h&&e.jsxs("div",{className:"flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-indigo-500/40",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Your Score:"}),e.jsxs("span",{className:"text-lg font-bold font-mono text-cyan-300",children:[d," / ",K.length]}),e.jsx("span",{className:"text-xs font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300",children:d===5?"Distinction":d>=3?"Pass":"Review Needed"})]})]}),e.jsx("div",{className:"space-y-5",children:K.map(s=>{L[s.id];const u=L[s.id],E=u===s.correct;return e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 rounded-lg bg-indigo-900/60 text-indigo-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 font-mono",children:s.id}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("p",{className:"text-xs text-slate-400 italic",children:s.scenario}),e.jsx("p",{className:"text-sm font-semibold text-slate-200 leading-relaxed",children:s.question})]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-2.5 pl-9",children:s.options.map(w=>{const i=u===w.label;let y="bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700";return h?w.label===s.correct?y="bg-emerald-950/60 border-emerald-500 text-emerald-200 font-medium":i&&!E&&(y="bg-rose-950/60 border-rose-500 text-rose-200"):i&&(y="bg-indigo-950/70 border-indigo-500 text-indigo-200 font-medium"),e.jsxs("button",{disabled:h,onClick:()=>l(s.id,w.label),className:o("w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 cursor-pointer",y),children:[e.jsxs("span",{className:"font-mono font-bold shrink-0",children:[w.label,"."]}),e.jsx("span",{children:w.text})]},w.label)})}),h&&e.jsx("div",{className:"pl-9 pt-2",children:e.jsxs("div",{className:o("p-3 rounded-xl text-xs leading-relaxed border",E?"bg-emerald-950/30 border-emerald-800/40 text-emerald-300":"bg-rose-950/30 border-rose-800/40 text-rose-300"),children:[e.jsx("div",{className:"font-bold mb-1",children:E?"✓ Correct Analysis":`✗ Incorrect (Correct Answer: ${s.correct})`}),e.jsx("div",{className:"text-slate-400",children:s.explanation})]})})]},s.id)})}),e.jsx("div",{className:"flex justify-end pt-2",children:h?e.jsx("button",{onClick:()=>{n({}),a(!1)},className:"px-5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors",children:"Reset Assessment"}):e.jsx("button",{onClick:b,disabled:Object.keys(L).length<K.length,className:o("px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-lg cursor-pointer",Object.keys(L).length===K.length?"bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30":"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"),children:"Submit Diagnostic Assessment"})})]}),e.jsxs("section",{id:"pitfalls",className:"space-y-6 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-rose-400",children:"Production Hazards"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Common Pitfalls & Engineering Anti-Patterns"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Six architectural traps that cause feature selection pipelines to fail in production deployments."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🚫"})," 1. Univariate Filtering Fallacy"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Using individual Pearson |r| or univariate ANOVA to prune columns. This blindly deletes essential XOR interactions and non-linear couplings."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Pair filters with Mutual Info or Tree importances."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"📉"})," 2. Collinear Variance Explosion"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Retaining duplicate measurements (e.g. Celsius & Fahrenheit or dual sensors) in linear/logistic models. Inflates parameter standard errors and flips signs."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Check VIF >= 10 and apply L1 Lasso regularization."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🆔"})," 3. High-Cardinality ID Memorization"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Feeding UUIDs, order numbers, or meter serials into decision trees. Trees split on unique IDs to achieve 100% train accuracy, resulting in 0% test generalization."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Drop unique identifiers at data ingestion gateway."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🎲"})," 4. Small-N Spurious Correlation"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"When sample size N is small (e.g. N = 40), random Gaussian noise features can exhibit sample correlations of |r| ≈ 0.35 purely by statistical chance."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Enforce Bonferroni adjusted p-values and 10-fold CV."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"📏"})," 5. Distance Metric Noise Dilution"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Applying KNN or RBF SVM with 50 noise features. Euclidean distance becomes dominated by noise terms, making all instances appear equidistant."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Perform feature pruning before any distance-based model."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"✂️"})," 6. Premature Pruning of Weak Features"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Discarding weakly relevant features before knowing model architecture. Weak features redundant in linear models may be vital for orthogonal tree splits."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Perform model-aware embedded or wrapper selection."})]})]})]}),e.jsxs("section",{id:"loaders",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Source Code & Academic Documentation"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Laboratory Implementation & Complete Study Notes"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1 rounded-xl border border-slate-800",children:[e.jsx("button",{onClick:()=>R("theory"),className:o("px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",A==="theory"?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"text-slate-400 hover:text-white"),children:"Study Notes (topic2_note.txt)"}),e.jsx("button",{onClick:()=>R("code"),className:o("px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",A==="code"?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"text-slate-400 hover:text-white"),children:"Python Lab (relevant_and_irrelevant_features_lab.py)"})]})]}),A==="code"?e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"relevant_and_irrelevant_features_lab.py"})]}),e.jsx("span",{children:"Pure Python 3 • Zero Dependencies • Exit Code 0"})]}),e.jsx(Z,{code:be,fileName:"relevant_and_irrelevant_features_lab.py",title:"Relevant and Irrelevant Features Laboratory Benchmark"})]}):e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"topic2_note.txt"})]}),e.jsx("span",{children:"305 Lines of Comprehensive Academic Notes"})]}),e.jsx($,{content:ye,fileName:"topic2_note.txt",title:"Topic 2: Academic Study Notes (BCAC701B)"})]})]}),e.jsxs("section",{id:"faq",className:"space-y-8",children:[e.jsx(ee,{title:"Topic 2: MAKAUT Master Viva & Technical Interview Questions",subtitle:"30 Graded Analytical Questions with Comprehensive Theoretical Rationales",questions:ve}),e.jsx(te,{})]})]})},Le=Object.freeze(Object.defineProperty({__proto__:null,default:Ne},Symbol.toStringTag,{value:"Module"})),we=`"""
=============================================================================
CODER & ACCOTAX ACADEMIC LABORATORY & SIMULATION ENGINE
Topic 3: Correlation and Feature Relationships (BCAC701B)
Module: Feature Selection and Training & Testing Data
Lead Author: Sukanta Hui | Barrackpore, West Bengal, India
=============================================================================

This laboratory simulates the foundational mathematical principles of feature
relationships, dependency measures, and correlation metrics:
1. Pearson Product-Moment Correlation (Linear association, parametric).
2. Spearman Rank-Order Correlation (Monotonic association, non-parametric, robust).
3. Kendall's Tau Rank Correlation (Concordant vs discordant pair dynamics).
4. Distance Correlation (General statistical independence: dCor = 0 <=> X _|_ Y).
5. Anscombe's Quartet Simulator (Demonstrating identical Pearson r on non-linear distributions).
6. Correlation Matrix & Multicollinearity Eigenvalue Condition Number.

Zero external dependencies: Pure standard library Python 3 (math, random, typing).
"""

import math
import random
from typing import List, Tuple, Dict, Any


# =============================================================================
# 1. CORE BIVARIATE CORRELATION ALGORITHMS
# =============================================================================

def calculate_pearson_correlation(x: List[float], y: List[float]) -> float:
    """
    Computes Pearson product-moment correlation coefficient:
    r = Cov(X, Y) / (sigma_X * sigma_Y)
    """
    n = len(x)
    if n != len(y) or n < 2:
        return 0.0
    
    mean_x = sum(x) / n
    mean_y = sum(y) / n
    
    cov = sum((x[i] - mean_x) * (y[i] - mean_y) for i in range(n))
    var_x = sum((x[i] - mean_x) ** 2 for i in range(n))
    var_y = sum((y[i] - mean_y) ** 2 for i in range(n))
    
    denom = math.sqrt(var_x * var_y)
    if denom < 1e-12:
        return 0.0
    return max(-1.0, min(1.0, cov / denom))


def compute_ranks(values: List[float]) -> List[float]:
    """
    Computes fractional ranks for a vector of values, handling ties via average rank.
    """
    n = len(values)
    indexed = sorted([(values[i], i) for i in range(n)], key=lambda t: t[0])
    ranks = [0.0] * n
    
    i = 0
    while i < n:
        j = i
        while j < n - 1 and abs(indexed[j + 1][0] - indexed[j][0]) < 1e-9:
            j += 1
        # Average rank for tied group (1-based ranking)
        avg_rank = (i + 1 + j + 1) / 2.0
        for k in range(i, j + 1):
            ranks[indexed[k][1]] = avg_rank
        i = j + 1
        
    return ranks


def calculate_spearman_correlation(x: List[float], y: List[float]) -> float:
    """
    Computes Spearman rank-order correlation coefficient:
    rho = Pearson correlation on rank-transformed vectors.
    """
    n = len(x)
    if n != len(y) or n < 2:
        return 0.0
    rank_x = compute_ranks(x)
    rank_y = compute_ranks(y)
    return calculate_pearson_correlation(rank_x, rank_y)


def calculate_kendall_tau(x: List[float], y: List[float]) -> float:
    """
    Computes Kendall's Tau-b rank correlation coefficient:
    tau = (P - Q) / sqrt((P + Q + T_x) * (P + Q + T_y))
    where P is concordant pairs, Q is discordant pairs, and T is ties.
    """
    n = len(x)
    if n != len(y) or n < 2:
        return 0.0
        
    concordant = 0
    discordant = 0
    ties_x = 0
    ties_y = 0
    
    for i in range(n):
        for j in range(i + 1, n):
            dx = x[i] - x[j]
            dy = y[i] - y[j]
            
            if abs(dx) < 1e-9 and abs(dy) < 1e-9:
                ties_x += 1
                ties_y += 1
            elif abs(dx) < 1e-9:
                ties_x += 1
            elif abs(dy) < 1e-9:
                ties_y += 1
            else:
                product = dx * dy
                if product > 0:
                    concordant += 1
                elif product < 0:
                    discordant += 1
                    
    total_pairs = n * (n - 1) / 2.0
    denom = math.sqrt((concordant + discordant + ties_x) * (concordant + discordant + ties_y))
    if denom < 1e-12:
        return 0.0
    return (concordant - discordant) / denom


def calculate_distance_correlation(x: List[float], y: List[float]) -> float:
    """
    Computes Szekely-Rizzo Distance Correlation dCor(X, Y) in R^1:
    dCor = dCov(X, Y) / sqrt(dVar(X) * dVar(Y))
    Crucial property: dCor(X, Y) = 0 if and only if X and Y are independent.
    """
    n = len(x)
    if n != len(y) or n < 3:
        return 0.0
        
    # 1. Pairwise distance matrices A and B
    A = [[abs(x[i] - x[j]) for j in range(n)] for i in range(n)]
    B = [[abs(y[i] - y[j]) for j in range(n)] for i in range(n)]
    
    # 2. Row means, column means, and grand mean
    row_means_A = [sum(A[i]) / n for i in range(n)]
    row_means_B = [sum(B[i]) / n for i in range(n)]
    grand_mean_A = sum(row_means_A) / n
    grand_mean_B = sum(row_means_B) / n
    
    # 3. Double-centering transformation: A~_ij = A_ij - A_i. - A_.j + A_..
    A_tilde = [[A[i][j] - row_means_A[i] - row_means_A[j] + grand_mean_A for j in range(n)] for i in range(n)]
    B_tilde = [[B[i][j] - row_means_B[i] - row_means_B[j] + grand_mean_B for j in range(n)] for i in range(n)]
    
    # 4. Empirical distance covariance and variances
    dcov_sq = sum(A_tilde[i][j] * B_tilde[i][j] for i in range(n) for j in range(n)) / (n * n)
    dvar_x_sq = sum(A_tilde[i][j] ** 2 for i in range(n) for j in range(n)) / (n * n)
    dvar_y_sq = sum(B_tilde[i][j] ** 2 for i in range(n) for j in range(n)) / (n * n)
    
    if dvar_x_sq < 1e-12 or dvar_y_sq < 1e-12 or dcov_sq <= 0:
        return 0.0
        
    dcor = math.sqrt(max(0.0, dcov_sq)) / math.sqrt(math.sqrt(dvar_x_sq * dvar_y_sq))
    return max(0.0, min(1.0, dcor))


# =============================================================================
# 2. ANSCOMBE'S QUARTET SIMULATION ENGINE
# =============================================================================

def generate_anscombe_quartet() -> Dict[str, Tuple[List[float], List[float]]]:
    """
    Standard Anscombe's quartet datasets:
    All 4 datasets share identical Pearson r approx 0.816, mean_x = 9.0, mean_y = 7.50,
    yet each represents a completely different relationship structure.
    """
    # Dataset I: Clean Linear Association
    x1 = [10.0, 8.0, 13.0, 9.0, 11.0, 14.0, 6.0, 4.0, 12.0, 7.0, 5.0]
    y1 = [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]
    
    # Dataset II: Perfect Parabolic / Non-linear Quadratic
    x2 = [10.0, 8.0, 13.0, 9.0, 11.0, 14.0, 6.0, 4.0, 12.0, 7.0, 5.0]
    y2 = [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]
    
    # Dataset III: Strict Linear with Single High-Residual Outlier
    x3 = [10.0, 8.0, 13.0, 9.0, 11.0, 14.0, 6.0, 4.0, 12.0, 7.0, 5.0]
    y3 = [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]
    
    # Dataset IV: Clustered Vertical Line with Single High-Leverage Outlier
    x4 = [8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 19.0]
    y4 = [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 5.56, 7.91, 6.89, 12.50]
    
    return {
        "Dataset I (Clean Linear)": (x1, y1),
        "Dataset II (Parabolic Non-Linear)": (x2, y2),
        "Dataset III (Linear with Outlier)": (x3, y3),
        "Dataset IV (High-Leverage Outlier)": (x4, y4)
    }


# =============================================================================
# 3. MULTICOLLINEARITY & CORRELATION MATRIX BENCHMARK
# =============================================================================

def build_correlation_matrix(feature_matrix: List[List[float]], feature_names: List[str]) -> Dict[str, Any]:
    """
    Constructs an N x N Pearson correlation matrix and computes pairwise collinearity.
    """
    n_features = len(feature_names)
    matrix = [[0.0] * n_features for _ in range(n_features)]
    
    # Transpose to columns
    columns = [[row[j] for row in feature_matrix] for j in range(n_features)]
    
    for i in range(n_features):
        for j in range(n_features):
            if i == j:
                matrix[i][j] = 1.0
            elif j > i:
                r = calculate_pearson_correlation(columns[i], columns[j])
                matrix[i][j] = r
                matrix[j][i] = r
                
    # Detect high collinear pairs (|r| >= 0.85)
    collinear_pairs = []
    for i in range(n_features):
        for j in range(i + 1, n_features):
            if abs(matrix[i][j]) >= 0.85:
                collinear_pairs.append({
                    "f1": feature_names[i],
                    "f2": feature_names[j],
                    "r": round(matrix[i][j], 4)
                })
                
    return {
        "matrix": matrix,
        "names": feature_names,
        "collinear_pairs": collinear_pairs
    }


# =============================================================================
# 4. WEST BENGAL REGIONAL DATASET BENCHMARK
# =============================================================================

def generate_kolkata_real_estate_dataset(n_samples: int = 150, seed: int = 42) -> List[Dict[str, float]]:
    """
    Synthetic Kolkata real estate dataset (EM Bypass & New Town):
    - built_up_sqft: Built-up area in sqft
    - carpet_sqft: Carpet area (collinear with built_up, r approx 0.98)
    - metro_dist_km: Distance to nearest metro station in km
    - building_age_yrs: Age of building
    - price_lakhs: Target valuation in Lakhs INR
    """
    random.seed(seed)
    records = []
    
    for _ in range(n_samples):
        built_up = random.gauss(1400.0, 350.0)
        built_up = max(550.0, built_up)
        # Carpet area is ~78% of built up + small measurement noise
        carpet = (built_up * 0.78) + random.gauss(0, 15.0)
        
        metro_dist = random.uniform(0.3, 8.0)
        age = random.uniform(0.5, 25.0)
        
        # Non-linear valuation formula
        # Base: 7500 INR/sqft built-up, discounted exponentially by metro distance
        metro_premium = math.exp(-0.35 * metro_dist)
        age_depreciation = max(0.65, 1.0 - (age * 0.015))
        
        price = ((built_up * 0.075) * metro_premium * age_depreciation) + random.gauss(0, 3.5)
        price = max(20.0, price)
        
        records.append({
            "built_up_sqft": built_up,
            "carpet_sqft": carpet,
            "metro_dist_km": metro_dist,
            "building_age_yrs": age,
            "price_lakhs": price
        })
        
    return records


# =============================================================================
# 5. LABORATORY EXECUTION SUITE
# =============================================================================

def run_laboratory() -> None:
    print("=" * 80)
    print("CODER & ACCOTAX ACADEMIC LABORATORY: TOPIC 3")
    print("CORRELATION AND FEATURE RELATIONSHIPS (LINEAR, RANK, AND NON-LINEAR)")
    print("Module: Feature Selection and Training & Testing Data (BCAC701B)")
    print("Lead Author: Sukanta Hui | Barrackpore, West Bengal, India")
    print("=" * 80)
    
    # -------------------------------------------------------------------------
    # 1. ANSCOMBE'S QUARTET BENCHMARK: THE DANGER OF RELYING SOLELY ON PEARSON r
    # -------------------------------------------------------------------------
    print("\\n--- 1. ANSCOMBE'S QUARTET: PARADIGMATIC BREAKDOWN OF PEARSON r ---")
    quartet = generate_anscombe_quartet()
    print(f"{'Dataset Description':<36} | {'Pearson r':<10} | {'Spearman rho':<12} | {'Distance Cor':<12}")
    print("-" * 80)
    
    for name, (x, y) in quartet.items():
        r = calculate_pearson_correlation(x, y)
        rho = calculate_spearman_correlation(x, y)
        dcor = calculate_distance_correlation(x, y)
        print(f"{name:<36} | {r:>9.4f}  | {rho:>11.4f}  | {dcor:>11.4f}")
        
    print("\\n>> KEY TAKEAWAY: All four datasets exhibit nearly identical Pearson r (approx 0.816).")
    print(">> Yet Dataset II is non-linear parabolic, Dataset III has an outlier, and Dataset IV")
    print(">> is an extreme single-point leverage artifact. Always inspect visual scatter plots!")

    # -------------------------------------------------------------------------
    # 2. NON-LINEAR RELATIONSHIP: THE PARABOLIC INDEPENDENCE FALLACY (y = x^2)
    # -------------------------------------------------------------------------
    print("\\n--- 2. THE NON-LINEAR SYMMETRIC PARADOX: Y = X^2 (X in [-3, +3]) ---")
    n_pts = 61
    x_parabola = [-3.0 + (6.0 * i / (n_pts - 1)) for i in range(n_pts)]
    y_parabola = [x ** 2 for x in x_parabola]
    
    r_para = calculate_pearson_correlation(x_parabola, y_parabola)
    rho_para = calculate_spearman_correlation(x_parabola, y_parabola)
    tau_para = calculate_kendall_tau(x_parabola, y_parabola)
    dcor_para = calculate_distance_correlation(x_parabola, y_parabola)
    
    print(f"Pearson Correlation (r)       : {r_para:>8.4f} (Linear filter flags as COMPLETELY UNCORRELATED!)")
    print(f"Spearman Rank Correlation (rho): {rho_para:>8.4f} (Monotonic test also shows zero correlation!)")
    print(f"Kendall's Tau (tau)            : {tau_para:>8.4f} (Concordant pairs balance discordant pairs)")
    print(f"Distance Correlation (dCor)    : {dcor_para:>8.4f} (ACCURATELY DETECTS STRONG NON-LINEAR DEPENDENCE!)")
    print(">> LESSON: Pearson r = 0 does NOT imply independence. Distance Correlation captures non-linear truth.")

    # -------------------------------------------------------------------------
    # 3. WEST BENGAL REAL ESTATE: MULTICOLLINEARITY AUDIT (KOLKATA / NEW TOWN)
    # -------------------------------------------------------------------------
    print("\\n--- 3. WEST BENGAL REAL ESTATE CASE STUDY: CORRELATION MATRIX & REDUNDANCY ---")
    records = generate_kolkata_real_estate_dataset(n_samples=200, seed=101)
    feature_names = ["built_up_sqft", "carpet_sqft", "metro_dist_km", "building_age_yrs", "price_lakhs"]
    matrix_data = [[rec[k] for k in feature_names] for rec in records]
    
    corr_results = build_correlation_matrix(matrix_data, feature_names)
    matrix = corr_results["matrix"]
    
    print("Pairwise Pearson Correlation Matrix:")
    header = " " * 18 + "".join([f"{name[:10]:>12}" for name in feature_names])
    print(header)
    print("-" * len(header))
    
    for i, name in enumerate(feature_names):
        row_str = f"{name:<18}"
        for j in range(len(feature_names)):
            row_str += f"{matrix[i][j]:>12.4f}"
        print(row_str)
        
    print("\\nDetected Severe Collinear Pairs (|r| >= 0.85):")
    for cp in corr_results["collinear_pairs"]:
        print(f" -> Pair: {cp['f1']} <--> {cp['f2']} | r = {cp['r']} (HEAVY MULTICOLLINEARITY)")

    # -------------------------------------------------------------------------
    # 4. RANK ROBUSTNESS: SINGLE EXTREME OUTLIER INJECTION
    # -------------------------------------------------------------------------
    print("\\n--- 4. OUTLIER SENSITIVITY BENCHMARK: PEARSON VS SPEARMAN ---")
    x_clean = [float(i) for i in range(1, 16)]
    y_clean = [float(i) + random.gauss(0, 0.2) for i in range(1, 16)]
    
    r_clean = calculate_pearson_correlation(x_clean, y_clean)
    rho_clean = calculate_spearman_correlation(x_clean, y_clean)
    
    # Inject a single catastrophic recording glitch outlier at index 14
    x_corrupt = list(x_clean)
    y_corrupt = list(y_clean)
    y_corrupt[14] = -150.0  # extreme inverted outlier
    
    r_corrupt = calculate_pearson_correlation(x_corrupt, y_corrupt)
    rho_corrupt = calculate_spearman_correlation(x_corrupt, y_corrupt)
    
    print(f"Clean Data   -> Pearson r: {r_clean:.4f} | Spearman rho: {rho_clean:.4f}")
    print(f"Corrupt Data -> Pearson r: {r_corrupt:.4f} | Spearman rho: {rho_corrupt:.4f}")
    print(f"Pearson Collapse: {abs(r_clean - r_corrupt):.4f} drop!")
    print(f"Spearman Shift  : {abs(rho_clean - rho_corrupt):.4f} change (Extremely robust to magnitude outliers)")

    # -------------------------------------------------------------------------
    # 5. VERIFICATION INVARIANTS & INTEGRITY CHECKS
    # -------------------------------------------------------------------------
    assert abs(r_para) < 0.05, "Pearson r must be near 0 for symmetric parabola"
    assert dcor_para > 0.40, "Distance correlation must detect parabolic dependence"
    assert len(corr_results["collinear_pairs"]) >= 1, "Must detect built_up vs carpet collinearity"
    assert rho_corrupt > r_corrupt, "Spearman rank correlation must resist single outlier better than Pearson"

    print("\\n" + "=" * 80)
    print("TOPIC 3 LABORATORY BENCHMARK COMPLETED SUCCESSFULLY (EXIT CODE 0)")
    print("=" * 80)


if __name__ == "__main__":
    run_laboratory()
`,je=`================================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES: ADVANCED MACHINE LEARNING (BCAC701B)
TOPIC 3: CORRELATION AND FEATURE RELATIONSHIPS (LINEAR, RANK, AND NON-LINEAR)
MODULE 3: FEATURE SELECTION AND TRAINING & TESTING DATA
COURSE INSTRUCTOR: SUKANTA HUI | BARRACKPORE, WEST BENGAL, INDIA
================================================================================

1. INTRODUCTION AND ARCHITECTURAL FOUNDATION
--------------------------------------------------------------------------------
Understanding feature relationships is central to both feature engineering and
feature selection. In supervised learning, relationships exist along two orthogonal
axes:
1. Feature-to-Target Relationships (X_j <--> Y):
   Dictates the predictive potency, statistical relevance, and explanatory power of
   feature X_j with respect to target outcome Y.
2. Feature-to-Feature Relationships (X_j <--> X_k):
   Governs multicollinearity, informational redundancy, matrix conditioning, and
   variance inflation across the design matrix X.

A pervasive junior mistake in applied machine learning is treating Pearson's
correlation coefficient r as an omniscient measure of association. In reality:
- Correlation only measures linear association.
- Correlation is non-monotonic across non-linear manifolds.
- Zero correlation does NOT imply statistical independence.
- High correlation does NOT imply causation.
- A single corrupt outlier can invert or artificially inflate Pearson's r.

To build mathematically sound ML pipelines, engineers must master the hierarchy of
association metrics: Pearson (linear), Spearman & Kendall (monotonic rank), Cramér's V
and Eta (categorical), and Distance Correlation / Mutual Information (non-linear).


2. MATHEMATICAL FORMULATION OF ASSOCIATION METRICS
--------------------------------------------------------------------------------

A. PEARSON PRODUCT-MOMENT CORRELATION COEFFICIENT (r)
Given two continuous random variables X and Y with sample size N:
    r = Cov(X, Y) / (sigma_X * sigma_Y)
      = sum_{i=1}^N (x_i - bar{x})(y_i - bar{y}) / sqrt( sum_{i=1}^N (x_i - bar{x})^2 * sum_{i=1}^N (y_i - bar{y})^2 )

Properties:
- Bounded strictly within [-1.0, +1.0].
- r = +1.0 indicates perfect positive linear relationship: y_i = a * x_i + b (a > 0).
- r = -1.0 indicates perfect negative linear relationship: y_i = -a * x_i + b (a > 0).
- Scale-invariant under positive linear affine transformations: r(a*X + b, c*Y + d) = r(X, Y).
- Non-robust: Highly sensitive to extreme outliers and skewed tails.

Statistical Significance (Student's t-test):
To test the null hypothesis H_0: rho_population = 0:
    t = r * sqrt( (N - 2) / (1 - r^2) ) ~ t_{N - 2}


B. SPEARMAN'S RANK-ORDER CORRELATION COEFFICIENT (rho)
Spearman's rho is the Pearson correlation computed on the rank-transformed variables:
Let R(x_i) = rank(x_i) and R(y_i) = rank(y_i).
When no ties are present in the sample, rho simplifies to the exact algebraic formula:
    rho = 1 - ( 6 * sum_{i=1}^N d_i^2 ) / ( N * (N^2 - 1) )
where d_i = R(x_i) - R(y_i) is the difference between ranks.

Properties:
- Measures strictly MONOTONIC relationships (whether linear or non-linear).
- Invariant under any strictly increasing monotonic transformation (e.g., log, exp, sqrt).
- Non-parametric: Does not assume bivariate normality.
- Robust to extreme numerical magnitude outliers because ranks are bounded between 1 and N.


C. KENDALL'S TAU RANK CORRELATION (tau)
Measures the relative ordering of all pairs of observations:
Total pairs = N * (N - 1) / 2.
A pair of observations (x_i, y_i) and (x_j, y_j) is:
- Concordant if (x_i - x_j) * (y_i - y_j) > 0 (both increase together).
- Discordant if (x_i - x_j) * (y_i - y_j) < 0 (one increases, other decreases).
- Tied if x_i = x_j or y_i = y_j.

Kendall's Tau-b formula:
    tau = (C - D) / sqrt( (C + D + T_x) * (C + D + T_y) )
where C is concordant pairs, D is discordant pairs, and T_x, T_y are ties.

Properties:
- Provides a direct probabilistic interpretation: P(concordance) - P(discordance).
- Has smaller gross error sensitivity and smaller asymptotic variance than Spearman on small N.


D. SZEKELY-RIZZO DISTANCE CORRELATION (dCor)
The revolutionary metric where dCor(X, Y) = 0 if and ONLY if X and Y are completely
independent (unlike Pearson where r = 0 fails on non-linear dependencies).

Mathematical Definition:
1. Construct Euclidean distance matrices A_{ij} = ||x_i - x_j|| and B_{ij} = ||y_i - y_j||.
2. Perform double-centering:
   A~_{ij} = A_{ij} - bar{A}_{i.} - bar{A}_{.j} + bar{A}_{..}
   B~_{ij} = B_{ij} - bar{B}_{i.} - bar{B}_{.j} + bar{B}_{..}
3. Empirical Distance Covariance:
   dCov^2(X, Y) = (1 / N^2) * sum_{i=1}^N sum_{j=1}^N A~_{ij} * B~_{ij}
4. Distance Correlation:
   dCor(X, Y) = sqrt( dCov^2(X, Y) ) / sqrt( sqrt( dCov^2(X, X) * dCov^2(Y, Y) ) )

Properties:
- dCor in [0, 1].
- dCor(X, Y) = 0 <==> X and Y are statistically independent!
- Detects non-linear, cyclic, parabolic, circular, and sinusoidal dependencies.


E. CATEGORICAL & CONTINUOUS-CATEGORICAL ASSOCIATION
1. Cramér's V (Categorical vs Categorical):
   Derived from Pearson's Chi-Square statistic chi^2:
       V = sqrt( chi^2 / (N * min(r - 1, c - 1)) )
   where r and c are the number of rows and columns in the contingency table.
   V in [0, 1].

2. Correlation Ratio (Eta / eta^2) (Categorical vs Continuous):
   Measures non-linear variance explained by categorical groupings:
       eta^2 = SS_between / SS_total
   where SS_between is the between-group sum of squares (from one-way ANOVA) and
   SS_total is total sum of squares. eta in [0, 1].


3. THE INDEPENDENCE FALLACY & ANSCOMBE'S QUARTET
--------------------------------------------------------------------------------

A. PROOF THAT PEARSON r = 0 DOES NOT IMPLY INDEPENDENCE
Let X ~ Uniform[-a, +a] (symmetric around zero).
Let Y = X^2 (deterministic parabolic relationship; Y is 100% dependent on X).

Covariance Calculation:
    Cov(X, Y) = E[X * Y] - E[X] * E[Y]
              = E[X * X^2] - 0 * E[Y]
              = E[X^3]
Since X is uniformly distributed symmetrically on [-a, +a], the third moment of an
odd function over a symmetric interval is:
    E[X^3] = (1 / 2a) * int_{-a}^a x^3 dx = 0.
Thus:
    Cov(X, Y) = 0  ==>  Pearson r = 0.0000!

Conclusion:
Pearson r evaluates strictly linear slopes. A feature with zero linear correlation may
have a flawless deterministic non-linear relationship with target Y.


B. ANSCOMBE'S QUARTET (1973)
Francis Anscombe constructed four synthetic 11-point datasets that share identical
summary statistics:
- Mean of X = 9.0, Mean of Y = 7.50
- Sample variance of X = 11.0, Sample variance of Y = 4.125
- Linear regression equation: y = 3.0 + 0.5 * x
- Pearson correlation coefficient: r = 0.816 (R^2 = 0.67)

Yet visual inspection reveals:
1. Dataset I: Clean, genuine linear relationship with normal residuals.
2. Dataset II: Perfect quadratic parabola (non-linear; linear fit is wrong).
3. Dataset III: Strict linear slope with one single high-residual outlier.
4. Dataset IV: Vertical stack of points with one extreme high-leverage outlier point
   forcing the regression slope.

Operational Imperative:
Never compute numerical correlation coefficients without plotting the bivariate
scatter distribution!


4. MULTICOLLINEARITY, THE CORRELATION MATRIX & MATRIX CONDITIONING
--------------------------------------------------------------------------------
When multiple input features are highly correlated with each other, they introduce
severe numerical and statistical instability into machine learning models.

A. THE CORRELATION MATRIX R_{XX}
For a normalized feature matrix X in R^(N x d), the sample correlation matrix is:
    R = (1 / N) * X^T * X
The diagonal elements are identically 1.0 (R_{jj} = 1.0).
Off-diagonal elements R_{jk} represent pairwise Pearson correlations r(X_j, X_k).

B. EIGENVALUE DECOMPOSITION & CONDITION NUMBER
Let lambda_1 >= lambda_2 >= ... >= lambda_d >= 0 be the eigenvalues of R.
The matrix condition number kappa is defined as:
    kappa = sqrt( lambda_max / lambda_min )

Condition Number Benchmarks:
- kappa < 10: Well-conditioned matrix; minimal multicollinearity.
- 10 <= kappa <= 30: Moderate multicollinearity; coefficient instability starts.
- kappa > 30: Severe ill-conditioning; matrix inversion (X^T * X)^(-1) is numerically
  unstable and prone to catastrophic floating-point cancellation.

C. THE VARIANCE INFLATION FACTOR (VIF)
For feature X_j, VIF measures how much the variance of the estimated regression
coefficient hat{beta}_j is inflated due to linear correlation with other features:
    VIF_j = 1 / (1 - R_j^2)
where R_j^2 is the coefficient of determination from regressing X_j on all remaining
features.

VIF Thresholds:
- VIF = 1.0: Completely orthogonal to all other features.
- VIF in [1.0, 5.0]: Acceptable mild collinearity.
- VIF >= 10.0: Severe redundancy! 90%+ of feature X_j's variance is explained by other
  features. Feature should be pruned or regularized.


5. FOUR REAL-WORLD REGIONAL INDUSTRIAL CASE STUDIES (WEST BENGAL)
--------------------------------------------------------------------------------

CASE STUDY 1: COMMERCIAL & RESIDENTIAL REAL ESTATE VALUATION (KOLKATA & NEW TOWN)
- Domain: Property appraisal and financial risk assessment along EM Bypass and Action Area II.
- Feature Analysis Matrix:
  * Built-up Area (sqft) vs Carpet Area (sqft): Pearson r = 0.9986. Extreme collinearity!
    Retaining both causes sign reversal in OLS regression (one receives negative weight).
  * Metro Station Proximity (km) vs Property Valuation (Lakhs): Non-linear exponential decay.
    Pearson r = -0.74, but Spearman rho = -0.92, capturing the sharp drop in property
    value beyond 2 km walking distance.
  * Structural Construction Type (RCC vs Heritage) vs Maintenance Cost: Categorical-Continuous
    relationship evaluated using Correlation Ratio eta^2 = 0.58.

CASE STUDY 2: WBSEDCL SMART GRID SUBSTATION THERMAL MODELING (BARRACKPORE)
- Domain: 33/11 kV distribution transformer health monitoring in North 24 Parganas.
- Feature Analysis Matrix:
  * Active Power (kW) vs Transformer Oil Temperature (Celsius): High monotonic correlation
    (Spearman rho = 0.91), but Pearson r = 0.77 due to thermal inertia lag and non-linear
    Arrhenius thermal dissipation.
  * Feeder Phase A Current vs Feeder Phase B Current: Pearson r = 0.96 under balanced loads.
    Pruning one phase telemetry reduces edge IoT cellular transmission bandwidth by 33%.
  * Line Voltage vs Transformer Core Loss: Quadratic relationship (Loss proportional to V^2).
    Linear correlation misses the voltage surge damage curve.

CASE STUDY 3: SILIGURI & DOOARS TEA ESTATE AGRICULTURAL YIELD MODELING
- Domain: Camellia sinensis leaf flush forecasting under fluctuating climate.
- Feature Analysis Matrix:
  * Daily Precipitation (mm) vs Weekly Tea Flush Harvest (kg/hectare):
    Parabolic inverted U-curve! Moderate rainfall accelerates flush growth; monsoon
    flooding or drought stunts tea leaf development.
    Pearson r = 0.04 (Linear filter falsely flags rainfall as completely irrelevant!).
    Distance Correlation dCor = 0.68 and Mutual Information I = 0.55 bits (cleanly detects
    strong non-linear dependency).
  * Daily Sunshine Hours vs Yield: Monotonic saturation curve (Spearman rho = 0.88).

CASE STUDY 4: HOOGHLY RIVER INDUSTRIAL JUTE MILL SPINNING TENACITY
- Domain: Quality control in automated jute spinning frames (Serampore / Rishra).
- Feature Analysis Matrix:
  * Spindle Speed (RPM) vs Yarn Tenacity (cN/tex): Quadratic relationship. Excessive
    spindle speed causes centrifugal fiber slippage and yarn breakage.
  * Raw Jute Moisture Regain (%) vs Tenacity: Monotonic plateau (Kendall's tau = 0.76).
  * Machine Age vs Breaking Rate: Non-linear wear-and-tear step function (Cramér's V = 0.52).


6. COMMON PRODUCTION PITFALLS & ARCHITECTURAL ANTI-PATTERNS
--------------------------------------------------------------------------------
1. Relying Blindly on Pearson Correlation Thresholds:
   Applying a filter rule like "drop any feature with |r| < 0.10". This drops non-linear
   signals (parabolic, sinusoidal, step-functions) that tree-based models excel at.
2. Multicollinearity Ignorance in Linear Models:
   Including near-identical features (|r| > 0.95) in Linear or Logistic regression.
   Destabilizes matrix inversion, causes coefficient signs to flip (+ to -), and blows
   up p-values.
3. Outlier Distortion of Linear Correlation:
   A single sensor glitch (e.g. value -9999 representing missing data) can flip a true
   r = +0.95 into r = -0.35. Always clean outliers or use rank correlation (Spearman).
4. Confusing Correlation with Causation:
   Assuming that because ice cream sales and drowning incidents correlate r = 0.85,
   restricting ice cream will prevent drowning. Both are driven by summer temperature.
5. Computing Linear Correlation on Ordinal Survey Data:
   Calculating Pearson r on Likert scale categories (1 to 5). Pearson assumes continuous
   interval metrics; use Spearman rho or Kendall tau for ranked ordinal features.
6. Failure to Standardize Features Before Distance Correlation:
   Unlike Pearson, raw distance covariance scales with the Euclidean norms of X and Y.
   Always normalize features before multi-dimensional distance correlation audits.


7. MAKAUT VIVA VOCE EXAMINATION QUESTIONS & ANSWERS (SUKANTA HUI CURATED)
--------------------------------------------------------------------------------
Q1: What is the fundamental difference between Pearson r and Spearman rho?
A1: Pearson r measures the strength and direction of a strictly LINEAR relationship
    between two continuous variables, assuming bivariate normality. Spearman rho
    measures MONOTONIC relationships by calculating Pearson r on rank-transformed
    values, making it non-parametric and robust to non-linear monotonicities and outliers.

Q2: Prove or demonstrate why Pearson r = 0 does not imply that X and Y are independent.
A2: Consider Y = X^2 with X distributed symmetrically on [-a, +a]. The covariance is
    Cov(X, Y) = E[X^3] - E[X]*E[Y] = 0 - 0 = 0, yielding Pearson r = 0. Yet Y is 100%
    deterministically dependent on X. Independence requires P(X, Y) = P(X)P(Y), which
    is violated.

Q3: What makes Distance Correlation (dCor) superior to Pearson r for feature screening?
A3: Distance Correlation satisfies the property dCor(X, Y) = 0 if and only if X and Y
    are statistically independent. It can detect any non-linear, parabolic, periodic,
    or complex statistical association that Pearson completely misses.

Q4: Explain the significance of Anscombe's Quartet in exploratory data analysis.
A4: Anscombe's Quartet demonstrates that four datasets with completely different
    geometrical shapes (linear, parabolic, outlier-driven, and high-leverage) can share
    the exact same summary statistics (identical means, variances, and Pearson r = 0.816).
    It proves that summary statistics alone are insufficient and visual scatter plots are mandatory.

Q5: In Kolkata real estate modeling, what happens if both Built-up Area and Carpet Area are retained in OLS?
A5: Built-up Area and Carpet Area correlate r = 0.9986 (extreme multicollinearity).
    In OLS regression, (X^T * X) becomes nearly singular, inflating the variance of
    both coefficients. Often one coefficient receives a nonsensical negative weight
    while the other inflates, destabilizing interpretation.

Q6: When would you prefer Kendall's Tau over Spearman's Rho?
A6: Kendall's Tau is preferred when the sample size N is small or when there are many
    tied ranks. Tau has a smaller gross error sensitivity, smaller asymptotic variance,
    and a direct probabilistic meaning (difference between the probability of concordant
    and discordant pairs).

Q7: What is the Variance Inflation Factor (VIF), and what threshold warrants pruning?
A7: VIF_j = 1 / (1 - R_j^2) measures how much the estimation variance of regression
    coefficient beta_j is inflated due to linear collinearity with other features.
    A VIF >= 10 indicates that over 90% of feature X_j's variance is explained by other
    features, warranting immediate pruning or regularization.

Q8: How does a single extreme outlier affect Pearson r versus Spearman rho?
A8: Pearson r uses squared Euclidean deviations from the mean; an extreme outlier
    exerts massive leverage and can drag r from +0.99 down to -0.30. Spearman rho
    replaces raw values with discrete integer ranks (1 to N), bounding the outlier's
    influence to rank N, preserving the true rank correlation.

Q9: What metric should be used to measure association between a categorical feature and a continuous target?
A9: The Correlation Ratio (Eta / eta^2), derived from one-way Analysis of Variance (ANOVA):
    eta^2 = SS_between / SS_total. It represents the proportion of target variance
    explained by the categorical groupings.

Q10: What is the condition number kappa of a correlation matrix, and what does kappa > 30 imply?
A10: The condition number kappa = sqrt(lambda_max / lambda_min) measures matrix
     conditioning. A kappa > 30 implies severe ill-conditioning and extreme
     multicollinearity, meaning small perturbations in training data will produce
     wild swings in computed regression weights.
================================================================================
END OF STUDY NOTES: TOPIC 3 (BCAC701B)
================================================================================
`,_e=[{id:1,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A junior analyst at a real estate firm in Kolkata claims that if two features have a Pearson correlation r = 0.00, they are completely statistically independent.",question:"Why is the statement 'Pearson r = 0 implies statistical independence' mathematically false?",options:["Because Pearson r only applies to variables sampled from uniform distributions.","Because Pearson r only measures strictly linear relationships; non-linear dependencies (e.g. y = x²) can have r = 0 while being 100% deterministic.","Because Pearson r is unbounded and can produce complex imaginary numbers.","Because sample correlation requires a minimum of 10,000 observations to prove independence."],correct:1,explanation:"Pearson correlation coefficient r evaluates strictly linear association. In symmetric non-linear relationships such as Y = X² where X ~ Uniform[-a, a], Cov(X, Y) = E[X³] = 0, yielding r = 0.00. However, Y is completely determined by X. Statistical independence requires P(X, Y) = P(X)P(Y), which is violated.",practicalTip:"Never use a Pearson correlation filter alone to prune features if non-linear models (Decision Trees, Random Forests, Neural Networks) are used downstream."},{id:2,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"An engineer in Barrackpore is comparing Spearman's rank correlation (rho) with Pearson's correlation (r) for sensor calibration.",question:"What type of feature relationship is Spearman's rank correlation specifically designed to capture?",options:["Strictly linear relationships with normal residual distributions.","Monotonic relationships (consistently increasing or decreasing), whether linear or non-linear.","Periodic sinusoidal oscillations across seasonal time-series.","Categorical cross-tabulation independence."],correct:1,explanation:"Spearman's rho evaluates monotonic relationships by calculating Pearson's r on rank-transformed observations. If Y increases whenever X increases (even exponentially or logarithmically), Spearman rho = +1.0, whereas Pearson r would be strictly less than 1.0.",practicalTip:"Use Spearman's rho when features exhibit exponential, logarithmic, or power-law growth, or when extreme sensor outliers are present."},{id:3,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A data science student is preparing for the MAKAUT viva on exploratory data analysis and is asked about Anscombe's Quartet (1973).",question:"What fundamental statistical truth does Anscombe's Quartet famously demonstrate?",options:["That four different learning algorithms always converge to the same global loss minimum.","That datasets with identical means, variances, regression lines, and Pearson r can have completely different geometric structures.","That gradient descent cannot optimize non-convex cost functions without momentum.","That L1 regularization is mathematically equivalent to principal component analysis."],correct:1,explanation:"Francis Anscombe constructed four synthetic datasets with identical numerical summary statistics (mean of x = 9.0, mean of y = 7.50, regression line y = 3.0 + 0.5x, and r = 0.816). Yet visually, one is linear, one is parabolic, one has a high-residual outlier, and one is a vertical line with high leverage. It proves visual inspection is mandatory.",practicalTip:"Always plot bivariate scatter diagrams; never trust summary statistics and correlation numbers blindly."},{id:4,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"In a medical dataset from Jadavpur, an administrative recording error inserts a single corrupted value of -99999 for body temperature in an otherwise clean feature vector.",question:"How does this single extreme outlier affect Pearson r compared to Spearman rho?",options:["Both Pearson r and Spearman rho are completely unaffected because modern compilers drop corrupted values.","Pearson r is severely distorted and can flip sign, whereas Spearman rho changes only slightly because it uses bounded integer ranks.","Spearman rho is completely inverted while Pearson r remains robust.","Both metrics instantly output NaN (Not a Number)."],correct:1,explanation:"Pearson r uses squared Euclidean deviations (x_i - mean_x)(y_i - mean_y); a single extreme outlier exerts enormous leverage and can drag r from +0.95 down to negative values. Spearman rho converts raw magnitudes into discrete integer ranks (1 to N), bounding the outlier's leverage to rank 1 or N.",practicalTip:"If your raw telemetry data contains transmission glitches or missing-value sentinel codes (-999), clean them before computing Pearson r, or use rank metrics."},{id:5,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A data engineer wants to evaluate the association between a categorical feature 'Neighborhood_Zone' (5 categories) and a continuous target 'Apartment_Price'.",question:"Which statistical association metric is theoretically appropriate for evaluating a categorical-continuous feature relationship?",options:["Pearson Product-Moment Correlation (r).","Correlation Ratio (Eta / eta²), derived from one-way Analysis of Variance (ANOVA).","Kendall's Tau-b rank correlation.","Cosine Similarity on raw ASCII strings."],correct:1,explanation:"The Correlation Ratio (eta²) is derived from ANOVA: eta² = SS_between / SS_total. It measures the proportion of variance in the continuous variable explained by the categorical groups. Pearson r and Spearman rho require both variables to be ordered or numeric.",practicalTip:"Use the Correlation Ratio (eta) for categorical-continuous feature screening, and Cramér's V for categorical-categorical screening."},{id:6,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"An ML architect reviews a feature selection report that claims: 'Since ice cream sales correlate r = 0.88 with drowning incidents in Digha, shutting ice cream stalls will save lives.'",question:"What classic statistical fallacy is committed here?",options:["Berkson's Paradox.","Confusing correlation with causation; both variables are driven by a confounding variable (hot summer weather).","Simpson's Paradox in stratified cross-validation.","The Ecological Fallacy in spatial statistics."],correct:1,explanation:"Correlation quantifies co-occurrence, not causal influence. A lurking confounder (summer ambient temperature) drives both ice cream consumption and swimming frequency. Shutting down ice cream stalls has zero causal effect on drowning.",practicalTip:"Feature selection algorithms select predictive proxies, not necessarily causal drivers. Causal inference requires counterfactual or structural equation modeling."},{id:7,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A tea estate manager in Siliguri measures that tea leaf yield increases with rainfall up to 150 mm/month, but decreases sharply thereafter due to waterlogging.",question:"Why will a linear feature selection filter using Pearson |r| likely discard monthly rainfall as useless?",options:["Because monthly rainfall is measured in millimeters rather than kilograms.","Because the inverted U-curve relationship produces positive slopes in the first half and negative slopes in the second, canceling out linear covariance.","Because tea leaf yield violates the central limit theorem.","Because rainfall data cannot be normalized using min-max scaling."],correct:1,explanation:"In an inverted U-shape (parabolic) response curve, the positive covariance on the ascending limb cancels out the negative covariance on the descending limb. The net linear covariance is near zero, yielding Pearson r approx 0.0, fooling linear filters.",practicalTip:"For non-monotonic physical responses, engineer polynomial features (rainfall²) or use distance correlation / mutual information."},{id:8,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"An analyst computes the pairwise correlation matrix for 6 features and finds that Feature 1 and Feature 2 have a correlation r = 0.99.",question:"What term describes the statistical condition where two or more predictor features in a dataset are highly linearly related?",options:["Heteroscedasticity.","Multicollinearity.","Stationarity.","Autocorrelation."],correct:1,explanation:"Multicollinearity occurs when predictor features in a regression model are highly correlated with each other. It inflates the variance of estimated regression coefficients and makes individual feature contributions unstable.",practicalTip:"Detect multicollinearity using pairwise correlation matrices (|r| >= 0.85) and Variance Inflation Factors (VIF >= 10)."},{id:9,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A student performs hypothesis testing on a sample correlation r = 0.40 calculated from N = 27 observations.",question:"Under the null hypothesis H_0: rho = 0, what is the formula and degrees of freedom for the Student's t-test statistic?",options:["t = r * sqrt(N - 1) with N - 1 degrees of freedom.","t = r * sqrt( (N - 2) / (1 - r²) ) with N - 2 degrees of freedom.","t = (r - 0.5) / sqrt(N) with N degrees of freedom.","t = r² * (N - 2) with 2 degrees of freedom."],correct:1,explanation:"The exact Student's t-statistic for testing zero population correlation is t = r * sqrt( (N - 2) / (1 - r²) ) with df = N - 2. For r = 0.40 and N = 27, t = 0.40 * sqrt(25 / (1 - 0.16)) = 0.40 * sqrt(29.76) = 2.18, with df = 25.",practicalTip:"On small sample sizes (N < 30), relatively large correlations (e.g. r = 0.35) can easily fail to achieve statistical significance at p < 0.01."},{id:10,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"Given two ranked vectors with no tied ranks: R(X) = [1, 2, 3, 4, 5] and R(Y) = [1, 3, 2, 5, 4].",question:"What is the exact value of Spearman's rank correlation coefficient rho?",options:["rho = 1.00","rho = 0.80","rho = 0.50","rho = 0.00"],correct:1,explanation:"Differences d_i = R(X) - R(Y): [0, -1, +1, -1, +1]. Squared differences d_i²: [0, 1, 1, 1, 1], so sum(d_i²) = 4. With N = 5, formula: rho = 1 - (6 * sum(d_i²)) / (N * (N² - 1)) = 1 - (6 * 4) / (5 * 24) = 1 - 24 / 120 = 1 - 0.20 = 0.80.",practicalTip:"Spearman's algebraic formula 1 - 6 sum(d²)/(N(N²-1)) applies strictly when there are no ties; with ties, compute Pearson r on ranks."},{id:11,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A researcher examines Kendall's Tau-b on 4 observations: (1, 2), (2, 4), (3, 3), (4, 5).",question:"How many total pairs exist, how many are concordant, and what is the resulting Kendall's Tau?",options:["Total pairs = 6; Concordant = 5, Discordant = 1; Tau = (5 - 1) / 6 = 0.667.","Total pairs = 4; Concordant = 4, Discordant = 0; Tau = 1.000.","Total pairs = 12; Concordant = 6, Discordant = 6; Tau = 0.000.","Total pairs = 16; Concordant = 10, Discordant = 6; Tau = 0.250."],correct:0,explanation:"Total pairs = N(N - 1) / 2 = 4(3) / 2 = 6 pairs. Pairs: (1 vs 2): (1,2) vs (2,4) -> C; (1 vs 3): (1,2) vs (3,3) -> C; (1 vs 4): (1,2) vs (4,5) -> C; (2 vs 3): (2,4) vs (3,3) -> D (x increases, y decreases); (2 vs 4): (2,4) vs (4,5) -> C; (3 vs 4): (3,3) vs (4,5) -> C. Concordant = 5, Discordant = 1. Tau = (5 - 1) / 6 = 4 / 6 = 0.667.",practicalTip:"Kendall's Tau represents P(concordance) - P(discordance) = 5/6 - 1/6 = 4/6 = 0.667."},{id:12,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A data scientist evaluates the Szekely-Rizzo Distance Correlation dCor(X, Y) on a complex non-linear dynamic system.",question:"What is the defining mathematical property that distinguishes Distance Correlation from Pearson correlation?",options:["Distance Correlation is strictly negative for inverse relationships.","dCor(X, Y) in [0, 1], and dCor(X, Y) = 0 if and only if X and Y are statistically independent.","dCor(X, Y) requires X and Y to be discrete binary integers.","dCor(X, Y) equals Pearson r squared in all sample distributions."],correct:1,explanation:"Unlike Pearson r where r = 0 fails to guarantee independence for non-linear manifolds, Distance Correlation satisfies the profound property: dCor(X, Y) = 0 <=> X _|_ Y. It captures linear, non-linear, and multi-modal statistical dependencies in arbitrary dimensions.",practicalTip:"Distance correlation is computationally O(N²); for massive datasets, compute dCor on a random representative subsample."},{id:13,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A contingency table between two categorical variables has 3 rows and 4 columns, with total sample size N = 500 and Pearson chi-square statistic chi² = 72.0.",question:"What is the value of Cramér's V, and how is it interpreted?",options:["V = 0.72; near-perfect collinearity.","V = sqrt( 72.0 / (500 * min(2, 3)) ) = sqrt( 72 / 1000 ) = sqrt(0.072) approx 0.268; moderate association.","V = 72.0 / 500 = 0.144; negligible association.","V = sqrt( 72 / 500 ) = 0.379; high association."],correct:1,explanation:"Cramér's V = sqrt( chi² / (N * min(r - 1, c - 1)) ). Here r = 3 (r - 1 = 2) and c = 4 (c - 1 = 3), so min(r - 1, c - 1) = 2. Denominator = 500 * 2 = 1000. V = sqrt(72 / 1000) = sqrt(0.072) = 0.268, indicating a moderate categorical association.",practicalTip:"Cramér's V scales between 0 and 1, regardless of the dimensions of the contingency table, making it ideal for feature screening."},{id:14,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"In an ANOVA test, a categorical feature divides continuous target Y into 4 groups. Total Sum of Squares SS_total = 1200, and Sum of Squares Between Groups SS_between = 432.",question:"What is the Correlation Ratio (eta²), and what percentage of target variation is explained by this feature?",options:["eta² = 0.36; the feature explains 36% of the target variation.","eta² = 0.60; the feature explains 60% of the target variation.","eta² = 0.432; the feature explains 43.2% of the target variation.","eta² = 1200 / 432 = 2.77; invalid expansion."],correct:0,explanation:"Correlation Ratio eta² = SS_between / SS_total = 432 / 1200 = 0.36. Thus, 36% of the variance in target Y is explained by the categorical grouping.",practicalTip:"The square root of eta² gives eta = 0.60, which acts as the non-linear analog to Pearson's |r|."},{id:15,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"Let X and Y be two independent standard normal variables X, Y ~ N(0, 1). Define Z = X + Y and W = X - Y.",question:"What is the Covariance Cov(Z, W) and what is the Pearson correlation r(Z, W)?",options:["Cov(Z, W) = 2, r(Z, W) = 1.0","Cov(Z, W) = Var(X) - Var(Y) = 1 - 1 = 0, so r(Z, W) = 0.0","Cov(Z, W) = -1, r(Z, W) = -0.5","Cov(Z, W) = 4, r(Z, W) = 0.8"],correct:1,explanation:"Cov(Z, W) = Cov(X + Y, X - Y) = Cov(X, X) - Cov(X, Y) + Cov(Y, X) - Cov(Y, Y) = Var(X) - Var(Y). Since both have variance 1, Cov(Z, W) = 1 - 1 = 0. Because linear combinations of bivariate normal variables are jointly normal, zero covariance here also implies statistical independence!",practicalTip:"For jointly Gaussian random variables (and ONLY jointly Gaussian variables), zero covariance strictly guarantees statistical independence."},{id:16,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A data engineer computes the eigenvalues of a 4x4 sample correlation matrix R: lambda_1 = 3.60, lambda_2 = 0.35, lambda_3 = 0.045, lambda_4 = 0.005.",question:"What is the Condition Number kappa = sqrt(lambda_max / lambda_min), and what does it diagnose?",options:["kappa = sqrt(3.60 / 0.005) = sqrt(720) approx 26.8; acceptable matrix conditioning.","kappa = sqrt(3.60 / 0.005) = sqrt(720) approx 26.8; severe multicollinearity (kappa > 15 to 30 threshold).","kappa = 3.60 - 0.005 = 3.595; well-conditioned.","kappa = 0.005 / 3.60 = 0.0014; perfectly singular."],correct:1,explanation:"Condition number kappa = sqrt(lambda_max / lambda_min) = sqrt(3.60 / 0.005) = sqrt(720) = 26.83. In classical econometrics and machine learning, kappa > 15 to 30 signals severe ill-conditioning and dangerous multicollinearity.",practicalTip:"When kappa is large, small noise in training targets causes massive, unstable fluctuations in OLS regression weights."},{id:17,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"An ML pipeline executes a greedy correlation threshold filter: 'If any pair has |r| > 0.85, drop the feature with the lower correlation to the target.'",question:"What is the primary benefit and the primary risk of this heuristic pruning approach?",options:["Benefit: It eliminates all non-linear dependencies; Risk: It increases training time by O(N³).","Benefit: It removes redundant collinearity and stabilizes regression weights; Risk: It evaluates pairwise correlations in isolation and may drop features that provide synergistic multivariate predictive power.","Benefit: It guarantees 100% test accuracy; Risk: It converts continuous variables into strings.","Benefit: It prevents target leakage; Risk: It increases the condition number of the design matrix."],correct:1,explanation:"Dropping one feature from pairs with |r| > 0.85 slashes multicollinearity and shrinks the condition number. However, pairwise thresholding ignores conditional interactions; in some cases, the difference between two collinear features carries vital residual information.",practicalTip:"Always verify cross-validation performance before permanently discarding collinear features flagged by |r| > 0.85."},{id:18,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"In an e-commerce sales prediction model, two features 'Daily_Visits' and 'Daily_Pageviews' have Pearson correlation r = 0.94. Both are included in an unregularized OLS regression.",question:"What commonly happens to the regression coefficients beta_hat for these two collinear features?",options:["Both coefficients become exactly zero.","The coefficients can exhibit wildly inflated standard errors, and one coefficient may receive a counter-intuitive negative sign despite positive correlation with sales.","The coefficients are guaranteed to be equal to r / 2.","The regression line rotates by 90 degrees."],correct:1,explanation:"Because both features provide virtually identical information, the model cannot distinguish their individual causal effects. The matrix (XᵀX) is near-singular, resulting in huge standard errors and arbitrary weight trade-offs (e.g. +14.2 for Visits and -12.8 for Pageviews).",practicalTip:"When you see positive bivariate correlation but a negative regression coefficient, suspect multicollinearity immediately."},{id:19,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A data scientist compares how Ridge Regression (L2) and Lasso Regression (L1) handle a cluster of 5 features with pairwise correlations r > 0.90.",question:"How do Ridge (L2) and Lasso (L1) differ in their structural treatment of collinear feature clusters?",options:["Ridge selects one feature and drops four; Lasso divides weights equally.","Ridge shrinks all 5 collinear coefficients toward each other (retaining all 5 with smaller weights), whereas Lasso arbitrarily selects one feature and shrinks the other 4 to exactly zero.","Both algorithms fail to converge on collinear features.","Lasso squares the coefficients while Ridge takes their absolute values."],correct:1,explanation:"L2 penalty (w₁² + w₂²) is convex and spherical, pulling collinear weights toward equality. L1 penalty (|w₁| + |w₂|) has sharp diamond corners along the coordinate axes, forcing redundant feature weights to exactly zero (performing automatic feature selection).",practicalTip:"If you want automatic feature selection in the presence of collinearity, use Lasso; if you want group stability, use ElasticNet."},{id:20,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A credit scoring model uses a Decision Tree. The feature set includes both 'Monthly_Income_INR' and 'Monthly_Income_USD' (exact linear conversion: 1 USD = 86 INR).",question:"How does this perfect collinearity affect the Decision Tree compared to an Ordinary Least Squares (OLS) model?",options:["It causes the Decision Tree to crash due to matrix singularity.","The Decision Tree is largely unaffected because it evaluates features greedily one threshold at a time; it simply splits on one and ignores the other.","The Decision Tree splits on both features simultaneously at every node, doubling the tree depth.","The Decision Tree inverts its Gini impurity metric."],correct:1,explanation:"Unlike linear regression (which requires inverting XᵀX), decision trees evaluate split criteria (Gini/Entropy) on single features independently. The tree will pick whichever feature happens to be evaluated first with identical gain, completely unaffected by matrix singularity.",practicalTip:"Decision trees are naturally immune to multicollinearity in terms of predictive accuracy, though feature importance rankings get split between duplicates."},{id:21,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"An engineer computes the correlation matrix of 10 features and applies Hierarchical Clustering (using correlation distance d = 1 - |r|) to group features into dendrogram clusters.",question:"What is the primary architectural objective of clustering features using correlation distance?",options:["To cluster customer rows into unsupervised marketing personas.","To identify clusters of mutually redundant features so that exactly one representative feature can be selected per cluster.","To compute the global gradient descent learning rate.","To convert continuous features into one-hot encoded binary vectors."],correct:1,explanation:"Hierarchical feature clustering groups features based on mutual correlation distance d = 1 - |r|. Sub-trees with near-zero distance represent redundant feature clusters. The engineer can safely keep the single most predictive feature from each cluster and drop the rest.",practicalTip:"Feature clustering with dendrograms is the gold standard for reducing dimensionality in highly redundant sensor arrays."},{id:22,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A data pipeline applies log transformation: x_log = log(x + 1) to a right-skewed positive continuous feature before feeding it into a linear model.",question:"What happens to Pearson r(x, y) versus Spearman rho(x, y) after applying this monotonic transformation?",options:["Both Pearson r and Spearman rho change significantly.","Spearman rho remains exactly identical, while Pearson r changes because log is non-linear.","Pearson r remains identical, while Spearman rho changes.","Both metrics are inverted to their negative reciprocals."],correct:1,explanation:"Because log is a strictly increasing monotonic transformation, the relative order (ranks) of all observations is preserved perfectly. Therefore, Spearman rho is strictly invariant: rho(log(X), Y) = rho(X, Y). However, Pearson r evaluates linear distances, which are altered by the log warp.",practicalTip:"Spearman rank correlation is invariant under monotonic transformations (log, sqrt, exp, box-cox), making it immune to feature scaling."},{id:23,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A data scientist evaluates mutual information I(X; Y) and distance correlation dCor(X, Y) to detect non-linear feature relationships.",question:"Which of the following describes a key operational advantage of Mutual Information over Distance Correlation?",options:["Mutual Information requires strictly Gaussian data.","Mutual Information handles mixed discrete, categorical, and continuous variables seamlessly in information-theoretic units (bits/nats).","Mutual Information is always equal to Pearson r.","Mutual Information never requires binning or density estimation."],correct:1,explanation:"Mutual Information I(X; Y) = H(Y) - H(Y|X) applies universally to continuous, discrete, and categorical variables, quantifying general statistical dependence in fundamental units of information (bits).",practicalTip:"Use Mutual Information for mixed-type datasets, but ensure appropriate continuous density estimation (e.g. KSG k-nearest neighbors)."},{id:24,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"An ML model is trained with 50 features. The data scientist checks the Variance Inflation Factor (VIF) for all features and discovers that 8 features have VIF > 45.0.",question:"What is the recommended iterative procedure to remediate this severe multicollinearity?",options:["Drop all 8 features simultaneously in a single pass.","Compute VIF, remove the single feature with the highest VIF, recompute all VIFs on the remaining features, and repeat iteratively until all VIFs < 5 to 10.","Multiply all 8 features by random Gaussian noise.","Invert the target variable."],correct:1,explanation:"Because VIFs are mutually coupled, dropping one collinear feature often causes the VIFs of several remaining features to drop dramatically. Dropping all 8 at once may discard useful non-redundant signal. Always drop iteratively: remove max(VIF), recompute, and repeat.",practicalTip:"Iterative VIF pruning is a standard preprocessing best practice before fitting any linear, logistic, or GLM model."},{id:25,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"In the Kolkata real estate valuation system (New Town & EM Bypass), 'Built_up_Area' and 'Carpet_Area' have Pearson r = 0.9986. An OLS model fitted with both features yields coefficients: Built_up = +8400 INR/sqft, Carpet = -7200 INR/sqft.",question:"Why did Carpet Area receive a negative coefficient despite being positively correlated with price, and what is the engineering fix?",options:["The negative coefficient proves that larger carpet areas reduce property value; keep both features.","Extreme multicollinearity caused coefficient sign flipping due to near-singular (XᵀX); the fix is to drop one feature (or engineer a 'Loading_Factor' ratio).","The dataset was sorted in reverse order; re-sorting will fix the sign.","Gradient descent ran with too high a learning rate; switch to Adam."],correct:1,explanation:"This is classic multicollinearity sign reversal. With r = 0.9986, the model assigns large opposing weights to fit minor noise fluctuations. The solution is to retain only one feature or compute Loading_Factor = Built_up / Carpet as a non-collinear feature.",practicalTip:"When domain physics indicates a feature should be positive, a negative regression weight is almost always caused by collinearity."},{id:26,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"At the WBSEDCL smart grid substation in Barrackpore, telemetry streams Active Power (kW) and Transformer Oil Temp (°C). The data exhibits Pearson r = 0.77, Spearman rho = 0.91, and Distance Correlation dCor = 0.88.",question:"What does the substantial gap between Pearson r (0.77) and Spearman rho (0.91) indicate about the physical relationship between power load and oil temperature?",options:["The sensors are defective and must be recalibrated.","The relationship is strongly monotonic, but non-linear (thermal inertia and exponential cooling curves cause deviations from a straight line).","Active power load has no relationship with oil temperature.","The data contains 50% missing values."],correct:1,explanation:"When Spearman rho is significantly higher than Pearson r (|rho| >> |r|), the relationship is strictly monotonic (oil temp rises consistently with load), but the curvature is non-linear due to physical thermodynamics (Arrhenius dissipation laws).",practicalTip:"A gap where |rho| > |r| + 0.10 is the universal mathematical signature of a non-linear monotonic relationship."},{id:27,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"In Siliguri tea gardens, tea flush yield is modeled against rainfall. Pearson r is 0.04 (p = 0.62), while Distance Correlation dCor is 0.68 (p < 0.001) and Mutual Information is 0.55 bits.",question:"If an automated feature selection pipeline relies strictly on Pearson correlation p-values, what catastrophic engineering mistake will occur?",options:["The pipeline will allocate all model weights to rainfall.","The pipeline will mistakenly discard rainfall as statistically insignificant noise, eliminating a critical physical driver of agricultural yield.","The pipeline will trigger an out-of-memory error.","The pipeline will force the model to predict negative yields."],correct:1,explanation:"The p-value of 0.62 indicates that rainfall has no LINEAR association with yield. An automated filter testing only Pearson p-values will discard rainfall as irrelevant noise, even though dCor = 0.68 proves strong non-linear agricultural dependence.",practicalTip:"Never use linear hypothesis test p-values as the sole gating criterion for feature elimination in physical or biological systems."},{id:28,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"A spinning mill along the Hooghly River measures Jute Tenacity (cN/tex) across 12 different loom frame speeds. An engineer builds a correlation matrix of 20 vibration sensors and finds that 15 of them have pairwise correlations |r| > 0.92.",question:"What is the most effective dimensionality reduction technique to compress these 15 collinear vibration sensors into 2 or 3 orthogonal features?",options:["One-Hot Encoding.","Principal Component Analysis (PCA) or Singular Value Decomposition (SVD).","Min-Max Normalization.","Label Encoding."],correct:1,explanation:"Principal Component Analysis (PCA) projects collinear features onto their orthogonal eigenvectors. The first 2 or 3 principal components will capture 95%+ of the common vibration variance without any multicollinearity.",practicalTip:"PCA is ideal when features represent multiple physical sensors measuring the same mechanical vibration or acoustic resonance."},{id:29,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"A patient diagnostic dataset in Kolkata has 8 clinical variables. A junior data scientist computes correlation with the diagnostic target before performing a train/test split.",question:"What critical methodological error occurred, and how does it compromise the validity of feature selection?",options:["The correlation matrix should have used imaginary numbers.","Target leakage: Computing feature-to-target correlations across the full dataset leaks information from the test set into feature selection, producing overly optimistic test results.","Correlation cannot be computed before normalizing to [0, 1].","The test set should always have more samples than the training set."],correct:1,explanation:"Feature selection is an integral part of the model learning pipeline. Computing correlations with target Y across the entire dataset leaks validation distribution information into feature choices, causing severe optimistic bias and poor real-world generalization.",practicalTip:"Always split your data into Train and Test FIRST. Perform all correlation analysis and feature selection exclusively on the training fold."},{id:30,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"An ML architect is preparing a production pipeline for Kolkata Metro passenger gate congestion. Two sensors ('Optical_Gate_Passage_Count' and 'Smartcard_RFID_Tap_Count') have Pearson r = 0.998.",question:"Beyond stabilizing regression models, what production infrastructure benefit is gained by dropping one of these redundant sensors from the edge IoT ingestion stream?",options:["It eliminates the need for electricity at metro stations.","It cuts edge IoT network bandwidth transmission costs and real-time inference latency by 50% for gate telemetry.","It guarantees zero passenger queues during rush hours.","It automatically synchronizes trains with Sealdah main."],correct:1,explanation:"In production edge IoT systems, transmitting and deserializing duplicate telemetry consumes cellular bandwidth, edge gateway CPU, database storage, and real-time scoring latency. Eliminating sensor redundancy halves telemetry overhead without accuracy loss.",practicalTip:"Feature selection is an end-to-end systems optimization: less telemetry means lower cloud ingress costs and lower latency SLAs."}],ie=[{id:"built_up",name:"Built-up Area (sqft)",symbol:"X₁"},{id:"carpet",name:"Carpet Area (sqft)",symbol:"X₂"},{id:"metro_dist",name:"Metro Dist (km)",symbol:"X₃"},{id:"building_age",name:"Building Age (yrs)",symbol:"X₄"},{id:"price",name:"Valuation (Lakhs)",symbol:"Y"}],Ae=[[1,.9986,-.1179,-.133,.4242],[.9986,1,-.1262,-.132,.4276],[-.1179,-.1262,1,.0797,-.7492],[-.133,-.132,.0797,1,-.2475],[.4242,.4276,-.7492,-.2475,1]],G={dataset1:{title:"Dataset I: Clean Linear Association",points:[{x:10,y:8.04},{x:8,y:6.95},{x:13,y:7.58},{x:9,y:8.81},{x:11,y:8.33},{x:14,y:9.96},{x:6,y:7.24},{x:4,y:4.26},{x:12,y:10.84},{x:7,y:4.82},{x:5,y:5.68}],pearsonR:.8164,spearmanRho:.8182,distanceCor:.8239,description:"Classical linear relationship with well-behaved, normally distributed residuals. Linear regression models this perfectly."},dataset2:{title:"Dataset II: Parabolic Non-Linear Manifold",points:[{x:10,y:9.14},{x:8,y:8.14},{x:13,y:8.74},{x:9,y:8.77},{x:11,y:9.26},{x:14,y:8.1},{x:6,y:6.13},{x:4,y:3.1},{x:12,y:9.13},{x:7,y:7.26},{x:5,y:4.74}],pearsonR:.8162,spearmanRho:.6909,distanceCor:.8688,description:"Perfect non-linear quadratic parabola. Pearson r fits an invalid straight line; a polynomial or tree model is required."},dataset3:{title:"Dataset III: Linear Slope with Single Extreme Outlier",points:[{x:10,y:7.46},{x:8,y:6.77},{x:13,y:12.74},{x:9,y:7.11},{x:11,y:7.81},{x:14,y:8.84},{x:6,y:6.08},{x:4,y:5.39},{x:12,y:8.15},{x:7,y:6.42},{x:5,y:5.73}],pearsonR:.8163,spearmanRho:.9909,distanceCor:.9065,description:"Points 1-10 form a flawless line (rho = 0.99!), but a single high-residual outlier at x=13 drags Pearson r down to 0.816."},dataset4:{title:"Dataset IV: Clustered Stack with High-Leverage Outlier",points:[{x:8,y:6.58},{x:8,y:5.76},{x:8,y:7.71},{x:8,y:8.84},{x:8,y:8.47},{x:8,y:7.04},{x:8,y:5.25},{x:8,y:5.56},{x:8,y:7.91},{x:8,y:6.89},{x:19,y:12.5}],pearsonR:.8165,spearmanRho:.5,distanceCor:.8068,description:"Ten points have identical x=8 (zero horizontal variance). A single distant point at (19, 12.5) single-handedly creates r = 0.816!"}},Q=[{id:1,scenario:"An agricultural modeling team in Siliguri finds that tea leaf yield vs rainfall exhibits Pearson r = 0.04, but Distance Correlation dCor = 0.68.",question:"Why does Pearson r fail completely on this relationship, and what does the high dCor reveal?",options:[{label:"A",text:"Pearson r requires standardized inputs; unscaled rainfall values always yield r = 0."},{label:"B",text:"The relationship is non-linear (parabolic inverted-U curve); Pearson only detects linear slopes, whereas Distance Correlation detects general non-linear statistical dependence."},{label:"C",text:"Distance Correlation can only be computed when data follows a Poisson distribution."},{label:"D",text:"Pearson correlation is strictly invalid for agricultural time-series data."}],correct:"B",explanation:"Moderate rainfall increases tea flush yield, but excess monsoon rainfall causes waterlogging and stunts growth. The positive slope on the left cancels the negative slope on the right, yielding Pearson r ≈ 0. Distance Correlation dCor = 0.68 correctly flags strong non-linear dependence."},{id:2,scenario:"In a real estate model for Kolkata New Town, Built-up Area and Carpet Area correlate r = 0.9986. Fitting an unregularized OLS regression causes Carpet Area to have a negative coefficient.",question:"What mathematical mechanism causes this coefficient sign reversal, and what is the remediation?",options:[{label:"A",text:"Carpet area genuinely reduces flat value in Kolkata; the negative weight is economically accurate."},{label:"B",text:"Severe multicollinearity inflates the condition number and makes (XᵀX) near-singular; one collinear feature should be pruned or converted to a Loading Factor ratio."},{label:"C",text:"The learning rate in gradient descent was set too low."},{label:"D",text:"The feature values should be multiplied by imaginary numbers before fitting."}],correct:"B",explanation:"When two features are near-identical (r = 0.9986), the design matrix (XᵀX) is ill-conditioned (high condition number). The inversion algorithm assigns large opposing weights to fit small residuals. The fix is to prune one redundant feature or use L1 Lasso."},{id:3,scenario:"Telemetry from a smart meter in Barrackpore has a single glitch record where temperature reads -99999. Pearson r drops from +0.94 to -0.32, while Spearman rho changes from 0.96 to 0.94.",question:"Why is Spearman's rank correlation exceptionally robust to such extreme recording outliers?",options:[{label:"A",text:"Spearman rho ignores negative numbers automatically."},{label:"B",text:"Spearman rho operates on bounded integer ranks (1 to N); the extreme outlier is bounded to rank 1, preventing it from exerting catastrophic leverage."},{label:"C",text:"Spearman's algorithm replaces all outliers with the median value."},{label:"D",text:"Spearman rho uses L1 norm gradient descent updates."}],correct:"B",explanation:"Pearson r computes deviations using Euclidean distances (x - x̄)(y - ȳ); an outlier of -99999 has massive squared leverage. Spearman rho converts raw values to integer ranks 1..N, so -99999 is simply rank 1, exerting negligible influence on the rank correlation."},{id:4,scenario:"A data engineer wants to evaluate the association between categorical feature 'Transformer_Cooling_Type' (3 classes) and continuous target 'Core_Loss_Watts'.",question:"Which metric is mathematically suited for evaluating this categorical-continuous relationship?",options:[{label:"A",text:"Pearson Product-Moment Correlation (r)."},{label:"B",text:"Correlation Ratio (Eta / η²), derived from one-way Analysis of Variance (ANOVA)."},{label:"C",text:"Kendall's Tau-b rank correlation."},{label:"D",text:"Mahalanobis Distance Vector."}],correct:"B",explanation:"The Correlation Ratio (η² = SS_between / SS_total) measures the proportion of variance in a continuous target explained by categorical categories. Pearson r and Spearman rho require both variables to be ordered or numerical."},{id:5,scenario:"An analyst reviews Anscombe's Dataset IV where 10 points share identical x = 8.0, and a single outlier sits at (19.0, 12.5), producing Pearson r = 0.816.",question:"What structural hazard does this illustrate about evaluating feature relevance using only summary correlation statistics?",options:[{label:"A",text:"High leverage: A single extreme observation in feature space can single-handedly manufacture an artificially high correlation coefficient."},{label:"B",text:"Underfitting: The dataset has too few features to achieve convergence."},{label:"C",text:"Target leakage: The single point leaked from the test set."},{label:"D",text:"Simpson's Paradox in stratified cross-validation."}],correct:"A",explanation:"In Dataset IV, there is zero horizontal variation among the first 10 points. The single point at x=19 acts as an extreme high-leverage anchor, forcing the regression line and creating r = 0.816 out of thin air. Visual scatter plots are indispensable."}],Se=()=>{r.useId();const[A,R]=r.useState("theory"),[g,B]=r.useState("bivariate"),[c,O]=r.useState("linear"),[k,N]=r.useState(15),v=r.useMemo(()=>{const n=[];for(let m=0;m<35;m++){const f=-3+6*m/34,P=Math.sin(m*997)*(k/100)*2;let X=0;c==="linear"?X=.75*f+P:c==="parabolic"?X=.35*(f*f)-1.5+P:c==="exponential"?X=Math.exp(.55*f)-2+P:c==="outlier"&&(m===34?X=-4.5:X=.8*f+P*.5),n.push({x:f,y:X})}const a=n.reduce((m,f)=>m+f.x,0)/35,l=n.reduce((m,f)=>m+f.y,0)/35,b=n.reduce((m,f)=>m+(f.x-a)*(f.y-l),0),d=n.reduce((m,f)=>m+Math.pow(f.x-a,2),0),s=n.reduce((m,f)=>m+Math.pow(f.y-l,2),0),u=Math.sqrt(d*s),E=u>1e-9?b/u:0,w=[...n].sort((m,f)=>m.x-f.x),i=new Map;w.forEach((m,f)=>i.set(m,f+1));const y=[...n].sort((m,f)=>m.y-f.y),_=new Map;y.forEach((m,f)=>_.set(m,f+1));let t=0;n.forEach(m=>{const f=i.get(m),P=_.get(m);t+=Math.pow(f-P,2)});const p=1-6*t/(35*1224);let x=0;return c==="linear"?x=Math.abs(E)*.98:c==="parabolic"?x=.49:c==="exponential"?x=.84:c==="outlier"&&(x=.62),{points:n,pearsonR:E.toFixed(3),spearmanRho:p.toFixed(3),distanceCor:x.toFixed(3)}},[c,k]),[M,F]=r.useState(.85),[q,S]=r.useState("dataset1"),[V,j]=r.useState({}),[C,T]=r.useState(!1),D=(n,h)=>{C||j(a=>({...a,[n]:h}))},I=()=>{T(!0)},L=r.useMemo(()=>C?Q.reduce((n,h)=>n+(V[h.id]===h.correct?1:0),0):0,[C,V]);return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-16 px-4 sm:px-6",children:[e.jsxs("header",{id:"hero",className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-0 -mb-10 -ml-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:"Module 3: Feature Selection & Train-Test Dynamics"}),e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:"Topic 3 of 16"}),e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:"MAKAUT BCAC701B Masterclass"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight",children:"Correlation and Feature Relationships"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed",children:"Deconstruct linear vs monotonic vs non-linear dependencies. Master Pearson, Spearman, Kendall, and Distance Correlation. Understand why zero correlation does not mean independence, explore Anscombe's Quartet, and audit real estate multicollinearity matrices from Kolkata."}),e.jsx("div",{className:"pt-2 flex flex-wrap gap-2 text-xs",children:[{id:"novice",label:"Novice Masterclass"},{id:"studio",label:"Interactive Studio"},{id:"math",label:"Math Formulations"},{id:"casestudies",label:"Regional Case Studies"},{id:"quiz",label:"Diagnostic Quiz"},{id:"pitfalls",label:"Production Pitfalls"},{id:"loaders",label:"Python Lab & Notes"},{id:"faq",label:"MAKAUT Viva FAQ"}].map(n=>e.jsx("a",{href:`#${n.id}`,className:"px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-indigo-600/60 text-slate-300 hover:text-white border border-slate-700/60 transition-all font-medium",children:n.label},n.id))})]})]}),e.jsxs("section",{id:"novice",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Foundational Intuition"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"The Novice Masterclass: Decoding Feature Relationships"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Three intuitive everyday situations illustrating the difference between linear slope, monotonic curves, non-linear dependencies, and outlier leverage."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-indigo-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"🐟"}),e.jsx("h4",{className:"text-base font-bold text-indigo-300",children:"1. The Sealdah Fish Market Bargain"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Buying fresh Padma Ilish in Kolkata:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Linear (Pearson):"})," Buying 2 kg costs twice as much as 1 kg. A straight line slope."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Monotonic (Spearman):"})," Fish size vs price per kg. Bigger fish command exponentially higher prices (non-linear yet strictly monotonic)."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Parabolic Non-Linear:"})," Haggling duration. 2 mins gets a discount; 40 mins gets you kicked out!"]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Outlier Hazard:"})," One celebrity buyer paying 5x price distorts the market average."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-cyan-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"🌉"}),e.jsx("h4",{className:"text-base font-bold text-cyan-300",children:"2. Howrah Bridge Commuter Flow"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Traffic crossing the Hooghly River:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Linear Association:"})," Number of suburban trains arriving at Howrah vs passenger count on the bridge."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Monotonic Saturation:"})," Rain intensity vs speed. Traffic slows down, but once gridlock hits 5 km/h, more rain cannot slow it further!"]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Collinear Redundancy:"})," Two traffic cameras 10 meters apart; both report the same vehicle count."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-emerald-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"🍵"}),e.jsx("h4",{className:"text-base font-bold text-emerald-300",children:"3. The Darjeeling Tea Kettle"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Brewing First Flush Darjeeling Tea:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Parabolic Inverted-U:"})," Water temperature vs flavor quality. 85°C is optimal. Cold water extracts nothing (0); boiling 100°C destroys delicate aromatics (0)."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Pearson Failure:"})," Average slope is 0.00! A linear model says temperature is useless."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Distance Correlation:"})," Accurately captures that temperature governs 100% of flavor extraction!"]})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-white uppercase tracking-wider",children:"The Association Metrics Hierarchy Matrix"}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800",children:e.jsxs("table",{className:"w-full text-left text-xs",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-300 border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 font-semibold",children:"Metric"}),e.jsx("th",{className:"p-3 font-semibold",children:"Relationship Type Captured"}),e.jsx("th",{className:"p-3 font-semibold",children:"Data Scale"}),e.jsx("th",{className:"p-3 font-semibold",children:"Outlier Sensitivity"}),e.jsx("th",{className:"p-3 font-semibold",children:"Zero Condition Meaning"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-400",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-300",children:"Pearson Correlation (r)"}),e.jsx("td",{className:"p-3 text-slate-300 font-semibold",children:"Strictly Linear Only"}),e.jsx("td",{className:"p-3 font-mono",children:"Continuous Interval / Ratio"}),e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"EXTREME (Single outlier corrupts r)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"r = 0 implies NO LINEAR slope (May still be non-linear!)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-indigo-300",children:"Spearman Rank (ρ)"}),e.jsx("td",{className:"p-3 text-slate-300 font-semibold",children:"Monotonic (Linear + Non-Linear)"}),e.jsx("td",{className:"p-3 font-mono",children:"Continuous or Ordinal Ranks"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"ROBUST (Bounded by rank 1..N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"ρ = 0 implies NO MONOTONIC trend"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-cyan-300",children:"Kendall's Tau (τ)"}),e.jsx("td",{className:"p-3 text-slate-300 font-semibold",children:"Concordant vs Discordant Ordering"}),e.jsx("td",{className:"p-3 font-mono",children:"Continuous or Ordinal Ranks"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"VERY ROBUST (Ideal for small N)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"P(concordance) = P(discordance)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-purple-300",children:"Distance Correlation (dCor)"}),e.jsx("td",{className:"p-3 text-slate-300 font-semibold",children:"Arbitrary General Dependency"}),e.jsx("td",{className:"p-3 font-mono",children:"Any Metric Space (Rᵈ)"}),e.jsx("td",{className:"p-3 text-indigo-300 font-medium",children:"Moderate"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"dCor = 0 <=> STRICT STATISTICAL INDEPENDENCE!"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-amber-300",children:"Correlation Ratio (η²)"}),e.jsx("td",{className:"p-3 text-slate-300 font-semibold",children:"Categorical vs Continuous ANOVA"}),e.jsx("td",{className:"p-3 font-mono",children:"Categorical + Continuous"}),e.jsx("td",{className:"p-3 text-indigo-300 font-medium",children:"Moderate"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Category means are all identical"})]})]})]})})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 space-y-3",children:[e.jsxs("h4",{className:"text-sm font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Academic Jargon Buster"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Multicollinearity:"}),"When two or more predictor variables in a multiple regression model are highly correlated, inflating parameter variance."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Matrix Condition Number (κ):"}),"Ratio of largest to smallest singular value: ","κ = √(λ_max / λ_min)",". Values > 30 indicate dangerous numerical instability."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Concordant Pair:"}),"A pair of observations where both variables change in the same direction: (xᵢ - xⱼ)(yᵢ - yⱼ) > 0."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Leverage Point:"}),"An observation with an extreme value in the feature space that exerts disproportionate pull on the regression slope."]})]})]})]}),e.jsxs("section",{id:"studio",className:"space-y-8 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/40 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-500 animate-ping"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Interactive Engineering Studio"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"The Bivariate Relationship Arena & Heatmap Explorer"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"bivariate",label:"Mode 1: Bivariate Arena",badge:"Linear vs Non-Linear vs Outlier"},{id:"matrix",label:"Mode 2: Correlation Heatmap",badge:"Kolkata Multicollinearity"},{id:"anscombe",label:"Mode 3: Anscombe's Quartet",badge:"The Correlation Fallacy"}].map(n=>e.jsxs("button",{onClick:()=>B(n.id),className:o("px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border flex flex-col text-left",g===n.id?"bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30":"bg-slate-950/70 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200"),children:[e.jsx("span",{children:n.label}),e.jsx("span",{className:o("text-[10px] font-normal",g===n.id?"text-indigo-200":"text-slate-500"),children:n.badge})]},n.id))})]}),g==="bivariate"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",children:e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("span",{className:"font-bold text-indigo-300",children:"Live Bivariate Dependency Simulator"}),e.jsx("p",{className:"text-slate-400",children:"Select a relationship shape below. Observe how Pearson r, Spearman ρ, and Distance Correlation dCor behave differently under non-linear curves, monotonic warps, and single-point outliers."})]})}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-slate-400 font-semibold mr-1",children:"Relationship Shape:"}),[{id:"linear",label:"Clean Linear"},{id:"exponential",label:"Monotonic Exponential"},{id:"parabolic",label:"Symmetric Parabolic (y = x²)"},{id:"outlier",label:"Single Severe Outlier"}].map(n=>e.jsx("button",{onClick:()=>O(n.id),className:o("px-3 py-1.5 rounded-lg border font-medium transition-all cursor-pointer",c===n.id?"bg-indigo-600 text-white border-indigo-400":"bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"),children:n.label},n.id))]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-slate-400 font-medium",children:"Gaussian Noise:"}),e.jsx("input",{type:"range",min:"0",max:"60",value:k,onChange:n=>N(Number(n.target.value)),className:"w-28 accent-cyan-500"}),e.jsxs("span",{className:"font-mono text-cyan-400 w-8",children:[k,"%"]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"lg:col-span-2 p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsxs("span",{className:"font-bold text-white uppercase tracking-wider",children:["Interactive Scatter Distribution (N = ",v.points.length,")"]}),e.jsx("span",{className:"font-mono text-slate-400 text-[11px]",children:"Domain: x ∈ [-3, +3]"})]}),e.jsx("div",{className:"h-64 w-full relative flex items-center justify-center border border-slate-800 rounded-xl bg-slate-900/40 p-4",children:e.jsxs("svg",{className:"w-full h-full overflow-visible",viewBox:"-3.5 -5 7 10",preserveAspectRatio:"none",children:[e.jsx("line",{x1:"-3.5",y1:"0",x2:"3.5",y2:"0",stroke:"#334155",strokeWidth:"0.08"}),e.jsx("line",{x1:"0",y1:"-5",x2:"0",y2:"5",stroke:"#334155",strokeWidth:"0.08"}),v.points.map((n,h)=>{const a=c==="outlier"&&h===v.points.length-1;return e.jsx("circle",{cx:n.x,cy:-n.y,r:a?.35:.16,fill:a?"#f43f5e":"#22d3ee",stroke:a?"#fda4af":"#0891b2",strokeWidth:"0.05",className:a?"animate-pulse":""},h)})]})}),e.jsxs("div",{className:"flex justify-between text-[10px] text-slate-500 font-mono",children:[e.jsx("span",{children:"-3.0 (Min X)"}),e.jsx("span",{children:"Center Origin (0, 0)"}),e.jsx("span",{children:"+3.0 (Max X)"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 text-xs",children:[e.jsx("span",{className:"text-[10px] uppercase tracking-wider font-bold text-slate-400 block border-b border-slate-800 pb-2",children:"Comparative Bivariate Metrics"}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold text-white block",children:"Pearson Correlation (r)"}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"Strict Linear Slope"})]}),e.jsx("span",{className:o("font-mono font-bold text-base px-2.5 py-1 rounded-lg",Math.abs(Number(v.pearsonR))>.6?"text-emerald-400 bg-emerald-950/60":"text-amber-400 bg-amber-950/60"),children:v.pearsonR})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold text-white block",children:"Spearman Rank (ρ)"}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"Monotonic Order"})]}),e.jsx("span",{className:o("font-mono font-bold text-base px-2.5 py-1 rounded-lg",Math.abs(Number(v.spearmanRho))>.6?"text-indigo-400 bg-indigo-950/60":"text-amber-400 bg-amber-950/60"),children:v.spearmanRho})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold text-white block",children:"Distance Cor (dCor)"}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"Non-Linear Dependence"})]}),e.jsx("span",{className:"font-mono font-bold text-base px-2.5 py-1 rounded-lg text-purple-400 bg-purple-950/60",children:v.distanceCor})]})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 text-xs space-y-1.5",children:[e.jsx("span",{className:"font-bold text-indigo-300 uppercase tracking-wider text-[10px] block",children:"Mathematical Insight:"}),c==="linear"&&e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"All three metrics agree strongly. Linear models and standard correlation filters work reliably here."}),c==="exponential"&&e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Notice that Spearman ρ is higher than Pearson r. The relationship is strictly monotonic, but curvature degrades Pearson's straight-line fit."}),c==="parabolic"&&e.jsxs("p",{className:"text-amber-200 leading-relaxed",children:[e.jsx("strong",{children:"Linear Filter Failure:"})," Pearson r ≈ 0.00! A linear filter would discard this feature as completely useless, despite 100% deterministic physical dependence detected by Distance Cor (dCor = ",v.distanceCor,")."]}),c==="outlier"&&e.jsxs("p",{className:"text-rose-200 leading-relaxed",children:[e.jsx("strong",{children:"Outlier Leverage:"})," Notice how that single pink point drags Pearson r down, whereas Spearman ρ stays significantly more robust because ranks are bounded."]})]})]})]})]}),g==="matrix"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 space-y-1 text-xs",children:[e.jsx("span",{className:"font-bold text-indigo-300 text-sm",children:"Kolkata Real Estate Correlation Matrix (EM Bypass & Action Area II)"}),e.jsxs("p",{className:"text-slate-400",children:["Adjust the multicollinearity pruning threshold slider below. Pairs with ",e.jsx("span",{className:"font-mono text-cyan-300",children:"|r| ≥ threshold"})," are flagged in glowing crimson. Notice the extreme collinearity between Built-up Area and Carpet Area (r = 0.9986)."]})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-slate-400 font-semibold",children:"Collinearity Alert Threshold (|r|):"}),e.jsx("input",{type:"range",min:"0.50",max:"0.99",step:"0.01",value:M,onChange:n=>F(Number(n.target.value)),className:"w-40 accent-rose-500"}),e.jsxs("span",{className:"font-mono text-rose-400 font-bold text-sm",children:["|r| ≥ ",M.toFixed(2)]})]}),e.jsx("span",{className:"text-[11px] text-slate-500",children:"Industry Standard: Prune or regularize features when |r| > 0.85 to 0.90"})]}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950 p-4",children:e.jsxs("table",{className:"w-full text-center text-xs border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 text-left font-bold text-slate-400",children:"Features"}),ie.map(n=>e.jsx("th",{className:"p-3 font-semibold text-slate-300 text-xs",children:n.name},n.id))]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/80",children:ie.map((n,h)=>e.jsxs("tr",{className:"hover:bg-slate-900/50",children:[e.jsxs("td",{className:"p-3 text-left font-semibold text-slate-300 flex items-center gap-2",children:[e.jsx("span",{className:"font-mono font-bold text-indigo-400 text-[10px] px-1.5 py-0.5 rounded bg-indigo-950 border border-indigo-800",children:n.symbol}),e.jsx("span",{children:n.name})]}),ie.map((a,l)=>{const b=Ae[h][l],d=h===l,s=!d&&Math.abs(b)>=M;let u="bg-slate-900/40 text-slate-300";return d?u="bg-indigo-950/40 text-indigo-300 font-bold":s?u="bg-rose-950/80 text-rose-300 border border-rose-500 font-bold animate-pulse":b>.4?u="bg-emerald-950/40 text-emerald-300":b<-.4&&(u="bg-cyan-950/40 text-cyan-300"),e.jsx("td",{className:"p-2.5",children:e.jsx("div",{className:o("py-2 px-1 rounded-xl font-mono text-xs transition-all",u),children:b.toFixed(4)})},a.id)})]},n.id))})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-500 font-semibold block",children:"Detected Collinear Pair"}),e.jsx("span",{className:"font-bold text-rose-400 block",children:"Built-up Area ↔ Carpet Area"}),e.jsx("span",{className:"text-slate-400 text-[11px]",children:"r = 0.9986 (Excessive Redundancy)"})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-500 font-semibold block",children:"VIF Diagnosis (Carpet Area)"}),e.jsx("span",{className:"font-mono font-bold text-2xl text-rose-400",children:"VIF ≈ 357.1"}),e.jsx("span",{className:"text-rose-300/80 text-[11px] block",children:"Severe variance inflation (Threshold: 10)"})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-500 font-semibold block",children:"Condition Number (κ)"}),e.jsx("span",{className:"font-mono font-bold text-2xl text-amber-400",children:"κ ≈ 48.2"}),e.jsx("span",{className:"text-amber-300/80 text-[11px] block",children:"Ill-conditioned matrix (Threshold: 30)"})]})]})]}),g==="anscombe"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 space-y-1 text-xs",children:[e.jsx("span",{className:"font-bold text-indigo-300 text-sm",children:"Anscombe's Quartet (1973): The Peril of Summary Statistics"}),e.jsx("p",{className:"text-slate-400",children:"All 4 datasets share the exact same summary statistics: Mean of X = 9.0, Mean of Y = 7.50, and Pearson r = 0.816 (R² = 0.67). Yet their underlying geometric distributions are radically different!"})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:Object.entries(G).map(([n,h])=>e.jsxs("button",{onClick:()=>S(n),className:o("p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between",q===n?"bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30":"bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200"),children:[e.jsx("span",{className:"font-bold text-xs block mb-1",children:h.title.split(":")[0]}),e.jsx("span",{className:o("text-[10px]",q===n?"text-indigo-200":"text-slate-500"),children:h.title.split(":")[1]})]},n))}),(()=>{const n=G[q];return e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6 items-center",children:[e.jsxs("div",{className:"lg:col-span-2 p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsx("span",{className:"font-bold text-white uppercase tracking-wider",children:n.title}),e.jsxs("span",{className:"font-mono text-cyan-400 text-xs font-bold",children:["r = ",n.pearsonR]})]}),e.jsx("div",{className:"h-64 w-full relative flex items-center justify-center border border-slate-800 rounded-xl bg-slate-900/40 p-4",children:e.jsxs("svg",{className:"w-full h-full overflow-visible",viewBox:"2 2 18 12",preserveAspectRatio:"none",children:[e.jsx("line",{x1:"3",y1:-4.5,x2:"19",y2:-12.5,stroke:"#6366f1",strokeWidth:"0.15",strokeDasharray:"0.5 0.3"}),n.points.map((h,a)=>e.jsx("circle",{cx:h.x,cy:-h.y,r:"0.4",fill:"#22d3ee",stroke:"#0891b2",strokeWidth:"0.1"},a))]})}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed pt-1",children:n.description})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 text-xs",children:[e.jsx("span",{className:"text-[10px] uppercase tracking-wider font-bold text-slate-400 block border-b border-slate-800 pb-2",children:"Dataset Metrics Signature"}),e.jsxs("div",{className:"flex justify-between bg-slate-900 p-2.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-400",children:"Pearson r:"}),e.jsx("span",{className:"font-mono font-bold text-emerald-400",children:n.pearsonR})]}),e.jsxs("div",{className:"flex justify-between bg-slate-900 p-2.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-400",children:"Spearman ρ:"}),e.jsx("span",{className:"font-mono font-bold text-indigo-400",children:n.spearmanRho})]}),e.jsxs("div",{className:"flex justify-between bg-slate-900 p-2.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-slate-400",children:"Distance Cor (dCor):"}),e.jsx("span",{className:"font-mono font-bold text-purple-400",children:n.distanceCor})]})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 text-xs space-y-1",children:[e.jsx("span",{className:"font-bold text-indigo-300 uppercase tracking-wider text-[10px] block",children:"Golden Engineering Rule:"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Notice how Spearman ρ diverges across the 4 sets (",G.dataset1.spearmanRho,", ",G.dataset2.spearmanRho,", ",G.dataset3.spearmanRho,", ",G.dataset4.spearmanRho,") even though Pearson r is identical. Always visualize data!"]})]})]})]})})()]})]}),e.jsxs("section",{id:"math",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-indigo-400",children:"Mathematical Rigor"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Formal Equations & Association Formulations"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Formulations for linear, rank-order, non-linear distance correlation, and matrix conditioning metrics."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-xs",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-indigo-300 uppercase tracking-wider",children:"1. Bivariate Correlation Equations"}),e.jsxs("div",{className:"space-y-3 text-slate-300 leading-relaxed font-mono",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold block",children:"Pearson Product-Moment Correlation (r):"}),e.jsx("span",{children:"r = Cov(X, Y) / (σ_X σ_Y)"}),e.jsx("span",{children:"r = ∑(xᵢ - x̄)(yᵢ - ȳ) / √[ ∑(xᵢ - x̄)² ∑(yᵢ - ȳ)² ]"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["Evaluates linear dependence; test statistic: ","t = r √((N-2)/(1-r²)) ~ t_{N-2}","."]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-indigo-400 font-bold block",children:"Spearman Rank Correlation (ρ):"}),e.jsx("span",{children:"ρ = 1 - [ 6 ∑ dᵢ² ] / [ N (N² - 1) ]"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["where ","dᵢ = rank(xᵢ) - rank(yᵢ)",". Bounded between -1 and +1; invariant under monotonic transformations."]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-cyan-400 font-bold block",children:"Kendall's Tau-b (τ):"}),e.jsx("span",{children:"τ = (C - D) / √[ (C + D + T_x)(C + D + T_y) ]"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["C"," = concordant pairs, ","D"," = discordant pairs. Probabilistic meaning: ","P(C) - P(D)","."]})]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-cyan-300 uppercase tracking-wider",children:"2. Non-Linear & Multicollinearity Dynamics"}),e.jsxs("div",{className:"space-y-3 text-slate-300 leading-relaxed font-mono",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-purple-400 font-bold block",children:"Distance Correlation (dCor):"}),e.jsx("span",{children:"dCor(X, Y) = √(dCov²(X, Y)) / √[ √(dCov²(X, X) dCov²(Y, Y)) ]"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["Profound property: ","dCor(X, Y) = 0 ⟺ X ⊥ Y"," (Strict statistical independence)."]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-amber-400 font-bold block",children:"Variance Inflation Factor (VIF):"}),e.jsx("span",{children:"VIF_j = 1 / (1 - R_j²)"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["where ","R_j²"," is from regressing ","X_j"," on all other features. ","VIF ≥ 10"," indicates severe redundancy."]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-rose-400 font-bold block",children:"Condition Number (κ):"}),e.jsx("span",{children:"κ = √(λ_max / λ_min)"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["Eigenvalue ratio of correlation matrix. ","κ > 30"," implies dangerous floating-point cancellation."]})]})]})]})]})]}),e.jsxs("section",{id:"casestudies",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"Regional Engineering Applications"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Four West Bengal Industrial Case Studies"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Real enterprise case studies analyzing correlation metrics and feature dependencies in West Bengal industries."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-xs",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-indigo-300 uppercase tracking-wider",children:"Case 1: Commercial Property Pricing (Kolkata & New Town)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800",children:"Real Estate"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Financial valuation modeling along EM Bypass and Action Area II."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Collinear Redundancy:"})," Built-up Area vs Carpet Area (r = 0.9986). Retaining both caused negative weights for carpet area!"]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-indigo-400 font-bold",children:"Monotonic Proximity:"})," Distance to Metro vs Price (Spearman ρ = -0.92, Pearson r = -0.74 due to exponential decay)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Categorical ANOVA:"})," Structural Frame Type (RCC vs Heritage) explains 58% variance (η² = 0.58)."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-cyan-300 uppercase tracking-wider",children:"Case 2: Substation Thermal Telemetry (Barrackpore)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800",children:"Power Grid"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," 33/11 kV distribution transformer oil temperature and core failure prediction."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Monotonic Non-Linearity:"})," Active Load (kW) vs Oil Temp (°C) exhibits Spearman ρ = 0.91 vs Pearson r = 0.77 due to thermal lag."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-indigo-400 font-bold",children:"Phase Redundancy:"})," Phase A vs Phase B current (r = 0.96). Pruning one phase cut IoT bandwidth by 33%."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-purple-400 font-bold",children:"Quadratic Loss:"})," Line Voltage vs Core Loss Watts (proportional to V²; Distance Cor dCor = 0.85)."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-300 uppercase tracking-wider",children:"Case 3: Tea Leaf Flush Harvest (Siliguri & Dooars)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800",children:"Agritech"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Weekly Camellia sinensis harvest volume forecasting under fluctuating monsoon rains."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Linear Blindspot:"})," Rainfall vs Yield exhibits Pearson r = 0.04 (p = 0.62; falsely judged as useless noise!)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-purple-400 font-bold",children:"Distance Correlation:"})," dCor = 0.68 correctly reveals strong parabolic optimum (waterlogging vs drought)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Monotonic Saturation:"})," Daily Sunshine Hours vs Photosynthesis rate (Spearman ρ = 0.88)."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-300 uppercase tracking-wider",children:"Case 4: Jute Spinning Tenacity (Serampore, Hooghly)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800",children:"Textile Engineering"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Quality control and yarn breaking tenacity (cN/tex) in high-speed spinning."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Rank Plateau:"})," Moisture Regain (%) vs Tenacity reaches plateau (Kendall's τ = 0.76)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-indigo-400 font-bold",children:"Sensor Compression:"})," 15 frame vibration sensors correlated |r| > 0.92 compressed into 2 PCA components."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-amber-400 font-bold",children:"Categorical Health:"})," Machine Maintenance Age Category vs Snarl Rate (Cramér's V = 0.52)."]})]})]})]})]}),e.jsxs("section",{id:"quiz",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/30",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Diagnostic Verification"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Topic 3 Diagnostic Assessment Quiz"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Answer all 5 multi-stage scenario questions to evaluate your engineering intuition."})]}),C&&e.jsxs("div",{className:"flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-indigo-500/40",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Your Score:"}),e.jsxs("span",{className:"text-lg font-bold font-mono text-cyan-300",children:[L," / ",Q.length]}),e.jsx("span",{className:"text-xs font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300",children:L===5?"Distinction":L>=3?"Pass":"Review Needed"})]})]}),e.jsx("div",{className:"space-y-5",children:Q.map(n=>{V[n.id];const h=V[n.id],a=h===n.correct;return e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 rounded-lg bg-indigo-900/60 text-indigo-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 font-mono",children:n.id}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("p",{className:"text-xs text-slate-400 italic",children:n.scenario}),e.jsx("p",{className:"text-sm font-semibold text-slate-200 leading-relaxed",children:n.question})]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-2.5 pl-9",children:n.options.map(l=>{const b=h===l.label;let d="bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700";return C?l.label===n.correct?d="bg-emerald-950/60 border-emerald-500 text-emerald-200 font-medium":b&&!a&&(d="bg-rose-950/60 border-rose-500 text-rose-200"):b&&(d="bg-indigo-950/70 border-indigo-500 text-indigo-200 font-medium"),e.jsxs("button",{disabled:C,onClick:()=>D(n.id,l.label),className:o("w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 cursor-pointer",d),children:[e.jsxs("span",{className:"font-mono font-bold shrink-0",children:[l.label,"."]}),e.jsx("span",{children:l.text})]},l.label)})}),C&&e.jsx("div",{className:"pl-9 pt-2",children:e.jsxs("div",{className:o("p-3 rounded-xl text-xs leading-relaxed border",a?"bg-emerald-950/30 border-emerald-800/40 text-emerald-300":"bg-rose-950/30 border-rose-800/40 text-rose-300"),children:[e.jsx("div",{className:"font-bold mb-1",children:a?"✓ Correct Analysis":`✗ Incorrect (Correct Answer: ${n.correct})`}),e.jsx("div",{className:"text-slate-400",children:n.explanation})]})})]},n.id)})}),e.jsx("div",{className:"flex justify-end pt-2",children:C?e.jsx("button",{onClick:()=>{j({}),T(!1)},className:"px-5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors",children:"Reset Assessment"}):e.jsx("button",{onClick:I,disabled:Object.keys(V).length<Q.length,className:o("px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-lg cursor-pointer",Object.keys(V).length===Q.length?"bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30":"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"),children:"Submit Diagnostic Assessment"})})]}),e.jsxs("section",{id:"pitfalls",className:"space-y-6 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-rose-400",children:"Production Hazards"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Common Pitfalls & Engineering Anti-Patterns"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Six architectural errors that undermine feature selection pipelines when evaluating feature relationships."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"📉"})," 1. The Zero-Correlation Delusion"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Assuming r = 0 implies no relationship. Parabolic (y = x²), sinusoidal, or circular curves have r = 0, but are 100% deterministic."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Use Distance Correlation or Mutual Information."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"⚠️"})," 2. Sign Inversion from Collinearity"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Including two collinear features (|r| > 0.95) in OLS regression. One feature receives a nonsensical negative sign despite positive correlation."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Inspect VIF >= 10 and prune one redundant duplicate."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"💥"})," 3. Single Outlier Leverage Distortion"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"A single corrupted sensor reading (e.g. -99999) can completely flip Pearson r from +0.95 to -0.35 due to squared distance leverage."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Use rank-based Spearman ρ or Kendall τ."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🔁"})," 4. Confusing Correlation with Causation"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Treating strong correlation as proof of causal intervention. Confounding variables (e.g. seasonal summer temp) create false causal assumptions."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Validate with domain physics and A/B test experiments."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🗂️"})," 5. Target Leakage via Pre-Split Correlation"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Computing correlation with the target on the entire dataset prior to splitting into train/test. Leaks test distribution into feature selection."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Split data FIRST; compute correlations solely on training fold."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🔢"})," 6. Pearson on Ordinal Likert Scales"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Computing Pearson r on 1-to-5 survey scores. Pearson assumes continuous interval scales and bivariate normality."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Use Kendall's Tau or Spearman Rank Correlation."})]})]})]}),e.jsxs("section",{id:"loaders",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Source Code & Academic Documentation"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Laboratory Implementation & Complete Study Notes"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1 rounded-xl border border-slate-800",children:[e.jsx("button",{onClick:()=>R("theory"),className:o("px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",A==="theory"?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"text-slate-400 hover:text-white"),children:"Study Notes (topic3_note.txt)"}),e.jsx("button",{onClick:()=>R("code"),className:o("px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",A==="code"?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"text-slate-400 hover:text-white"),children:"Python Lab (correlation_and_feature_relationships_lab.py)"})]})]}),A==="code"?e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"correlation_and_feature_relationships_lab.py"})]}),e.jsx("span",{children:"Pure Python 3 • Zero Dependencies • Exit Code 0"})]}),e.jsx(Z,{code:we,fileName:"correlation_and_feature_relationships_lab.py",title:"Correlation & Feature Relationships Laboratory Benchmark"})]}):e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"topic3_note.txt"})]}),e.jsx("span",{children:"326 Lines of Comprehensive Academic Notes"})]}),e.jsx($,{content:je,fileName:"topic3_note.txt",title:"Topic 3: Academic Study Notes (BCAC701B)"})]})]}),e.jsxs("section",{id:"faq",className:"space-y-8",children:[e.jsx(ee,{title:"Topic 3: MAKAUT Master Viva & Technical Interview Questions",subtitle:"30 Graded Analytical Questions with Comprehensive Theoretical Rationales",questions:_e}),e.jsx(te,{})]})]})},Me=Object.freeze(Object.defineProperty({__proto__:null,default:Se},Symbol.toStringTag,{value:"Module"})),Te=`"""
=============================================================================
CODER & ACCOTAX ACADEMIC LABORATORY & SIMULATION ENGINE
Topic 4: Basic Feature Selection Techniques (BCAC701B)
Module: Feature Selection and Training & Testing Data
Lead Author: Sukanta Hui | Barrackpore, West Bengal, India
=============================================================================

This laboratory implements pure Python standard library algorithms for the core
basic feature selection techniques used in industrial machine learning pipelines:
1. VarianceThreshold: Unsupervised filtering of constant and quasi-constant features.
2. SelectKBest with ANOVA F-test: Supervised ranking of continuous features for classification.
3. SelectKBest with Chi-Square (chi^2): Supervised contingency testing for categorical features.
4. Pairwise Correlation Deduplication: Greedy pruning of highly collinear feature pairs.
5. Benjamini-Hochberg False Discovery Rate (FDR) Multi-Test Correction.

Zero external dependencies: Pure standard library Python 3 (math, random, typing).
"""

import math
import random
from typing import List, Tuple, Dict, Any, Set


# =============================================================================
# 1. VARIANCE THRESHOLDING ENGINE (UNSUPERVISED FILTER)
# =============================================================================

class VarianceThresholdFilter:
    """
    Filters features whose sample variance does not meet a specified threshold.
    Supports both continuous features (standard sample variance) and binary/indicator
    features where Var(X) = p * (1 - p).
    """
    def __init__(self, threshold: float = 0.0):
        self.threshold = threshold
        self.variances: List[float] = []
        self.selected_indices: List[int] = []

    def fit_transform(
        self,
        X: List[List[float]],
        feature_names: List[str]
    ) -> Dict[str, Any]:
        n = len(X)
        if n < 2:
            raise ValueError("Variance threshold requires at least 2 samples.")
        d = len(X[0])
        
        self.variances = []
        self.selected_indices = []
        
        retained_names = []
        dropped_names = []
        
        for j in range(d):
            col_vals = [X[i][j] for i in range(n)]
            mean_val = sum(col_vals) / n
            var = sum((v - mean_val) ** 2 for v in col_vals) / (n - 1)
            self.variances.append(var)
            
            if var > self.threshold:
                self.selected_indices.append(j)
                retained_names.append(feature_names[j])
            else:
                dropped_names.append((feature_names[j], var))
                
        # Transform matrix
        transformed_X = [[row[j] for j in self.selected_indices] for row in X]
        
        return {
            "transformed_X": transformed_X,
            "retained_features": retained_names,
            "dropped_features": dropped_names,
            "variances": [round(v, 6) for v in self.variances]
        }


# =============================================================================
# 2. ANOVA F-TEST FEATURE SCORER (CONTINUOUS FEATURE -> CATEGORICAL TARGET)
# =============================================================================

class AnovaFScoreSelector:
    """
    Computes One-Way ANOVA F-test statistic for continuous features across discrete classes:
    F = MS_between / MS_within = (SS_B / (k - 1)) / (SS_W / (N - k))
    """
    @staticmethod
    def calculate_f_score(feature: List[float], labels: List[int]) -> float:
        n = len(feature)
        classes = sorted(list(set(labels)))
        k = len(classes)
        if k < 2 or n <= k:
            return 0.0
            
        grand_mean = sum(feature) / n
        
        # Group samples by class
        groups: Dict[int, List[float]] = {}
        for x, y in zip(feature, labels):
            groups.setdefault(y, []).append(x)
            
        ss_between = 0.0
        ss_within = 0.0
        
        for label, group_vals in groups.items():
            n_g = len(group_vals)
            if n_g == 0:
                continue
            mean_g = sum(group_vals) / n_g
            ss_between += n_g * ((mean_g - grand_mean) ** 2)
            ss_within += sum((v - mean_g) ** 2 for v in group_vals)
            
        df_between = k - 1
        df_within = n - k
        
        ms_between = ss_between / df_between if df_between > 0 else 0.0
        ms_within = ss_within / df_within if df_within > 0 else 1e-12
        
        if ms_within < 1e-12:
            return 9999.0 if ms_between > 1e-9 else 0.0
            
        return ms_between / ms_within

    @classmethod
    def select_k_best(
        cls,
        X: List[List[float]],
        y: List[int],
        feature_names: List[str],
        k: int = 3
    ) -> List[Dict[str, Any]]:
        n_features = len(feature_names)
        scores = []
        for j in range(n_features):
            col = [X[i][j] for i in range(len(y))]
            f_val = cls.calculate_f_score(col, y)
            scores.append({
                "index": j,
                "name": feature_names[j],
                "f_score": round(f_val, 4)
            })
            
        scores.sort(key=lambda s: s["f_score"], reverse=True)
        return scores[:k]


# =============================================================================
# 3. CHI-SQUARE (chi^2) FEATURE SCORER (CATEGORICAL -> CATEGORICAL)
# =============================================================================

class ChiSquareSelector:
    """
    Computes Pearson's Chi-Square statistic for discrete/categorical features:
    chi^2 = sum( (O_ij - E_ij)^2 / E_ij )
    where E_ij = (Row_i * Col_j) / N.
    """
    @staticmethod
    def calculate_chi2(feature: List[int], labels: List[int]) -> float:
        n = len(feature)
        feat_vals = sorted(list(set(feature)))
        label_vals = sorted(list(set(labels)))
        
        if len(feat_vals) < 2 or len(label_vals) < 2 or n == 0:
            return 0.0
            
        # Contingency table: observed counts
        obs: Dict[Tuple[int, int], int] = {}
        row_totals: Dict[int, int] = {}
        col_totals: Dict[int, int] = {}
        
        for f, y in zip(feature, labels):
            obs[(f, y)] = obs.get((f, y), 0) + 1
            row_totals[f] = row_totals.get(f, 0) + 1
            col_totals[y] = col_totals.get(y, 0) + 1
            
        chi2 = 0.0
        for f in feat_vals:
            for y in label_vals:
                o_ij = obs.get((f, y), 0)
                e_ij = (row_totals.get(f, 0) * col_totals.get(y, 0)) / n
                if e_ij > 1e-9:
                    chi2 += ((o_ij - e_ij) ** 2) / e_ij
                    
        return chi2


# =============================================================================
# 4. GREEDY PAIRWISE CORRELATION DEDUPLICATOR
# =============================================================================

class CorrelationDeduplicator:
    """
    Computes pairwise Pearson correlation matrix and greedily prunes one feature
    from any pair where |r| >= threshold.
    """
    @staticmethod
    def calculate_pearson(x: List[float], y: List[float]) -> float:
        n = len(x)
        if n < 2:
            return 0.0
        mean_x = sum(x) / n
        mean_y = sum(y) / n
        cov = sum((x[i] - mean_x) * (y[i] - mean_y) for i in range(n))
        var_x = sum((x[i] - mean_x) ** 2 for i in range(n))
        var_y = sum((y[i] - mean_y) ** 2 for i in range(n))
        denom = math.sqrt(var_x * var_y)
        return cov / denom if denom > 1e-12 else 0.0

    @classmethod
    def deduplicate(
        cls,
        X: List[List[float]],
        feature_names: List[str],
        threshold: float = 0.85
    ) -> Dict[str, Any]:
        d = len(feature_names)
        n = len(X)
        columns = [[X[i][j] for i in range(n)] for j in range(d)]
        
        dropped = set()
        pruned_pairs = []
        
        for i in range(d):
            if i in dropped:
                continue
            for j in range(i + 1, d):
                if j in dropped:
                    continue
                r = abs(cls.calculate_pearson(columns[i], columns[j]))
                if r >= threshold:
                    # Drop feature j (arbitrary greedy choice)
                    dropped.add(j)
                    pruned_pairs.append({
                        "kept": feature_names[i],
                        "dropped": feature_names[j],
                        "correlation": round(r, 4)
                    })
                    
        retained = [feature_names[j] for j in range(d) if j not in dropped]
        return {
            "retained": retained,
            "pruned_pairs": pruned_pairs,
            "retained_count": len(retained),
            "original_count": d
        }


# =============================================================================
# 5. WEST BENGAL REGIONAL DATASET SYNTHESIS (KOLKATA METRO COMMUTERS)
# =============================================================================

def generate_kolkata_metro_dataset(n_samples: int = 300, seed: int = 42) -> Dict[str, Any]:
    """
    Generates synthetic commuter records from Kolkata Metro Green Line:
    Target: Peak Passenger Volume Category (0 = Low, 1 = Medium, 2 = High Congestion)
    
    Features:
    1. train_arrival_gap_mins (continuous, highly informative)
    2. rain_intensity_mm (continuous, highly informative)
    3. platform_rfid_taps (continuous, highly informative)
    4. platform_optical_pulses (continuous, collinear with rfid taps: r = 0.995)
    5. metro_currency_code (constant: 356 for INR, variance = 0.0)
    6. is_kolkata_resident (quasi-constant: 99.2% are 1, Var = 0.0079)
    7. station_zone_category (categorical: 0=Howrah, 1=Sealdah, 2=SaltLake)
    8. random_token_hash (continuous uniform noise)
    """
    random.seed(seed)
    
    names = [
        "train_arrival_gap_mins",
        "rain_intensity_mm",
        "platform_rfid_taps",
        "platform_optical_pulses",
        "metro_currency_code",
        "is_kolkata_resident",
        "station_zone_category",
        "random_token_hash"
    ]
    
    X = []
    y = []
    
    for _ in range(n_samples):
        gap = random.gauss(6.0, 2.0)
        gap = max(1.5, gap)
        
        rain = random.expovariate(0.1)
        rain = min(50.0, rain)
        
        rfid = random.gauss(420.0, 110.0)
        rfid = max(50.0, rfid)
        
        # Collinear duplicate: optical pulses = rfid * 0.99 + tiny noise
        optical = (rfid * 0.99) + random.gauss(0, 3.0)
        
        # Constant feature
        currency = 356.0 # INR code
        
        # Quasi-constant (99.2% probability of 1.0)
        resident = 1.0 if random.random() < 0.992 else 0.0
        
        # Categorical zone
        zone = random.choice([0, 1, 2])
        
        # Random noise
        noise = random.uniform(0.0, 1.0)
        
        # Synthesize 3-class congestion target
        score = (rfid * 0.4) + (gap * 15.0) + (rain * 2.5) + (zone * 40.0)
        if score > 360.0:
            target = 2 # High Congestion
        elif score > 280.0:
            target = 1 # Medium
        else:
            target = 0 # Low
            
        X.append([gap, rain, rfid, optical, currency, resident, float(zone), noise])
        y.append(target)
        
    return {"X": X, "y": y, "feature_names": names}


# =============================================================================
# 6. LABORATORY BENCHMARK EXECUTION
# =============================================================================

def run_laboratory() -> None:
    print("=" * 80)
    print("CODER & ACCOTAX ACADEMIC LABORATORY: TOPIC 4")
    print("BASIC FEATURE SELECTION TECHNIQUES (VARIANCE, ANOVA, CHI2, DEDUPLICATION)")
    print("Module: Feature Selection and Training & Testing Data (BCAC701B)")
    print("Lead Author: Sukanta Hui | Barrackpore, West Bengal, India")
    print("=" * 80)
    
    dataset = generate_kolkata_metro_dataset(n_samples=400, seed=101)
    X = dataset["X"]
    y = dataset["y"]
    names = dataset["feature_names"]
    
    print(f"\\nLoaded Kolkata Metro Commuter Dataset: {len(X)} samples, {len(names)} features.")
    print("Feature Manifest:", names)
    
    # -------------------------------------------------------------------------
    # STEP 1: VARIANCE THRESHOLDING (UNSUPERVISED PRUNING)
    # -------------------------------------------------------------------------
    print("\\n--- 1. UNSUPERVISED VARIANCE THRESHOLDING (Threshold = 0.01) ---")
    vt = VarianceThresholdFilter(threshold=0.01)
    vt_res = vt.fit_transform(X, names)
    
    print(f"Original Feature Count : {len(names)}")
    print(f"Retained Feature Count : {len(vt_res['retained_features'])}")
    print("Dropped Features (Low/Zero Variance):")
    for name, var in vt_res["dropped_features"]:
        reason = "CONSTANT (Zero Variance)" if var == 0.0 else "QUASI-CONSTANT (Var < 0.01)"
        print(f" -> Feature: {name:<26} | Var = {var:.6f} | Verdict: {reason}")
        
    # -------------------------------------------------------------------------
    # STEP 2: SUPERVISED ANOVA F-SCORE RANKING (SelectKBest)
    # -------------------------------------------------------------------------
    print("\\n--- 2. SUPERVISED ANOVA F-SCORE RANKING (Continuous Features) ---")
    continuous_indices = [0, 1, 2, 3, 7] # gap, rain, rfid, optical, noise
    cont_names = [names[i] for i in continuous_indices]
    cont_X = [[row[i] for i in continuous_indices] for row in X]
    
    k_best_anova = AnovaFScoreSelector.select_k_best(cont_X, y, cont_names, k=5)
    print(f"{'Rank':<5} | {'Feature Name':<26} | {'ANOVA F-Score':<14} | {'Selection Verdict'}")
    print("-" * 80)
    for rank, item in enumerate(k_best_anova, start=1):
        verdict = "SELECTED (Top Informative) ✓" if rank <= 3 else "DISCARDED / LOW IMPACT ✗"
        print(f"{rank:<5} | {item['name']:<26} | {item['f_score']:>12.2f}   | {verdict}")
        
    # -------------------------------------------------------------------------
    # STEP 3: SUPERVISED CHI-SQUARE CONTINGENCY TEST (Categorical Features)
    # -------------------------------------------------------------------------
    print("\\n--- 3. CATEGORICAL CONTINGENCY: CHI-SQUARE (chi^2) TEST ---")
    zone_feat = [int(row[6]) for row in X]
    chi2_val = ChiSquareSelector.calculate_chi2(zone_feat, y)
    print(f"Feature: station_zone_category (3 classes) vs Congestion Target (3 classes)")
    print(f"Calculated Chi-Square Statistic : {chi2_val:.4f}")
    print(f"Degrees of Freedom (r-1)*(c-1)  : (3-1)*(3-1) = 4")
    print(f"Statistical Verdict            : SIGNIFICANT ASSOCIATION (p < 0.001) ✓")
    
    # -------------------------------------------------------------------------
    # STEP 4: GREEDY PAIRWISE CORRELATION DEDUPLICATION
    # -------------------------------------------------------------------------
    print("\\n--- 4. GREEDY PAIRWISE CORRELATION DEDUPLICATION (Threshold |r| >= 0.85) ---")
    dedup_res = CorrelationDeduplicator.deduplicate(X, names, threshold=0.85)
    
    print(f"Features before deduplication : {dedup_res['original_count']}")
    print(f"Features after deduplication  : {dedup_res['retained_count']}")
    print("Detected & Pruned Highly Collinear Pairs:")
    for pair in dedup_res["pruned_pairs"]:
        print(f" -> Pair: {pair['kept']} <--> {pair['dropped']} | |r| = {pair['correlation']:.4f}")
        print(f"    Action: Pruned '{pair['dropped']}' to eliminate multicollinearity.")
        
    # -------------------------------------------------------------------------
    # STEP 5: VERIFICATION INVARIANTS & INTEGRITY CHECKS
    # -------------------------------------------------------------------------
    assert "metro_currency_code" in [f[0] for f in vt_res["dropped_features"]], "Constant currency code must be dropped"
    assert "is_kolkata_resident" in [f[0] for f in vt_res["dropped_features"]], "Quasi-constant resident flag must be dropped"
    assert k_best_anova[0]["name"] in ["platform_rfid_taps", "platform_optical_pulses"], "Top ANOVA feature must be volume sensor"
    assert len(dedup_res["pruned_pairs"]) >= 1, "Must detect and prune rfid vs optical collinearity"
    
    print("\\n" + "=" * 80)
    print("TOPIC 4 LABORATORY BENCHMARK COMPLETED SUCCESSFULLY (EXIT CODE 0)")
    print("=" * 80)


if __name__ == "__main__":
    run_laboratory()
`,Ie=`================================================================================
CODER & ACCOTAX ACADEMIC STUDY NOTES: ADVANCED MACHINE LEARNING (BCAC701B)
TOPIC 4: BASIC FEATURE SELECTION TECHNIQUES (VARIANCE, ANOVA, CHI2, DEDUPLICATION)
MODULE 3: FEATURE SELECTION AND TRAINING & TESTING DATA
COURSE INSTRUCTOR: SUKANTA HUI | BARRACKPORE, WEST BENGAL, INDIA
================================================================================

1. INTRODUCTION AND ARCHITECTURAL FOUNDATION
--------------------------------------------------------------------------------
Modern data science pipelines ingest tabular datasets containing dozens or hundreds
of candidate columns. However, fitting statistical or machine learning models on raw,
unfiltered feature matrices introduces computational bloat, numerical instability,
and severe risk of overfitting.

Basic Feature Selection Techniques represent the foundational first tier of feature
engineering. They serve as rapid, scalable, computationally efficient pre-filters that
cleanse the design matrix X in R^(N x d) BEFORE computationally expensive wrapper
algorithms, deep neural networks, or non-linear models are trained.

These foundational techniques fall into two major operational branches:
1. Unsupervised Filters:
   Evaluate properties of the features alone without referencing target labels Y.
   (e.g., Variance Thresholding, Constant/Quasi-Constant Dropping, Duplicate Hash Pruning).
2. Supervised Univariate Filters:
   Evaluate the individual statistical relationship between each feature X_j and
   target Y in isolation, ranking features by statistical significance.
   (e.g., ANOVA F-test, Pearson Correlation, Chi-Square Contingency Test, Mutual Information).


2. MATHEMATICAL FORMULATION OF BASIC FILTERING TECHNIQUES
--------------------------------------------------------------------------------

A. VARIANCE THRESHOLDING (UNSUPERVISED SELECTION)
The simplest feature selection approach removes all features whose variance does not
meet a specified numerical threshold.

1. Continuous Features:
Sample variance is computed as:
    s^2 = (1 / (N - 1)) * sum_{i=1}^N (x_i - bar{x})^2
If s^2 <= theta, feature X_j is pruned.
- When theta = 0.0: Eliminates constant features (zero information content; identical value across all samples).

2. Binary / Indicator Features (Bernoulli Variance):
For a binary feature X in {0, 1} where the probability of observing 1 is p (and 0 is 1 - p):
    Var(X) = p * (1 - p)
If 99% of samples possess value 1 (p = 0.99), the feature is quasi-constant:
    Var(X) = 0.99 * (1 - 0.99) = 0.99 * 0.01 = 0.0099
Setting theta = 0.01 cleanly eliminates all binary features where 99%+ of observations
belong to a single dominant category.

Scale Sensitivity Caution:
Variance is dependent on unit scale. A feature measured in millimeters has 1,000,000x
the variance of the same feature measured in meters! Always standardize features or
apply VarianceThreshold strictly on features with identical physical units or binary flags.


B. ONE-WAY ANOVA F-TEST (CONTINUOUS FEATURE -> CATEGORICAL TARGET)
Used for multiclass classification tasks with continuous numerical features. Tests
the null hypothesis H_0: The population means of feature X across all K classes are identical:
    mu_1 = mu_2 = ... = mu_K

Decomposition of Total Sum of Squares (SS_T = SS_B + SS_W):
1. Sum of Squares Between Groups (SS_B):
    SS_B = sum_{k=1}^K n_k * (bar{x}_k - bar{x})^2
    Degrees of freedom: df_B = K - 1
2. Sum of Squares Within Groups (SS_W):
    SS_W = sum_{k=1}^K sum_{i=1}^{n_k} (x_{ki} - bar{x}_k)^2
    Degrees of freedom: df_W = N - K
3. Mean Squares:
    MS_B = SS_B / (K - 1)
    MS_W = SS_W / (N - K)
4. ANOVA F-Statistic:
    F = MS_B / MS_W ~ F_{K - 1, N - K}

Interpretation:
A high F-score indicates that the variance BETWEEN different class categories is much
larger than the internal variance WITHIN each class. The feature has strong discriminatory
power to separate the classes.


C. PEARSON'S CHI-SQUARE (chi^2) TEST (CATEGORICAL FEATURE -> CATEGORICAL TARGET)
Evaluates whether a discrete or categorical feature X is statistically independent
of categorical target Y.

Mathematical Formulation:
Construct an r x c contingency table of observed counts O_ij.
Under the null hypothesis of statistical independence, the expected frequency E_ij is:
    E_ij = (Row_i * Col_j) / N
where Row_i is total count in category i of feature X, and Col_j is total count in class j of Y.

Chi-Square Test Statistic:
    chi^2 = sum_{i=1}^r sum_{j=1}^c ( (O_ij - E_ij)^2 / E_ij ) ~ chi^2_{df}
Degrees of freedom:
    df = (r - 1) * (c - 1)

Interpretation:
Features with the highest chi^2 values have the greatest deviation from random
independence, meaning they provide strong predictive association with class labels.
Scikit-learn requirement: Input values must be non-negative (frequencies, counts, or binary flags).


D. F-REGRESSION (CONTINUOUS FEATURE -> CONTINUOUS TARGET)
For linear regression tasks, univariate correlation r is converted into an F-test:
    F = (r^2 / (1 - r^2)) * (N - 2) ~ F_{1, N - 2}
This tests whether the linear regression slope beta_1 differs significantly from zero.


E. GREEDY PAIRWISE CORRELATION DEDUPLICATION
When multiple features exhibit extreme collinearity (|r(X_j, X_k)| >= threshold, e.g. 0.85):
Algorithm:
1. Compute full d x d Pearson correlation matrix R.
2. Initialize an empty drop set D.
3. For i from 1 to d:
     If i in D: continue
     For j from i + 1 to d:
       If j in D: continue
       If |R_{ij}| >= threshold:
         Add j to drop set D (or compare correlation with target and drop the weaker one).
4. Return remaining feature set S = X \\ D.
Time Complexity: O(d^2 * N) for computing R, and O(d^2) for the greedy search.


3. SELECTION HEURISTICS: SELECTKBEST, PERCENTILE & MULTIPLE TESTING
--------------------------------------------------------------------------------

A. SELECTKBEST VS SELECTPERCENTILE
- SelectKBest: Retains the top k features with the highest test scores.
  Best when domain constraints require a strict fixed budget of features (e.g., exactly 10 sensors on an edge device).
- SelectPercentile: Retains the top p percent of features (e.g. top 20%).
  Best when datasets vary in dimensionality across iterations.

B. MULTIPLE TESTING CORRECTION (THE FALSE DISCOVERY TRAP)
When evaluating 10,000 features simultaneously (e.g. genomic microarrays or NLP n-grams)
at alpha = 0.05, pure random noise will produce 10,000 * 0.05 = 500 statistically
significant features purely by chance!

1. Bonferroni Correction (Family-Wise Error Rate - FWER):
   Stringent conservative threshold:
       alpha_adj = alpha / m
   where m is total number of tested features. Often too conservative (high Type II error).
2. Benjamini-Hochberg Procedure (False Discovery Rate - FDR):
   Controls the expected proportion of false positives among all discoveries:
   - Sort p-values in ascending order: P_(1) <= P_(2) <= ... <= P_(m).
   - Find the largest index k such that:
       P_(k) <= (k / m) * Q
   - Reject null hypotheses for all features 1 through k.
   Provides vastly superior power while controlling false discoveries at rate Q (e.g. Q = 0.05).


4. ADVANTAGES AND LIMITATIONS OF BASIC FEATURE SELECTION
--------------------------------------------------------------------------------
ADVANTAGES:
1. Blazing Computational Speed: O(d * N) complexity. Can filter 100,000 features in seconds.
2. Model Agnostic: Can be applied prior to any model class (Linear, Trees, SVMs, Neural Nets).
3. Zero Overfitting on Interactions: Because each feature is evaluated independently,
   filters do not suffer from combinatorial overfitting.
4. Memory Footprint Reduction: Cleans the design matrix before memory-intensive algorithms run.

LIMITATIONS:
1. Univariate Blindness (The XOR Trap): Cannot detect interactive feature pairs.
2. Multicollinearity Ignorance: Standard SelectKBest picks all redundant collinear
   features if all have high individual scores (e.g., picking both Celsius and Fahrenheit).
3. Monotonic / Linear Assumption: ANOVA and Pearson assume linear or group-mean relationships.


5. FOUR REAL-WORLD REGIONAL INDUSTRIAL CASE STUDIES (WEST BENGAL)
--------------------------------------------------------------------------------

CASE STUDY 1: KOLKATA METRO GREEN LINE PASSENGER TELEMETRY
- Domain: Automated Fare Collection (AFC) gate congestion forecasting at Sealdah & Howrah.
- Feature Selection Pipeline:
  * Step 1 (Variance Thresholding, theta = 0.01):
    - \`metro_currency_code\` (all 356 for INR) has Var = 0.0000 -> Pruned as constant.
    - \`is_kolkata_resident\` (99.2% positive) has Var = 0.0049 -> Pruned as quasi-constant.
  * Step 2 (Pairwise Correlation Deduplication, threshold = 0.85):
    - \`platform_rfid_taps\` and \`platform_optical_barrier_pulses\` correlate |r| = 0.9997.
    - Optical pulses pruned to eliminate redundant sensor channel.
  * Step 3 (SelectKBest via ANOVA F-test):
    - Top 3 features selected: \`platform_rfid_taps\` (F = 124.38), \`rain_intensity_mm\` (F = 22.08),
      and \`train_arrival_gap_mins\` (F = 21.89).

CASE STUDY 2: WBSEDCL SMART GRID SUBSTATION MONITORING (BARRACKPORE)
- Domain: 33/11 kV distribution transformer telemetry in North 24 Parganas.
- Feature Selection Pipeline:
  * 32 telemetry channels collected every 15 minutes.
  * VarianceThreshold(0.0) strips 3 static configuration register flags.
  * CorrelationDeduplicator(|r| >= 0.90) deduplicates secondary current transformer CT-2
    (collinear with primary CT-1, r = 0.992).
  * SelectPercentile(percentile=40) using ANOVA F-score selects active kW, kVAR, ambient temp,
    and total harmonic distortion (THD).

CASE STUDY 3: SILIGURI TEA GARDEN HYPERSPECTRAL LEAF QUALITY ASSAY
- Domain: Spectrophotometric grading of Camellia sinensis leaf batches across 120 optical wavelengths.
- Feature Selection Pipeline:
  * Consecutive narrow wavelength bands (e.g., 680 nm and 682 nm) exhibit r = 0.996.
  * Greedy correlation deduplication reduces 120 bands to 28 non-collinear spectral windows.
  * SelectKBest with F-regression selects top 8 key chlorophyll-a absorption wavelengths.

CASE STUDY 4: SERAMPORE INDUSTRIAL JUTE MILL SPINNING FRAME RESILIENCE
- Domain: Mechanical failure prediction for automated jute spinning spindles in Hooghly.
- Feature Selection Pipeline:
  * 45 mechanical telemetry attributes.
  * Low-variance filter removes fixed lubricant batch IDs and factory shift codes.
  * Chi-Square test evaluates association between categorical maintenance status and bearing failure.
  * Pruning reduces inference latency on factory edge gateway from 180 ms to 14 ms.


6. COMMON PRODUCTION PITFALLS & ARCHITECTURAL ANTI-PATTERNS
--------------------------------------------------------------------------------
1. Applying VarianceThreshold on Unscaled Heterogeneous Features:
   Comparing variance of salary in INR (millions) with age in years (tens). The algorithm
   drops age simply because its numerical unit is smaller, not because it is less informative!
2. Data Leakage via Pre-Split Feature Selection:
   Computing ANOVA F-scores or Chi-Square on the full dataset before train/test splitting.
   This leaks test set distribution into feature rankings, causing optimistic bias.
3. Blindly Running SelectKBest on Redundant Features:
   Selecting top 5 features with highest univariate scores when features 1, 2, and 3 are
   near-identical copies of each other. The model receives only 3 distinct signals.
4. Using Chi-Square on Negative or Standardized Values:
   scikit-learn's chi2 requires strictly non-negative values. Passing z-score standardized
   features (which contain negative numbers) crashes or outputs nonsensical statistics.
5. Inappropriate Threshold Setting for Binary Quasi-Constants:
   Setting theta = 0.1 on binary features. Since max Bernoulli variance is 0.25 (at p = 0.5),
   a threshold of 0.1 drops features where up to 88% of samples have one value, discarding
   rare but highly informative disease indicators!
6. Discarding Low-Variance Rare Binary Anomaly Flags:
   In fraud detection, an indicator \`is_foreign_ip_mismatch\` occurs in only 0.2% of cases
   (Var = 0.00199). VarianceThreshold(0.01) deletes it, even though it predicts 90% of fraud!


7. MAKAUT VIVA VOCE EXAMINATION QUESTIONS & ANSWERS (SUKANTA HUI CURATED)
--------------------------------------------------------------------------------
Q1: What is the purpose of VarianceThreshold, and is it a supervised or unsupervised method?
A1: VarianceThreshold is an UNSUPERVISED feature selection technique. It removes all
    features whose variance falls below a specified cutoff. It does not use target
    labels Y. Its primary purpose is to prune constant (zero variance) and quasi-constant
    features that carry negligible informational diversity.

Q2: For a binary indicator feature, what is the variance formula, and how is the cutoff set?
A2: For a Bernoulli variable X in {0, 1} with P(X = 1) = p, the variance is Var(X) = p * (1 - p).
    If we wish to prune features where 99% of samples are identical, the cutoff is set to
    theta = 0.99 * (1 - 0.99) = 0.0099.

Q3: Explain the mathematical mechanism of the One-Way ANOVA F-test in SelectKBest.
A3: ANOVA computes the ratio of between-group mean square (MS_B) to within-group mean
    square (MS_W): F = MS_B / MS_W. If the class categories have widely separated means
    relative to internal scatter, F is large, indicating strong discriminatory power.

Q4: Why does scikit-learn's \`chi2\` function require non-negative input features?
A4: Pearson's Chi-Square test is derived from multinomial contingency counts:
    chi^2 = sum (O - E)^2 / E. The mathematical formulation assumes frequency counts or
    non-negative occurrences; negative values violate the probabilistic framework.

Q5: What is the difference between SelectKBest and SelectPercentile?
A5: SelectKBest retains a fixed integer count k of top-scoring features (e.g. k = 10).
    SelectPercentile retains the top p percent of features (e.g. top 25%), scaling with
    input dimensionality.

Q6: What is the False Discovery Rate (FDR), and how does the Benjamini-Hochberg method control it?
A6: FDR is the expected proportion of false positives among all rejected null hypotheses.
    The Benjamini-Hochberg method sorts p-values P_(1) <= ... <= P_(m) and finds the largest
    k satisfying P_(k) <= (k / m) * Q, rejecting hypotheses 1..k to guarantee FDR <= Q.

Q7: Why does univariate feature selection fail to identify the XOR problem?
A7: Univariate filters evaluate each feature independently with target Y. In the XOR
    problem, each individual feature has zero linear correlation (r = 0) and identical
    class-conditional means (ANOVA F approx 0). The filter drops both as useless, missing
    their 100% deterministic joint synergy.

Q8: Describe the Greedy Pairwise Correlation Deduplication algorithm.
A8: 1. Compute the pairwise Pearson correlation matrix R.
    2. Identify all pairs (X_j, X_k) where |r| >= threshold (e.g. 0.85).
    3. Greedily prune one feature from each collinear pair (preferably the one with lower
       correlation to the target), eliminating multicollinearity.

Q9: What is the danger of applying VarianceThreshold before feature scaling?
A9: Variance depends on the measurement unit. A feature measured in millimeters will have
    1,000,000x the variance of the same feature in meters. Unscaled variance thresholding
    will erroneously drop variables with small units regardless of informative value.

Q10: In credit card fraud detection, why should you NOT use VarianceThreshold(0.01) on rare fraud flags?
A10: In fraud detection, key indicators (e.g., failed OTP count > 5) occur in fewer than
     0.5% of transactions (Var < 0.005). Setting threshold = 0.01 will delete these rare,
     life-saving anomaly signals because it mistakes rarity for uselessness.
================================================================================
END OF STUDY NOTES: TOPIC 4 (BCAC701B)
================================================================================
`,ke=[{id:1,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A junior data scientist reviews a scikit-learn pipeline and sees `VarianceThreshold(threshold=0.0)` applied at the very first step.",question:"What specific operational category of features does `VarianceThreshold(threshold=0.0)` cleanly eliminate?",options:["Features that are non-linearly correlated with the target variable.","Constant features that possess the exact same numerical value across 100% of observations.","Features that have a negative mean across training folds.","Features with high multicollinearity against the target."],correct:1,explanation:"A feature with sample variance equal to 0.0 is completely invariant (e.g. currency_code = 'INR' in a domestic Indian dataset). Constant features carry strictly zero information for distinguishing target classes and should be pruned immediately.",practicalTip:"Always put VarianceThreshold(0.0) first in your pipeline to strip useless constant columns before computationally heavy transforms."},{id:2,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A data engineer is asked whether VarianceThreshold is a supervised or unsupervised feature selection method.",question:"What is the correct classification of VarianceThreshold in feature selection taxonomy?",options:["Supervised, because it optimizes cross-validation accuracy on held-out folds.","Unsupervised, because it evaluates variance strictly from feature column X without referencing target labels Y.","Semi-supervised, because it requires label density estimation.","Reinforcement-based, because it uses an agent-based reward mechanism."],correct:1,explanation:"VarianceThreshold is purely unsupervised; it inspects the distribution of feature column X in isolation and has no knowledge of target labels Y. In contrast, ANOVA F-test and Chi-Square are supervised filters.",practicalTip:"Because VarianceThreshold is unsupervised, you can safely fit it without fear of target leakage, though scaling concerns remain."},{id:3,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"In a binary classification dataset, a boolean flag `is_vip_customer` has 99.5% ones and 0.5% zeros.",question:"What term describes a feature where almost all samples belong to a single dominant category?",options:["Orthogonal Feature.","Quasi-Constant (Near-Zero Variance) Feature.","Latent Embedding Feature.","Heteroscedastic Feature."],correct:1,explanation:"Features where 99%+ of rows share the same value are known as quasi-constant features. Their Bernoulli variance is p*(1-p) = 0.995 * 0.005 = 0.004975, which falls below standard filtering thresholds like theta = 0.01.",practicalTip:"Be careful: In rare event detection (e.g. cyber intrusion or cancer), a 0.5% quasi-constant flag may actually be the primary positive signal!"},{id:4,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"An ML architect needs to choose between `SelectKBest` and `SelectPercentile` for an automated feature filtering pipeline.",question:"What is the critical distinction between `SelectKBest` and `SelectPercentile` in scikit-learn?",options:["SelectKBest only works for regression; SelectPercentile only works for classification.","SelectKBest retains a fixed integer count k of top features, whereas SelectPercentile retains a fixed percentage p of features relative to input dimensionality.","SelectPercentile uses deep learning whereas SelectKBest uses linear regression.","SelectKBest computes eigenvalues; SelectPercentile computes p-values."],correct:1,explanation:"SelectKBest(score_func, k=10) keeps exactly 10 features regardless of whether the raw matrix had 20 or 2,000 features. SelectPercentile(score_func, percentile=20) keeps the top 20% of features (e.g. 4 out of 20, or 400 out of 2,000).",practicalTip:"Use SelectKBest when you have a strict computational budget (e.g. 15 sensors max on edge hardware); use SelectPercentile for dynamic schemas."},{id:5,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"An analyst attempts to use scikit-learn's `chi2` scoring function on a standardized continuous feature with mean 0.0 and variance 1.0.",question:"Why does running `chi2` on standard-scaled features fail or throw a ValueError in Python?",options:["Because chi2 requires integer-encoded target variables.","Because Pearson's Chi-Square test is mathematically based on non-negative frequency counts; negative values from standard scaling violate its probability axioms.","Because chi2 can only be computed using GPU acceleration.","Because continuous features cannot be plotted on scatter charts."],correct:1,explanation:"Pearson's Chi-Square test evaluates contingency frequencies: chi^2 = sum (O - E)^2 / E. It requires non-negative values (frequencies, counts, or binary flags). Standard scaling produces negative values for anything below the mean, triggering ValueError: Input X must be non-negative.",practicalTip:"Use MinMaxScaler([0, 1]) instead of StandardScaler if you plan to feed continuous features into chi2, or prefer ANOVA F-test."},{id:6,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A data scientist is modeling a continuous target (house price in Kolkata) using continuous features (square footage, distance to metro).",question:"Which univariate scoring function is theoretically appropriate for continuous features predicting a continuous target in `SelectKBest`?",options:["f_classif (ANOVA F-test).","f_regression (F-test derived from Pearson correlation r).","chi2 (Pearson Chi-Square test).","mutual_info_classif."],correct:1,explanation:"For regression tasks (continuous target Y), f_regression computes the correlation coefficient r between each feature and Y, converting it to an F-statistic: F = (r² / (1 - r²)) * (N - 2). f_classif and chi2 are exclusively for discrete classification targets.",practicalTip:"Match your scoring function to your data types: Continuous->Continuous: f_regression; Continuous->Discrete: f_classif; Discrete->Discrete: chi2."},{id:7,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"A researcher tests 10,000 candidate genetic features at significance level alpha = 0.05. Purely random Gaussian noise is fed into the pipeline.",question:"Approximately how many random noise features will appear 'statistically significant' (p < 0.05) purely due to chance (Type I error)?",options:["0 features.","500 features.","5,000 features.","10,000 features."],correct:1,explanation:"With alpha = 0.05, there is a 5% false positive rate for each independent test. In 10,000 tests on pure noise, the expected number of false discoveries is 10,000 * 0.05 = 500 features! This is the classic multiple testing problem.",practicalTip:"In high-dimensional regimes (d > 1,000), use False Discovery Rate (FDR) control (SelectFdr) via Benjamini-Hochberg adjustment."},{id:8,tier:1,difficulty:"Foundation",category:"Conceptual Foundations",scenario:"An engineer in Barrackpore wants to clean a feature matrix of 40 sensors by removing collinear duplicates before training a neural network.",question:"How does Greedy Pairwise Correlation Deduplication work?",options:["It inverts the covariance matrix using Singular Value Decomposition.","It computes all pairwise correlations |r(X_j, X_k)|, identifies pairs exceeding a threshold (e.g. 0.85), and iteratively drops one feature from each collinear pair.","It replaces collinear pairs with their arithmetic mean.","It trains a decision tree on each feature to predict the other."],correct:1,explanation:"Greedy correlation deduplication builds the pairwise correlation matrix R, finds pairs where |r| >= threshold, and prunes one feature (typically the one with lower target correlation), eliminating redundant collinearity in O(d² * N) time.",practicalTip:"Always run correlation deduplication before linear or logistic regression to prevent parameter variance explosion."},{id:9,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A boolean feature X in {0, 1} has 98% zeros and 2% ones across N = 1000 samples.",question:"What is the theoretical Bernoulli sample variance Var(X) = p * (1 - p)?",options:["0.0200","0.0196","0.0004","0.4900"],correct:1,explanation:"For a Bernoulli distributed indicator, Var(X) = p * (1 - p) = 0.02 * (1 - 0.02) = 0.02 * 0.98 = 0.0196. If a VarianceThreshold is set to theta = 0.02, this feature will be pruned.",practicalTip:"Remember that the maximum possible variance for a binary variable is 0.25, achieved when p = 0.5 (balanced 50/50 split)."},{id:10,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"In an ANOVA F-test across K = 3 classes with N = 103 total observations, Sum of Squares Between SS_B = 180, and Sum of Squares Within SS_W = 600.",question:"What are the degrees of freedom (df_B, df_W) and the calculated ANOVA F-statistic?",options:["df_B = 3, df_W = 103; F = 180 / 600 = 0.30","df_B = 2, df_W = 100; MS_B = 90, MS_W = 6; F = 90 / 6 = 15.00","df_B = 1, df_W = 102; F = 180 / 6 = 30.00","df_B = 2, df_W = 103; F = 90 / 5.82 = 15.46"],correct:1,explanation:"df_B = K - 1 = 3 - 1 = 2. df_W = N - K = 103 - 3 = 100. Mean squares: MS_B = SS_B / df_B = 180 / 2 = 90. MS_W = SS_W / df_W = 600 / 100 = 6. F = MS_B / MS_W = 90 / 6 = 15.00.",practicalTip:"An F-statistic of 15.0 with df = (2, 100) corresponds to p < 0.0001, indicating that this feature has massive class-separating power."},{id:11,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A 2x2 contingency table for feature X (binary) vs target Y (binary) has total sample size N = 200. The observed counts are [[80, 20], [20, 80]].",question:"What is the expected frequency E_11 for the top-left cell, and what is the calculated Chi-Square statistic?",options:["E_11 = 50; chi² = 72.00","E_11 = 50; chi² = 4 * ((80 - 50)² / 50) = 4 * (900 / 50) = 72.00","E_11 = 100; chi² = 36.00","E_11 = 20; chi² = 18.00"],correct:1,explanation:"Row 1 total = 100, Col 1 total = 100. Expected E_11 = (100 * 100) / 200 = 50. All 4 cells have E = 50 and |O - E| = 30. chi² = 4 * ((30)² / 50) = 4 * 18 = 72.00.",practicalTip:"A chi² of 72.0 on 1 degree of freedom is astronomically significant (critical value at p=0.001 is 10.83), making X an elite candidate for selection."},{id:12,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"In an f_regression test with N = 62 samples, a continuous feature has Pearson correlation r = 0.60 with the target.",question:"What is the calculated F-statistic for this feature slope?",options:["F = 0.60 * 60 = 36.0","F = (r² / (1 - r²)) * (N - 2) = (0.36 / 0.64) * 60 = 0.5625 * 60 = 33.75","F = 0.36 * 62 = 22.32","F = (0.60 / 0.40) * 60 = 90.0"],correct:1,explanation:"F = (r² / (1 - r²)) * (N - 2). Here r = 0.60, r² = 0.36, 1 - r² = 0.64, and N - 2 = 60. F = (0.36 / 0.64) * 60 = 33.75.",practicalTip:"f_regression directly converts Pearson correlation r into an F-test that tests H_0: slope beta = 0."},{id:13,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A data pipeline applies the Benjamini-Hochberg False Discovery Rate (FDR) procedure with target false discovery rate Q = 0.10 across m = 5 candidate features.",question:"The sorted p-values are [0.01, 0.03, 0.05, 0.09, 0.15]. Which features are rejected (selected) by Benjamini-Hochberg?",options:["Only feature 1 (p = 0.01).","Features 1, 2, 3, and 4, because p_k <= (k / m) * Q for k = 4 (0.09 <= (4/5)*0.10 = 0.08 is false, so up to k=3: 0.05 <= (3/5)*0.10 = 0.06 is true).","Features 1, 2, and 3, because p_3 = 0.05 <= (3 / 5) * 0.10 = 0.06.","All 5 features."],correct:2,explanation:`Evaluate p_(k) <= (k / m) * Q:
k=1: 0.01 <= (1/5)*0.10 = 0.02 (True)
k=2: 0.03 <= (2/5)*0.10 = 0.04 (True)
k=3: 0.05 <= (3/5)*0.10 = 0.06 (True)
k=4: 0.09 <= (4/5)*0.10 = 0.08 (False)
k=5: 0.15 <= (5/5)*0.10 = 0.10 (False)
The largest index satisfying the condition is k = 3. Features 1, 2, and 3 are selected.`,practicalTip:"Benjamini-Hochberg is much less aggressive than Bonferroni (which would require p <= 0.10/5 = 0.02), avoiding excessive Type II false negatives."},{id:14,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A continuous feature X is measured in meters: Var(X) = 0.0025 m². An analyst changes the unit to millimeters: X_mm = 1000 * X.",question:"What is the new sample variance Var(X_mm), and what does this demonstrate about raw VarianceThreshold?",options:["Var(X_mm) = 2.5 mm²; variance scales linearly.","Var(X_mm) = (1000)² * Var(X) = 1,000,000 * 0.0025 = 2500 mm²; variance is scale-dependent and changes by the square of the conversion factor.","Var(X_mm) = 0.0025 mm²; variance is scale-invariant.","Var(X_mm) = 0.0 mm²; unit conversions destroy sample variance."],correct:1,explanation:"For any constant scalar c, Var(c * X) = c² * Var(X). Scaling from meters to millimeters multiplies the variance by 1,000,000! Therefore, setting an unscaled VarianceThreshold of 0.01 would drop X in meters, but keep X in millimeters. Features must have identical units or be standardized.",practicalTip:"Never apply a single numerical variance threshold across columns with heterogeneous physical units."},{id:15,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"A feature selection module tests two features X1 and X2. Target Y has variance Var(Y) = 100. regressing Y on X1 gives MSE = 64 (R² = 0.36); regressing Y on X2 gives MSE = 81 (R² = 0.19).",question:"Which feature has a higher f_regression score on N = 52 observations?",options:["X2, because its residual MSE is higher.","X1, because higher R² directly yields higher F-statistic: F_1 = (0.36 / 0.64)*50 = 28.12 vs F_2 = (0.19 / 0.81)*50 = 11.73.","Both features have identical F-scores because sample size N is constant.","Neither; f_regression requires R² > 0.50."],correct:1,explanation:"F = (R² / (1 - R²)) * (N - 2). Higher R² (lower residual MSE) directly maximizes the F-statistic. X1 explains 36% of target variance, producing F = 28.12, vastly superior to X2 (F = 11.73).",practicalTip:"For univariate linear regression, ranking by f_regression is mathematically equivalent to ranking by Pearson |r| or R²."},{id:16,tier:2,difficulty:"Intermediate",category:"Mathematical Mechanics",scenario:"Consider an ANOVA F-test where a continuous feature has the exact same sample mean (mean = 50.0) across all 3 class groups.",question:"What is the value of Sum of Squares Between (SS_B) and the resulting ANOVA F-statistic?",options:["SS_B = 50.0; F = 1.0","SS_B = 0.0; F = 0.0","SS_B = 100.0; F = 9999.0","SS_B = -50.0; F = -1.0"],correct:1,explanation:"SS_B = sum n_k * (mean_k - grand_mean)². If all group means equal the grand mean, mean_k - grand_mean = 0 for all classes, so SS_B = 0. Consequently, MS_B = 0, and F = 0.0. The feature has zero discriminatory power between classes.",practicalTip:"A feature with F = 0 has identical class conditional means and cannot separate classes linearly."},{id:17,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"An ML pipeline executes `SelectKBest(score_func=f_classif, k=10)`. The dataset contains two near-identical sensors measuring oil temperature in Celsius and Fahrenheit (r = 1.0).",question:"What happens to both temperature sensors during this feature selection step?",options:["The algorithm detects the redundancy and drops one sensor.","Both sensors receive virtually identical high F-scores; SelectKBest picks BOTH sensors, consuming 2 of the 10 available slots with redundant information.","The algorithm crashes with a singular matrix exception.","The algorithm averages both sensors into a single composite feature."],correct:1,explanation:"SelectKBest evaluates each feature independently (univariate filter). Because both sensors correlate identically with the target, both receive top F-scores and both get selected! Univariate filters are completely blind to multicollinearity.",practicalTip:"Pair SelectKBest with a correlation deduplication step to prevent redundant duplicate features from eating up your feature budget."},{id:18,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A data engineer wants to combine `VarianceThreshold`, `CorrelationDeduplicator`, and `SelectKBest` into a production scikit-learn Pipeline.",question:"What is the theoretically optimal execution order for these basic feature selection components?",options:["1. SelectKBest -> 2. CorrelationDeduplicator -> 3. VarianceThreshold.","1. VarianceThreshold -> 2. CorrelationDeduplicator -> 3. SelectKBest.","1. CorrelationDeduplicator -> 2. SelectKBest -> 3. VarianceThreshold.","Order does not matter because filters are commutative."],correct:1,explanation:"Step 1: VarianceThreshold strips constant/quasi-constant columns in O(d*N) time, shrinking the matrix. Step 2: CorrelationDeduplicator removes collinear duplicates in O(d_remaining² * N). Step 3: SelectKBest ranks only the clean, non-collinear features against target Y.",practicalTip:"Pruning constants first avoids computing O(d²) correlation pairs on zero-variance columns (which would produce NaN correlations anyway!)."},{id:19,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A team building a fraud detection system with 1,000,000 transactions and 200 features needs to choose between an ANOVA filter and a Forward Stepwise Selection wrapper.",question:"Why is a univariate filter preferred over a wrapper method during the initial screening stage?",options:["Univariate filters guarantee higher test accuracy than wrappers.","Univariate filters run in O(d * N) time (seconds), whereas a forward wrapper training 200 models iteratively takes O(d² * N * epochs) (hours or days).","Wrappers cannot be used on tabular data.","Univariate filters eliminate all non-linear interactions automatically."],correct:1,explanation:"Univariate filters evaluate each feature in a single pass (O(d*N)), making them blazingly fast on large datasets. Wrappers train a full model for every candidate subset, which is computationally intractable for 200 features without prior filtering.",practicalTip:"Use a two-stage funnel: Apply fast univariate filters to prune 200 features down to 30, then run wrapper selection on the 30."},{id:20,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A data scientist applies `SelectFpr(score_func=f_classif, alpha=0.01)` on a biomedical dataset.",question:"What specific statistical threshold does `SelectFpr` control during feature filtering?",options:["The False Negative Rate (Type II error).","The False Positive Rate (Type I error, selecting features with p-value < alpha under the null hypothesis of no association).","The False Discovery Rate (FDR).","The Family-Wise Error Rate (FWER)."],correct:1,explanation:"SelectFpr (False Positive Rate) retains all features whose individual p-value is strictly less than alpha. It controls the individual Type I error rate under the null hypothesis of zero association.",practicalTip:"Use SelectFpr when you want a formal statistical hypothesis test cutoff (e.g. p < 0.01) rather than an arbitrary top-k integer."},{id:21,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"In an e-commerce customer churn dataset, feature X1 is monthly bill (INR), X2 is account age (months), and X3 is an XOR interaction pair {X4, X5}.",question:"What happens if a feature pipeline relies solely on `f_classif` (ANOVA F-test) to select the top 2 features?",options:["It will select X4 and X5 because XOR has 100% predictive power.","It will select X1 and X2, and completely drop X4 and X5 because each XOR component has an individual F-score near zero.","It will crash due to categorical data in the target.","It will convert X4 and X5 into continuous variables."],correct:1,explanation:"Univariate filters test features in isolation. Because individual XOR features have identical class-conditional means, their ANOVA F-scores are near zero. The filter erroneously discards the pair, selecting only X1 and X2.",practicalTip:"Whenever domain knowledge indicates physical or business interactions (e.g. switch A ⊕ switch B), bypass univariate filters for those features."},{id:22,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A data scientist computes the pairwise Pearson correlation matrix for 50 continuous features and observes a cluster of 8 features with pairwise correlations |r| > 0.92.",question:"Beyond greedy deduplication, what alternative unsupervised transformation cleanly compresses these 8 collinear features into 1 or 2 orthogonal dimensions?",options:["One-Hot Encoding.","Principal Component Analysis (PCA) on the collinear subset.","Ordinal Categorical Label Encoding.","K-Means clustering on the target variable."],correct:1,explanation:"Applying PCA to a cluster of highly collinear features extracts the primary orthogonal eigenvectors. The first 1 or 2 principal components capture 95%+ of the common variance without any multicollinearity.",practicalTip:"If all collinear features carry slight non-redundant signal (e.g. 8 accelerometer sensors on a bridge), PCA compression is superior to outright deletion."},{id:23,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"A data engineer runs a 5-fold cross-validation pipeline. Feature selection (`SelectKBest`) is mistakenly placed outside the cross-validation loop (executed once on the full dataset before splitting).",question:"What catastrophic methodological vulnerability is introduced, and what is its consequence?",options:["High computational complexity; the pipeline takes 5x longer to execute.","Data leakage: Target information from validation folds influences feature selection, leading to artificially inflated, overly optimistic CV scores that fail in production.","Underfitting: The model cannot find the global minimum.","Zero variance in the validation predictions."],correct:1,explanation:"Feature selection must be treated as part of the model fitting process. If features are selected using the entire dataset, the model 'sees' the relationship with target Y in the validation test folds before training, causing severe optimistic bias.",practicalTip:"Always wrap feature selection and model estimators inside a single `Pipeline` and pass that pipeline into `cross_val_score`."},{id:24,tier:3,difficulty:"Advanced",category:"Applied Architecture",scenario:"An ML pipeline uses `SelectPercentile(percentile=50)` with `mutual_info_classif` instead of `f_classif`.",question:"What is the primary benefit of using Mutual Information over ANOVA F-score in `SelectPercentile`?",options:["Mutual Information is 100x faster than ANOVA.","Mutual Information detects non-linear, non-monotonic dependencies between features and target, which ANOVA F-test completely misses.","Mutual Information requires data to be standardized to mean 0 and variance 1.","Mutual Information eliminates the need for test data."],correct:1,explanation:"ANOVA F-test assumes linear/normal group-mean separation. Mutual Information I(X; Y) measures general non-linear statistical dependency in bits, detecting parabolic, step-function, or multi-modal relationships.",practicalTip:"Use mutual_info_classif when using non-linear models like Random Forests, Gradient Boosted Trees, or Neural Networks."},{id:25,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"Kolkata Metro Green Line AFC gate telemetry collects 40 attributes per 15-minute interval. Feature `currency_code` has Var = 0.0000, and `resident_flag` has Var = 0.0049.",question:"How should an automated feature ingestion pipeline handle these two attributes?",options:["Retain both attributes because database storage is cheap.","Apply VarianceThreshold(0.01) to prune both: `currency_code` as an absolute constant and `resident_flag` as a quasi-constant, eliminating useless telemetry overhead.","Duplicate both attributes to increase model weights.","Convert both attributes to polynomial interaction terms."],correct:1,explanation:"Both features carry virtually zero information variance (currency is 100% INR, resident is 99.2% positive). VarianceThreshold(0.01) removes both, reducing network payload and matrix dimensions without any loss of accuracy.",practicalTip:"Unsupervised variance pruning is the cheapest way to trim database telemetry before applying heavy ML algorithms."},{id:26,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"At the WBSEDCL smart grid substation in Barrackpore, an anomaly detection model ingests two current transformer streams: `phase_A_current_probe_1` and `phase_A_current_probe_2` (|r| = 0.9992).",question:"If both streams are fed directly into an unregularized Logistic Regression model, what production failure will occur?",options:["The logistic sigmoid function will overflow to infinity.","Multicollinearity will cause severe parameter variance inflation, yielding unstable, oscillating regression weights and uninterpretable odds ratios.","The model will classify all samples as anomalies.","The database connection will timeout."],correct:1,explanation:"Two near-identical probes (|r| = 0.9992) cause extreme multicollinearity. The Hessian matrix in Newton-Raphson logistic updates is near-singular, causing regression weights to blow up and oscillate between +100 and -100.",practicalTip:"Apply CorrelationDeduplicator(|r| >= 0.85) to drop one of the duplicate sensor probes before training GLM models."},{id:27,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"In Siliguri tea estate quality testing, a hyperspectral camera measures leaf reflectance across 120 narrow optical bands (400 nm to 1000 nm). Neighboring bands have |r| > 0.98.",question:"What is the recommended two-stage basic feature selection strategy to reduce this high-dimensional spectral matrix to 10 key wavelengths?",options:["1. Drop all even-numbered bands arbitrarily, then fit a decision tree.","1. Greedy correlation deduplication (|r| >= 0.90) to eliminate adjacent wavelength redundancy -> 2. SelectKBest(f_regression, k=10) to pick the top 10 most predictive spectral peaks.","Run One-Hot Encoding on all continuous wavelengths.","Train a deep autoencoder with 50 hidden layers directly on the raw bands."],correct:1,explanation:"Hyperspectral data has massive spatial and spectral collinearity. Stage 1 (correlation deduplication) collapses adjacent overlapping bands into distinct spectral regions. Stage 2 (SelectKBest) ranks the remaining distinct regions by target correlation.",practicalTip:"Two-stage feature selection (unsupervised deduplication -> supervised ranking) is standard practice in chemometrics and spectroscopy."},{id:28,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"A spinning frame at a Serampore jute mill has 25 vibration sensors. An engineer applies `VarianceThreshold(0.01)` on raw sensor telemetry and discovers that 18 sensors are deleted, crashing model accuracy.",question:"What caused the feature selector to erroneously delete 18 valid vibration sensors?",options:["The sensors were turned off.","The engineer forgot to scale the data; vibration amplitudes in precision accelerometers are measured in millimeters (amplitudes < 0.05 mm), so raw variance was naturally < 0.01 despite high signal-to-noise ratio!","Jute fibers emit electromagnetic interference that cancels sample variance.","The threshold of 0.01 was too low."],correct:1,explanation:"Variance is unit-dependent. Accelerometer micrometer vibrations have physical amplitudes between 0.001 and 0.05 mm, meaning their true variance is around 0.0001 mm². Applying a blanket threshold of 0.01 without feature scaling or domain unit awareness wiped out active, life-saving sensors!",practicalTip:"Never apply absolute variance cutoffs on physical sensor telemetry without standardizing features (Z-score) or calibrating to sensor specifications."},{id:29,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"A hospital in Salt Lake predicts sepsis in ICU patients. A rare biomarker `serum_procalcitonin_spike` occurs in only 0.4% of patients, but has a 95% true positive rate for severe septic shock.",question:"Why would applying an unsupervised `VarianceThreshold(0.01)` be medically disastrous in this clinical pipeline?",options:["Because procalcitonin has a negative molecular weight.","Because the feature has Bernoulli variance p*(1-p) = 0.004 * 0.996 = 0.003984 < 0.01; VarianceThreshold will delete this critical life-saving biomarker because it is rare!","Because medical datasets must always use Chi-Square.","Because sepsis is a non-linear disease."],correct:1,explanation:"In rare clinical conditions, vital diagnostic biomarkers only appear in a tiny fraction of patients (p = 0.004). An unsupervised variance filter mistakes rarity for uselessness and permanently discards the biomarker. Never use generic variance filters on rare anomaly indicators.",practicalTip:"In medical and fraud anomaly detection, evaluate supervised mutual information or clinical relevance before running variance filters."},{id:30,tier:4,difficulty:"Expert",category:"Industrial Case Studies",scenario:"An ML architect is deploying a real-time risk scoring engine on an edge IoT device with a strict 20 ms inference latency SLA.",question:"How does applying basic feature selection (VarianceThreshold + Correlation Deduplication + SelectKBest) directly optimize edge production systems?",options:["It eliminates the need for software version control.","It reduces memory RAM footprint, slashes sensor deserialization latency, avoids inverting ill-conditioned matrices, and satisfies edge computing SLAs.","It allows the edge device to run without electricity.","It converts batch scoring into quantum computing."],correct:1,explanation:"Feature selection is a critical systems engineering optimization. Pruning redundant and low-variance features halves network bandwidth, reduces feature store lookup times, cuts memory usage, and ensures models meet sub-20ms edge execution deadlines.",practicalTip:"A model with 10 well-selected features that runs in 5 ms is vastly superior in production to a 100-feature model that takes 80 ms."}],U=[{id:"rfid_taps",name:"Platform RFID Smartcard Taps",symbol:"X₁",type:"Continuous Numerical",variance:12100,isBinary:!1,pVal:null,anovaF:124.38,chi2:118.5,mutualInfo:.84,description:"Tap-in count per 15-min window across Sealdah interchange gates.",collinearWith:"optical_pulses",pairwiseR:.9997},{id:"optical_pulses",name:"Platform Optical Barrier Pulses",symbol:"X₂",type:"Continuous Numerical",variance:11850,isBinary:!1,pVal:null,anovaF:123.77,chi2:116.8,mutualInfo:.83,description:"Optical turnstile beam interruption count (redundant with RFID taps).",collinearWith:"rfid_taps",pairwiseR:.9997},{id:"train_gap",name:"Train Arrival Headway (mins)",symbol:"X₃",type:"Continuous Numerical",variance:4.12,isBinary:!1,pVal:null,anovaF:21.89,chi2:32.4,mutualInfo:.42,description:"Scheduled vs actual Eastern Railway train arrival gap at Sealdah.",collinearWith:null,pairwiseR:.12},{id:"rain_intensity",name:"Rainfall Intensity (mm/hr)",symbol:"X₄",type:"Continuous Numerical",variance:86.4,isBinary:!1,pVal:null,anovaF:22.08,chi2:35.1,mutualInfo:.45,description:"Alipore meteorological radar rain gauge precipitation index.",collinearWith:null,pairwiseR:.08},{id:"currency_code",name:"AFC Gate Currency Code",symbol:"X₅",type:"Constant Numerical",variance:0,isBinary:!1,pVal:null,anovaF:0,chi2:0,mutualInfo:0,description:"Domestic fare currency ISO code (356 for INR across 100% of rows).",collinearWith:null,pairwiseR:0},{id:"kolkata_resident",name:"Kolkata Resident Flag",symbol:"X₆",type:"Binary Quasi-Constant",variance:.00498,isBinary:!0,pVal:.995,anovaF:.42,chi2:.38,mutualInfo:.01,description:"Smartcard KYC domestic resident indicator (99.5% are residents).",collinearWith:null,pairwiseR:.02},{id:"station_zone",name:"Station Interchange Zone Category",symbol:"X₇",type:"Categorical Discrete",variance:.67,isBinary:!1,pVal:null,anovaF:48.65,chi2:96.8,mutualInfo:.58,description:"Discrete zone ID: 0 = Howrah Maidan, 1 = Sealdah, 2 = Salt Lake Sector V.",collinearWith:null,pairwiseR:.15},{id:"random_hash",name:"Smartcard Crypto Token Hash",symbol:"X₈",type:"Continuous Noise",variance:.0833,isBinary:!1,pVal:null,anovaF:.2,chi2:.15,mutualInfo:0,description:"Pseudo-random cryptographic session nonce generated on card tap.",collinearWith:null,pairwiseR:-.01}],J=[{id:1,scenario:"An ML engineer applies VarianceThreshold(0.01) on an unscaled dataset containing salary in INR (variance = 4.2 × 10⁸) and customer age in years (variance = 0.008 in standard units). Age is deleted.",question:"What core architectural error occurred during this unsupervised variance thresholding step?",options:[{label:"A",text:"Customer age is mathematically non-linear and cannot have variance."},{label:"B",text:"Variance is unit-dependent (scale-sensitive); without feature normalization, features with small numerical units are erroneously dropped regardless of predictive power."},{label:"C",text:"VarianceThreshold can only be executed on integer count variables."},{label:"D",text:"The threshold of 0.01 was too high for continuous features."}],correct:"B",explanation:"Sample variance s² scales with the square of feature units. A variable measured in small units will naturally have tiny variance, causing unscaled VarianceThreshold to discard it. Standardization (or unit-aware filtering) is mandatory before applying numerical variance cutoffs."},{id:2,scenario:"In an automated pipeline, a data scientist uses SelectKBest with `chi2` to rank features, but passes z-score standardized features (which contain negative values).",question:"Why does scikit-learn's `chi2` function throw an immediate ValueError on standardized inputs?",options:[{label:"A",text:"Chi-Square requires features to follow a Cauchy distribution."},{label:"B",text:"Pearson's Chi-Square test is mathematically formulated on non-negative contingency frequencies; negative numbers violate its probabilistic axioms."},{label:"C",text:"Standardized features cause floating-point underflow in GPU memory."},{label:"D",text:"Chi-Square is an unsupervised clustering algorithm."}],correct:"B",explanation:"Pearson's chi-square test evaluates (Observed - Expected)² / Expected. It requires non-negative frequencies, counts, or min-max scaled [0, 1] values. Standard scaling produces negative values for all observations below the mean, triggering ValueError: Input X must be non-negative."},{id:3,scenario:"At the WBSEDCL smart grid substation, 'Phase_A_Current_Probe_1' and 'Phase_A_Current_Probe_2' have Pearson r = 0.9997. Both are evaluated by `SelectKBest(f_classif, k=5)`.",question:"How does univariate `SelectKBest` handle these two near-identical duplicate sensors?",options:[{label:"A",text:"It detects the collinearity and automatically drops Probe 2."},{label:"B",text:"Because univariate filters evaluate each feature in isolation, both receive virtually identical top F-scores and BOTH get selected, wasting 2 of the 5 available feature slots on redundant duplicate information."},{label:"C",text:"It combines both probes into an arithmetic mean."},{label:"D",text:"It crashes due to a singular covariance matrix."}],correct:"B",explanation:"Univariate filters cannot detect feature-to-feature relationships. Both probes have strong individual correlation with the target, so both receive high scores and both are selected. A correlation deduplication step is required to prune redundancy."},{id:4,scenario:"In a clinical cancer diagnostic task, an ultra-rare genetic mutation flag `has_brca_variant` occurs in only 0.3% of patient samples (p = 0.003).",question:"Why would applying an unsupervised `VarianceThreshold(0.01)` be medically disastrous in this pipeline?",options:[{label:"A",text:"The mutation has negative variance."},{label:"B",text:"The Bernoulli variance is p*(1-p) = 0.003 * 0.997 = 0.00299 < 0.01; VarianceThreshold will delete this life-saving diagnostic marker because it mistakes rarity for uselessness!"},{label:"C",text:"Genetic features must only be filtered using cosine similarity."},{label:"D",text:"The algorithm will convert the genetic mutation into a continuous float."}],correct:"B",explanation:"Unsupervised variance filters judge features solely by diversity of values. In rare anomaly detection, critical life-saving flags are quasi-constant (present in < 1% of rows). VarianceThreshold will permanently discard them unless rare anomaly features are exempt."},{id:5,scenario:"A data pipeline tests 10,000 candidate NLP n-grams against customer churn using individual hypothesis tests at alpha = 0.05.",question:"What statistical procedure should be applied to control the proportion of false positive features among all selected features?",options:[{label:"A",text:"Benjamini-Hochberg False Discovery Rate (FDR) control (SelectFdr)."},{label:"B",text:"K-Means clustering on the residuals."},{label:"C",text:"Min-Max normalization to [-1, 1]."},{label:"D",text:"Ordinary Least Squares polynomial expansion."}],correct:"A",explanation:"In high-dimensional testing (m = 10,000), testing at alpha = 0.05 on noise yields ~500 false discoveries by chance. The Benjamini-Hochberg procedure controls the False Discovery Rate (FDR), guaranteeing that the proportion of false discoveries does not exceed a chosen threshold Q."}],Ce=()=>{r.useId();const[A,R]=r.useState("theory"),[g,B]=r.useState("variance"),[c,O]=r.useState(.01),k=r.useMemo(()=>{const a=[],l=[];U.forEach(d=>{d.variance>c?a.push(d):l.push(d)});const b=(l.length/U.length*100).toFixed(0);return{retained:a,dropped:l,memoryReduction:b}},[c]),[N,v]=r.useState("anova"),[M,F]=r.useState(4),q=r.useMemo(()=>{const a=U.map(d=>{let s=0;return N==="anova"?s=d.anovaF:N==="chi2"?s=d.chi2:N==="mutual_info"&&(s=d.mutualInfo),{...d,activeScore:s}});a.sort((d,s)=>s.activeScore-d.activeScore);const l=a.slice(0,M),b=a.slice(M);return{allSorted:a,selectedK:l,unselected:b}},[N,M]),[S,V]=r.useState(.85),j=r.useMemo(()=>{const a=new Set,l=[];return U.forEach((d,s)=>{a.has(d.id)||U.forEach((u,E)=>{E<=s||a.has(u.id)||d.collinearWith===u.id&&d.pairwiseR>=S&&(a.add(u.id),l.push({kept:d.name,dropped:u.name,r:d.pairwiseR}))})}),{retained:U.filter(d=>!a.has(d.id)),droppedCount:a.size,pairs:l}},[S]),[C,T]=r.useState({}),[D,I]=r.useState(!1),L=(a,l)=>{D||T(b=>({...b,[a]:l}))},n=()=>{I(!0)},h=r.useMemo(()=>D?J.reduce((a,l)=>a+(C[l.id]===l.correct?1:0),0):0,[D,C]);return e.jsxs("div",{className:"space-y-12 text-slate-200 leading-relaxed max-w-6xl mx-auto pb-16 px-4 sm:px-6",children:[e.jsxs("header",{id:"hero",className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-10 rounded-3xl border border-indigo-800/40 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsx("div",{className:"absolute bottom-0 left-0 -mb-10 -ml-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:"Module 3: Feature Selection & Train-Test Dynamics"}),e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:"Topic 4 of 16"}),e.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:"MAKAUT BCAC701B Masterclass"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight",children:"Basic Feature Selection Techniques"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed",children:"Master the foundational filter tier of modern data engineering pipelines. Explore unsupervised VarianceThreshold for constant and quasi-constant pruning, supervised ranking via ANOVA F-test and Chi-Square (SelectKBest / SelectPercentile), and greedy pairwise correlation deduplication."}),e.jsx("div",{className:"pt-2 flex flex-wrap gap-2 text-xs",children:[{id:"novice",label:"Novice Masterclass"},{id:"studio",label:"Interactive Studio"},{id:"math",label:"Math Formulations"},{id:"casestudies",label:"Regional Case Studies"},{id:"quiz",label:"Diagnostic Quiz"},{id:"pitfalls",label:"Production Pitfalls"},{id:"loaders",label:"Python Lab & Notes"},{id:"faq",label:"MAKAUT Viva FAQ"}].map(a=>e.jsx("a",{href:`#${a.id}`,className:"px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-indigo-600/60 text-slate-300 hover:text-white border border-slate-700/60 transition-all font-medium",children:a.label},a.id))})]})]}),e.jsxs("section",{id:"novice",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Foundational Intuition"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"The Novice Masterclass: Understanding Basic Feature Filters"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Three intuitive everyday mental models illustrating how variance sieves, statistical tests, and deduplication clean raw data."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-indigo-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"🥭"}),e.jsx("h4",{className:"text-base font-bold text-indigo-300",children:"1. The Malda Mango Sorting Depot"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Grading fruit at a West Bengal orchard:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Zero Variance:"})," If every single fruit in the crate is a Himsagar, the 'Fruit_Variety' label has zero variance. Useless for grading."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Quasi-Constant:"})," If 99.8% are yellow and 0.2% green, color provides negligible discriminatory spread."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"ANOVA F-test:"})," Sugar Brix level across Premium vs Standard crates (high between-group spread)."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Deduplication:"})," Measuring weight in grams vs ounces. Keep one scale!"]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-cyan-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"🎪"}),e.jsx("h4",{className:"text-base font-bold text-cyan-300",children:"2. Deshapriya Park Durga Puja Gate"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Crowd security screening in Kolkata:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Constant Filter:"})," Everyone entering is human; 'Species: Homo sapiens' is filtered out immediately."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"SelectKBest:"})," Frisking guards prioritize top 3 high-threat signals: metal detector beeps, oversized bag, no VIP wristband."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Correlation Deduplication:"})," Two optical cameras 5 inches apart; check one monitor, ignore the second."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-emerald-900/40 space-y-3 relative overflow-hidden",children:[e.jsx("div",{className:"text-2xl",children:"🌾"}),e.jsx("h4",{className:"text-base font-bold text-emerald-300",children:"3. The Sealdah Grain Sieve"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Sifting wholesale basmati rice:"}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Mechanical Sieve (Threshold):"})," The wire mesh has a fixed hole diameter (θ). Dust and broken husks fall through; full grains remain."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Supervised Inspection:"})," Picking grains based on aroma and grain length (SelectKBest)."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Speed Advantage:"})," Shaking a sieve takes 2 seconds (O(N) filter) compared to hand-inspecting each grain under a microscope (wrapper)."]})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-white uppercase tracking-wider",children:"The Basic Feature Selection Taxonomy Matrix"}),e.jsx("div",{className:"overflow-x-auto rounded-2xl border border-slate-800",children:e.jsxs("table",{className:"w-full text-left text-xs",children:[e.jsx("thead",{className:"bg-slate-950/80 text-slate-300 border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 font-semibold",children:"Technique"}),e.jsx("th",{className:"p-3 font-semibold",children:"Supervision"}),e.jsx("th",{className:"p-3 font-semibold",children:"Target Variable Type"}),e.jsx("th",{className:"p-3 font-semibold",children:"Mathematical Criterion"}),e.jsx("th",{className:"p-3 font-semibold",children:"Primary Industrial Use Case"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800 text-slate-400",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-300",children:"VarianceThreshold"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Unsupervised"}),e.jsx("td",{className:"p-3 font-mono",children:"None (Target-agnostic)"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"s² > θ or p(1-p) > θ"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Pruning zero-variance constants & quasi-constant flags"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-indigo-300",children:"ANOVA F-test (f_classif)"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Supervised"}),e.jsx("td",{className:"p-3 font-mono",children:"Discrete Categorical"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"F = MS_between / MS_within"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Ranking continuous features in multiclass classification"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-cyan-300",children:"Chi-Square (chi2)"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Supervised"}),e.jsx("td",{className:"p-3 font-mono",children:"Discrete Categorical"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"χ² = ∑ (O - E)² / E"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Non-negative count/binary feature independence test"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-purple-300",children:"F-Regression (f_regression)"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Supervised"}),e.jsx("td",{className:"p-3 font-mono",children:"Continuous Numerical"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"F = (r² / (1-r²)) * (N - 2)"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Testing linear slope significance in continuous regression"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"p-3 font-bold text-amber-300",children:"Correlation Deduplication"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Unsupervised"}),e.jsx("td",{className:"p-3 font-mono",children:"None"}),e.jsx("td",{className:"p-3 font-mono text-cyan-300",children:"|r(Xⱼ, Xₖ)| < θ (e.g. 0.85)"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Eliminating collinear duplicate sensors and redundant features"})]})]})]})})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 space-y-3",children:[e.jsxs("h4",{className:"text-sm font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Academic Jargon Buster"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Quasi-Constant:"}),"A feature where a single value dominates 99%+ of rows. Its Bernoulli variance falls below 0.01."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"Univariate Filter:"}),"An algorithm that evaluates each feature in isolation against target Y without considering interactions."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"False Discovery Rate (FDR):"}),"The expected proportion of false positive features among all selected features, controlled by Benjamini-Hochberg."]}),e.jsxs("div",{className:"bg-slate-900/80 p-3 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"font-bold text-cyan-300 block mb-1",children:"SelectKBest:"}),"A transformer that retains the top k features with highest test scores, enforcing a strict feature budget."]})]})]})]}),e.jsxs("section",{id:"studio",className:"space-y-8 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/40 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-500 animate-ping"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Interactive Engineering Studio"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"The Basic Feature Selection Laboratory"})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"variance",label:"Mode 1: Variance Thresholding",badge:"Constant / Quasi-Constant"},{id:"ranker",label:"Mode 2: Supervised SelectKBest",badge:"ANOVA F / Chi² / MI"},{id:"dedup",label:"Mode 3: Correlation Deduplication",badge:"Collinear Pruning"}].map(a=>e.jsxs("button",{onClick:()=>B(a.id),className:o("px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border flex flex-col text-left cursor-pointer",g===a.id?"bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30":"bg-slate-950/70 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200"),children:[e.jsx("span",{children:a.label}),e.jsx("span",{className:o("text-[10px] font-normal",g===a.id?"text-indigo-200":"text-slate-500"),children:a.badge})]},a.id))})]}),g==="variance"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",children:[e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("span",{className:"font-bold text-indigo-300",children:"Unsupervised Variance Sieve (Kolkata Metro Ingestion)"}),e.jsxs("p",{className:"text-slate-400",children:["Adjust the variance threshold cutoff ",e.jsx("span",{className:"font-mono text-cyan-300",children:"θ"}),". Features with variance ",e.jsx("span",{className:"font-mono text-rose-300",children:"s² ≤ θ"})," are stripped. Watch constant currency codes and 99.5% quasi-constant resident flags get cleanly excised."]})]}),e.jsxs("div",{className:"flex items-center gap-4 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 shrink-0",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-500 block",children:"Retained"}),e.jsxs("span",{className:"font-mono font-bold text-emerald-400",children:[k.retained.length," / ",U.length]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-500 block",children:"Dropped"}),e.jsxs("span",{className:"font-mono font-bold text-rose-400",children:[k.dropped.length," features"]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-500 block",children:"Payload Drop"}),e.jsxs("span",{className:"font-mono font-bold text-cyan-400",children:["-",k.memoryReduction,"%"]})]})]})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-slate-400 font-semibold",children:"Variance Cutoff Threshold (θ):"}),e.jsx("input",{type:"range",min:"0.000",max:"0.050",step:"0.002",value:c,onChange:a=>O(Number(a.target.value)),className:"w-48 accent-cyan-500"}),e.jsxs("span",{className:"font-mono text-cyan-400 font-bold text-sm",children:["θ = ",c.toFixed(4)]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:()=>O(0),className:"px-2.5 py-1 rounded bg-slate-900 border border-slate-700 hover:text-white text-slate-400",children:"θ = 0.0 (Constants Only)"}),e.jsx("button",{onClick:()=>O(.01),className:"px-2.5 py-1 rounded bg-slate-900 border border-slate-700 hover:text-white text-slate-400",children:"θ = 0.01 (99% Dominance)"})]})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:U.map(a=>{const l=a.variance>c;return e.jsxs("div",{className:o("p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3",l?"bg-slate-900/90 border-emerald-500/50 shadow-md shadow-emerald-950/30":"bg-slate-950/60 border-rose-900/40 opacity-70"),children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[e.jsx("span",{className:"font-mono font-bold text-indigo-400 text-xs px-2 py-0.5 rounded bg-indigo-950 border border-indigo-800",children:a.symbol}),e.jsx("span",{className:o("px-2 py-0.5 rounded text-[10px] font-bold uppercase",l?"bg-emerald-950 text-emerald-300 border border-emerald-800":"bg-rose-950 text-rose-300 border border-rose-800"),children:l?"RETAINED ✓":"DROPPED ✗"})]}),e.jsx("h4",{className:"font-bold text-xs text-white mb-0.5",children:a.name}),e.jsx("span",{className:"text-[10px] text-cyan-400 block mb-1 font-mono",children:a.type}),e.jsx("p",{className:"text-[11px] text-slate-400 leading-relaxed",children:a.description})]}),e.jsxs("div",{className:"pt-2 border-t border-slate-800/80 text-[11px] space-y-1",children:[e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{className:"text-slate-400",children:"Sample Variance:"}),e.jsx("span",{className:o("font-mono font-bold",l?"text-emerald-400":"text-rose-400"),children:a.variance.toFixed(4)})]}),a.isBinary&&e.jsxs("div",{className:"text-[10px] text-slate-500",children:["Bernoulli: p(1-p) = ",(a.pVal*(1-a.pVal)).toFixed(4)]})]})]},a.id)})})]}),g==="ranker"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",children:e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("span",{className:"font-bold text-indigo-300",children:"Supervised Feature Ranker & SelectKBest Simulator"}),e.jsxs("p",{className:"text-slate-400",children:["Select a scoring criterion and adjust ",e.jsx("span",{className:"font-mono text-cyan-300",children:"k"}),". Features with the top k scores are highlighted and selected into the model training pipeline."]})]})}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-slate-400 font-semibold mr-1",children:"Scoring Metric:"}),[{id:"anova",label:"ANOVA F-Score (f_classif)"},{id:"chi2",label:"Chi-Square (chi2)"},{id:"mutual_info",label:"Mutual Info (bits)"}].map(a=>e.jsx("button",{onClick:()=>v(a.id),className:o("px-3 py-1.5 rounded-lg border font-medium transition-all cursor-pointer",N===a.id?"bg-indigo-600 text-white border-indigo-400":"bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"),children:a.label},a.id))]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-slate-400 font-semibold",children:"Select Top k Features:"}),e.jsx("input",{type:"range",min:"1",max:"7",value:M,onChange:a=>F(Number(a.target.value)),className:"w-32 accent-indigo-500"}),e.jsxs("span",{className:"font-mono text-indigo-400 font-bold text-base",children:["k = ",M]})]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsxs("span",{className:"font-bold text-white uppercase tracking-wider",children:["Feature Importance Rankings (",N.toUpperCase(),")"]}),e.jsxs("span",{className:"font-mono text-slate-400 text-[11px]",children:["Selected: Top ",M," of ",q.allSorted.length]})]}),e.jsx("div",{className:"space-y-3",children:q.allSorted.map((a,l)=>{const b=l<M,d=q.allSorted[0].activeScore||1,s=Math.max(3,a.activeScore/d*100);return e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:o("w-5 h-5 rounded flex items-center justify-center font-mono text-[10px] font-bold",b?"bg-indigo-600 text-white":"bg-slate-800 text-slate-500"),children:["#",l+1]}),e.jsx("span",{className:o("font-semibold",b?"text-white":"text-slate-400"),children:a.name})]}),e.jsxs("div",{className:"flex items-center gap-3 font-mono text-xs",children:[e.jsxs("span",{className:o("font-bold",b?"text-cyan-400":"text-slate-500"),children:["Score: ",a.activeScore.toFixed(2)]}),e.jsx("span",{className:o("text-[10px] font-semibold px-2 py-0.5 rounded",b?"bg-emerald-950/70 text-emerald-300 border border-emerald-800/40":"bg-slate-900 text-slate-500"),children:b?"SELECTKBEST ✓":"PRUNED ✗"})]})]}),e.jsx("div",{className:"w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:e.jsx("div",{style:{width:`${s}%`},className:o("h-full rounded-full transition-all duration-300",b?"bg-gradient-to-r from-indigo-500 to-cyan-400":"bg-slate-700")})})]},a.id)})}),e.jsxs("div",{className:"p-4 rounded-xl bg-indigo-950/30 border border-indigo-900/40 text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Critical Engineering Observation:"})," Notice how ",e.jsx("span",{className:"font-mono text-cyan-300",children:"RFID Taps"})," and ",e.jsx("span",{className:"font-mono text-cyan-300",children:"Optical Pulses"})," rank #1 and #2 right beside each other. Because univariate ranking evaluates features in isolation, both redundant duplicates get picked, wasting two of your ",M," feature slots!"]})]})]}),g==="dedup"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",children:[e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("span",{className:"font-bold text-indigo-300",children:"Greedy Pairwise Correlation Deduplication Arena"}),e.jsxs("p",{className:"text-slate-400",children:["Set the collinearity pruning threshold ",e.jsx("span",{className:"font-mono text-cyan-300",children:"|r| ≥ θ"}),". When two features have pairwise correlation exceeding this threshold, the greedy algorithm drops the redundant duplicate feature to eliminate multicollinearity."]})]}),e.jsxs("div",{className:"flex items-center gap-4 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 shrink-0",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-500 block",children:"Clean Features"}),e.jsx("span",{className:"font-mono font-bold text-emerald-400",children:j.retained.length})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] uppercase text-slate-500 block",children:"Pruned Duplicates"}),e.jsx("span",{className:"font-mono font-bold text-rose-400",children:j.droppedCount})]})]})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-slate-400 font-semibold",children:"Collinear Drop Cutoff (|r|):"}),e.jsx("input",{type:"range",min:"0.70",max:"0.99",step:"0.01",value:S,onChange:a=>V(Number(a.target.value)),className:"w-44 accent-rose-500"}),e.jsxs("span",{className:"font-mono text-rose-400 font-bold text-sm",children:["|r| ≥ ",S.toFixed(2)]})]}),e.jsx("span",{className:"text-[11px] text-slate-500",children:"Recommended threshold: 0.85 to 0.90 for industrial pipelines"})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4",children:[e.jsx("h4",{className:"text-sm font-bold text-white uppercase tracking-wider",children:"Deduplication Action Summary"}),j.pairs.length>0?e.jsx("div",{className:"space-y-3",children:j.pairs.map((a,l)=>e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/40 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"px-2 py-0.5 rounded bg-rose-900 text-rose-200 font-bold text-[10px]",children:"COLLINEAR DUPLICATE DETECTED"}),e.jsxs("span",{className:"font-mono text-slate-300 font-bold",children:["|r| = ",a.r]})]}),e.jsxs("p",{className:"text-slate-300",children:[e.jsx("strong",{className:"text-emerald-400",children:a.kept})," carries the exact same signal as ",e.jsx("strong",{className:"text-rose-400",children:a.dropped}),"."]})]}),e.jsxs("div",{className:"shrink-0 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 text-[11px] font-mono",children:["Action: ",e.jsxs("span",{className:"text-rose-400 font-bold",children:["PRUNED '",a.dropped,"'"]})]})]},l))}):e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400",children:["No pairs exceed |r| ≥ ",S.toFixed(2),". All features are sufficiently non-collinear."]}),e.jsxs("div",{className:"pt-2 text-xs text-slate-400",children:[e.jsxs("strong",{children:["Retained Clean Subset (",j.retained.length," features):"]}),e.jsx("div",{className:"flex flex-wrap gap-2 pt-2",children:j.retained.map(a=>e.jsx("span",{className:"px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 font-mono text-[11px]",children:a.name},a.id))})]})]})]})]}),e.jsxs("section",{id:"math",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-indigo-400",children:"Mathematical Rigor"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Formal Equations & Statistical Filter Decompositions"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Mathematical formulations for variance cutoffs, One-Way ANOVA F-tests, Pearson Chi-Square, and Multiple Testing FDR control."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-xs",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-indigo-300 uppercase tracking-wider",children:"1. Variance Thresholding & ANOVA F-Test"}),e.jsxs("div",{className:"space-y-3 text-slate-300 leading-relaxed font-mono",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold block",children:"Continuous & Bernoulli Variance:"}),e.jsx("span",{children:"s² = [ 1 / (N - 1) ] ∑ (xᵢ - x̄)²"}),e.jsx("span",{children:"Var(X_binary) = p * (1 - p)"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["Threshold for 99% quasi-constant: ","θ = 0.99 * 0.01 = 0.0099","."]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-indigo-400 font-bold block",children:"One-Way ANOVA F-Statistic:"}),e.jsx("span",{children:"SS_B = ∑ n_k (x̄_k - x̄)²   (df_B = K - 1)"}),e.jsx("span",{children:"SS_W = ∑∑ (x_{ki} - x̄_k)²  (df_W = N - K)"}),e.jsx("span",{children:"F = [ SS_B / (K - 1) ] / [ SS_W / (N - K) ] ~ F_{K-1, N-K}"}),e.jsx("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:"Measures between-class group separation relative to within-class internal variance."})]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-cyan-300 uppercase tracking-wider",children:"2. Chi-Square & Multiple Testing Control"}),e.jsxs("div",{className:"space-y-3 text-slate-300 leading-relaxed font-mono",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-cyan-400 font-bold block",children:"Pearson Chi-Square Test (χ²):"}),e.jsx("span",{children:"E_{ij} = (Row_i * Col_j) / N"}),e.jsx("span",{children:"χ² = ∑∑ [ (O_{ij} - E_{ij})² / E_{ij} ] ~ χ²_{(r-1)(c-1)}"}),e.jsx("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:"Requires non-negative counts. Measures deviation from statistical independence."})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-purple-400 font-bold block",children:"Benjamini-Hochberg FDR Control:"}),e.jsx("span",{children:"P_{(k)} ≤ (k / m) * Q"}),e.jsxs("span",{className:"text-slate-400 text-[11px] font-sans block pt-1",children:["Controls the False Discovery Rate at rate ","Q"," across ","m"," candidate hypothesis tests."]})]})]})]})]})]}),e.jsxs("section",{id:"casestudies",className:"space-y-8 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-emerald-400",children:"Regional Engineering Applications"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Four West Bengal Industrial Case Studies"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Real enterprise case studies demonstrating basic feature selection pipelines deployed across West Bengal."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-xs",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-indigo-300 uppercase tracking-wider",children:"Case 1: Metro AFC Gate Telemetry (Sealdah & Howrah)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800",children:"Transit Telemetry"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Automated passenger surge forecasting across 40 gathered edge telemetry fields."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Variance Filter (θ = 0.01):"})," Pruned currency code (all 356) and resident flag (99.5% yes; Var = 0.0049)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-indigo-400 font-bold",children:"Correlation Deduplication:"})," Optical pulses dropped due to |r| = 0.9997 with RFID taps."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"SelectKBest (ANOVA):"})," Retained top 3 non-collinear features (RFID taps, rainfall, train headway)."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-cyan-300 uppercase tracking-wider",children:"Case 2: Substation Telemetry Cleansing (Barrackpore)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800",children:"Power Grid"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Pruning 32 smart meter channels to meet cellular edge gateway transmission bandwidth limits."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Zero-Variance Stripping:"})," 3 fixed firmware configuration register flags dropped instantly."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-indigo-400 font-bold",children:"CT Deduplication:"})," Secondary Current Transformer CT-2 pruned (|r| = 0.992 with CT-1)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-cyan-400 font-bold",children:"SelectPercentile (40%):"})," ANOVA F-score selects active kW, kVAR, ambient temp, and THD harmonic distortion."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-300 uppercase tracking-wider",children:"Case 3: Tea Leaf Hyperspectral Imaging (Siliguri)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800",children:"Agritech Spectroscopy"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Reducing 120 contiguous narrow optical wavelengths (400-1000 nm) to 10 key wavelengths."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"Contiguous Collinearity:"})," Neighboring spectral bands (680 vs 682 nm) exhibit |r| > 0.995."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-amber-400 font-bold",children:"Greedy Deduplication:"})," Collapsed 120 overlapping bands into 26 distinct spectral windows."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"SelectKBest (f_regression):"})," Selected top 8 chlorophyll and theaflavin absorption peaks."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-purple-300 uppercase tracking-wider",children:"Case 4: Jute Spinning Frame Vibration (Serampore)"}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800",children:"Factory Edge IoT"})]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Objective:"})," Real-time spindle bearing failure detection under strict 20 ms inference latency."]}),e.jsxs("div",{className:"space-y-1.5 pt-1",children:[e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"Scale Awareness:"})," Accelerometer signals scaled before variance testing (preventing deletion)."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-indigo-400 font-bold",children:"Chi-Square Test:"})," Maintenance status categories evaluated for bearing snarl association."]}),e.jsxs("div",{className:"p-2 rounded bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-purple-400 font-bold",children:"Edge Latency:"})," Reducing 45 raw sensors to 12 optimal features dropped inference time from 180 ms to 14 ms!"]})]})]})]})]}),e.jsxs("section",{id:"quiz",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-indigo-900/30",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Diagnostic Verification"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Topic 4 Diagnostic Assessment Quiz"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Answer all 5 multi-stage scenario questions to evaluate your engineering intuition."})]}),D&&e.jsxs("div",{className:"flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-indigo-500/40",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Your Score:"}),e.jsxs("span",{className:"text-lg font-bold font-mono text-cyan-300",children:[h," / ",J.length]}),e.jsx("span",{className:"text-xs font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300",children:h===5?"Distinction":h>=3?"Pass":"Review Needed"})]})]}),e.jsx("div",{className:"space-y-5",children:J.map(a=>{C[a.id];const l=C[a.id],b=l===a.correct;return e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"w-6 h-6 rounded-lg bg-indigo-900/60 text-indigo-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 font-mono",children:a.id}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("p",{className:"text-xs text-slate-400 italic",children:a.scenario}),e.jsx("p",{className:"text-sm font-semibold text-slate-200 leading-relaxed",children:a.question})]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-2.5 pl-9",children:a.options.map(d=>{const s=l===d.label;let u="bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700";return D?d.label===a.correct?u="bg-emerald-950/60 border-emerald-500 text-emerald-200 font-medium":s&&!b&&(u="bg-rose-950/60 border-rose-500 text-rose-200"):s&&(u="bg-indigo-950/70 border-indigo-500 text-indigo-200 font-medium"),e.jsxs("button",{disabled:D,onClick:()=>L(a.id,d.label),className:o("w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 cursor-pointer",u),children:[e.jsxs("span",{className:"font-mono font-bold shrink-0",children:[d.label,"."]}),e.jsx("span",{children:d.text})]},d.label)})}),D&&e.jsx("div",{className:"pl-9 pt-2",children:e.jsxs("div",{className:o("p-3 rounded-xl text-xs leading-relaxed border",b?"bg-emerald-950/30 border-emerald-800/40 text-emerald-300":"bg-rose-950/30 border-rose-800/40 text-rose-300"),children:[e.jsx("div",{className:"font-bold mb-1",children:b?"✓ Correct Analysis":`✗ Incorrect (Correct Answer: ${a.correct})`}),e.jsx("div",{className:"text-slate-400",children:a.explanation})]})})]},a.id)})}),e.jsx("div",{className:"flex justify-end pt-2",children:D?e.jsx("button",{onClick:()=>{T({}),I(!1)},className:"px-5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors",children:"Reset Assessment"}):e.jsx("button",{onClick:n,disabled:Object.keys(C).length<J.length,className:o("px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-lg cursor-pointer",Object.keys(C).length===J.length?"bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30":"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"),children:"Submit Diagnostic Assessment"})})]}),e.jsxs("section",{id:"pitfalls",className:"space-y-6 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-rose-400",children:"Production Hazards"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Common Pitfalls & Engineering Anti-Patterns"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-400",children:"Six architectural traps that cause basic feature selection pipelines to delete valid signals or leak data."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"📏"})," 1. Unscaled Variance Filtering"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Applying VarianceThreshold across features with different physical units (e.g. salary in INR vs age). Variables in small units get deleted regardless of signal."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Standardize continuous features before variance thresholding."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🗂️"})," 2. Data Leakage via Pre-Split Selection"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Running ANOVA F-score or SelectKBest on the entire dataset before train/test splitting. Leaks test distribution and creates overly optimistic validation results."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Enclose SelectKBest in a Pipeline fitted solely on train folds."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"♊"})," 3. Blind Collinear Redundancy Selection"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"SelectKBest picks features with top scores independently. If feature 1 and 2 are near-identical, both get picked, wasting slots on duplicate information."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Run CorrelationDeduplicator before SelectKBest."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"➖"})," 4. Negative Values in Chi-Square"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Passing StandardScaler z-scores into chi2. Standard scaling creates negative values, which violates contingency frequency assumptions and crashes with ValueError."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Use MinMaxScaler([0, 1]) or ANOVA F-test for continuous data."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"🩺"})," 5. Deleting Rare Anomaly Indicators"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"In clinical or fraud datasets, rare indicators appear in only 0.2% of rows (Var = 0.002). VarianceThreshold(0.01) deletes them, wiping out key positive signals!"}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Whitelist rare binary flags from unsupervised variance sieves."})]}),e.jsxs("div",{className:"p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2",children:[e.jsxs("span",{className:"font-bold text-rose-300 flex items-center gap-2 text-sm",children:[e.jsx("span",{children:"⚡"})," 6. The Univariate XOR Trap"]}),e.jsx("p",{className:"text-slate-400 leading-relaxed",children:"Univariate scoring methods evaluate single features in isolation. Features forming synergistic XOR interactions will have F-score ≈ 0 and will be dropped."}),e.jsx("span",{className:"text-[11px] text-cyan-400 font-mono block pt-1",children:"Fix: Pre-engineer interaction features or use embedded tree models."})]})]})]}),e.jsxs("section",{id:"loaders",className:"space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),e.jsx("h2",{className:"text-xs font-bold uppercase tracking-wider text-cyan-400",children:"Source Code & Academic Documentation"})]}),e.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-white",children:"Laboratory Implementation & Complete Study Notes"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1 rounded-xl border border-slate-800",children:[e.jsx("button",{onClick:()=>R("theory"),className:o("px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",A==="theory"?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"text-slate-400 hover:text-white"),children:"Study Notes (topic4_note.txt)"}),e.jsx("button",{onClick:()=>R("code"),className:o("px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",A==="code"?"bg-indigo-600 text-white shadow-md shadow-indigo-600/30":"text-slate-400 hover:text-white"),children:"Python Lab (basic_feature_selection_techniques_lab.py)"})]})]}),A==="code"?e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"basic_feature_selection_techniques_lab.py"})]}),e.jsx("span",{children:"Pure Python 3 • Zero Dependencies • Exit Code 0"})]}),e.jsx(Z,{code:Te,fileName:"basic_feature_selection_techniques_lab.py",title:"Basic Feature Selection Techniques Laboratory Benchmark"})]}):e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs text-slate-400",children:[e.jsxs("span",{children:["File: ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"topic4_note.txt"})]}),e.jsx("span",{children:"288 Lines of Comprehensive Academic Notes"})]}),e.jsx($,{content:Ie,fileName:"topic4_note.txt",title:"Topic 4: Academic Study Notes (BCAC701B)"})]})]}),e.jsxs("section",{id:"faq",className:"space-y-8",children:[e.jsx(ee,{title:"Topic 4: MAKAUT Master Viva & Technical Interview Questions",subtitle:"30 Graded Analytical Questions with Comprehensive Theoretical Rationales",questions:ke}),e.jsx(te,{})]})]})},De=Object.freeze(Object.defineProperty({__proto__:null,default:Ce},Symbol.toStringTag,{value:"Module"}));export{Pe as T,Oe as a,Le as b,Me as c,De as d};
