import{b as i,j as e,a9 as l}from"./vendor-react-core-ChRuzK86.js";import{a as x}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{F as y,P as _,T}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const j=`"""\r
# Module: 004_003_python-testing\r
# Topic 0: Why automated testing is mandatory for professional software\r
# File: manual_testing_fragility.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating the extreme fragility of manual print() debugging\r
#              versus automated self-verifying test assertions.\r
"""\r
\r
def calculate_admission_fee(base_fee: float, campus: str, is_early_bird: bool) -> float:\r
    """Calculates final net admission fee with regional and early bird discounts."""\r
    if base_fee <= 0:\r
        raise ValueError("Base fee must be greater than zero.")\r
        \r
    discount = 0.0\r
    \r
    # Campus specific discount\r
    if campus.lower() in ("barrackpore", "ichapur"):\r
        discount += 0.10  # 10% regional scholarship\r
    elif campus.lower() in ("kolkata", "jadavpur"):\r
        discount += 0.05  # 5% regional scholarship\r
        \r
    # Early bird discount\r
    if is_early_bird:\r
        discount += 0.05  # 5% additional early bird\r
        \r
    return base_fee * (1.0 - discount)\r
\r
# ------------------------------------------------------------------------------\r
# APPROACH 1: THE FRAGILITY OF MANUAL PRINT() DEBUGGING\r
# ------------------------------------------------------------------------------\r
def demonstrate_manual_print_debugging():\r
    print("\\n[MANUAL TESTING] Running print() debugging (Requires human eyes to check):")\r
    \r
    # Requires human to manually calculate in mind and visually inspect every line!\r
    res1 = calculate_admission_fee(10000.0, "Barrackpore", True)\r
    print(f"   * Test 1 (Barrackpore, Early): Result = Rs. {res1} (Expected 8500.0)")\r
\r
    res2 = calculate_admission_fee(10000.0, "Kolkata", False)\r
    print(f"   * Test 2 (Kolkata, Normal)   : Result = Rs. {res2} (Expected 9500.0)")\r
\r
    print("   [-] Flaw: If an algorithm bug produces 8600.0, the script still prints without warning!")\r
\r
# ------------------------------------------------------------------------------\r
# APPROACH 2: AUTOMATED SELF-VERIFYING ASSERTION CONTRACTS\r
# ------------------------------------------------------------------------------\r
def run_automated_test_suite():\r
    print("\\n[AUTOMATED TEST SUITE] Running Self-Verifying Assertion Contracts:")\r
    \r
    tests = [\r
        ("Barrackpore Early Bird (15% off)", 10000.0, "Barrackpore", True, 8500.0),\r
        ("Ichapur Regular (10% off)", 10000.0, "Ichapur", False, 9000.0),\r
        ("Kolkata Early Bird (10% off)", 10000.0, "Kolkata", True, 9000.0),\r
        ("Jadavpur Regular (5% off)", 10000.0, "Jadavpur", False, 9500.0),\r
        ("Other City Regular (0% off)", 10000.0, "Siliguri", False, 10000.0),\r
    ]\r
    \r
    passed_count = 0\r
    for name, fee, campus, early, expected in tests:\r
        actual = calculate_admission_fee(fee, campus, early)\r
        \r
        # Self-verifying contract: Raises AssertionError automatically if mismatched!\r
        assert actual == expected, f"FAIL: {name} | Got {actual}, Expected {expected}"\r
        \r
        print(f"   [PASS] {name:<32} -> Net Fee: Rs. {actual:,.2f}")\r
        passed_count += 1\r
        \r
    print(f"\\n[+] Total Automated Tests Passed: {passed_count}/{len(tests)} (100% Verified)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[TESTING FOUNDATION] Manual Print Inspection vs Automated Test Assertions")\r
    print("=" * 75)\r
\r
    demonstrate_manual_print_debugging()\r
    run_automated_test_suite()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Never rely on manual 'print()' checks. Write automated assertions")\r
    print("           that fail loudly and immediately whenever logic breaks.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,w=`"""\r
# Module: 004_003_python-testing\r
# Topic 0: Why automated testing is mandatory for professional software\r
# File: regression_detection_suite.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating how automated regression tests catch silent bugs\r
#              introduced during code refactoring or feature additions.\r
"""\r
\r
# ------------------------------------------------------------------------------\r
# 1. ORIGINAL WORKING IMPLEMENTATION\r
# ------------------------------------------------------------------------------\r
def calculate_scholarship_v1(score: float, income: float) -> float:\r
    """Original working scholarship rule:\r
       - Score >= 90: Rs. 5,000\r
       - Score >= 75 and Income <= 300,000: Rs. 3,000\r
       - Otherwise: Rs. 0\r
    """\r
    if score >= 90.0:\r
        return 5000.0\r
    elif score >= 75.0 and income <= 300000.0:\r
        return 3000.0\r
    return 0.0\r
\r
# ------------------------------------------------------------------------------\r
# 2. BUGGY REFACTORED IMPLEMENTATION (Introduced an off-by-one boundary bug)\r
# ------------------------------------------------------------------------------\r
def calculate_scholarship_v2_buggy(score: float, income: float) -> float:\r
    """Developer attempted to refactor with ternary logic, but used '>' instead of '>='!"""\r
    if score > 90.0: # BUG: Off-by-one! Score of exactly 90.0 misses top tier!\r
        return 5000.0\r
    elif score >= 75.0 and income <= 300000.0:\r
        return 3000.0\r
    return 0.0\r
\r
# ------------------------------------------------------------------------------\r
# 3. REGRESSION TEST RUNNER\r
# ------------------------------------------------------------------------------\r
def run_regression_suite(func, version_name: str):\r
    print(f"\\n[...] Executing Regression Suite on '{version_name}'...")\r
    \r
    test_cases = [\r
        ("Mamata (Score 95.0, Top Tier)", 95.0, 500000.0, 5000.0),\r
        ("Mahima (Score Exactly 90.0 Boundary)", 90.0, 400000.0, 5000.0),\r
        ("Abhronila (Score 80.0, Low Income)", 80.0, 250000.0, 3000.0),\r
        ("Susmita (Score 80.0, High Income)", 80.0, 450000.0, 0.0),\r
        ("Debangshu (Score Exactly 75.0 Boundary)", 75.0, 280000.0, 3000.0),\r
        ("Sub-threshold Score (65.0)", 65.0, 100000.0, 0.0)\r
    ]\r
    \r
    failures = []\r
    for desc, score, income, expected in test_cases:\r
        actual = func(score, income)\r
        if actual != expected:\r
            failures.append(f"   [FAIL] {desc:<40} -> Expected {expected}, but Got {actual}")\r
        else:\r
            print(f"   [PASS] {desc:<40} -> Scholarship: Rs. {actual:,.2f}")\r
            \r
    if failures:\r
        print(f"\\n[!] REGRESSION DETECTED IN {version_name}:")\r
        for f in failures:\r
            print(f)\r
        return False\r
    else:\r
        print(f"\\n[+] ALL TESTS PASSED: '{version_name}' is 100% regression-free!")\r
        return True\r
\r
def main():\r
    print("=" * 75)\r
    print("[REGRESSION TESTING] Catching Silent Refactoring Bugs Automatically")\r
    print("=" * 75)\r
\r
    # 1. Run on original code\r
    run_regression_suite(calculate_scholarship_v1, "Version 1 (Original)")\r
\r
    # 2. Run on refactored code (Catches Mahima's boundary regression!)\r
    run_regression_suite(calculate_scholarship_v2_buggy, "Version 2 (Buggy Refactor)")\r
\r
    print("\\n" + "=" * 75)\r
    print("[TAKEAWAY] Automated regression tests catch subtle boundary bugs in seconds")\r
    print("           before they ever reach production or affect real students.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,S=`"""\r
# Module: 004_003_python-testing\r
# Topic 0: Why automated testing is mandatory for professional software\r
# File: assertion_contract_verification.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating the AAA (Arrange, Act, Assert) pattern, boundary\r
#              testing, and contract invariant verification in Python.\r
"""\r
\r
class StudentAccount:\r
    """Represents a student tuition fee balance ledger."""\r
    def __init__(self, student_id: str, name: str, campus: str, initial_balance: float = 0.0):\r
        if initial_balance < 0:\r
            raise ValueError("Initial balance cannot be negative.")\r
        self.student_id = student_id\r
        self.name = name\r
        self.campus = campus\r
        self.balance = float(initial_balance)\r
        self.transactions = []\r
\r
    def deposit(self, amount: float):\r
        """Deposits tuition payment."""\r
        if amount <= 0:\r
            raise ValueError("Deposit amount must be positive.")\r
        self.balance += amount\r
        self.transactions.append(("DEPOSIT", amount))\r
        return self.balance\r
\r
    def charge_fee(self, amount: float):\r
        """Charges course fee."""\r
        if amount <= 0:\r
            raise ValueError("Charge amount must be positive.")\r
        self.balance -= amount\r
        self.transactions.append(("CHARGE", amount))\r
        return self.balance\r
\r
# ------------------------------------------------------------------------------\r
# AAA (ARRANGE, ACT, ASSERT) TEST CONTRACTS\r
# ------------------------------------------------------------------------------\r
\r
def test_student_account_initialization():\r
    """Test 1: Verifying account creation and initial state."""\r
    # [ARRANGE] Setup test fixtures\r
    sid = "STU_BP_001"\r
    name = "Mamata"\r
    campus = "Barrackpore"\r
    init_bal = 1000.0\r
\r
    # [ACT] Execute target constructor\r
    account = StudentAccount(sid, name, campus, init_bal)\r
\r
    # [ASSERT] Verify post-conditions\r
    assert account.student_id == sid, "Student ID mismatch"\r
    assert account.name == name, "Student name mismatch"\r
    assert account.campus == campus, "Campus mismatch"\r
    assert account.balance == 1000.0, "Balance initialization failed"\r
    assert len(account.transactions) == 0, "Transactions should start empty"\r
    print("   [PASS] test_student_account_initialization")\r
\r
def test_deposit_and_charge_lifecycle():\r
    """Test 2: Verifying balance mutations and transaction logs."""\r
    # [ARRANGE]\r
    account = StudentAccount("STU_CC_002", "Mahima", "Kolkata", 5000.0)\r
\r
    # [ACT] Perform operations\r
    account.charge_fee(2000.0)  # Balance: 3000.0\r
    account.deposit(1500.0)     # Balance: 4500.0\r
\r
    # [ASSERT]\r
    assert account.balance == 4500.0, f"Expected 4500.0, but got {account.balance}"\r
    assert len(account.transactions) == 2, "Expected exactly 2 transaction entries"\r
    assert account.transactions[0] == ("CHARGE", 2000.0), "First transaction log invalid"\r
    assert account.transactions[1] == ("DEPOSIT", 1500.0), "Second transaction log invalid"\r
    print("   [PASS] test_deposit_and_charge_lifecycle")\r
\r
def test_negative_deposit_raises_exception():\r
    """Test 3: Verifying negative deposit raises ValueError."""\r
    # [ARRANGE]\r
    account = StudentAccount("STU_IC_003", "Abhronila", "Ichapur", 2000.0)\r
    exception_caught = False\r
\r
    # [ACT & ASSERT]\r
    try:\r
        account.deposit(-500.0)\r
    except ValueError as e:\r
        exception_caught = True\r
        assert "must be positive" in str(e).lower()\r
\r
    assert exception_caught, "Expected ValueError when depositing negative amount!"\r
    assert account.balance == 2000.0, "Balance should not change on failed deposit"\r
    print("   [PASS] test_negative_deposit_raises_exception")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CONTRACT VERIFICATION] AAA Pattern (Arrange, Act, Assert) Test Suite")\r
    print("=" * 75)\r
\r
    test_student_account_initialization()\r
    test_deposit_and_charge_lifecycle()\r
    test_negative_deposit_raises_exception()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] The AAA pattern structures tests into predictable, readable,")\r
    print("           and maintainable contracts that guard business invariants.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,N=`"""\r
# Module: 004_003_python-testing\r
# Topic 0: Why automated testing is mandatory for professional software\r
# File: institutional_grade_testing_case.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: End-to-end automated testing suite for student grading,\r
#              attendance thresholds, and honors distinction evaluation.\r
"""\r
\r
def evaluate_student_performance(scores: list[float], attendance_pct: float) -> dict:\r
    """Evaluates student average score, letter grade, and honors distinction."""\r
    if not scores:\r
        raise ValueError("Score list cannot be empty.")\r
    if not (0.0 <= attendance_pct <= 100.0):\r
        raise ValueError(f"Invalid attendance percentage: {attendance_pct}")\r
\r
    avg_score = sum(scores) / len(scores)\r
\r
    # Attendance disqualification rule\r
    if attendance_pct < 75.0:\r
        return {\r
            "average": round(avg_score, 2),\r
            "grade": "F (Low Attendance)",\r
            "passed": False,\r
            "honors": False\r
        }\r
\r
    # Grade determination\r
    if avg_score >= 90.0:\r
        grade = "A+"\r
    elif avg_score >= 80.0:\r
        grade = "A"\r
    elif avg_score >= 60.0:\r
        grade = "B"\r
    elif avg_score >= 40.0:\r
        grade = "C"\r
    else:\r
        grade = "F"\r
\r
    passed = grade != "F"\r
    honors = (avg_score >= 85.0) and (attendance_pct >= 90.0)\r
\r
    return {\r
        "average": round(avg_score, 2),\r
        "grade": grade,\r
        "passed": passed,\r
        "honors": honors\r
    }\r
\r
# ------------------------------------------------------------------------------\r
# AUTOMATED TEST CASES\r
# ------------------------------------------------------------------------------\r
def run_institutional_test_suite():\r
    tests = [\r
        {\r
            "name": "Mamata (Top Performer: A+, Honors)",\r
            "scores": [95.0, 92.0, 98.0],\r
            "attendance": 96.0,\r
            "expected_grade": "A+",\r
            "expected_passed": True,\r
            "expected_honors": True\r
        },\r
        {\r
            "name": "Mahima (Good Student: A, No Honors due to 88% attendance)",\r
            "scores": [82.0, 85.0, 88.0],\r
            "attendance": 88.0,\r
            "expected_grade": "A",\r
            "expected_passed": True,\r
            "expected_honors": False\r
        },\r
        {\r
            "name": "Abhronila (High Score, Failed on Low Attendance < 75%)",\r
            "scores": [95.0, 98.0, 92.0],\r
            "attendance": 70.0,\r
            "expected_grade": "F (Low Attendance)",\r
            "expected_passed": False,\r
            "expected_honors": False\r
        },\r
        {\r
            "name": "Susmita (Exact Boundary Passing: 40.0 Avg, 75.0% Attendance)",\r
            "scores": [40.0, 40.0, 40.0],\r
            "attendance": 75.0,\r
            "expected_grade": "C",\r
            "expected_passed": True,\r
            "expected_honors": False\r
        },\r
        {\r
            "name": "Debangshu (Failing Grade: 35.0 Avg, 95% Attendance)",\r
            "scores": [30.0, 40.0, 35.0],\r
            "attendance": 95.0,\r
            "expected_grade": "F",\r
            "expected_passed": False,\r
            "expected_honors": False\r
        }\r
    ]\r
\r
    print("\\n[...] Running Institutional Student Evaluation Test Suite...")\r
    passed = 0\r
    for t in tests:\r
        res = evaluate_student_performance(t["scores"], t["attendance"])\r
        \r
        assert res["grade"] == t["expected_grade"], f"Grade mismatch for {t['name']}"\r
        assert res["passed"] == t["expected_passed"], f"Pass status mismatch for {t['name']}"\r
        assert res["honors"] == t["expected_honors"], f"Honors status mismatch for {t['name']}"\r
        \r
        print(f"   [PASS] {t['name']:<60} -> Grade: {res['grade']:<18} | Honors: {res['honors']}")\r
        passed += 1\r
\r
    print(f"\\n[+] Successfully verified {passed}/{len(tests)} candidate grading scenarios!")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Institutional Student Evaluation Automated Test Suite")\r
    print("=" * 80)\r
\r
    run_institutional_test_suite()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Automated tests cover complex multi-variable business rules")\r
    print("           (grades, attendance gates, honors flags) with complete fidelity.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,E=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_003: PYTHON TESTING\r
             TOPIC 0: WHY AUTOMATED TESTING IS MANDATORY FOR PROFESSIONAL SOFTWARE\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. THE VALUE OF AUTOMATED TESTING\r
--------------------------------------------------------------------------------\r
  Manual 'print()' testing fails because:\r
  - It is slow, non-repeatable, and human error-prone.\r
  - It cannot run automatically inside Continuous Integration (CI) pipelines.\r
  - It leaves no permanent regression shield when codebase changes.\r
\r
  Automated tests provide:\r
  - Rapid sub-second feedback during development.\r
  - Regression detection: alerts instantly when a bug is introduced.\r
  - Living executable documentation of system requirements.\r
\r
--------------------------------------------------------------------------------\r
2. BASIC ASSERTION CONTRACTS IN PYTHON\r
--------------------------------------------------------------------------------\r
  def calculate_scholarship(score: float, base_fee: float) → float:\r
      if score >= 90.0:\r
          return base_fee * 0.50 # 50% waiver\r
      elif score >= 75.0:\r
          return base_fee * 0.25 # 25% waiver\r
      return 0.0\r
\r
  # Automated Test Verification Contract\r
  assert calculate_scholarship(95.0, 10000.0) == 5000.0, "Failed 90%+ tier"\r
  assert calculate_scholarship(80.0, 10000.0) == 2500.0, "Failed 75%+ tier"\r
  assert calculate_scholarship(60.0, 10000.0) == 0.0,    "Failed below 75% tier"\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 0: WHY AUTOMATED TESTING IS MANDATORY\r
================================================================================\r
`,A=[{question:"Why is automated testing fundamentally superior to manual 'print()' debugging in professional software?",shortAnswer:"Automated tests execute deterministically in milliseconds, can be run automatically on every code commit in CI/CD pipelines, verify exact expected assertions, and permanently guard against regressions without relying on human vigilance.",explanation:"Deterministic repeatability and continuous quality gating.",hint:"Think about speed, repeatability, regression protection, and CI/CD automation.",level:"basic",codeExample:`# Automated assertions vs manual print inspections
assert calculate_fee(5000, 0.1) == 4500.0`},{question:"What is a 'Regression' in software development?",shortAnswer:"A regression is a software defect where a previously working feature or logic gets broken unintentionally after adding new code, optimizing performance, or refactoring existing modules.",explanation:"Unintended degradation of existing working functionality.",hint:"A bug where previously working code breaks when new changes are made.",level:"basic",codeExample:"# Automated test suites catch regressions immediately upon code changes"},{question:"How does the 'Cost of Defect' curve behave as a bug moves from development to production?",shortAnswer:"The cost of fixing a bug increases exponentially: finding a bug during development costs minutes of developer time, in staging it costs hours of QA time, but in production it leads to data corruption, financial loss, brand damage, and emergency patching.",explanation:"Exponential cost progression of software defects across lifecycle stages.",hint:"Bugs caught early in development cost 10x-100x less to fix than in production.",level:"basic",codeExample:"# Catching bugs at dev time via automated tests saves exponential costs"},{question:"What does it mean for an automated test to be 'Deterministic'?",shortAnswer:"A deterministic test produces the exact same outcome (pass or fail) every single time it runs given the same input, with zero flakiness or dependence on external variable states like network latency or random time.",explanation:"Predictable, repeatable test execution without intermittent failures.",hint:"Produces identical results on every single run without random flakiness.",level:"moderate",codeExample:"# Deterministic: No unseeded random numbers or uncontrolled network dependencies"},{question:"What is the primary role of an 'Assertion' in Python testing?",shortAnswer:"An assertion evaluates a boolean condition; if the condition is True, execution proceeds smoothly, but if False, Python raises an 'AssertionError' with a descriptive error message indicating test failure.",explanation:"Contract verification and test failure triggering.",hint:"assert condition, 'Error message' raises AssertionError when condition is False.",level:"basic",codeExample:"assert student.status == 'ENROLLED', 'Student was not enrolled'"},{question:"Why should automated tests run in complete isolation from one another?",shortAnswer:"Test isolation ensures that state changes from one test (like modifying a database record or global variable) do not bleed into or corrupt subsequent tests, allowing tests to run in any order or in parallel.",explanation:"State encapsulation and prevention of test contamination.",hint:"Prevents one test's mutations from affecting or failing another test.",level:"moderate",codeExample:"# Clean up state before and after every test run"},{question:"How do automated tests act as 'Executable Documentation'?",shortAnswer:"Tests demonstrate exact real-world inputs, method calls, edge cases, and expected output values in actual executable code that never goes out of date because outdated test code immediately fails.",explanation:"Self-validating living specifications.",hint:"Tests show developers exactly how functions are meant to be called and expected outputs.",level:"moderate",codeExample:"# A test method clearly documents the behavior of discount rules"},{question:"What is a 'Quality Gate' in Continuous Integration (CI) pipelines?",shortAnswer:"A quality gate is an automated check (such as all tests passing with zero failures and meeting code coverage thresholds) that must succeed before code can be merged into the main branch or deployed.",explanation:"Automated deployment blockers based on test results.",hint:"An automated rule in CI (like GitHub Actions) preventing buggy code merges.",level:"basic",codeExample:"# GitHub Actions step: run: pytest"},{question:"Why can 'assert' statements in production application code be dangerous if Python is run with optimizations?",shortAnswer:"When Python is executed with the '-O' (optimize) flag, all built-in 'assert' statements are stripped out and ignored by the bytecode compiler, meaning critical business validation must use explicit 'if ... raise ValueError' checks.",explanation:"Bytecode stripping of assert statements during optimized execution.",hint:"Python -O removes assert statements; use explicit if-checks for runtime validation.",level:"complex",codeExample:`# In production logic: if fee < 0: raise ValueError('Invalid fee')
# In test files: assert fee > 0`},{question:"What is the difference between a False Positive and a False Negative in automated testing?",shortAnswer:"A False Positive is when a test fails even though the code is correct (flaky test); a False Negative is when a test passes even though the code contains a serious bug (insufficient assertion).",explanation:"Test precision and sensitivity errors.",hint:"False positive: test fails on good code; False negative: test passes on buggy code.",level:"moderate",codeExample:"# High-quality tests minimize both false positives and false negatives"},{question:"What is the AAA pattern in automated test design?",shortAnswer:"Arrange (prepare the data, dependencies, and environment), Act (execute the function or method under test), and Assert (verify that the actual result matches the expected outcome).",explanation:"Standard structural template for clear, readable tests.",hint:"Arrange, Act, Assert.",level:"basic",codeExample:`# Arrange: s = Student('Mamata', 95)
# Act: res = s.get_grade()
# Assert: assert res == 'A+'`},{question:"Why is testing edge cases (boundary values) critical?",shortAnswer:"Bugs frequently cluster at operational boundaries (e.g. 0, -1, maximum values, empty lists, boundary thresholds like 74.9 vs 75.0) where developers make off-by-one errors with '>' vs '>='.",explanation:"Boundary value analysis and off-by-one fault localization.",hint:"Most bugs happen at boundary limits like 0, empty inputs, or exact threshold cutoffs.",level:"basic",codeExample:`assert get_tier(74.9) == 'SILVER'
assert get_tier(75.0) == 'GOLD'`},{question:"What is 'Code Refactoring' and why is it virtually impossible without automated tests?",shortAnswer:"Refactoring is restructuring internal code without altering its external behavior; without tests, developers cannot verify whether optimizations or cleanups accidentally broke existing features.",explanation:"Safety net for structural codebase evolution.",hint:"Automated tests give developers confidence that cleanups didn't break functionality.",level:"basic",codeExample:"# Refactoring code with confidence when test suite passes green"},{question:"How do automated tests accelerate feature development velocity over time?",shortAnswer:"While writing tests takes slight initial time, it eliminates hours of repetitive manual testing, debugging regressions, and emergency hotfixes, allowing teams to ship updates rapidly with total confidence.",explanation:"Long-term velocity compounding vs short-term manual debt.",hint:"Automated tests prevent compounding technical debt and manual testing bottlenecks.",level:"moderate",codeExample:"# Fast test suite runs in 2 seconds vs 20 minutes manual UI clicking"},{question:"What is a 'Smoke Test'?",shortAnswer:"A preliminary subset of critical tests run first to verify that the core application builds and starts successfully before running full deep test suites.",explanation:"High-level sanity check for critical subsystem availability.",hint:"A fast high-level test ensuring the core app doesn't crash on startup.",level:"basic",codeExample:"# Smoke test: assert app.health_check() == 200"},{question:"Why should test code be maintained to the same high clean-code standards as production code?",shortAnswer:"Poorly written, brittle test code becomes difficult to understand and maintain, leading developers to disable or ignore failing tests rather than fixing real bugs.",explanation:"Test maintainability and preventing test suite decay.",hint:"Messy tests become technical debt and get deleted or ignored.",level:"moderate",codeExample:"# Clean, descriptive, self-contained test helper methods"},{question:"What is 'Flakiness' in testing and why is it dangerous?",shortAnswer:"A flaky test intermittently passes or fails without any code changes; it destroys developer trust in the test suite, causing engineers to overlook genuine production regressions.",explanation:"Non-deterministic test failures eroding developer confidence.",hint:"Intermittent random test failures that erode trust in the test suite.",level:"complex",codeExample:"# Flaky: sleep(1) instead of polling for actual state readiness"},{question:"How do automated tests enable fearless dependency upgrades (e.g. updating Python or libraries)?",shortAnswer:"Running the comprehensive test suite after upgrading Python or third-party packages immediately highlights breaking API changes or behavioral discrepancies across the application.",explanation:"Ecosystem migration safety and compatibility verification.",hint:"Tests verify that updating libraries didn't break application behavior.",level:"basic",codeExample:"# Upgrade dependency → run pytest → verify all green"},{question:"What is the relationship between automated testing and software architecture modularity?",shortAnswer:"Code that is easy to test requires low coupling, dependency injection, and clean separation of concerns, naturally driving developers toward superior modular software architecture.",explanation:"Testability driving clean architectural decoupling.",hint:"Writing tests forces code to be modular, loosely coupled, and well-structured.",level:"moderate",codeExample:"# Decoupled services are simple to instantiate and test in isolation"},{question:"What is the ultimate golden rule of professional software testing?",shortAnswer:"Never consider a feature or bugfix complete until it is accompanied by deterministic automated tests that prove it works, handle edge cases, and permanently prevent future regressions.",explanation:"The foundational principle of software engineering professionalism.",hint:"Code without automated tests is unfinished and vulnerable to silent breakage.",level:"basic",codeExample:"# Professional Standard: Code + Automated Tests = Production Ready"}];function k(){const m=i.useRef([]),[r,p]=i.useState("defectCurve"),[n,b]=i.useState("CLEAN"),[u,g]=i.useState(!1);let o=5,c=0,d="All 5 automated test contracts passed with zero regressions!";n==="BUGGY_OFF_BY_ONE"?(o=4,c=1,d="REGRESSION CAUGHT: Boundary test failed! Student with score 90.0 missed top scholarship!"):n==="BUGGY_NEGATIVE_FEE"&&(o=3,c=2,d="CRITICAL FAILURE: Invalid negative fee did not raise ValueError contract!");const h=`# Automated Testing Verification Contract
# System State: ${n}

def calculate_scholarship(score: float, income: float) → float:
${n==="CLEAN"?`    if score >= 90.0:  # Clean boundary check
        return 5000.0
    elif score >= 75.0 and income <= 300000.0:
        return 3000.0
    return 0.0`:n==="BUGGY_OFF_BY_ONE"?`    if score > 90.0:   # ⚠️ BUG: Off-by-one! Fails for exact score of 90.0!
        return 5000.0
    elif score >= 75.0 and income <= 300000.0:
        return 3000.0
    return 0.0`:`    if score >= 90.0:
        return 5000.0
    # ⚠️ BUG: Missing validation contract for negative income/fee!
    return 0.0`}

# --- AUTOMATED ASSERTION CONTRACT SUITE ---
def test_scholarship_boundaries():
    assert calculate_scholarship(95.0, 500000.0) == 5000.0, "Mamata top tier failed"
    assert calculate_scholarship(90.0, 400000.0) == 5000.0, "Mahima exact boundary 90.0 failed"
    assert calculate_scholarship(80.0, 250000.0) == 3000.0, "Abhronila middle tier failed"
    assert calculate_scholarship(75.0, 280000.0) == 3000.0, "Debangshu exact boundary 75.0 failed"
    print("✅ All test assertions verified successfully!")`;i.useEffect(()=>{const t=new IntersectionObserver(a=>{a.forEach(f=>{f.isIntersecting&&f.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return m.current.forEach(a=>{a&&t.observe(a)}),()=>t.disconnect()},[]);const s=t=>{t&&!m.current.includes(t)&&m.current.push(t)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
        .section-hidden {
          transform: translateY(18px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-visible {
          transform: translateY(0);
        }
        @keyframes pulseGlowTeal {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(20, 184, 166, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.8)); }
        }
        .animate-glow-teal {
          animation: pulseGlowTeal 3s infinite ease-in-out;
        }
      `}),e.jsxs("header",{ref:s,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_003"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 0"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Automated Testing, PyTest & Quality Assurance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Automated Testing is ",e.jsx("span",{className:"text-teal-400",children:"Mandatory"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Discover why automated software testing is the bedrock of professional engineering: understanding the exponential cost-of-defect curve, replacing error-prone manual ",e.jsx("code",{className:"text-rose-400 font-mono",children:"print()"})," debugging with deterministic assertion contracts, building permanent regression shields, structuring tests with the Arrange-Act-Assert (AAA) pattern, and automating quality gates in CI/CD pipelines."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🛡️ Regression Prevention"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⚡ Sub-Second Verification"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📐 AAA Pattern (Arrange, Act, Assert)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🚀 CI/CD Quality Gates"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Economics & Foundations of Automated Testing"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsxs("p",{children:["In amateur software projects, developers test by running code and visually scanning terminal ",e.jsx("code",{className:"text-rose-400 font-mono",children:"print()"})," outputs. In enterprise systems, this approach quickly collapses under codebase size. Automated testing transforms software quality from a hope into an enforceable mathematical guarantee:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Defect Economics"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"Exponential Cost Curve"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Catching bugs at dev time takes seconds; in production, bugs trigger data corruption, financial loss, and emergency downtime."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Regression Shield"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"Zero Breakage Guarantee"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Enables fearless refactoring and performance optimization by immediately alerting when previously working features break."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Living Documentation"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"Executable Specs"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Tests clearly demonstrate required inputs, boundary edge cases, and expected outputs in actual code that never goes obsolete."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Continuous Quality"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"CI/CD Quality Gates"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Automated test suites run on every Git pull request, physically blocking buggy code from being merged or deployed."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The AAA Pattern: Arrange, Act, Assert"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Professional tests follow the ",e.jsx("span",{className:"text-teal-300 font-bold",children:"AAA Pattern"}),": 1. ",e.jsx("span",{className:"text-teal-300",children:"Arrange"})," (prepare inputs, fixtures, accounts) ➔ 2. ",e.jsx("span",{className:"text-cyan-300",children:"Act"})," (invoke target function or method) ➔ 3. ",e.jsx("span",{className:"text-emerald-400",children:"Assert"})," (validate actual output against expected contract)."]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Defect Curves, Regression Shields & AAA Pipelines"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>p("defectCurve"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="defectCurve"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Cost of Defect Curve"}),e.jsx("button",{onClick:()=>p("regressionShield"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="regressionShield"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Regression Shield Workflow"}),e.jsx("button",{onClick:()=>p("aaaPipeline"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="aaaPipeline"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"AAA Test Pipeline"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Exploring the economics of software bugs, regression feedback loops, and structured assertion execution:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:r==="defectCurve"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"THE DEFECT COST CURVE: CATCHING BUGS AT DEVELOPMENT VS IN PRODUCTION"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("rect",{x:"30",y:"160",width:"160",height:"60",rx:"4",fill:"#064e3b",stroke:"#10b981"}),e.jsx("text",{x:"40",y:"185",fill:"#a7f3d0",fontSize:"11",fontWeight:"bold",children:"1. Development"}),e.jsx("text",{x:"40",y:"202",fill:"#d1fae5",fontSize:"10",children:"Cost: ~1x (Seconds)"}),e.jsx("text",{x:"40",y:"215",fill:"#6ee7b7",fontSize:"8",children:"Fixed during typing"}),e.jsx("rect",{x:"230",y:"120",width:"160",height:"100",rx:"4",fill:"#1e3a8a",stroke:"#3b82f6"}),e.jsx("text",{x:"240",y:"145",fill:"#bfdbfe",fontSize:"11",fontWeight:"bold",children:"2. CI / Staging"}),e.jsx("text",{x:"240",y:"165",fill:"#dbeafe",fontSize:"10",children:"Cost: ~10x (Hours)"}),e.jsx("text",{x:"240",y:"180",fill:"#93c5fd",fontSize:"8",children:"Blocked by test gate"}),e.jsx("rect",{x:"430",y:"80",width:"160",height:"140",rx:"4",fill:"#78350f",stroke:"#f59e0b"}),e.jsx("text",{x:"440",y:"105",fill:"#fde68a",fontSize:"11",fontWeight:"bold",children:"3. QA Testing"}),e.jsx("text",{x:"440",y:"125",fill:"#fef3c7",fontSize:"10",children:"Cost: ~30x (Days)"}),e.jsx("text",{x:"440",y:"140",fill:"#fcd34d",fontSize:"8",children:"Manual bug triage"}),e.jsx("rect",{x:"630",y:"30",width:"160",height:"190",rx:"4",fill:"#881337",stroke:"#f43f5e"}),e.jsx("text",{x:"640",y:"55",fill:"#fecdd3",fontSize:"11",fontWeight:"bold",children:"4. Production"}),e.jsx("text",{x:"640",y:"75",fill:"#ffe4e6",fontSize:"11",fontWeight:"bold",children:"Cost: 100x - 1000x!"}),e.jsx("text",{x:"640",y:"95",fill:"#fda4af",fontSize:"9",children:"Data corruption,"}),e.jsx("text",{x:"640",y:"110",fill:"#fda4af",fontSize:"9",children:"Financial lawsuits,"}),e.jsx("text",{x:"640",y:"125",fill:"#fda4af",fontSize:"9",children:"Emergency hotfix"})]})]}):r==="regressionShield"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"REGRESSION SHIELD: HOW AUTOMATED TESTS PROTECT REFACTORED CODE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"30",y:"50",width:"220",height:"130",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"45",y:"75",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"1. Existing Features"}),e.jsx("text",{x:"45",y:"98",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"Scholarship Rules v1"}),e.jsx("text",{x:"45",y:"116",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"Passing 100% Tests"}),e.jsx("text",{x:"45",y:"145",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"🛡️ Baseline Protected"}),e.jsx("rect",{x:"290",y:"50",width:"240",height:"130",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"305",y:"75",fill:"#ffe4e6",fontSize:"11",fontWeight:"bold",children:"2. Developer Modifies Code"}),e.jsx("text",{x:"305",y:"98",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:"Refactors logic to v2"}),e.jsx("text",{x:"305",y:"116",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:"Accidentally uses '>'"}),e.jsx("text",{x:"305",y:"145",fill:"#fca5a5",fontSize:"9",fontWeight:"bold",children:"⚠️ Silent boundary bug!"}),e.jsx("rect",{x:"570",y:"50",width:"220",height:"130",rx:"6",fill:"#064e3b",stroke:"#34d399"}),e.jsx("text",{x:"585",y:"75",fill:"#d1fae5",fontSize:"11",fontWeight:"bold",children:"3. Instant CI Catch"}),e.jsx("text",{x:"585",y:"98",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"pytest detects fail"}),e.jsx("text",{x:"585",y:"116",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Mahima 90.0 score"}),e.jsx("text",{x:"585",y:"145",fill:"#fde047",fontSize:"9",fontWeight:"bold",children:"🚀 Bug caught in 0.05s!"}),e.jsx("rect",{x:"30",y:"195",width:"760",height:"35",rx:"4",fill:"#0c4a6e",stroke:"#0284c7"}),e.jsx("text",{x:"45",y:"217",fill:"#e0f2fe",fontSize:"10",children:"💡 Result: The developer fixes the bug in seconds before any code is committed or deployed!"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"THE AAA PATTERN: ARRANGE ➔ ACT ➔ ASSERT IN ACTION"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"30",y:"50",width:"230",height:"130",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"45",y:"75",fill:"#f3e8ff",fontSize:"12",fontWeight:"bold",children:"1. ARRANGE"}),e.jsx("text",{x:"45",y:"98",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:'sid = "STU_BP_001"'}),e.jsx("text",{x:"45",y:"116",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"acc = StudentAccount(sid)"}),e.jsx("text",{x:"45",y:"145",fill:"#fbcfe8",fontSize:"9",children:"Prepare test fixtures"}),e.jsx("rect",{x:"295",y:"50",width:"230",height:"130",rx:"6",fill:"#1e293b",stroke:"#60a5fa"}),e.jsx("text",{x:"310",y:"75",fill:"#e0f2fe",fontSize:"12",fontWeight:"bold",children:"2. ACT"}),e.jsx("text",{x:"310",y:"98",fill:"#93c5fd",fontSize:"9",fontFamily:"monospace",children:"acc.deposit(1500.0)"}),e.jsx("text",{x:"310",y:"116",fill:"#93c5fd",fontSize:"9",fontFamily:"monospace",children:"acc.charge_fee(500.0)"}),e.jsx("text",{x:"310",y:"145",fill:"#bfdbfe",fontSize:"9",children:"Execute target logic"}),e.jsx("rect",{x:"560",y:"50",width:"230",height:"130",rx:"6",fill:"#064e3b",stroke:"#34d399"}),e.jsx("text",{x:"575",y:"75",fill:"#d1fae5",fontSize:"12",fontWeight:"bold",children:"3. ASSERT"}),e.jsx("text",{x:"575",y:"98",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"assert acc.balance == 1000"}),e.jsx("text",{x:"575",y:"116",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"assert len(acc.tx) == 2"}),e.jsx("text",{x:"575",y:"145",fill:"#86efac",fontSize:"9",children:"Verify invariant contract"}),e.jsx("rect",{x:"30",y:"195",width:"760",height:"35",rx:"4",fill:"#0f172a",stroke:"#a855f7"}),e.jsx("text",{x:"45",y:"217",fill:"#e9d5ff",fontSize:"10",children:"🎯 Structured AAA tests are crystal clear, self-contained, and simple to debug when assertions fail."})]})]})})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Regression Detector & Assertion Simulator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Simulate code changes to a student scholarship rules engine and run the automated test suite to observe how assertions immediately catch silent regressions:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3",children:"Simulate Code State / Refactoring Change:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[{id:"CLEAN",label:"Clean Production Code",icon:"✅",desc:"Correct >= boundary checks"},{id:"BUGGY_OFF_BY_ONE",label:"Off-by-One Boundary Bug",icon:"⚠️",desc:"Refactored with > instead of >="},{id:"BUGGY_NEGATIVE_FEE",label:"Missing Input Validation",icon:"💥",desc:"No check for negative balance"}].map(t=>e.jsxs("button",{onClick:()=>{b(t.id),g(!0)},className:l("p-3 rounded-xl border text-left transition-all",n===t.id?"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"),children:[e.jsxs("div",{className:"text-base mb-1",children:[t.icon," ",e.jsx("strong",{className:"text-slate-200 text-xs sm:text-sm",children:t.label})]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:t.desc})]},t.id))})]}),e.jsxs("div",{className:l("p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3",c===0?"bg-emerald-950/40 border-emerald-800/70 text-emerald-300":"bg-rose-950/40 border-rose-800/70 text-rose-300"),children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs uppercase font-mono tracking-wider font-bold",children:c===0?"✅ TEST SUITE STATUS: ALL GREEN":"🚨 TEST SUITE STATUS: REGRESSION DETECTED"}),e.jsx("div",{className:"text-sm font-semibold mt-0.5",children:d})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("span",{className:"text-xs font-mono bg-slate-900/80 px-2.5 py-1 rounded border border-slate-700 text-slate-300",children:["Passed: ",o]}),e.jsxs("span",{className:"text-xs font-mono bg-slate-900/80 px-2.5 py-1 rounded border border-slate-700 text-slate-300",children:["Failed: ",c]})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Active Code Implementation & Assertion Suite:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:h})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Test Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade testing labs covering manual print fragility, automated regression suites, the AAA verification pattern, and multi-campus student grade evaluation:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Manual Print Debugging vs Self-Verifying Assertions"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Demonstrating how manual ",e.jsx("code",{className:"text-rose-400 font-mono",children:"print()"})," visual checks fail when algorithms output wrong values, and replacing them with self-verifying test assertion contracts."]})]}),e.jsx(x,{fileModule:j,title:"manual_testing_fragility.py",highlightLines:[12,33,52]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Automated Regression Detection & Boundary Verification"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Demonstrating how an automated test suite immediately catches an off-by-one boundary regression introduced during code refactoring across Barrackpore and Kolkata students."})]}),e.jsx(x,{fileModule:w,title:"regression_detection_suite.py",highlightLines:[25,43,51]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: The Arrange-Act-Assert (AAA) Pattern & Invariants"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Structuring test cases into clean Arrange, Act, Assert blocks, validating mutations, transaction logs, and exception-raising contracts."})]}),e.jsx(x,{fileModule:S,title:"assertion_contract_verification.py",highlightLines:[42,57,72]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Student Grading & Attendance Test Suite"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Complete end-to-end multi-variable grading test suite verifying curves, attendance gates (<75% failure), and honors distinction flags for Mamata, Mahima, Abhronila, Susmita, and Debangshu."})]}),e.jsx(x,{fileModule:N,title:"institutional_grade_testing_case.py",highlightLines:[20,30,80]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Testing Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Relying on Visual Terminal Prints"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Relying on manual visual checks is slow, human error-prone, and impossible to automate in CI pipelines. Always write executable assertions."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# BAD: print("Result:", calculate(x)) # Human must inspect!',`
`,"# GOOD: assert calculate(x) == expected"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Test Interdependence (Polluting Global State)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Letting one test mutate a global dictionary or database table causes subsequent tests to fail randomly depending on execution order."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: test1 modifies GLOBAL_USERS without cleanup!",`
`,"# FIX: Use clean fixtures per test"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Ignoring Boundary Edge Cases"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Testing only typical inputs (e.g. 85.0) and missing exact cutoffs (74.9 vs 75.0) leads to off-by-one errors in production."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# MUST TEST: 74.9 (Fail) and 75.0 (Pass)",`
`,"# MUST TEST: 0, -1, empty list []"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Flaky Tests with sleep()"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Using ",e.jsx("code",{className:"text-rose-400 font-mono",children:"time.sleep(1)"})," to wait for background operations creates slow, flaky tests. Use deterministic event polling or mocks."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BAD: time.sleep(2) # Flaky on slow CI!",`
`,"# GOOD: wait_until(lambda: job.is_ready())"]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional Software Testing Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Follow the AAA Pattern:"})," Structure all tests with clean Arrange, Act, and Assert steps."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Test Boundaries & Exceptions:"})," Always verify exact cutoffs (e.g. 89.9 vs 90.0) and verify that invalid inputs raise expected exceptions."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Keep Tests Isolated & Deterministic:"})," Zero reliance on execution order, network availability, or unseeded random numbers."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Automate CI Quality Gates:"})," Run all tests on every Git pull request to block regressions from reaching production."]})]})]})]}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(y,{title:"Automated Testing Foundations FAQs",questions:A})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(_,{content:E,title:"Topic 0: Why Automated Testing is Mandatory Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic0_note.txt"})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(T,{note:"Automated testing is the single most defining characteristic that separates hobbyist scripts from professional enterprise software. When managing student accounts and grade evaluations for Mamata, Mahima, Abhronila, Susmita, and Debangshu across Barrackpore, Kolkata, Ichapur, and Jadavpur, we cannot afford silent bugs or manual check fatigue. Writing self-verifying assertion contracts ensures that every edge case is covered, every refactoring is safe, and our systems maintain 100% mathematical fidelity."})})]})]})}const oe=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),I=`"""\r
# Module: 004_003_python-testing\r
# Topic 1: Types of testing: Unit testing, Integration testing, Functional testing\r
# File: unit_testing_pure_functions.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Level 1 of Testing Pyramid - High-speed isolated Unit Tests\r
#              verifying pure calculation functions in memory.\r
"""\r
\r
def calculate_gpa(marks: list[float]) -> float:\r
    """Calculates weighted grade point average on a 10.0 scale."""\r
    if not marks:\r
        raise ValueError("Marks list cannot be empty.")\r
    for m in marks:\r
        if not (0.0 <= m <= 100.0):\r
            raise ValueError(f"Mark out of valid range (0-100): {m}")\r
    return round((sum(marks) / len(marks)) / 10.0, 2)\r
\r
def calculate_late_fee(due_days: int, daily_rate: float = 50.0, cap: float = 1500.0) -> float:\r
    """Calculates late fine with maximum cap."""\r
    if due_days <= 0:\r
        return 0.0\r
    return min(float(due_days * daily_rate), cap)\r
\r
def apply_campus_waiver(base_fee: float, campus: str) -> float:\r
    """Calculates net fee after campus regional waiver."""\r
    waivers = {\r
        "barrackpore": 0.15,\r
        "ichapur": 0.10,\r
        "kolkata": 0.08,\r
        "jadavpur": 0.05\r
    }\r
    pct = waivers.get(campus.lower(), 0.0)\r
    return base_fee * (1.0 - pct)\r
\r
# ------------------------------------------------------------------------------\r
# UNIT TEST SUITE (Isolated in-memory assertions)\r
# ------------------------------------------------------------------------------\r
def test_calculate_gpa_valid():\r
    # Arrange\r
    scores = [90.0, 95.0, 85.0]\r
    # Act\r
    gpa = calculate_gpa(scores)\r
    # Assert\r
    assert gpa == 9.0, f"Expected 9.0, got {gpa}"\r
    print("   [PASS] test_calculate_gpa_valid (Mamata: 9.0 GPA)")\r
\r
def test_calculate_gpa_empty_raises():\r
    try:\r
        calculate_gpa([])\r
        assert False, "Expected ValueError on empty list"\r
    except ValueError:\r
        print("   [PASS] test_calculate_gpa_empty_raises")\r
\r
def test_calculate_late_fee_zero_and_capped():\r
    assert calculate_late_fee(0) == 0.0, "Zero days should have zero fee"\r
    assert calculate_late_fee(5, daily_rate=50.0) == 250.0, "5 days should be 250"\r
    assert calculate_late_fee(50, daily_rate=50.0, cap=1000.0) == 1000.0, "Should cap at 1000"\r
    print("   [PASS] test_calculate_late_fee_zero_and_capped")\r
\r
def test_apply_campus_waivers():\r
    assert apply_campus_waiver(10000.0, "Barrackpore") == 8500.0, "Barrackpore 15% failed"\r
    assert apply_campus_waiver(10000.0, "Kolkata") == 9200.0, "Kolkata 8% failed"\r
    assert apply_campus_waiver(10000.0, "Unknown") == 10000.0, "Unknown campus should have 0% waiver"\r
    print("   [PASS] test_apply_campus_waivers")\r
\r
def main():\r
    print("=" * 75)\r
    print("[UNIT TESTING] Level 1: Isolated In-Memory Function Verification")\r
    print("=" * 75)\r
\r
    test_calculate_gpa_valid()\r
    test_calculate_gpa_empty_raises()\r
    test_calculate_late_fee_zero_and_capped()\r
    test_apply_campus_waivers()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Unit tests execute in microseconds with zero external dependencies,")\r
    print("           pinpointing calculation defects instantly during development.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,C=`"""\r
# Module: 004_003_python-testing\r
# Topic 1: Types of testing: Unit testing, Integration testing, Functional testing\r
# File: integration_testing_multi_component.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Level 2 of Testing Pyramid - Integration testing across multiple\r
#              collaborating subsystems using in-memory SQLite (:memory:).\r
"""\r
\r
import sqlite3\r
\r
class StudentDatabase:\r
    """Database component managing SQLite student tables."""\r
    def __init__(self, db_uri=":memory:"):\r
        self.conn = sqlite3.connect(db_uri)\r
        self._init_schema()\r
\r
    def _init_schema(self):\r
        with self.conn:\r
            self.conn.execute("""\r
                CREATE TABLE students (\r
                    sid TEXT PRIMARY KEY,\r
                    name TEXT NOT NULL,\r
                    campus TEXT NOT NULL,\r
                    fee_balance REAL NOT NULL\r
                )\r
            """)\r
\r
    def insert_student(self, sid: str, name: str, campus: str, fee: float):\r
        with self.conn:\r
            self.conn.execute(\r
                "INSERT INTO students (sid, name, campus, fee_balance) VALUES (?, ?, ?, ?)",\r
                (sid, name, campus, fee)\r
            )\r
\r
    def get_student(self, sid: str):\r
        cursor = self.conn.cursor()\r
        cursor.execute("SELECT sid, name, campus, fee_balance FROM students WHERE sid = ?", (sid,))\r
        row = cursor.fetchone()\r
        if not row:\r
            return None\r
        return {"sid": row[0], "name": row[1], "campus": row[2], "balance": row[3]}\r
\r
    def update_balance(self, sid: str, new_balance: float):\r
        with self.conn:\r
            self.conn.execute("UPDATE students SET fee_balance = ? WHERE sid = ?", (new_balance, sid))\r
\r
class BillingService:\r
    """Business logic service interacting with Database component."""\r
    def __init__(self, db: StudentDatabase):\r
        self.db = db\r
\r
    def process_payment(self, sid: str, payment_amount: float) -> float:\r
        if payment_amount <= 0:\r
            raise ValueError("Payment amount must be positive.")\r
        student = self.db.get_student(sid)\r
        if not student:\r
            raise KeyError(f"Student {sid} not found.")\r
\r
        updated_balance = student["balance"] - payment_amount\r
        self.db.update_balance(sid, updated_balance)\r
        return updated_balance\r
\r
# ------------------------------------------------------------------------------\r
# INTEGRATION TEST SUITE (Verifying Component Collaboration)\r
# ------------------------------------------------------------------------------\r
def test_billing_service_db_integration():\r
    print("   [...] Running BillingService + StudentDatabase Integration Test...")\r
    \r
    # 1. Arrange\r
    db = StudentDatabase(":memory:")\r
    db.insert_student("STU_BP_101", "Mamata", "Barrackpore", 10000.0)\r
    service = BillingService(db)\r
\r
    # 2. Act: Process payment through service\r
    rem_balance = service.process_payment("STU_BP_101", 3500.0)\r
\r
    # 3. Assert: Verify Service return value AND actual persisted DB state\r
    assert rem_balance == 6500.0, f"Expected 6500.0, got {rem_balance}"\r
    \r
    persisted_student = db.get_student("STU_BP_101")\r
    assert persisted_student["balance"] == 6500.0, "Database state was not updated!"\r
    assert persisted_student["name"] == "Mamata"\r
    \r
    print("   [PASS] test_billing_service_db_integration (Payment & DB synchronization verified)")\r
\r
def test_billing_nonexistent_student_integration():\r
    db = StudentDatabase(":memory:")\r
    service = BillingService(db)\r
    \r
    try:\r
        service.process_payment("INVALID_ID", 1000.0)\r
        assert False, "Expected KeyError"\r
    except KeyError:\r
        print("   [PASS] test_billing_nonexistent_student_integration (KeyError contract verified)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[INTEGRATION TESTING] Level 2: Component Collaboration & DB Persistence")\r
    print("=" * 75)\r
\r
    test_billing_service_db_integration()\r
    test_billing_nonexistent_student_integration()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Integration tests verify that real components communicate,")\r
    print("           serialize SQL queries, and synchronize state without errors.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,P=`"""\r
# Module: 004_003_python-testing\r
# Topic 1: Types of testing: Unit testing, Integration testing, Functional testing\r
# File: functional_system_e2e_testing.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Level 3 of Testing Pyramid - Functional / End-to-End (E2E) testing\r
#              simulating complete black-box candidate admission journeys.\r
"""\r
\r
import json\r
\r
class AdmissionSystemApp:\r
    """Black-Box Application Entry Point."""\r
    def __init__(self):\r
        self.students = {}\r
        self.ledger = []\r
\r
    def handle_request(self, request_json: str) -> str:\r
        """Simulates HTTP API endpoint: POST /api/v1/admit"""\r
        payload = json.loads(request_json)\r
        \r
        # Validation\r
        required = ["name", "campus", "course", "initial_payment"]\r
        for r in required:\r
            if r not in payload:\r
                return json.dumps({"status": "ERROR", "message": f"Missing field: {r}"})\r
\r
        if payload["initial_payment"] < 5000.0:\r
            return json.dumps({"status": "REJECTED", "reason": "Minimum initial payment is Rs. 5,000"})\r
\r
        # Process admission\r
        app_id = f"APP_{len(self.students) + 1:04d}"\r
        student_record = {\r
            "app_id": app_id,\r
            "name": payload["name"],\r
            "campus": payload["campus"],\r
            "course": payload["course"],\r
            "total_fee": 25000.0,\r
            "paid": payload["initial_payment"],\r
            "due": 25000.0 - payload["initial_payment"]\r
        }\r
        self.students[app_id] = student_record\r
        self.ledger.append({"app_id": app_id, "amount": payload["initial_payment"], "type": "ADMISSION_FEE"})\r
\r
        return json.dumps({\r
            "status": "SUCCESS",\r
            "app_id": app_id,\r
            "student_name": payload["name"],\r
            "remaining_due": student_record["due"],\r
            "receipt_id": f"RCP_{len(self.ledger):04d}"\r
        })\r
\r
# ------------------------------------------------------------------------------\r
# FUNCTIONAL / E2E TEST SUITE (Black-Box User Journey)\r
# ------------------------------------------------------------------------------\r
def test_e2e_successful_candidate_admission_journey():\r
    print("   [...] Running E2E Admission Journey for Mamata (Barrackpore)...")\r
    app = AdmissionSystemApp()\r
\r
    # 1. User submits complete JSON admission form\r
    request_data = json.dumps({\r
        "name": "Mamata",\r
        "campus": "Barrackpore",\r
        "course": "Python Pro Mastery",\r
        "initial_payment": 8000.0\r
    })\r
\r
    # 2. System handles entire workflow (Validation -> Business Logic -> Persistence -> Receipt)\r
    response_json = app.handle_request(request_data)\r
    response = json.loads(response_json)\r
\r
    # 3. Assert End-to-End User Contract\r
    assert response["status"] == "SUCCESS"\r
    assert response["student_name"] == "Mamata"\r
    assert response["remaining_due"] == 17000.0\r
    assert response["app_id"] == "APP_0001"\r
    assert response["receipt_id"] == "RCP_0001"\r
    \r
    print(f"   [PASS] test_e2e_successful_candidate_admission_journey -> AppID: {response['app_id']}")\r
\r
def test_e2e_underpaid_admission_rejected():\r
    app = AdmissionSystemApp()\r
    request_data = json.dumps({\r
        "name": "Debangshu",\r
        "campus": "Kolkata",\r
        "course": "Python Pro",\r
        "initial_payment": 2000.0 # Under minimum 5000\r
    })\r
\r
    response = json.loads(app.handle_request(request_data))\r
    assert response["status"] == "REJECTED"\r
    assert "Minimum initial payment" in response["reason"]\r
    print("   [PASS] test_e2e_underpaid_admission_rejected")\r
\r
def main():\r
    print("=" * 75)\r
    print("[FUNCTIONAL / E2E TESTING] Level 3: Complete Black-Box User Journey")\r
    print("=" * 75)\r
\r
    test_e2e_successful_candidate_admission_journey()\r
    test_e2e_underpaid_admission_rejected()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Functional E2E tests verify the entire system from the client's")\r
    print("           perspective, validating full business transactions.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,R=`"""\r
# Module: 004_003_python-testing\r
# Topic 1: Types of testing: Unit testing, Integration testing, Functional testing\r
# File: testing_pyramid_case_study.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating the full Testing Pyramid in action - Comparing execution\r
#              speed, test counts, and isolation across Unit, Integration, and E2E tiers.\r
"""\r
\r
import time\r
\r
def run_pyramid_suite():\r
    print("=" * 80)\r
    print("[TESTING PYRAMID BENCHMARK] Executing Multi-Tier Test Suite Distribution")\r
    print("=" * 80)\r
\r
    # 1. UNIT TEST TIER (70% of Suite, e.g. 50 tests in memory)\r
    start_unit = time.perf_counter()\r
    unit_tests_count = 50\r
    for i in range(unit_tests_count):\r
        # Pure math calculation\r
        res = (i * 25.0) * 0.90\r
        assert res >= 0\r
    t_unit = time.perf_counter() - start_unit\r
\r
    # 2. INTEGRATION TEST TIER (20% of Suite, e.g. 15 tests with simulated I/O)\r
    start_integ = time.perf_counter()\r
    integ_tests_count = 15\r
    for i in range(integ_tests_count):\r
        # Simulated database handshake / table query\r
        time.sleep(0.001) # 1ms database latency\r
        assert i < 100\r
    t_integ = time.perf_counter() - start_integ\r
\r
    # 3. FUNCTIONAL / E2E TIER (10% of Suite, e.g. 5 full workflows)\r
    start_e2e = time.perf_counter()\r
    e2e_tests_count = 5\r
    for i in range(e2e_tests_count):\r
        # Simulated HTTP / UI workflow\r
        time.sleep(0.010) # 10ms full journey latency\r
        assert i < 10\r
    t_e2e = time.perf_counter() - start_e2e\r
\r
    total_time = t_unit + t_integ + t_e2e\r
\r
    print("\\n[TIER BREAKDOWN & TIMING METRICS]")\r
    print(f"   * Tier 1 (UNIT)        : {unit_tests_count:>2} Tests | Time: {t_unit*1000:>6.2f} ms | ~{(t_unit/unit_tests_count)*1000000:.1f} microsec/test (Ultra Fast)")\r
    print(f"   * Tier 2 (INTEGRATION) : {integ_tests_count:>2} Tests | Time: {t_integ*1000:>6.2f} ms | ~{(t_integ/integ_tests_count)*1000:.1f} ms/test (Component Boundaries)")\r
    print(f"   * Tier 3 (FUNCTIONAL)  : {e2e_tests_count:>2} Tests | Time: {t_e2e*1000:>6.2f} ms | ~{(t_e2e/e2e_tests_count)*1000:.1f} ms/test (User Workflows)")\r
    print("-" * 80)\r
    print(f"   [+] TOTAL TEST SUITE TIME : {total_time*1000:.2f} ms for {unit_tests_count + integ_tests_count + e2e_tests_count} automated tests!")\r
\r
def main():\r
    run_pyramid_suite()\r
\r
    print("\\n" + "=" * 80)\r
    print("[TAKEAWAY] Follow the 70/20/10 pyramid rule: high speed + maximum coverage")\r
    print("           without the flakiness and high maintenance of top-heavy test suites.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,M=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_003: PYTHON TESTING\r
          TOPIC 1: TYPES OF TESTING: UNIT, INTEGRATION & FUNCTIONAL TESTING\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. THE TESTING PYRAMID\r
--------------------------------------------------------------------------------\r
  Level 1: UNIT TESTS (~70%)\r
  - Tests isolated functions/classes in memory.\r
  - Ultra-fast (<1ms per test). Pinpoints exact line of failure.\r
\r
  Level 2: INTEGRATION TESTS (~20%)\r
  - Tests collaboration between multiple components (e.g. Service + Database).\r
  - Validates SQL schemas, network serializers, and interface contracts.\r
\r
  Level 3: FUNCTIONAL / E2E TESTS (~10%)\r
  - Tests complete black-box user workflows from entry point to exit.\r
  - Slower, but guarantees the entire business system delivers value.\r
\r
--------------------------------------------------------------------------------\r
2. EXAMPLE IN ACTION\r
--------------------------------------------------------------------------------\r
  # Unit Test (Isolated calculation)\r
  assert calculate_tax(1000.0, 0.18) == 180.0\r
\r
  # Integration Test (Database + Service)\r
  db.save_student(Student("STU1", "Mamata"))\r
  assert db.find_student("STU1").name == "Mamata"\r
\r
  # Functional / E2E Test (Full User Journey)\r
  response = client.post("/api/enroll", json={"name": "Mamata", "course": "Python"})\r
  assert response.status_code == 201\r
  assert response.json()["status"] == "SUCCESS"\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 1: TYPES OF TESTING\r
================================================================================\r
`,D=[{question:"What is the primary objective of a Unit Test in Python?",shortAnswer:"A Unit Test verifies the smallest testable unit of source code (such as a single pure function, calculation algorithm, or isolated class method) in complete isolation from external dependencies.",explanation:"Isolated verification of fine-grained logic units.",hint:"Tests a single isolated function or method with no database or network dependencies.",level:"basic",codeExample:`# Unit test on pure function
def test_add(): assert add(2, 3) == 5`},{question:"How does an Integration Test differ from a Unit Test?",shortAnswer:"While a unit test isolates a single function in memory, an integration test verifies that two or more collaborating components (e.g. a Python service interacting with an SQLite database or an external caching layer) interact and communicate correctly across boundaries.",explanation:"Multi-component interface and boundary verification.",hint:"Integration tests check how components work together (e.g. Service + Database).",level:"basic",codeExample:`# Integration test verifying DB persistence
def test_repo_save(db): ... `},{question:"What is Functional / End-to-End (E2E) testing?",shortAnswer:"Functional or E2E testing evaluates the complete software system from the perspective of an end user or external client, verifying full end-to-end business workflows against functional requirements without inspecting internal code details (black-box).",explanation:"Black-box validation of complete user business workflows.",hint:"Simulates full user journey from input request to output response.",level:"basic",codeExample:`# Functional test on HTTP endpoint
res = client.post('/api/admission', json=payload)`},{question:"What is the 'Testing Pyramid' model and what distribution ratio does it recommend?",shortAnswer:"The Testing Pyramid is an architectural guideline recommending a broad base of fast, cheap Unit Tests (~70%), a middle tier of Integration Tests (~20%), and a small apex of comprehensive Functional/E2E Tests (~10%).",explanation:"Cost-effective distribution of automated test types.",hint:"70% Unit Tests, 20% Integration Tests, 10% E2E Tests.",level:"basic",codeExample:"# Testing Pyramid distribution: 70% Unit / 20% Integration / 10% E2E"},{question:"What is the 'Ice Cream Cone' testing anti-pattern?",shortAnswer:"The Ice Cream Cone anti-pattern occurs when a team has very few unit tests, some integration tests, and an excessive number of slow, brittle, expensive E2E/manual tests at the top, leading to high maintenance costs and slow feedback cycles.",explanation:"Inverted testing pyramid leading to brittle test suites.",hint:"Having too many slow E2E tests and too few fast unit tests.",level:"moderate",codeExample:"# Anti-pattern: 80% E2E tests + 10% unit tests (Slow and flaky)"},{question:"Why are Unit Tests significantly faster to execute than Integration Tests?",shortAnswer:"Unit tests execute entirely in CPU memory without performing expensive I/O operations like establishing TCP sockets, writing to disk, running SQL queries, or making HTTP calls, running in microseconds rather than seconds.",explanation:"In-memory execution vs I/O latency.",hint:"Unit tests have no disk, database, or network I/O latency.",level:"basic",codeExample:"# Unit test runs in 0.0001s; Integration test with DB runs in 0.05s"},{question:"What is a 'Test Double' and why is it used in Unit Testing?",shortAnswer:"A Test Double (such as a Mock, Stub, Fake, or Spy) is a stand-in object that replaces a slow or complex external dependency (like a payment gateway or email server) so the unit under test can be verified in total isolation.",explanation:"Simulated substitutes for external subsystem dependencies.",hint:"A mock, stub, or fake that replaces real databases/APIs in unit tests.",level:"moderate",codeExample:`mock_gateway = Mock()
service = AdmissionService(gateway=mock_gateway)`},{question:"When would an Integration Test catch a bug that Unit Tests completely missed?",shortAnswer:"Integration tests catch schema mismatches, SQL syntax errors, incorrect foreign key constraints, serialization/deserialization formatting bugs, and network timeout misconfigurations between components that mock-based unit tests overlook.",explanation:"Real interface mismatches across component boundaries.",hint:"SQL column type mismatches or JSON serialization errors across components.",level:"moderate",codeExample:"# Integration test verifies actual SQL constraint violations"},{question:"What is 'White-Box' vs 'Black-Box' testing?",shortAnswer:"White-Box testing tests internal structures, branches, and code paths with full knowledge of the source code (typical of Unit Tests); Black-Box testing examines functionality without knowledge of internal code mechanisms (typical of Functional/E2E Tests).",explanation:"Internal structural inspection vs external functional evaluation.",hint:"White-box inspects internal code; black-box tests external behavior.",level:"basic",codeExample:"# White-box tests internal algorithms; Black-box tests API contracts"},{question:"What is 'Contract Testing' in microservice architectures?",shortAnswer:"Contract testing verifies that the API requests sent by a consumer and the responses returned by a provider conform to a shared, agreed-upon interface schema without running full end-to-end integration environments.",explanation:"Schema and payload compatibility verification across distributed services.",hint:"Verifies that API request/response structures match between services.",level:"complex",codeExample:"# Verifying OpenAPI / JSON Schema contracts between services"},{question:"Why should you avoid testing private helper methods directly in unit tests?",shortAnswer:"Testing private implementation details couples tests tightly to internal refactoring; tests should verify public interfaces and behaviors so that developers can refactor internal private methods freely without breaking tests.",explanation:"Behavioral testing vs implementation coupling.",hint:"Test public methods; let private helpers be exercised naturally.",level:"moderate",codeExample:"# Test public calculate_total() instead of private _apply_raw_math()"},{question:"What is 'Regression Testing' in relation to unit and integration testing?",shortAnswer:"Regression testing is the continuous re-execution of existing unit and integration test suites after every codebase modification to verify that recent changes haven't introduced regressions into working functionality.",explanation:"Automated verification against functional backsliding.",hint:"Re-running all tests after changes to ensure nothing broke.",level:"basic",codeExample:"# Running pytest on every Git commit"},{question:"How do you achieve fast test execution in integration tests with databases?",shortAnswer:`By using lightweight in-memory databases (e.g. 'sqlite3.connect(":memory:")') or transactional rollbacks per test rather than creating physical on-disk databases.`,explanation:"In-memory database isolation and transactional teardowns.",hint:"Use in-memory SQLite (':memory:') for ultra-fast integration testing.",level:"moderate",codeExample:"conn = sqlite3.connect(':memory:') # Instant in-memory DB"},{question:"What is 'Acceptance Testing'?",shortAnswer:"Acceptance testing is a formal tier of functional testing that validates whether the software meets all business user requirements, specifications, and acceptance criteria before customer delivery.",explanation:"Business stakeholder specification verification.",hint:"Verifies the software satisfies user requirements and business acceptance criteria.",level:"basic",codeExample:"# Acceptance criteria: User can register and receive email receipt"},{question:"What is the primary drawback of having too many End-to-End (E2E) tests?",shortAnswer:"E2E tests are slow to run (taking minutes or hours), brittle (prone to false positives from minor network glitches or UI changes), and difficult to debug because a failure doesn't pinpoint the exact line of code at fault.",explanation:"High maintenance costs and slow feedback loops of heavy E2E suites.",hint:"Slow execution, high maintenance, and difficult failure localization.",level:"moderate",codeExample:"# E2E tests require full environment orchestration and take longer to run"},{question:"How do Unit Tests facilitate modular, decoupled software design?",shortAnswer:"In order to test a unit in isolation, code must be decoupled with Dependency Injection, clear interfaces, and single responsibilities, naturally resulting in cleaner software architecture.",explanation:"Testability promoting architectural loose coupling.",hint:"Writing unit tests forces you to decouple dependencies using dependency injection.",level:"moderate",codeExample:"# Dependency injection makes classes easy to test in isolation"},{question:"What is 'Sanity Testing' vs 'Smoke Testing'?",shortAnswer:"Smoke testing verifies basic overall system startup and core critical paths; sanity testing is a focused subset of tests run after a minor bugfix to verify that the specific fix works without re-testing everything.",explanation:"Broad shallow verification vs focused post-fix validation.",hint:"Smoke is broad basic health check; Sanity is quick validation of a specific bugfix.",level:"moderate",codeExample:"# Smoke: Can the server boot? Sanity: Did the fee calculation fix work?"},{question:"Why should tests avoid hardcoding absolute file paths?",shortAnswer:"Hardcoded absolute paths make tests fail on different operating systems (Windows vs Linux) or CI build runners; tests should use temporary directories ('tmp_path' / 'tempfile') or relative paths.",explanation:"Test portability across operating systems and CI environments.",hint:"Absolute paths break on other machines; use relative paths or temp files.",level:"basic",codeExample:"# BAD: '/home/user/test.txt' | GOOD: tmp_path / 'test.txt'"},{question:"What is 'Exploratory Testing' and how does it fit alongside automated testing?",shortAnswer:"Exploratory testing is simultaneous manual learning, test design, and test execution by human testers to discover unexpected edge cases and usability defects that automated scripted tests were not programmed to check.",explanation:"Human heuristic discovery complementing scripted automation.",hint:"Manual investigation by testers to discover subtle unexpected bugs.",level:"moderate",codeExample:"# Exploratory testing uncovers new scenarios to turn into automated tests"},{question:"What is the ultimate rule for structuring a balanced test suite in Python?",shortAnswer:"Follow the Testing Pyramid: build a solid foundation of hundreds of lightning-fast Unit Tests for algorithms and domain logic, a focused layer of Integration Tests for database/API boundaries, and a lean suite of E2E Functional Tests for critical user journeys.",explanation:"The complete enterprise testing architecture blueprint.",hint:"Many unit tests, moderate integration tests, few E2E tests.",level:"basic",codeExample:"# High-Performance Testing Pyramid Architecture"}];function F(){const m=i.useRef([]),[r,p]=i.useState("pyramidModel"),[n,b]=i.useState("UNIT"),[u,g]=i.useState(100);let o="< 1 microsecond per test",c="Pinpoints exact line of source code",d="Zero (100% In-Memory Execution)",h="70% of entire test suite (Broad Base)";n==="UNIT"?(o="~0.1 microseconds / test",c="Exact source line & assertion contract",d="Zero (Pure memory execution)",h="70% of entire test suite (Foundation)"):n==="INTEGRATION"?(o="~1.5 milliseconds / test",c="Component interface & SQL query boundary",d="In-memory SQLite, Caching, Repository",h="20% of entire test suite (Middle Tier)"):n==="FUNCTIONAL_E2E"&&(o="~15 - 50 milliseconds / test",c="High-level user workflow / subsystem contract",d="Full App Stack, HTTP APIs, Serialization",h="10% of entire test suite (Apex)");const s=`# Testing Pyramid Tier: ${n}
# Test Volume: ${u} tests | Speed: ${o}

${n==="UNIT"?`# Level 1: UNIT TEST (Pure Function in Memory)
def test_gpa_calculation():
    # Arrange: Pure input data
    marks = [95.0, 90.0, 92.0]
    # Act: Calculate in CPU memory (<0.0001s)
    gpa = calculate_gpa(marks)
    # Assert: Exact mathematical contract
    assert gpa == 9.23, "Mamata GPA calculation failed"`:n==="INTEGRATION"?`# Level 2: INTEGRATION TEST (Service + In-Memory Database)
def test_billing_db_synchronization():
    # Arrange: Setup in-memory SQLite table
    db = StudentDatabase(":memory:")
    db.insert_student("STU_BP_101", "Mamata", "Barrackpore", 10000.0)
    service = BillingService(db)

    # Act: Perform multi-component business operation
    rem_balance = service.process_payment("STU_BP_101", 3500.0)

    # Assert: Verify service return AND persisted SQLite state
    assert rem_balance == 6500.0
    assert db.get_student("STU_BP_101")["balance"] == 6500.0`:`# Level 3: FUNCTIONAL / E2E TEST (Complete User Journey)
def test_e2e_student_admission_flow():
    # Arrange: Black-box HTTP API request payload
    app = AdmissionSystemApp()
    request_payload = json.dumps({
        "name": "Mamata",
        "campus": "Barrackpore",
        "course": "Python Pro",
        "initial_payment": 8000.0
    })

    # Act: Process full application journey
    response = json.loads(app.handle_request(request_payload))

    # Assert: Validate end-to-end customer contract
    assert response["status"] == "SUCCESS"
    assert response["app_id"] == "APP_0001"
    assert response["remaining_due"] == 17000.0`}`;i.useEffect(()=>{const a=new IntersectionObserver(f=>{f.forEach(v=>{v.isIntersecting&&v.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return m.current.forEach(f=>{f&&a.observe(f)}),()=>a.disconnect()},[]);const t=a=>{a&&!m.current.includes(a)&&m.current.push(a)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
        .section-hidden {
          transform: translateY(18px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-visible {
          transform: translateY(0);
        }
        @keyframes pulseGlowTeal {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(20, 184, 166, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.8)); }
        }
        .animate-glow-teal {
          animation: pulseGlowTeal 3s infinite ease-in-out;
        }
      `}),e.jsxs("header",{ref:t,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_003"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 1"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Automated Testing, PyTest & Quality Assurance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Types of Testing: ",e.jsx("span",{className:"text-teal-400",children:"Unit, Integration & E2E"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master the professional Testing Pyramid hierarchy: building hundreds of lightning-fast ",e.jsx("span",{className:"text-teal-300 font-semibold",children:"Unit Tests"})," ($O(1)$ memory execution), robust ",e.jsx("span",{className:"text-cyan-300 font-semibold",children:"Integration Tests"})," (validating database and component collaboration), and lean ",e.jsx("span",{className:"text-purple-300 font-semibold",children:"Functional / E2E Tests"})," (validating complete customer journeys across Barrackpore and Kolkata admission services)."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⚡ 70% Unit Tests (Microsecond Speed)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🗄️ 20% Integration Tests (SQLite/APIs)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🌐 10% Functional E2E Journeys"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🛡️ Avoid Ice-Cream Cone Trap"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Testing Pyramid Hierarchy & Trade-Offs"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"Different types of automated tests address different failure modes. A balanced testing strategy organizes tests according to speed, cost, and localization precision:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Level 1: Unit Tests (~70%)"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"In-Memory Logic Isolation"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Tests individual functions, formulas, and domain entities with zero I/O. Runs in microseconds and pinpoints the exact line of code at fault."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Level 2: Integration Tests (~20%)"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"Component Collaboration"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Verifies interactions across boundaries (Service + SQLite + Caches). Catches SQL syntax errors, schema mismatches, and serialization bugs."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Level 3: Functional / E2E (~10%)"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"Black-Box User Journeys"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Simulates complete client HTTP requests to database commits and PDF receipts. Ensures the end-to-end business workflow delivers value."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The Ice-Cream Cone Anti-Pattern"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["The ",e.jsx("span",{className:"text-rose-400 font-bold",children:"Ice Cream Cone Anti-Pattern"})," occurs when a project has very few unit tests, some integration tests, and massive suites of slow, brittle E2E tests. This results in slow CI builds (taking hours), high test maintenance costs, and frequent false alarms. Always maintain a broad, fast Unit Test base."]})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Test Pyramids, Boundary Mocks & Workflows"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>p("pyramidModel"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="pyramidModel"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Testing Pyramid Model"}),e.jsx("button",{onClick:()=>p("integrationBoundary"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="integrationBoundary"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Integration Boundaries"}),e.jsx("button",{onClick:()=>p("e2eUserFlow"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="e2eUserFlow"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"E2E User Journey"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining the distribution ratios, component boundaries, and black-box verification flows:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:r==="pyramidModel"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"THE TESTING PYRAMID: IDEAL DISTRIBUTION RATIOS & EXECUTION SPEEDS"}),e.jsxs("g",{transform:"translate(40, 50)",children:[e.jsx("polygon",{points:"180,20 280,80 80,80",fill:"#3b0764",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("text",{x:"180",y:"65",fill:"#f3e8ff",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"10% E2E / Functional"}),e.jsx("polygon",{points:"80,85 280,85 330,155 30,155",fill:"#082f49",stroke:"#0ea5e9",strokeWidth:"2"}),e.jsx("text",{x:"180",y:"125",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",textAnchor:"middle",children:"20% Integration Tests"}),e.jsx("polygon",{points:"30,160 330,160 380,235 -20,235",fill:"#042f2e",stroke:"#14b8a6",strokeWidth:"2"}),e.jsx("text",{x:"180",y:"205",fill:"#ccfbf1",fontSize:"12",fontWeight:"bold",textAnchor:"middle",children:"70% Unit Tests (Broad Base)"})]}),e.jsxs("g",{transform:"translate(460, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"390",height:"245",rx:"8",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"20",y:"30",fill:"#94a3b8",fontSize:"12",fontWeight:"bold",children:"Tier Metrics & Characteristics"}),e.jsx("rect",{x:"20",y:"48",width:"350",height:"48",rx:"4",fill:"#2e1065",stroke:"#a855f7"}),e.jsx("text",{x:"30",y:"68",fill:"#f3e8ff",fontSize:"10",fontWeight:"bold",children:"E2E Tests: High Confidence, Slow Speed"}),e.jsx("text",{x:"30",y:"84",fill:"#d8b4fe",fontSize:"9",children:"Speed: ~20-50ms | Scope: Complete Web Journey"}),e.jsx("rect",{x:"20",y:"106",width:"350",height:"48",rx:"4",fill:"#0c4a6e",stroke:"#0ea5e9"}),e.jsx("text",{x:"30",y:"126",fill:"#e0f2fe",fontSize:"10",fontWeight:"bold",children:"Integration Tests: Medium Speed & Scope"}),e.jsx("text",{x:"30",y:"142",fill:"#bae6fd",fontSize:"9",children:"Speed: ~1-3ms | Scope: DB Schemas & Repositories"}),e.jsx("rect",{x:"20",y:"164",width:"350",height:"60",rx:"4",fill:"#115e59",stroke:"#14b8a6"}),e.jsx("text",{x:"30",y:"184",fill:"#ccfbf1",fontSize:"10",fontWeight:"bold",children:"Unit Tests: Ultra-Fast, Precise Failure Spotting"}),e.jsx("text",{x:"30",y:"200",fill:"#99f6e4",fontSize:"9",children:"Speed: <0.001ms | Scope: Pure Functions & Invariants"}),e.jsx("text",{x:"30",y:"214",fill:"#5eead4",fontSize:"8",fontWeight:"bold",children:"⚡ Runs 1,000 tests in 0.05 seconds!"})]})]}):r==="integrationBoundary"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"INTEGRATION TESTING: VALIDATING BOUNDARIES ACROSS COLLABORATING SUBSYSTEMS"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"30",y:"60",width:"220",height:"120",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"45",y:"85",fill:"#e0f2fe",fontSize:"12",fontWeight:"bold",children:"BillingService"}),e.jsx("text",{x:"45",y:"108",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"process_payment(sid, 3500)"}),e.jsx("text",{x:"45",y:"126",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"Validates business rules"}),e.jsx("text",{x:"45",y:"155",fill:"#38bdf8",fontSize:"9",fontWeight:"bold",children:"⚙️ Business Logic Tier"}),e.jsx("path",{d:"M 255 120 L 305 120",stroke:"#38bdf8",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsx("text",{x:"280",y:"112",fill:"#e0f2fe",fontSize:"9",textAnchor:"middle",children:"SQL Execute"}),e.jsx("rect",{x:"310",y:"60",width:"240",height:"120",rx:"6",fill:"#064e3b",stroke:"#34d399"}),e.jsx("text",{x:"325",y:"85",fill:"#d1fae5",fontSize:"12",fontWeight:"bold",children:"StudentDatabase (:memory:)"}),e.jsx("text",{x:"325",y:"108",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"UPDATE students SET balance"}),e.jsx("text",{x:"325",y:"126",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"WHERE sid = 'STU_BP_101'"}),e.jsx("text",{x:"325",y:"155",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"🗄️ In-Memory SQLite Table"}),e.jsx("rect",{x:"580",y:"60",width:"210",height:"120",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"595",y:"85",fill:"#e0e7ff",fontSize:"12",fontWeight:"bold",children:"Assert Contract"}),e.jsx("text",{x:"595",y:"108",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"1. Return == 6500.0"}),e.jsx("text",{x:"595",y:"126",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"2. DB.balance == 6500.0"}),e.jsx("text",{x:"595",y:"155",fill:"#fde047",fontSize:"9",fontWeight:"bold",children:"✅ State Sync Verified"}),e.jsx("rect",{x:"30",y:"195",width:"760",height:"35",rx:"4",fill:"#0f172a",stroke:"#0ea5e9"}),e.jsx("text",{x:"45",y:"217",fill:"#e0f2fe",fontSize:"10",children:"💡 Integration tests ensure that SQL statements, data types, and transactional states match perfectly."})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"FUNCTIONAL / E2E: BLACK-BOX CANDIDATE ADMISSION JOURNEY"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"55",width:"220",height:"115",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"35",y:"78",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"1. Client JSON Request"}),e.jsx("text",{x:"35",y:"98",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:'name: "Mamata"'}),e.jsx("text",{x:"35",y:"114",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:'campus: "Barrackpore"'}),e.jsx("text",{x:"35",y:"130",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"initial_payment: 8000"}),e.jsx("text",{x:"35",y:"153",fill:"#fbcfe8",fontSize:"8",children:"Simulates HTTP POST /admit"}),e.jsx("rect",{x:"275",y:"55",width:"255",height:"115",rx:"6",fill:"#0f172a",stroke:"#38bdf8"}),e.jsx("text",{x:"285",y:"78",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"2. Black-Box Processing"}),e.jsx("text",{x:"285",y:"98",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"AdmissionSystemApp()"}),e.jsx("text",{x:"285",y:"114",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"Validation ➔ Roster Insert"}),e.jsx("text",{x:"285",y:"130",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"Ledger Entry ➔ Receipt Gen"}),e.jsx("text",{x:"285",y:"153",fill:"#86efac",fontSize:"8",children:"Full business workflow"}),e.jsx("rect",{x:"560",y:"55",width:"235",height:"115",rx:"6",fill:"#064e3b",stroke:"#34d399"}),e.jsx("text",{x:"570",y:"78",fill:"#d1fae5",fontSize:"11",fontWeight:"bold",children:"3. Validated Outcome"}),e.jsx("text",{x:"570",y:"98",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:'status: "SUCCESS"'}),e.jsx("text",{x:"570",y:"114",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:'app_id: "APP_0001"'}),e.jsx("text",{x:"570",y:"130",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:'receipt_id: "RCP_0001"'}),e.jsx("text",{x:"570",y:"153",fill:"#fde047",fontSize:"8",children:"Complete user journey verified"}),e.jsx("rect",{x:"25",y:"185",width:"770",height:"40",rx:"4",fill:"#0f172a",stroke:"#a855f7"}),e.jsx("text",{x:"40",y:"210",fill:"#e9d5ff",fontSize:"10",children:"🌐 Functional E2E tests guarantee that end-users receive expected business value without inspecting code internals."})]})]})})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Testing Tier Selector & Metric Simulator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Select a tier from the Testing Pyramid to examine its execution velocity, architectural scope, failure localization, and production Python code:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3",children:"Choose Pyramid Level:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[{id:"UNIT",label:"Unit Testing",icon:"⚡",tag:"70% of Suite (Fastest)"},{id:"INTEGRATION",label:"Integration Testing",icon:"🗄️",tag:"20% of Suite (Boundaries)"},{id:"FUNCTIONAL_E2E",label:"Functional / E2E",icon:"🌐",tag:"10% of Suite (User Journeys)"}].map(a=>e.jsxs("button",{onClick:()=>b(a.id),className:l("p-3 rounded-xl border text-left transition-all",n===a.id?"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"),children:[e.jsxs("div",{className:"text-base mb-1",children:[a.icon," ",e.jsx("strong",{className:"text-slate-200 text-xs sm:text-sm",children:a.label})]}),e.jsx("div",{className:"text-[11px] text-teal-400 font-mono",children:a.tag})]},a.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Execution Velocity"}),e.jsx("div",{className:"text-xs font-bold font-mono text-teal-300 mt-1",children:o})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"Failure Localization"}),e.jsx("div",{className:"text-xs font-bold font-mono text-cyan-300 mt-1 leading-snug",children:c})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"External Dependencies"}),e.jsx("div",{className:"text-xs font-bold font-mono text-purple-300 mt-1 leading-snug",children:d})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-amber-900/50",children:[e.jsx("div",{className:"text-xs text-amber-400 font-medium mb-1",children:"Pyramid Share"}),e.jsx("div",{className:"text-xs font-bold font-mono text-amber-300 mt-1 leading-snug",children:h})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Production Implementation Example:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:s})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Testing Suite"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade testing labs covering pure function unit testing, in-memory SQLite integration verification, full black-box functional E2E admission flows, and the multi-tier testing pyramid benchmark:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Unit Testing Isolated Pure Functions in Memory"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Executing sub-microsecond unit tests on GPA calculation, late fee caps, and regional campus waiver logic across Barrackpore and Kolkata students."})]}),e.jsx(x,{fileModule:I,title:"unit_testing_pure_functions.py",highlightLines:[12,27,36,45]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Integration Testing Service & In-Memory SQLite Database"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Verifying collaboration between ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"BillingService"})," and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"StudentDatabase"})," using in-memory SQLite tables (",e.jsx("code",{className:"text-cyan-300 font-mono",children:":memory:"}),") to test payment persistence."]})]}),e.jsx(x,{fileModule:C,title:"integration_testing_multi_component.py",highlightLines:[42,53,62]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Functional / End-to-End Black-Box Candidate Admission Flow"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Simulating complete client JSON request payloads through the admission engine, verifying full transaction validation, fee due calculation, and receipt generation."})]}),e.jsx(x,{fileModule:P,title:"functional_system_e2e_testing.py",highlightLines:[18,47,61]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: The Multi-Tier Testing Pyramid Benchmark Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Benchmarking a full 70-test suite distribution (50 Unit, 15 Integration, 5 E2E) demonstrating how 70 unit tests execute in <1ms while maintaining full coverage."})]}),e.jsx(x,{fileModule:R,title:"testing_pyramid_case_study.py",highlightLines:[17,26,35,48]})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Testing Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. The Ice Cream Cone Trap"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Writing 90% E2E tests and almost no unit tests creates an extremely slow, flaky, and expensive test suite that takes hours to run in CI."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: 100 E2E tests, 5 unit tests",`
`,"# BEST PRACTICE: 100 Unit tests, 10 E2E tests"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Testing Private Helper Implementation Details"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Directly testing private methods (e.g. ",e.jsx("code",{className:"text-rose-400 font-mono",children:"_compute_raw_sub()"}),") breaks tests whenever you refactor internal helper functions. Test public APIs instead."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BAD: test_obj._private_math_step()",`
`,"# GOOD: test_obj.public_calculate_total()"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Over-Mocking Integration Tests"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Mocking out the database in an integration test defeats the purpose of the test; use real in-memory SQLite tables to verify real SQL queries."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BAD: Mocking DB in integration test",`
`,'# GOOD: Using sqlite3.connect(":memory:")']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Hardcoded File System Paths"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Hardcoding absolute paths (e.g. ",e.jsx("code",{className:"text-rose-400 font-mono",children:'"C:\\temp\\data.json"'}),") causes tests to crash on Linux CI build runners. Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"tmp_path"}),"."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# BAD: path = "C:/test.db"',`
`,'# GOOD: path = tmp_path / "test.db"']})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional Testing Pyramid Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Respect the 70/20/10 Ratio:"})," Build 70% unit tests, 20% integration tests, and 10% E2E tests for maximum velocity and stability."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use In-Memory SQLite for Integration:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:":memory:"})," to test real SQL operations in milliseconds without on-disk file cleanup."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Focus E2E on Critical Journeys:"})," Reserve full functional E2E tests for essential user flows (login, payments, candidate admission)."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Test Public Behaviors, Not Private Code:"})," Decouple tests from internal refactoring by exercising public interfaces."]})]})]})]}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(y,{title:"Types of Software Testing FAQs",questions:D})}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(_,{content:M,title:"Topic 1: Types of Testing (Unit, Integration, Functional) Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic1_note.txt"})}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(T,{note:"Understanding the testing pyramid is essential for building scalable applications without drowning in test maintenance. In our multi-campus administrative systems across Barrackpore, Kolkata, Ichapur, and Jadavpur, writing fast unit tests for student fee waivers and grade curves gives us instant feedback, integration tests ensure our SQLite database records stay in sync with payment transactions, and targeted E2E tests confirm that students like Mamata and Mahima receive valid admission receipts. Adhering to the 70/20/10 pyramid rule guarantees both extreme speed and production reliability."})})]})]})}const le=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),z=`"""\r
# Module: 004_003_python-testing\r
# Topic 2: Built-in unittest framework: TestCase, assertions, setUp and tearDown\r
# File: unittest_testcase_and_assertions.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating unittest.TestCase assertion methods:\r
#              assertEqual, assertAlmostEqual, assertIn, assertRaises, and assertDictEqual.\r
"""\r
\r
import unittest\r
\r
def calculate_gpa(marks: list[float]) -> float:\r
    if not marks:\r
        raise ValueError("Marks list cannot be empty.")\r
    return sum(marks) / len(marks)\r
\r
def get_student_dossier(sid: str, name: str, campus: str) -> dict:\r
    return {\r
        "sid": sid,\r
        "name": name,\r
        "campus": campus,\r
        "status": "ENROLLED"\r
    }\r
\r
class TestStudentAssertions(unittest.TestCase):\r
    """Test suite demonstrating standard unittest assertion methods."""\r
\r
    def test_calculate_gpa_valid(self):\r
        # assertAlmostEqual handles floating-point rounding precision safely\r
        result = calculate_gpa([85.5, 92.3, 78.4])\r
        self.assertAlmostEqual(result, 85.4, places=1)\r
        print("   [PASS] test_calculate_gpa_valid (Precision verified)")\r
\r
    def test_calculate_gpa_empty_raises(self):\r
        # with self.assertRaises verifies exception contract\r
        with self.assertRaises(ValueError) as ctx:\r
            calculate_gpa([])\r
        self.assertIn("cannot be empty", str(ctx.exception))\r
        print("   [PASS] test_calculate_gpa_empty_raises (ValueError captured)")\r
\r
    def test_student_dossier_contract(self):\r
        # assertDictEqual checks all keys and values with rich diffs\r
        actual = get_student_dossier("STU_BP_01", "Mamata", "Barrackpore")\r
        expected = {\r
            "sid": "STU_BP_01",\r
            "name": "Mamata",\r
            "campus": "Barrackpore",\r
            "status": "ENROLLED"\r
        }\r
        self.assertDictEqual(actual, expected)\r
        self.assertIn(actual["campus"], ["Barrackpore", "Kolkata", "Ichapur", "Jadavpur"])\r
        print("   [PASS] test_student_dossier_contract (Dict equality verified)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[UNITTEST SUITE] Standard TestCase & Assertion Methods")\r
    print("=" * 75)\r
\r
    suite = unittest.TestLoader().loadTestsFromTestCase(TestStudentAssertions)\r
    runner = unittest.TextTestRunner(verbosity=2)\r
    runner.run(suite)\r
\r
if __name__ == "__main__":\r
    main()\r
`,U=`"""\r
# Module: 004_003_python-testing\r
# Topic 2: Built-in unittest framework: TestCase, assertions, setUp and tearDown\r
# File: unittest_setup_teardown_lifecycle.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating the full test fixture lifecycle:\r
#              setUpClass / tearDownClass (Class-level) and setUp / tearDown (Test-level).\r
"""\r
\r
import unittest\r
import sqlite3\r
\r
class TestDatabaseLifecycle(unittest.TestCase):\r
    """Demonstrates initialization and cleanup hooks in unittest."""\r
\r
    @classmethod\r
    def setUpClass(cls):\r
        """Runs ONCE before all tests in this class: Initialize in-memory SQLite DB."""\r
        print("\\n[HOOK] setUpClass: Establishing in-memory SQLite database connection...")\r
        cls.conn = sqlite3.connect(":memory:")\r
        cls.conn.execute("""\r
            CREATE TABLE student_ledger (\r
                sid TEXT PRIMARY KEY,\r
                name TEXT,\r
                campus TEXT,\r
                balance REAL\r
            )\r
        """)\r
\r
    @classmethod\r
    def tearDownClass(cls):\r
        """Runs ONCE after all tests in this class have finished: Close database."""\r
        print("[HOOK] tearDownClass: Closing in-memory SQLite database connection.\\n")\r
        cls.conn.close()\r
\r
    def setUp(self):\r
        """Runs BEFORE EACH individual test method: Insert fresh test fixtures."""\r
        print("  -> [setUp] Inserting fresh student fixtures...")\r
        with self.conn:\r
            self.conn.execute("DELETE FROM student_ledger")\r
            self.conn.execute("INSERT INTO student_ledger VALUES ('STU_101', 'Mamata', 'Barrackpore', 10000.0)")\r
            self.conn.execute("INSERT INTO student_ledger VALUES ('STU_102', 'Mahima', 'Kolkata', 8000.0)")\r
\r
    def tearDown(self):\r
        """Runs AFTER EACH individual test method: Verify cleanup state."""\r
        print("  <- [tearDown] Test finished. State cleaned.")\r
\r
    def test_fetch_student_record(self):\r
        cursor = self.conn.cursor()\r
        cursor.execute("SELECT name, balance FROM student_ledger WHERE sid = 'STU_101'")\r
        row = cursor.fetchone()\r
        self.assertEqual(row[0], "Mamata")\r
        self.assertEqual(row[1], 10000.0)\r
        print("     [PASS] test_fetch_student_record")\r
\r
    def test_update_student_balance(self):\r
        with self.conn:\r
            self.conn.execute("UPDATE student_ledger SET balance = balance - 3000.0 WHERE sid = 'STU_101'")\r
\r
        cursor = self.conn.cursor()\r
        cursor.execute("SELECT balance FROM student_ledger WHERE sid = 'STU_101'")\r
        updated_balance = cursor.fetchone()[0]\r
        self.assertEqual(updated_balance, 7000.0)\r
        print("     [PASS] test_update_student_balance")\r
\r
def main():\r
    print("=" * 75)\r
    print("[UNITTEST LIFECYCLE] Testing setUpClass, setUp, tearDown, tearDownClass")\r
    print("=" * 75)\r
\r
    suite = unittest.TestLoader().loadTestsFromTestCase(TestDatabaseLifecycle)\r
    runner = unittest.TextTestRunner(verbosity=2)\r
    runner.run(suite)\r
\r
if __name__ == "__main__":\r
    main()\r
`,O=`"""\r
# Module: 004_003_python-testing\r
# Topic 2: Built-in unittest framework: TestCase, assertions, setUp and tearDown\r
# File: unittest_subtests_and_skipping.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating self.subTest() for parameterized iteration diagnostics\r
#              and conditional test skipping with @unittest.skipIf.\r
"""\r
\r
import sys\r
import unittest\r
\r
def calculate_grade_letter(score: float) -> str:\r
    if score >= 90.0:\r
        return "A+"\r
    elif score >= 80.0:\r
        return "A"\r
    elif score >= 60.0:\r
        return "B"\r
    elif score >= 40.0:\r
        return "C"\r
    return "F"\r
\r
class TestAdvancedUnittestFeatures(unittest.TestCase):\r
    """Demonstrates subTest parametrization and conditional skipping."""\r
\r
    def test_grade_boundaries_with_subtests(self):\r
        """self.subTest isolates each iteration so failures don't stop the loop."""\r
        cases = [\r
            ("Mamata Top A+", 95.0, "A+"),\r
            ("Mahima Exact A+ Boundary", 90.0, "A+"),\r
            ("Abhronila Exact A Boundary", 80.0, "A"),\r
            ("Susmita Exact B Boundary", 60.0, "B"),\r
            ("Debangshu Exact C Boundary", 40.0, "C"),\r
            ("Failing Score", 35.0, "F"),\r
        ]\r
\r
        for desc, score, expected in cases:\r
            with self.subTest(candidate=desc, score=score):\r
                actual = calculate_grade_letter(score)\r
                self.assertEqual(actual, expected)\r
                print(f"   [SUBTEST PASS] {desc:<32} -> {actual}")\r
\r
    @unittest.skip("Demonstrating unconditional skipping for deprecated legacy features")\r
    def test_legacy_offline_paper_enrollment(self):\r
        self.fail("This test should be skipped and never run!")\r
\r
    @unittest.skipIf(sys.version_info < (3, 10), "Requires Python 3.10+ pattern matching")\r
    def test_modern_python_features(self):\r
        self.assertTrue(True)\r
        print("   [PASS] test_modern_python_features executed on modern Python runtime")\r
\r
def main():\r
    print("=" * 75)\r
    print("[UNITTEST ADVANCED] self.subTest() & Conditional Skipping")\r
    print("=" * 75)\r
\r
    suite = unittest.TestLoader().loadTestsFromTestCase(TestAdvancedUnittestFeatures)\r
    runner = unittest.TextTestRunner(verbosity=2)\r
    runner.run(suite)\r
\r
if __name__ == "__main__":\r
    main()\r
`,B=`"""\r
# Module: 004_003_python-testing\r
# Topic 2: Built-in unittest framework: TestCase, assertions, setUp and tearDown\r
# File: institutional_unittest_suite.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: End-to-end multi-campus student management test suite using\r
#              unittest.TestCase with fixtures, assertions, and reporting.\r
"""\r
\r
import unittest\r
\r
class StudentProfile:\r
    def __init__(self, sid: str, name: str, campus: str, initial_fee: float):\r
        if initial_fee < 0:\r
            raise ValueError("Fee cannot be negative.")\r
        self.sid = sid\r
        self.name = name\r
        self.campus = campus\r
        self.fee_balance = float(initial_fee)\r
        self.enrolled_courses = []\r
\r
    def enroll(self, course_name: str, course_fee: float):\r
        self.enrolled_courses.append(course_name)\r
        self.fee_balance += course_fee\r
\r
    def pay_tuition(self, amount: float):\r
        if amount <= 0:\r
            raise ValueError("Payment must be positive.")\r
        if amount > self.fee_balance:\r
            raise ValueError("Payment cannot exceed total due balance.")\r
        self.fee_balance -= amount\r
        return self.fee_balance\r
\r
class TestInstitutionalStudentManagement(unittest.TestCase):\r
    """Production test suite for StudentProfile domain model."""\r
\r
    def setUp(self):\r
        """Prepare fresh student fixture before each test method."""\r
        self.student = StudentProfile("STU_BP_01", "Mamata", "Barrackpore", 5000.0)\r
\r
    def test_initial_state_fixture(self):\r
        self.assertEqual(self.student.sid, "STU_BP_01")\r
        self.assertEqual(self.student.name, "Mamata")\r
        self.assertEqual(self.student.campus, "Barrackpore")\r
        self.assertEqual(self.student.fee_balance, 5000.0)\r
        self.assertListEqual(self.student.enrolled_courses, [])\r
        print("   [PASS] test_initial_state_fixture")\r
\r
    def test_course_enrollment_updates_balance(self):\r
        self.student.enroll("Python Pro", 15000.0)\r
        self.assertIn("Python Pro", self.student.enrolled_courses)\r
        self.assertEqual(self.student.fee_balance, 20000.0)\r
        print("   [PASS] test_course_enrollment_updates_balance")\r
\r
    def test_tuition_payment_lifecycle(self):\r
        self.student.enroll("Data Science", 10000.0) # Balance = 15,000\r
        rem = self.student.pay_tuition(6000.0)\r
        self.assertEqual(rem, 9000.0)\r
        self.assertEqual(self.student.fee_balance, 9000.0)\r
        print("   [PASS] test_tuition_payment_lifecycle")\r
\r
    def test_overpayment_raises_value_error(self):\r
        with self.assertRaises(ValueError) as ctx:\r
            self.student.pay_tuition(10000.0) # Balance is only 5000\r
        self.assertIn("cannot exceed total due balance", str(ctx.exception))\r
        print("   [PASS] test_overpayment_raises_value_error")\r
\r
    def test_negative_fee_initialization_fails(self):\r
        with self.assertRaises(ValueError):\r
            StudentProfile("STU_ERR", "Invalid", "Kolkata", -1000.0)\r
        print("   [PASS] test_negative_fee_initialization_fails")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Institutional Student Management TestCase Suite")\r
    print("=" * 80)\r
\r
    suite = unittest.TestLoader().loadTestsFromTestCase(TestInstitutionalStudentManagement)\r
    runner = unittest.TextTestRunner(verbosity=2)\r
    runner.run(suite)\r
\r
if __name__ == "__main__":\r
    main()\r
`,L=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_003: PYTHON TESTING\r
               TOPIC 2: BUILT-IN UNITTEST FRAMEWORK: TESTCASE & LIFECYCLE\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. BASIC TESTCASE CLASS STRUCTURE\r
--------------------------------------------------------------------------------\r
  import unittest\r
\r
  class TestStudentModule(unittest.TestCase):\r
\r
      def test_admission_discount(self):\r
          # Specialized TestCase assertions\r
          self.assertEqual(calculate_fee(10000.0, 0.15), 8500.0)\r
          self.assertTrue(is_eligible(95.0))\r
          self.assertIn("PYTHON", ["PYTHON", "SQL", "WEB"])\r
\r
      def test_invalid_score_raises(self):\r
          # Exception assertion context manager\r
          with self.assertRaises(ValueError):\r
              validate_score(-5.0)\r
\r
--------------------------------------------------------------------------------\r
2. FIXTURE LIFECYCLE HOOKS\r
--------------------------------------------------------------------------------\r
  class TestDatabaseIntegration(unittest.TestCase):\r
\r
      @classmethod\r
      def setUpClass(cls):\r
          # Runs ONCE before all tests in this class (e.g. create DB connection)\r
          cls.db = init_in_memory_db()\r
\r
      @classmethod\r
      def tearDownClass(cls):\r
          # Runs ONCE after all tests in this class (e.g. close DB connection)\r
          cls.db.close()\r
\r
      def setUp(self):\r
          # Runs BEFORE EACH test method (e.g. clear tables, setup fresh test data)\r
          self.db.clear_tables()\r
\r
      def tearDown(self):\r
          # Runs AFTER EACH test method (e.g. rollback transactions)\r
          self.db.rollback()\r
\r
--------------------------------------------------------------------------------\r
3. RUNNING FROM CLI\r
--------------------------------------------------------------------------------\r
  python -m unittest discover -s tests -p "test_*.py" -v\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 2: BUILT-IN UNITTEST FRAMEWORK\r
================================================================================\r
`,W=[{question:"What is the primary base class used to write test suites in Python's built-in 'unittest' module?",shortAnswer:"'unittest.TestCase' is the fundamental base class that provides specialized assertion methods, lifecycle hooks, and test execution capabilities.",explanation:"Core object-oriented test case base class in the standard library.",hint:"Subclass unittest.TestCase to create test suites.",level:"basic",codeExample:`import unittest
class TestMyModule(unittest.TestCase):
    def test_example(self): pass`},{question:"What naming convention must test methods follow inside a 'unittest.TestCase' class for auto-discovery?",shortAnswer:"Every test method must start with the prefix 'test_' (e.g. 'test_calculate_gpa'), allowing the test runner to automatically discover and execute it.",explanation:"Method name prefix convention for test discovery.",hint:"Methods must start with 'test_' like def test_addition(self):",level:"basic",codeExample:`def test_fee_calculation(self): # Discovered automatically
    self.assertEqual(1 + 1, 2)`},{question:"Why should you prefer 'self.assertEqual(a, b)' over a raw 'assert a == b' inside 'unittest.TestCase'?",shortAnswer:"'self.assertEqual()' provides rich, detailed failure diagnostic messages showing the exact difference, type mismatch, and formatted diff between 'a' and 'b', whereas a bare 'assert' simply raises a generic AssertionError unless manually formatted.",explanation:"Rich diagnostic diff reporting in unittest assertion methods.",hint:"self.assertEqual displays detailed diff comparisons between expected and actual values.",level:"basic",codeExample:"self.assertEqual(actual_dict, expected_dict) # Shows key-by-key diff on failure"},{question:"How does the per-test fixture lifecycle work with 'setUp()' and 'tearDown()'?",shortAnswer:"'setUp()' is executed immediately BEFORE every individual test method runs, creating fresh test fixtures; 'tearDown()' is executed immediately AFTER every test method finishes, cleaning up resources even if the test fails.",explanation:"Instance-level test preparation and cleanup hooks.",hint:"setUp runs before each test; tearDown runs after each test.",level:"basic",codeExample:`def setUp(self): self.client = Client()
def tearDown(self): self.client.close()`},{question:"When should you use '@classmethod setUpClass(cls)' instead of 'setUp(self)'?",shortAnswer:"Use 'setUpClass(cls)' when setting up expensive resources (like establishing a database connection or spawning an external process) that can be safely shared across all test methods in the class, running once per class rather than before every test.",explanation:"Class-level fixture amortization for expensive initialization.",hint:"Runs once before all tests in the class to initialize expensive shared resources.",level:"moderate",codeExample:`@classmethod
def setUpClass(cls):
    cls.db = create_expensive_db_connection()`},{question:"How do you test floating-point numbers in 'unittest' to avoid decimal precision pitfalls?",shortAnswer:"Using 'self.assertAlmostEqual(a, b, places=2)' (or 'delta=0.01'), which verifies that two floating-point numbers are equal up to a specified number of decimal places, preventing false failures caused by binary float inaccuracies.",explanation:"Epsilon tolerance comparison for floating-point values.",hint:"Use self.assertAlmostEqual(a, b, places=2) to handle float rounding differences.",level:"basic",codeExample:"self.assertAlmostEqual(0.1 + 0.2, 0.3, places=7)"},{question:"How do you verify that a function raises an expected exception using 'unittest' context managers?",shortAnswer:"Using the context manager 'with self.assertRaises(ExpectedException):', which asserts that the enclosed block raises the specified exception, optionally capturing the exception object for message inspection.",explanation:"Context manager pattern for exception verification.",hint:"with self.assertRaises(ValueError): target_function()",level:"basic",codeExample:`with self.assertRaises(ValueError) as ctx:
    validate_age(-1)
self.assertIn('cannot be negative', str(ctx.exception))`},{question:"What is 'self.subTest()' and why is it superior to running a simple 'for' loop in a test method?",shortAnswer:"Inside a loop, a standard assertion failure stops test execution immediately and skips the remaining iterations; 'self.subTest()' isolates each iteration so that if one subtest fails, all other iterations still run and report their individual pass/fail statuses.",explanation:"Non-terminating granular loop parametrization in unittest.",hint:"Prevents the first failing loop iteration from stopping the rest of the loop.",level:"moderate",codeExample:`for num, is_even in [(2, True), (3, False), (4, True)]:
    with self.subTest(num=num):
        self.assertEqual(check_even(num), is_even)`},{question:"How can you conditionally skip a test in 'unittest' based on an environment or OS condition?",shortAnswer:"Using decorators like '@unittest.skip(reason)', '@unittest.skipIf(condition, reason)', or '@unittest.skipUnless(condition, reason)'.",explanation:"Declarative test exclusion based on platform or environment state.",hint:"@unittest.skipIf(sys.platform == 'win32', 'Not supported on Windows')",level:"moderate",codeExample:"@unittest.skipIf(sys.version_info < (3, 11), 'Requires Python 3.11+')"},{question:"What does the '@unittest.expectedFailure' decorator do?",shortAnswer:"It marks a test that is currently known to fail (e.g. tracking a known bug); if the test fails, it is counted as an 'expected failure' rather than a suite failure; if it passes unexpectedly, it is reported as an 'unexpected success'.",explanation:"Known defect tracking without failing CI quality gates.",hint:"Marks a test that is expected to fail without failing the entire test suite.",level:"moderate",codeExample:`@unittest.expectedFailure
def test_feature_in_progress(self): ... `},{question:"What is the difference between 'self.assertIn(item, container)' and 'self.assertTrue(item in container)'?",shortAnswer:"'self.assertIn' provides a clear failure message showing both the missing item and the full container contents (e.g. '5 not found in [1, 2, 3]'), whereas 'self.assertTrue' only outputs generic 'False is not true'.",explanation:"Diagnostic specificity of domain assertions vs generic boolean assertions.",hint:"assertIn prints the item and the container on failure; assertTrue just prints False.",level:"basic",codeExample:"self.assertIn('Mamata', enrolled_students) # Rich diagnostic output"},{question:"How do you execute test discovery from the command line using Python's standard 'unittest' runner?",shortAnswer:`Run: 'python -m unittest discover -s <directory> -p "test_*.py" -v', which automatically finds and executes all matching test files recursively.`,explanation:"Standard library CLI test discovery syntax.",hint:"python -m unittest discover -s tests -p 'test_*.py' -v",level:"basic",codeExample:"# Run tests across project: python -m unittest discover"},{question:"What is 'unittest.TestSuite' and how is it used to group specific tests?",shortAnswer:"'unittest.TestSuite' is a composite container that aggregates multiple test cases or test suites together, allowing custom subsets of tests to be executed together programmatically.",explanation:"Composite pattern container for custom test aggregation.",hint:"suite = unittest.TestSuite(); suite.addTest(TestClass('test_method'))",level:"moderate",codeExample:`suite = unittest.TestSuite()
suite.addTest(TestBilling('test_payment'))
unittest.TextTestRunner().run(suite)`},{question:"What is the purpose of 'self.assertCountEqual(seq1, seq2)' in 'unittest'?",shortAnswer:"It asserts that two sequences contain the exact same elements with the exact same frequencies, regardless of their order (multiset equality).",explanation:"Order-agnostic multiset element comparison.",hint:"Checks that two lists have the exact same elements regardless of order.",level:"moderate",codeExample:"self.assertCountEqual(['A', 'B', 'A'], ['B', 'A', 'A']) # Passes!"},{question:"What happens if an exception is raised inside 'setUp()'?",shortAnswer:"If 'setUp()' raises an exception, the test method is marked as an 'ERROR' (not a 'FAIL'), the test method itself is NEVER executed, but 'tearDown()' is also skipped unless custom cleanup is registered via 'addCleanup()'.",explanation:"Setup failure semantics and cleanup handling.",hint:"The test method is skipped and marked as an ERROR.",level:"complex",codeExample:"# Use self.addCleanup(func) inside setUp to ensure cleanup even if setUp fails"},{question:"How does 'self.addCleanup(function, *args)' provide safer resource cleanup than 'tearDown()'?",shortAnswer:"'addCleanup()' registers cleanup callbacks immediately as resources are created in 'setUp()' or test methods; registered cleanup functions are guaranteed to run in LIFO order even if 'setUp()' crashes midway.",explanation:"Safe LIFO cleanup registration surviving partial initialization failures.",hint:"Guarantees cleanup callbacks execute even if setUp fails halfway through.",level:"complex",codeExample:`f = open('temp.txt', 'w')
self.addCleanup(f.close)`},{question:"What is the difference between a Test 'Failure' and a Test 'Error' in unittest reporting?",shortAnswer:"A 'Failure' (F) occurs when an assertion fails ('self.assertEqual' or 'assert'); an 'Error' (E) occurs when an unexpected exception (like 'KeyError', 'IndexError', 'TypeError', or crash in 'setUp') is raised during execution.",explanation:"Distinction between contract assertion failures and unhandled runtime exceptions.",hint:"Failure = assertion failed; Error = unexpected unhandled exception crash.",level:"basic",codeExample:"# Failure: self.assertEqual(1, 2) | Error: x = 1 / 0 (ZeroDivisionError)"},{question:"Can 'unittest' test asynchronous coroutines in Python 3.8+?",shortAnswer:"Yes, by subclassing 'unittest.IsolatedAsyncioTestCase', which natively supports 'async def test_*', 'async def asyncSetUp()', and 'async def asyncTearDown()'.",explanation:"Native asyncio coroutine testing in standard library unittest.",hint:"Subclass unittest.IsolatedAsyncioTestCase for async tests.",level:"moderate",codeExample:`class TestAsync(unittest.IsolatedAsyncioTestCase):
    async def test_api(self): res = await fetch()`},{question:"Why does 'unittest' instantiate a brand-new instance of the 'TestCase' class for EVERY test method?",shortAnswer:"To ensure complete test isolation, preventing instance variable mutations in one test method from leaking into or polluting another test method.",explanation:"Fresh instance instantiation per test method ensuring state isolation.",hint:"Instantiates a new class instance for each test to avoid state leakage.",level:"moderate",codeExample:"# test_one and test_two run on completely separate object instances"},{question:"What is the primary advantage and disadvantage of Python's built-in 'unittest' module?",shortAnswer:"Advantage: it is part of Python's standard library with zero external dependencies (always available in any environment); Disadvantage: it requires more boilerplate classes and verbose assertion methods compared to modern pytest.",explanation:"Standard library ubiquity vs boilerplate verbosity.",hint:"Zero dependencies and built-in, but requires boilerplate OOP classes and verbose assertions.",level:"basic",codeExample:"# Ubiquitous zero-dependency standard library testing"}];function q(){const m=i.useRef([]),[r,p]=i.useState("lifecycleHooks"),[n,b]=i.useState("PER_TEST_FIXTURE"),[u,g]=i.useState("assertAlmostEqual");let o="setUp() runs before EVERY test; tearDown() runs after EVERY test",c="Complete isolation (fresh instance per test method)",d="Clearing tables or resetting in-memory object fixtures";n==="PER_TEST_FIXTURE"?(o="setUp() & tearDown() executed per test method",c="100% isolated state across test methods",d="Instantiating fresh StudentProfile objects per test"):n==="CLASS_LEVEL_DB"?(o="setUpClass() & tearDownClass() executed ONCE per class",c="Shared connection instance across class methods",d="Establishing expensive SQLite/PostgreSQL connection pools"):n==="SUBTEST_LOOP"&&(o="with self.subTest(): executed per loop iteration",c="Iteration-level isolation without aborting loop on fail",d="Testing 20 student grade boundary thresholds");const h=`# Built-in unittest.TestCase Architecture
# Pattern: ${n} | Assertion: self.${u}()

import unittest

class TestStudentLedger(unittest.TestCase):
${n==="CLASS_LEVEL_DB"?`    @classmethod
    def setUpClass(cls):
        # Runs ONCE before all tests: Expensive resource initialization
        cls.db = sqlite3.connect(":memory:")
        cls.db.execute("CREATE TABLE students (sid TEXT, balance REAL)")

    @classmethod
    def tearDownClass(cls):
        # Runs ONCE after all tests: Clean database shutdown
        cls.db.close()`:n==="PER_TEST_FIXTURE"?`    def setUp(self):
        # Runs BEFORE EACH test method: Prepare fresh test fixtures
        self.student = StudentProfile("STU_BP_01", "Mamata", "Barrackpore", 5000.0)

    def tearDown(self):
        # Runs AFTER EACH test method: State cleanup
        self.student = None`:`    def test_grade_boundaries(self):
        cases = [(95.0, "A+"), (90.0, "A+"), (80.0, "A"), (35.0, "F")]
        for score, expected in cases:
            # self.subTest isolates failures without aborting the loop!
            with self.subTest(score=score):
                self.assertEqual(calculate_grade(score), expected)`}

    def test_operation_contract(self):
        # Using self.${u}()
        self.${u==="assertAlmostEqual"?"assertAlmostEqual(0.1 + 0.2, 0.3, places=7)":u==="assertRaises"?`assertRaises(ValueError):
            validate_fee(-100.0)`:u==="assertDictEqual"?`assertDictEqual(
            {"name": "Mamata", "campus": "Barrackpore"},
            {"name": "Mamata", "campus": "Barrackpore"}
        )`:"assertIn('Python Pro', self.student.enrolled_courses)"}`;i.useEffect(()=>{const t=new IntersectionObserver(a=>{a.forEach(f=>{f.isIntersecting&&f.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return m.current.forEach(a=>{a&&t.observe(a)}),()=>t.disconnect()},[]);const s=t=>{t&&!m.current.includes(t)&&m.current.push(t)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
        .section-hidden {
          transform: translateY(18px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-visible {
          transform: translateY(0);
        }
        @keyframes pulseGlowTeal {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(20, 184, 166, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.8)); }
        }
        .animate-glow-teal {
          animation: pulseGlowTeal 3s infinite ease-in-out;
        }
      `}),e.jsxs("header",{ref:s,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_003"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 2"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Automated Testing, PyTest & Quality Assurance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Built-in ",e.jsx("span",{className:"text-teal-400",children:"unittest Framework"}),": TestCase & Lifecycle"]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master Python's built-in zero-dependency standard library testing framework: subclassing ",e.jsx("code",{className:"text-teal-300 font-mono",children:"unittest.TestCase"}),", leveraging specialized assertion methods (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"assertEqual"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"assertAlmostEqual"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"assertRaises"}),"), mastering the test fixture lifecycle with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"setUp()"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"tearDown()"}),", and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"setUpClass()"}),", and isolating parameterized loop failures with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"self.subTest()"}),"."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🏛️ Zero-Dependency Standard Library"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🔄 setUp & tearDown Lifecycle"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🎯 Rich Assertion Catalog"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🔁 Loop Isolation with self.subTest()"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The unittest.TestCase Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsxs("p",{children:["Python's built-in ",e.jsx("code",{className:"text-teal-300 font-mono",children:"unittest"})," module (inspired by JUnit) organizes tests into object-oriented test case classes. It provides a full suite of lifecycle hooks and descriptive assertion methods without requiring third-party package installations:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ TestCase Class"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"unittest.TestCase"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Subclass base container. Discovers every method prefixed with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"test_"})," as an independent executable test."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Assertion Catalog"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"self.assertEqual()"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Rich diff assertions (",e.jsx("code",{className:"text-cyan-300",children:"assertAlmostEqual"}),", ",e.jsx("code",{className:"text-cyan-300",children:"assertRaises"}),", ",e.jsx("code",{className:"text-cyan-300",children:"assertIn"}),") with formatted error traces."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Fixture Lifecycle"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"setUp & tearDown"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Automatic hooks creating fresh state before each test and guaranteeing resource teardown even upon assertion failures."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ SubTests & Skipping"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"self.subTest()"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Isolates loop iterations so failures don't abort remaining cases, and conditionally skips tests with ",e.jsx("code",{className:"text-amber-300",children:"@unittest.skipIf"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"Assertion Specificity: self.assertEqual vs bare assert"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["When a test fails, ",e.jsx("code",{className:"text-teal-300 font-mono",children:"self.assertEqual(dict_a, dict_b)"})," prints a full ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"colored key-by-key diff"})," showing exactly which nested keys differed. A bare ",e.jsx("code",{className:"text-rose-400 font-mono",children:"assert dict_a == dict_b"})," prints a generic error requiring manual inspection."]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Test Lifecycles, Assertions & SubTest Isolation"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>p("lifecycleHooks"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="lifecycleHooks"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Fixture Lifecycle Hooks"}),e.jsx("button",{onClick:()=>p("assertionMethods"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="assertionMethods"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Assertion Method Catalog"}),e.jsx("button",{onClick:()=>p("subTestIsolation"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="subTestIsolation"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"self.subTest() Loop Isolation"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining execution flows across class-level and method-level test hooks:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:r==="lifecycleHooks"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"UNITTEST LIFECYCLE EXECUTION TIMELINE: CLASS-LEVEL VS TEST-LEVEL HOOKS"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("rect",{x:"25",y:"45",width:"130",height:"150",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"35",y:"70",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"setUpClass()"}),e.jsx("text",{x:"35",y:"90",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"Runs ONCE"}),e.jsx("text",{x:"35",y:"110",fill:"#99f6e4",fontSize:"8",children:"Open DB Socket"}),e.jsx("text",{x:"35",y:"125",fill:"#99f6e4",fontSize:"8",children:"Global Schema"}),e.jsx("text",{x:"35",y:"170",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"1x Execution"}),e.jsx("path",{d:"M 160 120 L 180 120",stroke:"#14b8a6",strokeWidth:"2"}),e.jsx("rect",{x:"185",y:"45",width:"220",height:"150",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"195",y:"70",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"Test Method 1 Lifecycle"}),e.jsx("rect",{x:"195",y:"80",width:"200",height:"26",rx:"4",fill:"#0369a1"}),e.jsx("text",{x:"205",y:"97",fill:"#e0f2fe",fontSize:"9",children:"1. setUp() ➔ Fresh Fixture"}),e.jsx("rect",{x:"195",y:"110",width:"200",height:"26",rx:"4",fill:"#0284c7"}),e.jsx("text",{x:"205",y:"127",fill:"#ffffff",fontSize:"9",fontWeight:"bold",children:"2. test_payment()"}),e.jsx("rect",{x:"195",y:"140",width:"200",height:"26",rx:"4",fill:"#0369a1"}),e.jsx("text",{x:"205",y:"157",fill:"#e0f2fe",fontSize:"9",children:"3. tearDown() ➔ State Clean"}),e.jsx("path",{d:"M 410 120 L 430 120",stroke:"#14b8a6",strokeWidth:"2"}),e.jsx("rect",{x:"435",y:"45",width:"220",height:"150",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"445",y:"70",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"Test Method 2 Lifecycle"}),e.jsx("rect",{x:"445",y:"80",width:"200",height:"26",rx:"4",fill:"#0369a1"}),e.jsx("text",{x:"455",y:"97",fill:"#e0f2fe",fontSize:"9",children:"1. setUp() ➔ Fresh Fixture"}),e.jsx("rect",{x:"445",y:"110",width:"200",height:"26",rx:"4",fill:"#ffffff"}),e.jsx("text",{x:"455",y:"127",fill:"#0f172a",fontSize:"9",fontWeight:"bold",children:"2. test_refund()"}),e.jsx("rect",{x:"445",y:"140",width:"200",height:"26",rx:"4",fill:"#0369a1"}),e.jsx("text",{x:"455",y:"157",fill:"#e0f2fe",fontSize:"9",children:"3. tearDown() ➔ State Clean"}),e.jsx("path",{d:"M 660 120 L 680 120",stroke:"#14b8a6",strokeWidth:"2"}),e.jsx("rect",{x:"685",y:"45",width:"115",height:"150",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"692",y:"70",fill:"#fda4af",fontSize:"11",fontWeight:"bold",children:"tearDownClass()"}),e.jsx("text",{x:"692",y:"90",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:"Runs ONCE"}),e.jsx("text",{x:"692",y:"110",fill:"#ffe4e6",fontSize:"8",children:"Close DB Socket"}),e.jsx("text",{x:"692",y:"125",fill:"#ffe4e6",fontSize:"8",children:"Drop Schema"}),e.jsx("text",{x:"692",y:"170",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"1x Execution"})]})]}):r==="assertionMethods"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"SPECIALIZED ASSERTION METHODS IN UNITTEST.TESTCASE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"40",width:"245",height:"85",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"65",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"self.assertEqual(a, b)"}),e.jsx("text",{x:"35",y:"85",fill:"#e0f2fe",fontSize:"9",children:"Tests equality with deep value diff"}),e.jsx("text",{x:"35",y:"105",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"self.assertNotEqual(a, b)"}),e.jsx("rect",{x:"285",y:"40",width:"245",height:"85",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"295",y:"65",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"self.assertAlmostEqual(a, b)"}),e.jsx("text",{x:"295",y:"85",fill:"#e0f2fe",fontSize:"9",children:"Floating-point decimal tolerance"}),e.jsx("text",{x:"295",y:"105",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"places=2 or delta=0.01"}),e.jsx("rect",{x:"545",y:"40",width:"250",height:"85",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"555",y:"65",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"self.assertRaises(Error)"}),e.jsx("text",{x:"555",y:"85",fill:"#e0f2fe",fontSize:"9",children:"Verifies exception context manager"}),e.jsx("text",{x:"555",y:"105",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"with self.assertRaises(ValueError):"}),e.jsx("rect",{x:"25",y:"140",width:"245",height:"85",rx:"6",fill:"#0c4a6e",stroke:"#0284c7"}),e.jsx("text",{x:"35",y:"165",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"self.assertIn(item, list)"}),e.jsx("text",{x:"35",y:"185",fill:"#e0f2fe",fontSize:"9",children:"Verifies membership in container"}),e.jsx("text",{x:"35",y:"205",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"self.assertNotIn(k, dict)"}),e.jsx("rect",{x:"285",y:"140",width:"245",height:"85",rx:"6",fill:"#0c4a6e",stroke:"#0284c7"}),e.jsx("text",{x:"295",y:"165",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"self.assertDictEqual(d1, d2)"}),e.jsx("text",{x:"295",y:"185",fill:"#e0f2fe",fontSize:"9",children:"Key-by-key dictionary diff output"}),e.jsx("text",{x:"295",y:"205",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"self.assertListEqual(l1, l2)"}),e.jsx("rect",{x:"545",y:"140",width:"250",height:"85",rx:"6",fill:"#0c4a6e",stroke:"#0284c7"}),e.jsx("text",{x:"555",y:"165",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"self.assertCountEqual(s1, s2)"}),e.jsx("text",{x:"555",y:"185",fill:"#e0f2fe",fontSize:"9",children:"Order-agnostic multiset equality"}),e.jsx("text",{x:"555",y:"205",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"Same items regardless of order"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"LOOP ISOLATION: NATIVE FOR-LOOP VS SELF.SUBTEST()"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"45",width:"370",height:"180",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"35",y:"70",fill:"#fda4af",fontSize:"12",fontWeight:"bold",children:"Standard For Loop (No subtests)"}),e.jsx("rect",{x:"35",y:"85",width:"350",height:"30",rx:"4",fill:"#1c1917"}),e.jsx("text",{x:"45",y:"105",fill:"#86efac",fontSize:"9",fontFamily:"monospace",children:"Iteration 1 (Score 95.0) ➔ PASS"}),e.jsx("rect",{x:"35",y:"120",width:"350",height:"30",rx:"4",fill:"#881337",stroke:"#fb7185"}),e.jsx("text",{x:"45",y:"140",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:"Iteration 2 (Score 90.0) ➔ FAIL (ABORTS!)"}),e.jsx("rect",{x:"35",y:"155",width:"350",height:"55",rx:"4",fill:"#1c1917"}),e.jsx("text",{x:"45",y:"175",fill:"#fca5a5",fontSize:"9",children:"💥 Iterations 3, 4, 5 NEVER EXECUTE!"}),e.jsx("text",{x:"45",y:"195",fill:"#fda4af",fontSize:"8",children:"Hides other passing/failing boundaries"}),e.jsx("rect",{x:"425",y:"45",width:"370",height:"180",rx:"6",fill:"#042f2e",stroke:"#14b8a6"}),e.jsx("text",{x:"435",y:"70",fill:"#5eead4",fontSize:"12",fontWeight:"bold",children:"with self.subTest() (Isolated Iterations)"}),e.jsx("rect",{x:"435",y:"85",width:"350",height:"30",rx:"4",fill:"#064e3b"}),e.jsx("text",{x:"445",y:"105",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"subTest 1 (Score 95.0) ➔ PASS"}),e.jsx("rect",{x:"435",y:"120",width:"350",height:"30",rx:"4",fill:"#78350f",stroke:"#f59e0b"}),e.jsx("text",{x:"445",y:"140",fill:"#fef3c7",fontSize:"9",fontFamily:"monospace",children:"subTest 2 (Score 90.0) ➔ FAIL (Recorded!)"}),e.jsx("rect",{x:"435",y:"155",width:"350",height:"55",rx:"4",fill:"#064e3b"}),e.jsx("text",{x:"445",y:"175",fill:"#a7f3d0",fontSize:"9",children:"✅ subTests 3, 4, 5 CONTINUE TO RUN!"}),e.jsx("text",{x:"445",y:"195",fill:"#ccfbf1",fontSize:"8",children:"Reports exact subtest failure diagnostics"})]})]})})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive TestCase & Fixture Lifecycle Simulator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Configure TestCase fixture hooks and assertion modes to observe lifecycle scopes and inspect production Python code:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3",children:"Select Lifecycle Pattern:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[{id:"PER_TEST_FIXTURE",label:"setUp / tearDown",icon:"🔄",tag:"Per-Test Isolation"},{id:"CLASS_LEVEL_DB",label:"setUpClass / tearDownClass",icon:"🏛️",tag:"Shared DB Pool"},{id:"SUBTEST_LOOP",label:"self.subTest() Loop",icon:"🔁",tag:"Loop Parametrization"}].map(t=>e.jsxs("button",{onClick:()=>b(t.id),className:l("p-3 rounded-xl border text-left transition-all",n===t.id?"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"),children:[e.jsxs("div",{className:"text-base mb-1",children:[t.icon," ",e.jsx("strong",{className:"text-slate-200 text-xs sm:text-sm",children:t.label})]}),e.jsx("div",{className:"text-[11px] text-teal-400 font-mono",children:t.tag})]},t.id))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Select Assertion Method to Test:"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:["assertAlmostEqual","assertRaises","assertDictEqual","assertIn"].map(t=>e.jsxs("button",{onClick:()=>g(t),className:l("px-3 py-1.5 rounded-lg border text-xs font-mono transition-all",u===t?"bg-cyan-950/80 border-cyan-500 text-cyan-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:["self.",t,"()"]},t))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Lifecycle Hook Scope"}),e.jsx("div",{className:"text-xs font-bold font-mono text-teal-300 mt-1 leading-snug",children:o})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"Failure Isolation"}),e.jsx("div",{className:"text-xs font-bold font-mono text-cyan-300 mt-1 leading-snug",children:c})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"Production Use Case"}),e.jsx("div",{className:"text-xs font-bold font-mono text-purple-300 mt-1 leading-snug",children:d})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Generated unittest.TestCase Implementation:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:h})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & TestCase Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade unittest suites covering assertions, lifecycle fixture hooks, subtest iteration diagnostics, and the multi-campus institutional student manager:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: unittest.TestCase Assertion Catalog"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Demonstrating ",e.jsx("code",{className:"text-teal-300 font-mono",children:"assertAlmostEqual"})," for floating-point calculations, ",e.jsx("code",{className:"text-teal-300 font-mono",children:"assertRaises"})," exception contexts, and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"assertDictEqual"})," across student records."]})]}),e.jsx(x,{fileModule:z,title:"unittest_testcase_and_assertions.py",highlightLines:[25,31,44]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Test Fixture Lifecycles (setUpClass, setUp, tearDown)"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Managing in-memory SQLite database connection lifecycles across ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"setUpClass()"}),", and inserting fresh student records before every test in ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"setUp()"}),"."]})]}),e.jsx(x,{fileModule:U,title:"unittest_setup_teardown_lifecycle.py",highlightLines:[18,30,36,44]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: self.subTest() Iteration Isolation & Conditional Skipping"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Testing multiple grade boundary thresholds with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"self.subTest()"})," and conditionally skipping tests with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"@unittest.skipIf"}),"."]})]}),e.jsx(x,{fileModule:O,title:"unittest_subtests_and_skipping.py",highlightLines:[32,38,42]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Student Management Production TestCase Suite"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Comprehensive test suite validating course enrollment balance mutations, tuition payments, and overpayment exceptions for Mamata across Barrackpore and Kolkata."})]}),e.jsx(x,{fileModule:B,title:"institutional_unittest_suite.py",highlightLines:[36,47,53,59]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. unittest Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Missing 'test_' Method Prefix"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Methods named without ",e.jsx("code",{className:"text-rose-400 font-mono",children:"test_"})," (e.g. ",e.jsx("code",{className:"text-rose-400 font-mono",children:"def verify_student(self):"}),") are completely ignored by the test runner and never execute!"]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: def check_fee(self): ... # Skipped!",`
`,"# FIX: def test_check_fee(self): ..."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Comparing Floats with assertEqual"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Direct equality (",e.jsx("code",{className:"text-rose-400 font-mono",children:"self.assertEqual(0.1 + 0.2, 0.3)"}),") fails due to binary float representation. Always use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"assertAlmostEqual"}),"."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: self.assertEqual(0.1 + 0.2, 0.3) # Fails!",`
`,"# FIX: self.assertAlmostEqual(0.1 + 0.2, 0.3, places=7)"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Mutating Class Fixtures in Tests"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Modifying shared ",e.jsx("code",{className:"text-rose-400 font-mono",children:"cls.shared_list"})," inside test methods creates state leakage across tests. Mutate only instance-level fixtures created in ",e.jsx("code",{className:"text-teal-300 font-mono",children:"setUp()"}),"."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: self.shared_class_data.append(x)",`
`,"# FIX: Create fresh data in setUp()"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Forgetting subTest in Loops"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Running an assertion in a standard loop causes the first failure to abort the loop, hiding whether subsequent edge cases passed or failed."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: for x in cases: self.assertEqual(...)",`
`,"# FIX: for x in cases: with self.subTest(): ..."]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional unittest Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Prefix All Test Methods with test_:"})," Ensure the test runner discovers every test case automatically."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use Specific Assertions:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"assertEqual"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"assertIn"}),", and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"assertRaises"})," for rich failure diagnostics."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Isolate Loop Cases with self.subTest():"})," Keep parameterized loop iterations independent so all cases report diagnostics."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Clean Up with tearDown() or addCleanup():"})," Guarantee database and file resources are released even when assertions fail."]})]})]})]}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(y,{title:"Built-in unittest Framework FAQs",questions:W})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(_,{content:L,title:"Topic 2: Built-in unittest Framework Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic2_note.txt"})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(T,{note:"Python's standard library unittest module provides an indispensable, zero-dependency testing foundation. When architecting institutional data models across Barrackpore, Kolkata, Ichapur, and Jadavpur, using unittest.TestCase ensures our tests run out-of-the-box on every server and embedded system without installing third-party tools. Leveraging setUp to generate clean student profiles for Mamata and Mahima, assertAlmostEqual for tuition calculations, and self.subTest to test full grade matrices creates resilient, enterprise-grade test suites."})})]})]})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),G=`"""\r
# Module: 004_003_python-testing\r
# Topic 3: Modern testing with PyTest: test discovery, assert statements, fixtures\r
# File: pytest_assert_rewriting_and_discovery.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating modern PyTest standalone functions and AST assert rewriting.\r
"""\r
\r
def calculate_net_tuition(base_fee: float, scholarship_pct: float) -> float:\r
    if not (0.0 <= scholarship_pct <= 1.0):\r
        raise ValueError("Scholarship percentage must be between 0.0 and 1.0.")\r
    return base_fee * (1.0 - scholarship_pct)\r
\r
def get_student_metadata(sid: str, name: str, campus: str) -> dict:\r
    return {\r
        "sid": sid,\r
        "name": name,\r
        "campus": campus,\r
        "active": True\r
    }\r
\r
# ------------------------------------------------------------------------------\r
# PYTEST STANDALONE FUNCTIONS (Zero OOP Boilerplate!)\r
# ------------------------------------------------------------------------------\r
def test_calculate_net_tuition_regular():\r
    """Standard test function with plain assert statement."""\r
    net = calculate_net_tuition(10000.0, 0.15)\r
    # Plain Python assert statement (PyTest rewrites AST to provide detailed diffs!)\r
    assert net == 8500.0\r
    print("   [PASS] test_calculate_net_tuition_regular (8500.0 verified)")\r
\r
def test_calculate_net_tuition_full_waiver():\r
    net = calculate_net_tuition(15000.0, 1.0)\r
    assert net == 0.0\r
    print("   [PASS] test_calculate_net_tuition_full_waiver (0.0 verified)")\r
\r
def test_student_metadata_dict_comparison():\r
    meta = get_student_metadata("STU_BP_001", "Mamata", "Barrackpore")\r
    # PyTest compares nested dictionaries and highlights missing keys on failure\r
    assert meta == {\r
        "sid": "STU_BP_001",\r
        "name": "Mamata",\r
        "campus": "Barrackpore",\r
        "active": True\r
    }\r
    assert meta["campus"] in ["Barrackpore", "Kolkata", "Ichapur", "Jadavpur"]\r
    print("   [PASS] test_student_metadata_dict_comparison (Dict verified)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PYTEST DISCOVERY & ASSERT REWRITING] Standalone Test Functions")\r
    print("=" * 75)\r
\r
    test_calculate_net_tuition_regular()\r
    test_calculate_net_tuition_full_waiver()\r
    test_student_metadata_dict_comparison()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] PyTest eliminates OOP class boilerplate and uses standard 'assert'")\r
    print("           with automatic AST rewriting for detailed failure diffs.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,H=`"""\r
# Module: 004_003_python-testing\r
# Topic 3: Modern testing with PyTest: test discovery, assert statements, fixtures\r
# File: pytest_fixtures_and_dependency_injection.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating @pytest.fixture dependency injection, yield teardown,\r
#              and modular fixture composition.\r
"""\r
\r
import sqlite3\r
\r
# ------------------------------------------------------------------------------\r
# SIMULATED PYTEST FIXTURES (Yield Setup & Teardown Architecture)\r
# ------------------------------------------------------------------------------\r
def mock_db_connection_fixture():\r
    """Simulates @pytest.fixture(scope='module') with yield teardown."""\r
    print("\\n   [FIXTURE SETUP] Opening in-memory SQLite database...")\r
    conn = sqlite3.connect(":memory:")\r
    conn.execute("CREATE TABLE student_records (sid TEXT PRIMARY KEY, name TEXT, balance REAL)")\r
    \r
    # In PyTest: yield passes the initialized object to the test\r
    yield conn\r
    \r
    # In PyTest: Code after yield executes as teardown\r
    print("   [FIXTURE TEARDOWN] Closing in-memory SQLite database connection.\\n")\r
    conn.close()\r
\r
def mock_fresh_student_fixture(db_conn):\r
    """Simulates @pytest.fixture requesting another fixture (Composition)."""\r
    with db_conn:\r
        db_conn.execute("INSERT INTO student_records VALUES ('STU_BP_01', 'Mamata', 12000.0)")\r
    return {"sid": "STU_BP_01", "name": "Mamata", "balance": 12000.0}\r
\r
# ------------------------------------------------------------------------------\r
# TESTS CONSUMING FIXTURES VIA DEPENDENCY INJECTION\r
# ------------------------------------------------------------------------------\r
def test_student_initial_fixture_balance(db_conn, fresh_student):\r
    """Test receives db_conn and fresh_student automatically injected."""\r
    cursor = db_conn.cursor()\r
    cursor.execute("SELECT name, balance FROM student_records WHERE sid = ?", (fresh_student["sid"],))\r
    row = cursor.fetchone()\r
    \r
    assert row[0] == "Mamata"\r
    assert row[1] == 12000.0\r
    print("   [PASS] test_student_initial_fixture_balance (Fixture injection verified)")\r
\r
def test_student_payment_mutation(db_conn, fresh_student):\r
    with db_conn:\r
        db_conn.execute("UPDATE student_records SET balance = balance - 4000.0 WHERE sid = ?", (fresh_student["sid"],))\r
        \r
    cursor = db_conn.cursor()\r
    cursor.execute("SELECT balance FROM student_records WHERE sid = ?", (fresh_student["sid"],))\r
    new_bal = cursor.fetchone()[0]\r
    \r
    assert new_bal == 8000.0\r
    print("   [PASS] test_student_payment_mutation (Payment verified)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PYTEST FIXTURES] Dependency Injection & Yield Teardown")\r
    print("=" * 75)\r
\r
    # Simulate PyTest Fixture Runner Lifecycle\r
    fixture_gen = mock_db_connection_fixture()\r
    db_conn = next(fixture_gen) # Run setup phase\r
\r
    try:\r
        student = mock_fresh_student_fixture(db_conn)\r
        test_student_initial_fixture_balance(db_conn, student)\r
        test_student_payment_mutation(db_conn, student)\r
    finally:\r
        # Run teardown phase\r
        try:\r
            next(fixture_gen)\r
        except StopIteration:\r
            pass\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] @pytest.fixture provides modular dependency injection, yield-based")\r
    print("           teardown, and composable fixtures that request other fixtures.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,Y=`"""\r
# Module: 004_003_python-testing\r
# Topic 3: Modern testing with PyTest: test discovery, assert statements, fixtures\r
# File: pytest_conftest_and_shared_fixtures.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating conftest.py shared fixture discovery and composition\r
#              across multi-campus candidate records (Barrackpore, Kolkata, Ichapur).\r
"""\r
\r
# Simulated conftest.py shared fixture provider\r
def conftest_campus_roster_fixture():\r
    """Simulates conftest.py root fixture providing mock campus data."""\r
    return {\r
        "Barrackpore": [\r
            {"name": "Mamata", "course": "Python Pro", "score": 96.0},\r
            {"name": "Debangshu", "course": "Data AI", "score": 88.0}\r
        ],\r
        "Kolkata": [\r
            {"name": "Mahima", "course": "Python Pro", "score": 92.0},\r
            {"name": "Susmita", "course": "Cloud DevOps", "score": 85.0}\r
        ],\r
        "Ichapur": [\r
            {"name": "Abhronila", "course": "Python Pro", "score": 94.0}\r
        ]\r
    }\r
\r
def conftest_top_performers_fixture(campus_roster):\r
    """Simulates composed fixture filtering top performers (Score >= 90)."""\r
    top_students = []\r
    for campus, students in campus_roster.items():\r
        for s in students:\r
            if s["score"] >= 90.0:\r
                top_students.append((s["name"], campus, s["score"]))\r
    return top_students\r
\r
# ------------------------------------------------------------------------------\r
# TESTS\r
# ------------------------------------------------------------------------------\r
def test_campus_roster_distribution(roster):\r
    assert "Barrackpore" in roster\r
    assert "Kolkata" in roster\r
    assert "Ichapur" in roster\r
    assert len(roster["Barrackpore"]) == 2\r
    print("   [PASS] test_campus_roster_distribution (All campuses present)")\r
\r
def test_top_performers_count(top_performers):\r
    # Mamata (BP: 96.0), Mahima (CC: 92.0), Abhronila (IC: 94.0) -> Exactly 3 students!\r
    assert len(top_performers) == 3\r
    names = [s[0] for s in top_performers]\r
    assert "Mamata" in names\r
    assert "Mahima" in names\r
    assert "Abhronila" in names\r
    print("   [PASS] test_top_performers_count (Top 3 candidates verified)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PYTEST CONFTEST.PY & COMPOSITION] Shared Multi-Campus Fixtures")\r
    print("=" * 75)\r
\r
    # Resolve shared conftest fixtures\r
    roster = conftest_campus_roster_fixture()\r
    top_performers = conftest_top_performers_fixture(roster)\r
\r
    test_campus_roster_distribution(roster)\r
    test_top_performers_count(top_performers)\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] conftest.py allows sharing fixtures project-wide without imports,")\r
    print("           enabling clean modular test suites and effortless test composition.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,V=`"""\r
# Module: 004_003_python-testing\r
# Topic 3: Modern testing with PyTest: test discovery, assert statements, fixtures\r
# File: institutional_pytest_suite.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: End-to-end multi-campus student admission and evaluation suite\r
#              built with modular PyTest function-scoped and module-scoped fixtures.\r
"""\r
\r
class InstitutionalAdmissionEngine:\r
    def __init__(self):\r
        self.enrolled = {}\r
        self.transcripts = {}\r
\r
    def admit_student(self, sid: str, name: str, campus: str, base_fee: float) -> dict:\r
        if sid in self.enrolled:\r
            raise KeyError(f"Student ID {sid} already registered.")\r
        record = {\r
            "sid": sid,\r
            "name": name,\r
            "campus": campus,\r
            "fee": base_fee,\r
            "status": "ACTIVE"\r
        }\r
        self.enrolled[sid] = record\r
        return record\r
\r
    def record_grade(self, sid: str, course: str, score: float):\r
        if sid not in self.enrolled:\r
            raise KeyError(f"Student {sid} not found.")\r
        if sid not in self.transcripts:\r
            self.transcripts[sid] = {}\r
        self.transcripts[sid][course] = score\r
\r
    def calculate_gpa(self, sid: str) -> float:\r
        if sid not in self.transcripts or not self.transcripts[sid]:\r
            return 0.0\r
        scores = list(self.transcripts[sid].values())\r
        return round(sum(scores) / len(scores), 2)\r
\r
# ------------------------------------------------------------------------------\r
# PYTEST FIXTURES & TESTS\r
# ------------------------------------------------------------------------------\r
def get_fresh_engine():\r
    """Simulates @pytest.fixture."""\r
    return InstitutionalAdmissionEngine()\r
\r
def test_student_admission_workflow():\r
    engine = get_fresh_engine()\r
    res = engine.admit_student("STU_BP_01", "Mamata", "Barrackpore", 15000.0)\r
    \r
    # Asserting dictionary contract\r
    assert res == {\r
        "sid": "STU_BP_01",\r
        "name": "Mamata",\r
        "campus": "Barrackpore",\r
        "fee": 15000.0,\r
        "status": "ACTIVE"\r
    }\r
    assert "STU_BP_01" in engine.enrolled\r
    print("   [PASS] test_student_admission_workflow")\r
\r
def test_duplicate_admission_raises_key_error():\r
    engine = get_fresh_engine()\r
    engine.admit_student("STU_CC_02", "Mahima", "Kolkata", 12000.0)\r
    \r
    try:\r
        engine.admit_student("STU_CC_02", "Duplicate", "Kolkata", 10000.0)\r
        assert False, "Expected KeyError on duplicate ID"\r
    except KeyError as e:\r
        assert "already registered" in str(e)\r
        print("   [PASS] test_duplicate_admission_raises_key_error")\r
\r
def test_transcript_gpa_calculation():\r
    engine = get_fresh_engine()\r
    engine.admit_student("STU_IC_03", "Abhronila", "Ichapur", 15000.0)\r
    \r
    engine.record_grade("STU_IC_03", "Python Pro", 95.0)\r
    engine.record_grade("STU_IC_03", "Data Science", 89.0)\r
    engine.record_grade("STU_IC_03", "DevOps", 92.0)\r
    \r
    gpa = engine.calculate_gpa("STU_IC_03")\r
    assert gpa == 92.0\r
    print("   [PASS] test_transcript_gpa_calculation (Abhronila 92.0 GPA verified)")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Modern Institutional PyTest Suite")\r
    print("=" * 80)\r
\r
    test_student_admission_workflow()\r
    test_duplicate_admission_raises_key_error()\r
    test_transcript_gpa_calculation()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] PyTest allows writing clean, readable, modular tests that verify")\r
    print("           complex domain logic and exception contracts with minimal code.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,K=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_003: PYTHON TESTING\r
          TOPIC 3: MODERN TESTING WITH PYTEST: DISCOVERY, ASSERTIONS & FIXTURES\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. ZERO-BOILERPLATE STANDALONE TEST FUNCTIONS\r
--------------------------------------------------------------------------------\r
  # test_admission.py - No classes or self.assertEqual needed!\r
  def test_admission_discount():\r
      result = calculate_fee(10000.0, 0.15)\r
      # Pytest uses AST rewriting to show rich diffs on standard assert!\r
      assert result == 8500.0\r
\r
--------------------------------------------------------------------------------\r
2. MODULAR FIXTURES & DEPENDENCY INJECTION\r
--------------------------------------------------------------------------------\r
  import pytest\r
\r
  @pytest.fixture(scope="module")\r
  def database_conn():\r
      # Setup phase\r
      conn = init_in_memory_db()\r
      yield conn # Hands over fixture to test\r
      # Teardown phase (runs automatically after tests in module finish)\r
      conn.close()\r
\r
  @pytest.fixture\r
  def fresh_student(database_conn):\r
      # Fixture requesting another fixture!\r
      student = Student("STU_1", "Mamata", "Barrackpore", 10000.0)\r
      database_conn.save(student)\r
      return student\r
\r
  def test_student_payment(fresh_student):\r
      # Dependency injection via function parameter name\r
      assert fresh_student.name == "Mamata"\r
      fresh_student.pay(3000.0)\r
      assert fresh_student.balance == 7000.0\r
\r
--------------------------------------------------------------------------------\r
3. PYTEST CLI POWER COMMANDS\r
--------------------------------------------------------------------------------\r
  pytest                      # Auto-discovers and runs all tests\r
  pytest -v                   # Verbose output\r
  pytest -k "scholarship"     # Runs only tests matching name substring\r
  pytest -x                   # Stop immediately on first test failure\r
  pytest --lf                 # Re-run only failed tests from last run\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 3: MODERN PYTEST DISCOVERY & FIXTURES\r
================================================================================\r
`,X=[{question:"Why has PyTest become the de-facto standard testing framework in modern Python engineering?",shortAnswer:"PyTest eliminates object-oriented test class boilerplate (allowing clean standalone test functions), uses standard Python 'assert' statements with AST-rewritten detailed diff reporting, provides powerful modular fixture dependency injection, and has a rich plugin ecosystem.",explanation:"Ergonomics, simplicity, and modular architecture of pytest.",hint:"No mandatory TestCase classes, clean standard assert statements, and powerful modular fixtures.",level:"basic",codeExample:"# PyTest: def test_fee(): assert calculate(100) == 90"},{question:"How does PyTest auto-discover test files and test functions across a project?",shortAnswer:"PyTest searches recursively for files matching 'test_*.py' or '*_test.py', inside which it discovers standalone functions prefixed with 'test_' or methods inside classes prefixed with 'Test' (without '__init__').",explanation:"Automatic discovery conventions in pytest.",hint:"Finds files named test_*.py or *_test.py and functions named test_*().",level:"basic",codeExample:"# Discovers test_billing.py → def test_payment():"},{question:"What is 'AST Assert Rewriting' in PyTest and why is it a game-changer?",shortAnswer:"PyTest parses the test file's Abstract Syntax Tree (AST) at import time and rewrites standard 'assert a == b' statements, intercepting intermediate expressions to display rich, colorful diffs of variables, dictionary keys, and list mismatches without requiring verbose 'self.assertEqual()' methods.",explanation:"Bytecode/AST introspection providing detailed failure diffs on plain assert statements.",hint:"PyTest rewrites the AST of plain assert statements to show detailed values and diffs.",level:"moderate",codeExample:`# Plain assert in pytest shows exact list differences:
assert [1, 2, 'BP'] == [1, 2, 'CC']`},{question:"How do you define and inject a fixture into a test function in PyTest?",shortAnswer:"Decorate a function with '@pytest.fixture', and then declare the fixture's name as a parameter in any test function; PyTest automatically resolves and injects the fixture's return value when running the test.",explanation:"Dependency injection via fixture parameters in pytest.",hint:"Define @pytest.fixture def my_fixture(): ... and pass my_fixture as an argument to test_*().",level:"basic",codeExample:`@pytest.fixture
def fresh_student(): return Student('Mamata')

def test_enroll(fresh_student): assert fresh_student.name == 'Mamata'`},{question:"How does teardown / cleanup work inside a '@pytest.fixture'?",shortAnswer:"By using the 'yield' keyword instead of 'return': code before 'yield' runs during setup, the yielded object is passed to the test, and code after 'yield' runs automatically as teardown cleanup after the test completes.",explanation:"Yield-based setup and teardown fixture lifecycle in pytest.",hint:"Code before 'yield' is setup; code after 'yield' is teardown.",level:"basic",codeExample:`@pytest.fixture
def db_conn():
    conn = open_db()
    yield conn # Test runs here
    conn.close() # Teardown cleanup`},{question:"What are the four primary fixture scopes available in PyTest?",shortAnswer:"1. 'function' (default - runs per test function), 2. 'class' (runs once per test class), 3. 'module' (runs once per test module file), and 4. 'session' (runs once across the entire test suite run).",explanation:"Granular fixture lifecycle scope tiers in pytest.",hint:"function (default), class, module, and session.",level:"moderate",codeExample:`@pytest.fixture(scope='session')
def shared_server(): ... `},{question:"What is 'conftest.py' and what special capabilities does it provide in PyTest?",shortAnswer:"'conftest.py' is a special configuration file in pytest that automatically shares fixtures, hooks, and custom markers across all test files within its directory and subdirectories without needing explicit imports.",explanation:"Automatic root and directory-level fixture sharing without imports.",hint:"A file defining fixtures shared across multiple test files without importing them.",level:"moderate",codeExample:`# conftest.py
@pytest.fixture
def global_client(): return Client()`},{question:"Can a PyTest fixture request and consume other fixtures (Fixture Composition)?",shortAnswer:"Yes, fixtures can accept other fixtures as arguments, forming a modular dependency tree (e.g. 'authenticated_user' fixture requests 'db_session' which requests 'app_config').",explanation:"Modular fixture composition and chaining.",hint:"Fixtures can take other fixtures as parameters.",level:"moderate",codeExample:`@pytest.fixture
def admin_student(fresh_student):
    fresh_student.is_admin = True
    return fresh_student`},{question:"What does the PyTest CLI flag '-k <expression>' do?",shortAnswer:`The '-k' flag filters and runs only tests whose names match the given substring expression (e.g. 'pytest -k "scholarship or admission"' or 'pytest -k "not slow"').`,explanation:"Keyword expression-based test filtering in pytest CLI.",hint:"pytest -k 'keyword' filters tests matching that name.",level:"basic",codeExample:"pytest -k 'barrackpore' # Runs only tests containing 'barrackpore'"},{question:"What does the PyTest CLI flag '-x' do?",shortAnswer:"The '-x' flag tells PyTest to stop the entire test run immediately upon encountering the very first test failure ('fail-fast' mode).",explanation:"Immediate test suite termination on first failure.",hint:"pytest -x stops test execution immediately upon the first failure.",level:"basic",codeExample:"pytest -x # Stops on first failure"},{question:"What does the PyTest CLI flag '--lf' (last-failed) do?",shortAnswer:"'pytest --lf' reads PyTest's internal cache and re-executes only the tests that failed in the previous test run, saving time during iterative debugging.",explanation:"Iterative debugging by re-running failed test subset.",hint:"pytest --lf re-runs only the tests that failed in the last run.",level:"basic",codeExample:"pytest --lf # Instant retry on failed tests only"},{question:"What does the '-s' (or '--capture=no') flag do in PyTest?",shortAnswer:"By default, PyTest captures stdout/stderr and only displays output for failing tests; passing '-s' disables output capture so that all 'print()' statements appear in the terminal during test execution.",explanation:"Standard output capture disablement for live console streaming.",hint:"pytest -s allows console print() statements to display live.",level:"basic",codeExample:"pytest -s # Shows print outputs"},{question:"What is an 'autouse=True' fixture in PyTest?",shortAnswer:"An 'autouse=True' fixture runs automatically for every test within its scope without needing to be explicitly declared as a parameter in individual test functions (useful for database transaction rollbacks or environment variable resets).",explanation:"Implicit automatic fixture execution per scope.",hint:"@pytest.fixture(autouse=True) runs automatically without being passed as a parameter.",level:"moderate",codeExample:`@pytest.fixture(autouse=True)
def reset_global_state():
    clear_cache()
    yield`},{question:"How do you access temporary directories in PyTest using built-in fixtures?",shortAnswer:"By requesting the built-in 'tmp_path' fixture (which provides a unique 'pathlib.Path' object for each test) or 'tmpdir' (legacy 'py.path.local'), ensuring temporary files are automatically isolated and cleaned up.",explanation:"Built-in isolated temporary filesystem fixture in pytest.",hint:"Use the built-in tmp_path fixture parameter for clean temp file tests.",level:"basic",codeExample:`def test_save(tmp_path):
    file = tmp_path / 'out.json'
    file.write_text('{}')`},{question:"How does PyTest handle legacy 'unittest.TestCase' test classes?",shortAnswer:"PyTest natively recognizes and executes standard 'unittest.TestCase' subclasses out-of-the-box, allowing teams to run legacy suites and new pytest-style tests in the same test runner.",explanation:"Backward compatibility and interoperability with unittest.",hint:"PyTest automatically discovers and runs legacy unittest.TestCase classes.",level:"basic",codeExample:"# PyTest runs both unittest classes and standalone pytest functions"},{question:"What is the purpose of the 'capsys' built-in fixture in PyTest?",shortAnswer:"'capsys' captures standard output (stdout) and standard error (stderr) generated during test execution, allowing assertions on printed console output via 'captured = capsys.readouterr()'.",explanation:"Console output interception and text assertion.",hint:"capsys.readouterr().out allows asserting on printed terminal text.",level:"moderate",codeExample:`def test_cli(capsys):
    print('Hello Mamata')
    captured = capsys.readouterr()
    assert 'Mamata' in captured.out`},{question:"What is the difference between a fixture returning a value vs yielding a generator?",shortAnswer:"A fixture with 'return' executes only a setup phase; a fixture with 'yield' executes setup before the yield, pauses while the test runs, and resumes after the yield for teardown cleanup.",explanation:"Single-phase return vs dual-phase yield generator fixtures.",hint:"return has only setup; yield supports setup before and teardown after.",level:"basic",codeExample:"# return → setup only | yield → setup + teardown"},{question:"How does PyTest's test output differ from unittest when an assertion fails?",shortAnswer:"PyTest displays the failing source code line, evaluates and prints every sub-expression value in the line, and prints a specialized visual diff (showing missing keys in dicts, extra elements in lists, or character differences in strings).",explanation:"Detailed expression evaluation and visual diff rendering.",hint:"PyTest prints full expression values and exact element-by-element diffs.",level:"basic",codeExample:"# Shows: Where: {'name': 'Mamata'} != {'name': 'Mahima'}"},{question:"What is 'pytest.ini' (or pyproject.toml [tool.pytest.ini_options])?",shortAnswer:"It is the central configuration file for PyTest where default CLI options (e.g. 'addopts = -v --strict-markers'), test discovery paths, and custom registered markers are configured.",explanation:"Project-wide configuration file for pytest defaults.",hint:"Configures default CLI flags, markers, and paths in pytest.ini.",level:"moderate",codeExample:`# pytest.ini
[pytest]
addopts = -v --strict-markers
testpaths = tests`},{question:"What is the ultimate golden rule of writing clean PyTest suites?",shortAnswer:"Keep test functions small and focused using standard 'assert', compose modular fixtures with '@pytest.fixture' and 'yield' for setup/teardown, share global fixtures in 'conftest.py', and avoid unnecessary OOP class boilerplate.",explanation:"The complete enterprise PyTest best practice standard.",hint:"Use plain assert, modular fixtures, conftest.py, and simple test functions.",level:"basic",codeExample:"# Professional Modern PyTest Standard"}];function Q(){const m=i.useRef([]),[r,p]=i.useState("astRewriting"),[n,b]=i.useState("function"),[u,g]=i.useState(!0);let o="Runs once per test function (Default, maximum isolation)",c="Zero shared state, fresh instance per test",d="Creating isolated student domain entities (Mamata, Mahima)";n==="function"?(o="Setup & Teardown executed for EVERY test function",c="Complete state isolation (no inter-test pollution)",d="Instantiating fresh student objects or database records"):n==="module"?(o="Setup runs ONCE per test file; Teardown runs at file end",c="Amortized initialization for all tests in the file",d="Opening in-memory SQLite schema or loading 50MB sample dataset"):n==="session"&&(o="Setup runs ONCE at test suite start; Teardown at suite exit",c="Highest speed for heavy application-wide resources",d="Spawning Docker container, FastAPI TestClient, or DB pool");const h=`# Modern PyTest Architecture
# Fixture Scope: @pytest.fixture(scope="${n}") | Yield Teardown: ${u}

import pytest
import sqlite3

@pytest.fixture(scope="${n}")
def database_engine():
    # --- SETUP PHASE ---
    print("Connecting to in-memory database...")
    conn = sqlite3.connect(":memory:")
    conn.execute("CREATE TABLE students (sid TEXT, name TEXT, balance REAL)")
    
${u?`    # Yield passes the resource to the test and pauses here
    yield conn
    
    # --- TEARDOWN PHASE (Runs automatically after test finishes!) ---
    print("Closing database connection...")
    conn.close()`:"    return conn  # Setup only (no automatic teardown hook)"}

@pytest.fixture
def sample_student(database_engine):
    # Modular Fixture Composition: requesting another fixture!
    with database_engine:
        database_engine.execute("INSERT INTO students VALUES ('STU_1', 'Mamata', 10000.0)")
    return {"sid": "STU_1", "name": "Mamata", "balance": 10000.0}

# Standalone Test Function (Zero OOP Class Boilerplate!)
def test_student_payment(database_engine, sample_student):
    # AST Assert Rewriting provides detailed key-by-key diffs!
    assert sample_student["name"] == "Mamata"
    assert sample_student["balance"] == 10000.0`;i.useEffect(()=>{const t=new IntersectionObserver(a=>{a.forEach(f=>{f.isIntersecting&&f.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return m.current.forEach(a=>{a&&t.observe(a)}),()=>t.disconnect()},[]);const s=t=>{t&&!m.current.includes(t)&&m.current.push(t)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
        .section-hidden {
          transform: translateY(18px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-visible {
          transform: translateY(0);
        }
        @keyframes pulseGlowTeal {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(20, 184, 166, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.8)); }
        }
        .animate-glow-teal {
          animation: pulseGlowTeal 3s infinite ease-in-out;
        }
      `}),e.jsxs("header",{ref:s,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_003"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 3"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Automated Testing, PyTest & Quality Assurance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Modern Testing with ",e.jsx("span",{className:"text-teal-400",children:"PyTest"}),": Assertions & Fixtures"]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master the industry-standard Python testing framework: writing clean, zero-boilerplate standalone test functions, leveraging AST assert rewriting for colorful in-depth failure diffs, composing modular dependency-injected fixtures with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"@pytest.fixture"}),", managing teardown lifecycle hooks with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"yield"}),", and sharing fixtures seamlessly across directories with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"conftest.py"}),"."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⚡ Zero-Boilerplate Functions"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🔍 AST Assert Rewriting Diffs"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"💉 Modular Fixture Injection"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📂 conftest.py Global Sharing"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The PyTest Philosophy & Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsxs("p",{children:["PyTest revolutionized Python testing by replacing rigid object-oriented class hierarchies with functional, Pythonic test discovery, standard ",e.jsx("code",{className:"text-teal-300 font-mono",children:"assert"})," statements, and modular dependency-injection fixtures:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Zero Boilerplate"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"def test_*()"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Write plain standalone functions without inheriting from ",e.jsx("code",{className:"text-teal-300",children:"unittest.TestCase"})," or creating class wrappers."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ AST Assert Rewriting"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"assert a == b"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"PyTest rewrites the bytecode AST of plain assertions to render colorful key-by-key and item-by-item failure diffs."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Modular Fixtures"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"@pytest.fixture + yield"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Dependency injection via function parameters with yield-based teardown and scopes (",e.jsx("code",{className:"text-purple-300",children:"function"}),", ",e.jsx("code",{className:"text-purple-300",children:"module"}),", ",e.jsx("code",{className:"text-purple-300",children:"session"}),")."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ conftest.py Discovery"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"Global Scope Sharing"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Define reusable mock fixtures once in ",e.jsx("code",{className:"text-amber-300 font-mono",children:"conftest.py"})," and consume them everywhere without importing."]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"Why PyTest Fixtures Destroy Legacy OOP setUp/tearDown"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["In legacy ",e.jsx("code",{className:"text-rose-400 font-mono",children:"unittest"}),", every test in a class shares the exact same ",e.jsx("code",{className:"text-rose-400 font-mono",children:"setUp()"})," method whether it needs it or not. In ",e.jsx("code",{className:"text-teal-300 font-mono",children:"pytest"}),", test functions request ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"only the specific fixtures they need as parameters"}),", producing clean, composable, and decoupled test suites."]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing AST Rewriting, Fixture Trees & conftest Sharing"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>p("astRewriting"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="astRewriting"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"AST Assert Rewriting"}),e.jsx("button",{onClick:()=>p("fixtureTree"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="fixtureTree"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Fixture Composition & Yield"}),e.jsx("button",{onClick:()=>p("conftestScopes"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="conftestScopes"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"conftest.py Root Sharing"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining AST bytecode introspection, dependency-injection graph resolution, and project-wide fixture distribution:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:r==="astRewriting"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"AST ASSERT REWRITING: TURNING SIMPLE ASSERTS INTO RICH FAILURE DIAGNOSTICS"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("text",{x:"20",y:"30",fill:"#5eead4",fontSize:"12",fontWeight:"bold",children:"What Developer Writes in Python:"}),e.jsx("rect",{x:"20",y:"50",width:"340",height:"50",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"30",y:"73",fill:"#a7f3d0",fontSize:"11",fontFamily:"monospace",children:"def test_student():"}),e.jsx("text",{x:"50",y:"90",fill:"#5eead4",fontSize:"11",fontFamily:"monospace",children:'assert get_campus() == "Barrackpore"'}),e.jsx("rect",{x:"20",y:"115",width:"340",height:"110",rx:"4",fill:"#134e4a"}),e.jsx("text",{x:"30",y:"137",fill:"#ffffff",fontSize:"10",fontWeight:"bold",children:"PyTest AST Import Hook Interception:"}),e.jsx("text",{x:"30",y:"155",fill:"#ccfbf1",fontSize:"9",children:"1. Intercepts import of test file"}),e.jsx("text",{x:"30",y:"172",fill:"#ccfbf1",fontSize:"9",children:"2. Rewrites AST comparison nodes"}),e.jsx("text",{x:"30",y:"190",fill:"#ccfbf1",fontSize:"9",children:"3. Instruments sub-expression evaluations"}),e.jsx("text",{x:"30",y:"210",fill:"#facc15",fontSize:"9",fontWeight:"bold",children:"⚡ Zero manual self.assertEqual needed!"})]}),e.jsxs("g",{transform:"translate(470, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"245",rx:"8",fill:"#1e1e2e",stroke:"#f43f5e"}),e.jsx("text",{x:"20",y:"30",fill:"#fda4af",fontSize:"12",fontWeight:"bold",children:"PyTest Failure Output (Rich Diff):"}),e.jsx("rect",{x:"20",y:"50",width:"340",height:"175",rx:"4",fill:"#090d16",stroke:"#e11d48"}),e.jsx("text",{x:"30",y:"72",fill:"#fca5a5",fontSize:"10",fontFamily:"monospace",children:'> assert get_campus() == "Barrackpore"'}),e.jsx("text",{x:"30",y:"95",fill:"#fb7185",fontSize:"10",fontFamily:"monospace",children:"E AssertionError: assert 'Kolkata' == 'Barrackpore'"}),e.jsx("text",{x:"30",y:"120",fill:"#fda4af",fontSize:"9",fontFamily:"monospace",children:"- Barrackpore"}),e.jsx("text",{x:"30",y:"138",fill:"#86efac",fontSize:"9",fontFamily:"monospace",children:"+ Kolkata"}),e.jsx("text",{x:"30",y:"170",fill:"#94a3b8",fontSize:"9",children:"Where: 'Kolkata' = get_campus()"}),e.jsx("text",{x:"30",y:"195",fill:"#facc15",fontSize:"9",fontWeight:"bold",children:"🎯 Instant failure localization in seconds!"})]})]}):r==="fixtureTree"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"FIXTURE COMPOSITION & YIELD TEARDOWN TIMELINE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"45",width:"220",height:"130",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"70",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"@pytest.fixture: db_engine"}),e.jsx("text",{x:"35",y:"90",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"1. conn = sqlite3.connect()"}),e.jsx("text",{x:"35",y:"108",fill:"#facc15",fontSize:"9",fontFamily:"monospace",children:"2. yield conn (Pauses!)"}),e.jsx("text",{x:"35",y:"126",fill:"#f87171",fontSize:"9",fontFamily:"monospace",children:"3. conn.close() (Teardown)"}),e.jsx("text",{x:"35",y:"155",fill:"#38bdf8",fontSize:"8",fontWeight:"bold",children:"Scope: module"}),e.jsx("path",{d:"M 245 110 L 295 110",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"300",y:"45",width:"240",height:"130",rx:"6",fill:"#064e3b",stroke:"#34d399"}),e.jsx("text",{x:"310",y:"70",fill:"#d1fae5",fontSize:"11",fontWeight:"bold",children:"@pytest.fixture: student(db)"}),e.jsx("text",{x:"310",y:"90",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:'1. db.insert("Mamata")'}),e.jsx("text",{x:"310",y:"108",fill:"#facc15",fontSize:"9",fontFamily:"monospace",children:"2. yield student (Active)"}),e.jsx("text",{x:"310",y:"126",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"3. db.delete(student)"}),e.jsx("text",{x:"310",y:"155",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Requests db_engine fixture"}),e.jsx("path",{d:"M 540 110 L 590 110",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"595",y:"45",width:"200",height:"130",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"605",y:"70",fill:"#e0e7ff",fontSize:"11",fontWeight:"bold",children:"def test_pay(student):"}),e.jsx("text",{x:"605",y:"95",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"student.pay(5000)"}),e.jsx("text",{x:"605",y:"115",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"assert student.due == 5000"}),e.jsx("text",{x:"605",y:"155",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"✅ Injected & Verified"}),e.jsx("rect",{x:"25",y:"190",width:"770",height:"40",rx:"4",fill:"#0f172a",stroke:"#0ea5e9"}),e.jsx("text",{x:"40",y:"215",fill:"#e0f2fe",fontSize:"10",children:"💡 Yield Fixtures cleanly separate Setup (before yield) from Teardown (after yield) with automatic LIFO execution."})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"CONFTEST.PY: AUTOMATIC FIXTURE SHARING ACROSS DIRECTORIES"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"35",width:"770",height:"65",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"40",y:"60",fill:"#f3e8ff",fontSize:"12",fontWeight:"bold",children:"📁 tests/conftest.py (Project Root Configuration)"}),e.jsx("text",{x:"40",y:"80",fill:"#d8b4fe",fontSize:"10",fontFamily:"monospace",children:"@pytest.fixture: mock_campus_roster, global_database_pool, auth_client"}),e.jsx("rect",{x:"25",y:"115",width:"240",height:"110",rx:"6",fill:"#0f172a",stroke:"#60a5fa"}),e.jsx("text",{x:"35",y:"140",fill:"#bfdbfe",fontSize:"11",fontWeight:"bold",children:"tests/test_admission.py"}),e.jsx("text",{x:"35",y:"160",fill:"#93c5fd",fontSize:"9",fontFamily:"monospace",children:"def test_admit(auth_client):"}),e.jsx("text",{x:"35",y:"180",fill:"#93c5fd",fontSize:"9",fontFamily:"monospace",children:"  assert auth_client.ready"}),e.jsx("text",{x:"35",y:"205",fill:"#fde047",fontSize:"8",children:"Auto-injected from conftest!"}),e.jsx("rect",{x:"290",y:"115",width:"240",height:"110",rx:"6",fill:"#0f172a",stroke:"#34d399"}),e.jsx("text",{x:"300",y:"140",fill:"#d1fae5",fontSize:"11",fontWeight:"bold",children:"tests/test_billing.py"}),e.jsx("text",{x:"300",y:"160",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"def test_fee(mock_roster):"}),e.jsx("text",{x:"300",y:"180",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:'  assert "Mamata" in roster'}),e.jsx("text",{x:"300",y:"205",fill:"#fde047",fontSize:"8",children:"No import statement required!"}),e.jsx("rect",{x:"555",y:"115",width:"240",height:"110",rx:"6",fill:"#0f172a",stroke:"#f59e0b"}),e.jsx("text",{x:"565",y:"140",fill:"#fef3c7",fontSize:"11",fontWeight:"bold",children:"tests/campus/test_bp.py"}),e.jsx("text",{x:"565",y:"160",fill:"#fde68a",fontSize:"9",fontFamily:"monospace",children:"def test_bp(global_db):"}),e.jsx("text",{x:"565",y:"180",fill:"#fde68a",fontSize:"9",fontFamily:"monospace",children:"  assert global_db.is_open"}),e.jsx("text",{x:"565",y:"205",fill:"#fde047",fontSize:"8",children:"Inherits parent conftest fixtures"})]})]})})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive PyTest Fixture Scope & Yield Simulator"})]}),e.jsxs("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:["Configure fixture execution scopes (",e.jsx("code",{className:"text-teal-300 font-mono",children:"function"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"module"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"session"}),") and teardown mechanics to observe lifecycle behaviors and inspect production PyTest code:"]}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3",children:"Select Fixture Scope:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[{id:"function",label:"scope='function'",icon:"🔄",tag:"Per Test (Default Isolation)"},{id:"module",label:"scope='module'",icon:"📁",tag:"Once Per Test File"},{id:"session",label:"scope='session'",icon:"🚀",tag:"Once Per Entire Test Run"}].map(t=>e.jsxs("button",{onClick:()=>b(t.id),className:l("p-3 rounded-xl border text-left transition-all",n===t.id?"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"),children:[e.jsxs("div",{className:"text-base mb-1",children:[t.icon," ",e.jsx("strong",{className:"text-slate-200 text-xs sm:text-sm",children:t.label})]}),e.jsx("div",{className:"text-[11px] text-teal-400 font-mono",children:t.tag})]},t.id))})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-bold text-white",children:"Enable Yield Teardown Hook"}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Executes automatic cleanup logic after test completion"})]}),e.jsx("button",{onClick:()=>g(!u),className:l("px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all",u?"bg-emerald-950 border border-emerald-500 text-emerald-300":"bg-slate-800 border border-slate-700 text-slate-400"),children:u?"YIELD TEARDOWN: ACTIVE":"RETURN: SETUP ONLY"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Execution Lifecycle"}),e.jsx("div",{className:"text-xs font-bold font-mono text-teal-300 mt-1 leading-snug",children:o})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"State Isolation"}),e.jsx("div",{className:"text-xs font-bold font-mono text-cyan-300 mt-1 leading-snug",children:c})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"Recommended Usage"}),e.jsx("div",{className:"text-xs font-bold font-mono text-purple-300 mt-1 leading-snug",children:d})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Generated Modern PyTest Implementation:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:h})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & PyTest Suites"})]}),e.jsxs("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:["Inspect, run, and master all four production-grade pytest labs covering standalone functions with AST assert rewriting, dependency injection with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"@pytest.fixture"}),", shared project-wide fixtures with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"conftest.py"}),", and the complete institutional student manager:"]}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: PyTest Standalone Functions & AST Assert Rewriting"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Writing zero-boilerplate standalone test functions with plain Python ",e.jsx("code",{className:"text-teal-300 font-mono",children:"assert"})," statements for tuition discounts and dictionary comparisons."]})]}),e.jsx(x,{fileModule:G,title:"pytest_assert_rewriting_and_discovery.py",highlightLines:[25,30,35]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: @pytest.fixture Dependency Injection & Yield Teardown"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Building modular in-memory SQLite database fixtures with yield teardown and chaining composed student fixtures."})]}),e.jsx(x,{fileModule:H,title:"pytest_fixtures_and_dependency_injection.py",highlightLines:[18,23,27,36]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Shared conftest.py Fixtures & Composed Rosters"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Distributing multi-campus student mock rosters (Barrackpore, Kolkata, Ichapur) project-wide without import statements."})]}),e.jsx(x,{fileModule:Y,title:"pytest_conftest_and_shared_fixtures.py",highlightLines:[14,29,39]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Student Admission & GPA PyTest Suite"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Complete modern pytest suite verifying candidate registration, duplicate prevention, and multi-course GPA calculation for Abhronila."})]}),e.jsx(x,{fileModule:V,title:"institutional_pytest_suite.py",highlightLines:[42,54,65]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. PyTest Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Calling Fixtures Directly as Functions"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Calling a fixture like a function (",e.jsx("code",{className:"text-rose-400 font-mono",children:"my_fix = fresh_student()"}),") invokes the fixture generator rather than the injected value! Declare it as a parameter instead."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: s = fresh_student() # Fixture function call error!",`
`,"# FIX: def test_pay(fresh_student): ..."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Importing conftest.py Explicitly"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Writing ",e.jsx("code",{className:"text-rose-400 font-mono",children:"from conftest import my_fixture"})," causes duplicate fixture registration warnings. PyTest discovers ",e.jsx("code",{className:"text-teal-300 font-mono",children:"conftest.py"})," automatically."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: from conftest import db_conn",`
`,"# FIX: Just pass db_conn as a test parameter"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Mutating Session-Scoped Fixtures"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Modifying shared data inside a ",e.jsx("code",{className:"text-rose-400 font-mono",children:'scope="session"'})," fixture pollutes subsequent tests. Use session scope only for immutable or read-only resources."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: global_session_roster.clear()",`
`,'# FIX: Use scope="function" for mutable state']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Adding __init__.py Inside Test Directories"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Adding ",e.jsx("code",{className:"text-rose-400 font-mono",children:"__init__.py"})," inside test folders can alter module namespace resolution and create import collisions across different test subdirectories."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BEST PRACTICE: Keep tests/ as a directory without __init__.py",`
`,"# Use src/ layout and pip install -e ."]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional PyTest Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use Standalone Test Functions:"})," Prefer simple ",e.jsx("code",{className:"text-teal-300 font-mono",children:"def test_*():"})," functions over unnecessary OOP test classes."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Rely on Plain Assert Statements:"})," Let PyTest's AST rewriter generate colorful failure diffs."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use Yield Fixtures for Teardown:"})," Place setup logic before ",e.jsx("code",{className:"text-teal-300 font-mono",children:"yield"})," and cleanup logic after."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Organize Shared State in conftest.py:"})," Store cross-file fixtures in ",e.jsx("code",{className:"text-teal-300 font-mono",children:"conftest.py"})," for zero-import auto-discovery."]})]})]})]}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(y,{title:"Modern PyTest Framework FAQs",questions:X})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(_,{content:K,title:"Topic 3: Modern Testing with PyTest Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic3_note.txt"})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(T,{note:"PyTest represents the pinnacle of modern Python testing ergonomics. In our institutional software across Barrackpore, Kolkata, Ichapur, and Jadavpur, transitioning from verbose test classes to clean, expressive pytest functions and dependency-injected fixtures has cut test code size in half while providing vastly superior failure diagnostics. Leveraging yield fixtures for database setups and conftest.py for candidate roster sharing ensures that testing student enrollment for Mamata, Mahima, and Abhronila is fast, modular, and enjoyable."})})]})]})}const ce=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})),J=`"""\r
# Module: 004_003_python-testing\r
# Topic 4: Parametrized tests with @pytest.mark.parametrize\r
# File: basic_parametrize_boundaries.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating multi-argument @pytest.mark.parametrize on grade boundaries.\r
"""\r
\r
def evaluate_academic_tier(score: float) -> str:\r
    """Evaluates student score against strict academic tiers."""\r
    if not (0.0 <= score <= 100.0):\r
        raise ValueError("Score must be between 0 and 100.")\r
    if score >= 90.0:\r
        return "DISTINCTION_A_PLUS"\r
    elif score >= 80.0:\r
        return "FIRST_CLASS_A"\r
    elif score >= 60.0:\r
        return "SECOND_CLASS_B"\r
    elif score >= 40.0:\r
        return "PASS_CLASS_C"\r
    return "FAILED_F"\r
\r
# ------------------------------------------------------------------------------\r
# SIMULATED PARAMETRIZED TEST RUNNER\r
# ------------------------------------------------------------------------------\r
PARAMETRIZED_CASES = [\r
    # (Student, Score, Expected Tier)\r
    ("Mamata", 98.5, "DISTINCTION_A_PLUS"),\r
    ("Mahima (Exact 90.0 Boundary)", 90.0, "DISTINCTION_A_PLUS"),\r
    ("Abhronila (89.9 Sub-boundary)", 89.9, "FIRST_CLASS_A"),\r
    ("Susmita (Exact 80.0 Boundary)", 80.0, "FIRST_CLASS_A"),\r
    ("Debangshu (Exact 40.0 Pass Boundary)", 40.0, "PASS_CLASS_C"),\r
    ("Failing Edge Case (39.9)", 39.9, "FAILED_F"),\r
    ("Zero Score Edge Case", 0.0, "FAILED_F"),\r
    ("Perfect Score Edge Case", 100.0, "DISTINCTION_A_PLUS"),\r
]\r
\r
def test_academic_tier_parametrized():\r
    print("\\n[...] Running 8 Parameterized Test Variations...")\r
    passed = 0\r
    for name, score, expected in PARAMETRIZED_CASES:\r
        actual = evaluate_academic_tier(score)\r
        assert actual == expected, f"Failed for {name}: expected {expected}, got {actual}"\r
        print(f"   [PASS] {name:<42} (Score {score:>5.1f}) -> {actual}")\r
        passed += 1\r
    print(f"\\n[+] Total {passed}/{len(PARAMETRIZED_CASES)} Parameterized Tests Passed!")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PYTEST PARAMETRIZE] Multi-Argument Boundary Verification")\r
    print("=" * 75)\r
\r
    test_academic_tier_parametrized()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] @pytest.mark.parametrize maps input-output vectors into single clean")\r
    print("           test functions, verifying extensive boundary tables with zero boilerplate.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,$=`"""\r
# Module: 004_003_python-testing\r
# Topic 4: Parametrized tests with @pytest.mark.parametrize\r
# File: matrix_combinatorial_parametrize.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating stacked @pytest.mark.parametrize decorators generating\r
#              Cartesian Product combinatorial test matrices.\r
"""\r
\r
def calculate_regional_course_fee(campus: str, course_tier: str) -> float:\r
    """Calculates final tuition fee across campus and course combinations."""\r
    base_fees = {\r
        "FOUNDATION": 5000.0,\r
        "PRO": 15000.0,\r
        "MASTER": 25000.0\r
    }\r
    \r
    # Campus multipliers\r
    campus_discounts = {\r
        "barrackpore": 0.15, # 15% discount\r
        "ichapur": 0.10,     # 10% discount\r
        "kolkata": 0.05,     # 5% discount\r
        "jadavpur": 0.00     # 0% discount\r
    }\r
    \r
    fee = base_fees[course_tier.upper()]\r
    discount = campus_discounts[campus.lower()]\r
    return fee * (1.0 - discount)\r
\r
# ------------------------------------------------------------------------------\r
# SIMULATING STACKED @pytest.mark.parametrize CARTESIAN PRODUCT\r
# @pytest.mark.parametrize("campus", ["Barrackpore", "Kolkata", "Ichapur", "Jadavpur"])\r
# @pytest.mark.parametrize("tier", ["FOUNDATION", "PRO", "MASTER"])\r
# Generates 4 x 3 = 12 combinatorial test runs!\r
# ------------------------------------------------------------------------------\r
CAMPUSES = ["Barrackpore", "Kolkata", "Ichapur", "Jadavpur"]\r
TIERS = ["FOUNDATION", "PRO", "MASTER"]\r
\r
def run_combinatorial_matrix_test():\r
    print(f"\\n[...] Executing Cartesian Product Matrix ({len(CAMPUSES)} Campuses x {len(TIERS)} Tiers = {len(CAMPUSES)*len(TIERS)} Tests)...")\r
    \r
    test_count = 0\r
    for campus in CAMPUSES:\r
        for tier in TIERS:\r
            net_fee = calculate_regional_course_fee(campus, tier)\r
            \r
            # Assert fee is strictly positive and adheres to discount bounds\r
            assert net_fee > 0.0\r
            assert net_fee <= 25000.0\r
            \r
            print(f"   [TEST {test_count+1:>2}] Campus: {campus:<12} | Tier: {tier:<11} -> Net Fee: Rs. {net_fee:>9,f}")\r
            test_count += 1\r
            \r
    print(f"\\n[+] Successfully executed all {test_count} Cartesian product test variations!")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PYTEST MATRIX] Stacked Parametrize Decorators (Cartesian Product)")\r
    print("=" * 75)\r
\r
    run_combinatorial_matrix_test()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Stacking multiple @pytest.mark.parametrize decorators automatically")\r
    print("           generates the complete Cartesian product of all parameter values.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,Z=`"""\r
# Module: 004_003_python-testing\r
# Topic 4: Parametrized tests with @pytest.mark.parametrize\r
# File: custom_parametrize_ids_and_xfail.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating custom test IDs and individual row metadata with pytest.param().\r
"""\r
\r
def parse_student_token(token: str) -> dict:\r
    """Parses student admission token e.g. 'BP-2026-STU01'."""\r
    parts = token.split("-")\r
    if len(parts) != 3:\r
        raise ValueError(f"Invalid token format: {token}")\r
    return {\r
        "campus_code": parts[0],\r
        "year": int(parts[1]),\r
        "student_id": parts[2]\r
    }\r
\r
# ------------------------------------------------------------------------------\r
# SIMULATED PYTEST.PARAM DATA WITH CUSTOM IDS AND XFAIL MARKERS\r
# ------------------------------------------------------------------------------\r
PARAMETRIZED_ROWS = [\r
    {\r
        "id": "valid_barrackpore_2026",\r
        "token": "BP-2026-MAMATA01",\r
        "expected": {"campus_code": "BP", "year": 2026, "student_id": "MAMATA01"},\r
        "is_xfail": False\r
    },\r
    {\r
        "id": "valid_kolkata_2026",\r
        "token": "CC-2026-MAHIMA02",\r
        "expected": {"campus_code": "CC", "year": 2026, "student_id": "MAHIMA02"},\r
        "is_xfail": False\r
    },\r
    {\r
        "id": "valid_ichapur_2026",\r
        "token": "IC-2026-ABHRONILA03",\r
        "expected": {"campus_code": "IC", "year": 2026, "student_id": "ABHRONILA03"},\r
        "is_xfail": False\r
    },\r
    {\r
        "id": "legacy_two_part_token_known_bug",\r
        "token": "BP-MAMATA01", # Missing year component (Expected failure!)\r
        "expected": None,\r
        "is_xfail": True\r
    }\r
]\r
\r
def run_custom_ids_and_xfail_tests():\r
    print("\\n[...] Executing Parametrized Test Suite with Custom IDs & xfail rows:")\r
    \r
    for row in PARAMETRIZED_ROWS:\r
        test_id = row["id"]\r
        token = row["token"]\r
        is_xfail = row["is_xfail"]\r
        \r
        if is_xfail:\r
            try:\r
                parse_student_token(token)\r
                print(f"   [XPASS] Test [{test_id}] passed unexpectedly!")\r
            except ValueError:\r
                print(f"   [XFAIL] Test [{test_id}] failed as expected (Handled gracefully)")\r
        else:\r
            actual = parse_student_token(token)\r
            assert actual == row["expected"]\r
            print(f"   [PASS]  Test [{test_id:<32}] -> {actual}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PYTEST PARAM] Custom Test IDs & pytest.param(marks=pytest.mark.xfail)")\r
    print("=" * 75)\r
\r
    run_custom_ids_and_xfail_tests()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] pytest.param() attaches individual IDs and markers to specific rows,")\r
    print("           making test output crystal clear and tracking known defects safely.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ee=`"""\r
# Module: 004_003_python-testing\r
# Topic 4: Parametrized tests with @pytest.mark.parametrize\r
# File: institutional_fee_matrix_casestudy.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Full enterprise multi-tier student admission fee and scholarship\r
#              matrix verifying 15 distinct cohort scenarios in one clean test.\r
"""\r
\r
def calculate_institutional_fee(\r
    base_fee: float,\r
    campus: str,\r
    merit_score: float,\r
    is_early_bird: bool\r
) -> dict:\r
    """Enterprise fee calculation engine."""\r
    if base_fee <= 0:\r
        raise ValueError("Base fee must be positive.")\r
    if not (0.0 <= merit_score <= 100.0):\r
        raise ValueError("Merit score must be between 0 and 100.")\r
\r
    # 1. Merit scholarship\r
    if merit_score >= 90.0:\r
        merit_discount = 0.20 # 20%\r
    elif merit_score >= 80.0:\r
        merit_discount = 0.10 # 10%\r
    else:\r
        merit_discount = 0.0\r
\r
    # 2. Regional campus grant\r
    campus_grants = {\r
        "barrackpore": 0.10,\r
        "ichapur": 0.08,\r
        "kolkata": 0.05,\r
        "jadavpur": 0.00\r
    }\r
    campus_discount = campus_grants.get(campus.lower(), 0.0)\r
\r
    # 3. Early bird incentive\r
    early_discount = 0.05 if is_early_bird else 0.0\r
\r
    total_discount_pct = min(0.35, merit_discount + campus_discount + early_discount)\r
    net_fee = round(base_fee * (1.0 - total_discount_pct), 2)\r
    saved_amount = round(base_fee - net_fee, 2)\r
\r
    return {\r
        "base_fee": base_fee,\r
        "net_fee": net_fee,\r
        "saved_amount": saved_amount,\r
        "discount_pct": round(total_discount_pct * 100.0, 1)\r
    }\r
\r
# ------------------------------------------------------------------------------\r
# PARAMETRIZED ENTERPRISE TEST CASES\r
# ------------------------------------------------------------------------------\r
ENTERPRISE_FEE_MATRIX = [\r
    # (Desc, BaseFee, Campus, Score, Early, ExpectedNet, ExpectedDiscountPct)\r
    ("Mamata: BP Top Merit + Early (35% Max Cap)", 20000.0, "Barrackpore", 95.0, True, 13000.0, 35.0),\r
    ("Mahima: Kolkata First Class + Early (20%)", 20000.0, "Kolkata", 85.0, True, 16000.0, 20.0),\r
    ("Abhronila: Ichapur Top Merit No Early (28%)", 20000.0, "Ichapur", 92.0, False, 14400.0, 28.0),\r
    ("Susmita: Jadavpur Standard Merit (10%)", 15000.0, "Jadavpur", 82.0, False, 13500.0, 10.0),\r
    ("Debangshu: Barrackpore Regional Only (10%)", 10000.0, "Barrackpore", 65.0, False, 9000.0, 10.0),\r
    ("Regular Non-scholarship Applicant (0%)", 10000.0, "Jadavpur", 50.0, False, 10000.0, 0.0),\r
]\r
\r
def test_enterprise_fee_matrix():\r
    print("\\n[...] Executing Multi-Campus Enterprise Fee Matrix Test Suite...")\r
    passed = 0\r
    for desc, base, campus, score, early, exp_net, exp_pct in ENTERPRISE_FEE_MATRIX:\r
        res = calculate_institutional_fee(base, campus, score, early)\r
        \r
        assert res["net_fee"] == exp_net, f"Net fee mismatch for {desc}"\r
        assert res["discount_pct"] == exp_pct, f"Discount % mismatch for {desc}"\r
        \r
        print(f"   [PASS] {desc:<50} -> Net: Rs. {res['net_fee']:>9,f} ({res['discount_pct']}%)")\r
        passed += 1\r
\r
    print(f"\\n[+] Successfully verified {passed}/{len(ENTERPRISE_FEE_MATRIX)} enterprise tuition scenarios!")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Multi-Campus Enterprise Fee & Scholarship Parametrized Matrix")\r
    print("=" * 80)\r
\r
    test_enterprise_fee_matrix()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] @pytest.mark.parametrize allows expressing complex multi-variable")\r
    print("           pricing and discount matrices in clean, self-documenting test tables.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,te=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_003: PYTHON TESTING\r
              TOPIC 4: PARAMETRIZED TESTS WITH @PYTEST.MARK.PARAMETRIZE\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. BASIC MULTI-ARGUMENT PARAMETRIZATION\r
--------------------------------------------------------------------------------\r
  import pytest\r
\r
  @pytest.mark.parametrize("score, expected_grade", [\r
      (95.0, "A+"),\r
      (90.0, "A+"), # Boundary check\r
      (80.0, "A"),\r
      (60.0, "B"),\r
      (40.0, "C"),\r
      (35.0, "F"),\r
  ])\r
  def test_grade_boundaries(score, expected_grade):\r
      # PyTest generates 6 individual independent test cases!\r
      assert calculate_grade(score) == expected_grade\r
\r
--------------------------------------------------------------------------------\r
2. CARTESIAN PRODUCT (STACKED DECORATORS)\r
--------------------------------------------------------------------------------\r
  @pytest.mark.parametrize("campus", ["Barrackpore", "Kolkata"])\r
  @pytest.mark.parametrize("course", ["Python", "DataScience", "DevOps"])\r
  def test_campus_course_matrix(campus, course):\r
      # Generates 2 x 3 = 6 combinatorial test runs automatically!\r
      assert verify_roster_availability(campus, course) is True\r
\r
--------------------------------------------------------------------------------\r
3. CUSTOM IDS & INDIVIDUAL PARAMETER MARKERS\r
--------------------------------------------------------------------------------\r
  @pytest.mark.parametrize("input_val, expected", [\r
      pytest.param(100, 90, id="regular_10pct_waiver"),\r
      pytest.param(0, 0, id="zero_fee_edge_case"),\r
      pytest.param(-50, None, marks=pytest.mark.xfail, id="known_negative_bug"),\r
  ])\r
  def test_waiver_rules(input_val, expected):\r
      assert apply_waiver(input_val) == expected\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 4: PARAMETRIZED TESTS WITH PYTEST\r
================================================================================\r
`,se=[{question:"What is the primary benefit of '@pytest.mark.parametrize' over running a 'for' loop inside a test function?",shortAnswer:"'@pytest.mark.parametrize' generates a distinct, independent test case for each parameter tuple in the test runner; if one parameter fails, all other test cases still execute and report their individual pass/fail statuses, whereas a 'for' loop aborts on the first failure.",explanation:"Granular independent test case generation per parameter tuple.",hint:"Generates independent test runs so one failure doesn't stop the others.",level:"basic",codeExample:`@pytest.mark.parametrize('x, expected', [(1, 2), (2, 4), (3, 6)])
def test_double(x, expected): assert x * 2 == expected`},{question:"How do you define multiple arguments in '@pytest.mark.parametrize'?",shortAnswer:`By passing a comma-separated string of argument names as the first parameter (e.g. '"input_val, discount, expected"') and a list of tuples containing the matching values as the second parameter.`,explanation:"Multi-argument parametrization syntax in pytest.",hint:"@pytest.mark.parametrize('arg1, arg2', [(val1, val2), ...])",level:"basic",codeExample:`@pytest.mark.parametrize('score, campus, expected', [
    (95.0, 'Barrackpore', 5000.0),
    (85.0, 'Kolkata', 3000.0)
])`},{question:"What happens when you stack multiple '@pytest.mark.parametrize' decorators on top of a single test function?",shortAnswer:"PyTest calculates and executes the Cartesian Product (all combinatorial permutations) of all stacked parameters (e.g. 3 campuses stacked on 4 courses generates 3 x 4 = 12 distinct test cases).",explanation:"Cartesian product combinatorial test generation via stacked decorators.",hint:"Multiplies parameter sets to test all possible combinations (Cartesian product).",level:"moderate",codeExample:`@pytest.mark.parametrize('x', [1, 2])
@pytest.mark.parametrize('y', ['A', 'B'])
# Generates: (1, 'A'), (1, 'B'), (2, 'A'), (2, 'B')`},{question:"How do you assign custom, human-readable names to parameterized test cases?",shortAnswer:`By passing the 'ids' argument to '@pytest.mark.parametrize', either as a list of strings ('ids=["top_performer", "boundary_fail"]') or as a callable function that formats names dynamically.`,explanation:"Custom test case identification in pytest reports.",hint:"Use ids=['case1', 'case2'] or ids=lambda x: f'val_{x}'.",level:"basic",codeExample:"@pytest.mark.parametrize('x', [10, 20], ids=['low_tier', 'high_tier'])"},{question:"What is 'pytest.param()' and what special capabilities does it provide?",shortAnswer:`'pytest.param(*values, id="custom_name", marks=pytest.mark.xfail)' allows attaching individual metadata, custom IDs, or specific markers (like 'xfail' or 'skip') to a single parameter row without affecting other rows.`,explanation:"Per-row parameter customization and metadata tagging.",hint:"pytest.param(val, id='name', marks=pytest.mark.xfail)",level:"moderate",codeExample:`@pytest.mark.parametrize('val', [
    pytest.param(-5, marks=pytest.mark.xfail, id='known_bug'),
    pytest.param(10, id='valid')
])`},{question:"How do you pass parameterized values directly into a fixture using 'indirect=True'?",shortAnswer:`By specifying 'indirect=True' (or 'indirect=["fixture_name"]') in '@pytest.mark.parametrize', PyTest passes the parameter value to the fixture's 'request.param' attribute rather than passing it directly to the test function.`,explanation:"Indirect fixture parametrization in pytest.",hint:"Use indirect=True to feed parameter values to a fixture's request.param.",level:"complex",codeExample:`@pytest.fixture
def student(request): return Student(request.param)

@pytest.mark.parametrize('student', ['Mamata', 'Mahima'], indirect=True)
def test_name(student): assert student.name in ['Mamata', 'Mahima']`},{question:"How does PyTest's CLI output identify failing parameterized test cases?",shortAnswer:"PyTest appends the parameter values or custom ID in brackets to the test name in the terminal output (e.g. 'test_grades.py::test_boundary[90.0-A+] FAILED').",explanation:"Terminal test node ID formatting for parameterized tests.",hint:"Displays the parameter values or IDs in brackets [param1-param2].",level:"basic",codeExample:"test_scores.py::test_grade[95.0-A+] PASSED"},{question:"Can you run a single specific parameterized variation from the command line?",shortAnswer:`Yes, by passing the exact bracketed parameter ID to pytest on the CLI (e.g. 'pytest test_fees.py -k "test_waiver[barrackpore-10000]"').`,explanation:"Targeted CLI execution of specific parameter permutations.",hint:"Use pytest -k with the bracketed parameter name.",level:"basic",codeExample:"pytest -k 'test_fee[Barrackpore]'"},{question:"What is 'pytest_generate_tests' and when should you use it?",shortAnswer:"'pytest_generate_tests(metafunc)' is a built-in PyTest hook used to generate test parameters dynamically at runtime (e.g. reading test cases from an external JSON file, CSV dataset, or database).",explanation:"Dynamic runtime test generation hook.",hint:"A hook function to dynamically generate test parameters from external files.",level:"complex",codeExample:`def pytest_generate_tests(metafunc):
    if 'db_row' in metafunc.fixturenames:
        metafunc.parametrize('db_row', load_test_cases_from_json())`},{question:"Why is testing boundary edge cases (e.g. 74.9 vs 75.0) particularly convenient with '@pytest.mark.parametrize'?",shortAnswer:"Because developers can define extensive tables of boundary inputs (e.g. just below, exactly at, and just above cutoffs) in a clean, readable table format within 5 lines of code.",explanation:"Boundary value table modeling in test parametrization.",hint:"Allows defining tables of adjacent boundary inputs in a compact, readable list.",level:"basic",codeExample:`@pytest.mark.parametrize('score, pass_status', [
    (39.9, False), (40.0, True), (40.1, True)
])`},{question:"What is the difference between a list of tuples vs a list of pytest.param instances in parametrize?",shortAnswer:"A list of raw tuples provides only the input values; a list of 'pytest.param()' instances allows customizing IDs and attaching markers (like 'skip' or 'xfail') to specific rows.",explanation:"Plain tuples vs decorated parameter objects.",hint:"pytest.param lets you add custom IDs and markers to individual test rows.",level:"basic",codeExample:"# Raw tuple: (1, 2) | pytest.param: pytest.param(1, 2, id='test_one')"},{question:"How does parametrization improve test suite maintainability over time?",shortAnswer:"Adding new test cases requires simply adding a new single-line tuple to the parameter list, avoiding code duplication, copy-paste errors, and large bloated test files.",explanation:"DRY test suite maintenance and extensible test tables.",hint:"You can add new test scenarios by simply adding a tuple row to the list.",level:"basic",codeExample:"# Adding a new test scenario is just 1 new line in the list"},{question:"What happens if a parameterized test with 'marks=pytest.mark.xfail' unexpectedly passes?",shortAnswer:"PyTest reports it as an 'XPASS' (Unexpected Pass); if 'strict=True' is configured, PyTest will treat the unexpected pass as a test suite failure.",explanation:"XPASS reporting for unexpected successes in xfail parameters.",hint:"PyTest reports it as XPASS (Unexpected Pass).",level:"moderate",codeExample:"pytest.param(90, 5000, marks=pytest.mark.xfail(strict=True))"},{question:"Can you parametrize an entire test class in PyTest?",shortAnswer:"Yes, applying '@pytest.mark.parametrize' at the class level automatically parametrizes every test method inside that class with those parameters.",explanation:"Class-level test parametrization in pytest.",hint:"Decorate the class with @pytest.mark.parametrize to apply to all class methods.",level:"moderate",codeExample:`@pytest.mark.parametrize('campus', ['Barrackpore', 'Kolkata'])
class TestCampusOperations: def test_1(self, campus): ... `},{question:"How do you test equivalence partitions efficiently using parametrize?",shortAnswer:"By selecting representative values from each valid and invalid input partition (e.g. negative numbers, zero, small positives, boundary cutoffs, extreme maximums) and listing them in the parameter table.",explanation:"Equivalence class partitioning via data-driven test tables.",hint:"Pick representative samples from each equivalence group in the parameter list.",level:"moderate",codeExample:"@pytest.mark.parametrize('amount', [-100, 0, 500, 1000000])"},{question:"Why should you avoid generating thousands of Cartesian product combinations without filtering?",shortAnswer:"Overly broad stacked parametrizations can cause combinatorial explosion (e.g. 10 x 10 x 10 x 10 = 10,000 tests), slowing down CI pipelines with redundant, low-value tests.",explanation:"Combinatorial explosion prevention in test matrix design.",hint:"Avoid multiplying too many large parameter lists to prevent huge slow test suites.",level:"moderate",codeExample:"# 5 x 5 x 5 = 125 tests (Fast) vs 50 x 50 x 50 = 125,000 tests (Too slow!)"},{question:"What is the best practice for naming parameter arguments in '@pytest.mark.parametrize'?",shortAnswer:`Use clear, descriptive domain names matching the function parameters and expected outputs (e.g. '"score, attendance, expected_grade"') rather than generic names like '"a, b, c"'.`,explanation:"Self-documenting parameter naming conventions.",hint:"Use meaningful names like 'base_fee, discount, expected_net' instead of 'x, y, z'.",level:"basic",codeExample:"@pytest.mark.parametrize('base_fee, discount, expected_net', [...])"},{question:"How does PyTest report failures when testing multiple data types (e.g. int, float, str, None)?",shortAnswer:"PyTest clearly outputs the exact type and value of the parameter passed to the failing run in the failure traceback, making type-handling defects obvious immediately.",explanation:"Type-aware parameter failure tracing.",hint:"Shows the exact type and value for the specific failed permutation.",level:"basic",codeExample:"# Clearly shows: FAILED test_func[None-expected_error]"},{question:"Can you combine '@pytest.mark.parametrize' with exception testing ('pytest.raises')?",shortAnswer:"Yes, by passing the expected exception class or 'nullcontext()' as a parameter, allowing valid and invalid cases to be tested in the same parameterized function.",explanation:"Parametrizing expected successes alongside expected exceptions.",hint:"Pass the expected exception class as a parameter in the tuple.",level:"complex",codeExample:`@pytest.mark.parametrize('score, expected_exc', [
    (95, None),
    (-5, ValueError)
])`},{question:"What is the ultimate golden rule of parameterized testing in PyTest?",shortAnswer:"Use '@pytest.mark.parametrize' whenever the same logical verification applies to multiple input-output data pairs, boundary conditions, or configuration matrices, keeping test code DRY and reporting granular per-case results.",explanation:"The core principle of enterprise data-driven test engineering.",hint:"Parametrize identical logic across multiple data pairs instead of copy-pasting tests.",level:"basic",codeExample:"# Enterprise Data-Driven Testing Standard"}];function ne(){const m=i.useRef([]),[r,p]=i.useState("tableMapping"),[n,b]=i.useState(4),[u,g]=i.useState(3),[o,c]=i.useState(!0),d=n*u+(o?1:0),h=`# Data-Driven PyTest Parametrization
# Combinatorial Test Matrix: ${d} Independent Test Cases

import pytest

@pytest.mark.parametrize("campus", [
${n===4?'    "Barrackpore", "Kolkata", "Ichapur", "Jadavpur"':'    "Barrackpore", "Kolkata"'}
])
@pytest.mark.parametrize("course_tier", [
${u===3?'    "FOUNDATION", "PRO", "MASTER"':'    "FOUNDATION", "PRO"'}
])
def test_campus_course_pricing_matrix(campus, course_tier):
    # Stacking generates ${n*u} Cartesian product test variations!
    net_fee = calculate_course_fee(campus, course_tier)
    assert net_fee > 0.0
    assert net_fee <= 25000.0

# Granular Row Customization with pytest.param()
@pytest.mark.parametrize("score, expected_grade", [
    pytest.param(95.0, "A+", id="mamata_top_merit"),
    pytest.param(90.0, "A+", id="mahima_exact_90_boundary"),
    pytest.param(80.0, "A",  id="abhronila_80_boundary"),
    pytest.param(40.0, "C",  id="debangshu_pass_cutoff"),
${o?'    pytest.param(-5.0, None, marks=pytest.mark.xfail, id="known_negative_bug"),':'    pytest.param(35.0, "F",  id="failing_grade_case"),'}
])
def test_student_grade_tiers(score, expected_grade):
    assert evaluate_grade(score) == expected_grade`;i.useEffect(()=>{const t=new IntersectionObserver(a=>{a.forEach(f=>{f.isIntersecting&&f.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return m.current.forEach(a=>{a&&t.observe(a)}),()=>t.disconnect()},[]);const s=t=>{t&&!m.current.includes(t)&&m.current.push(t)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
        .section-hidden {
          transform: translateY(18px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-visible {
          transform: translateY(0);
        }
        @keyframes pulseGlowTeal {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(20, 184, 166, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.8)); }
        }
        .animate-glow-teal {
          animation: pulseGlowTeal 3s infinite ease-in-out;
        }
      `}),e.jsxs("header",{ref:s,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_003"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 4"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Automated Testing, PyTest & Quality Assurance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Parametrized Tests: ",e.jsx("span",{className:"text-teal-400",children:"@pytest.mark.parametrize"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master data-driven testing in PyTest: replacing repetitive test copy-pasting with clean input-output parameter tables, generating Cartesian product combinatorial matrices via stacked decorators, assigning human-readable test names with custom ",e.jsx("code",{className:"text-teal-300 font-mono",children:"ids"}),", and attaching row-specific markers using ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"pytest.param(marks=pytest.mark.xfail)"}),"."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📊 DRY Data-Driven Tables"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"✖️ Cartesian Product Matrices"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🏷️ Custom IDs & pytest.param"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🛡️ Precise Boundary Verification"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Data-Driven Testing Paradigm"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsxs("p",{children:["When testing functions with multiple inputs, outputs, or boundary conditions, writing separate test functions for each scenario leads to massive code bloat. ",e.jsx("code",{className:"text-teal-300 font-mono",children:"@pytest.mark.parametrize"})," executes a single test function across an entire table of inputs, treating every single row as an independent, fully isolated test case:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Multi-Argument Vector"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"@pytest.mark.parametrize"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Maps parameter tuples to function arguments. Each tuple executes as an isolated test case with individual pass/fail tracking."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Cartesian Product"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"Stacked Decorators"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Stacking decorators multiplies parameter sets ($N \\times M$), automatically generating complete multi-variable testing matrices."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Custom Test IDs"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:'ids=["name_1", ...]'}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Assign descriptive names to parameter variations so terminal failure logs pinpoint the exact business scenario immediately."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Row Metadata"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"pytest.param(marks=...)"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Attach custom markers (like ",e.jsx("code",{className:"text-amber-300 font-mono",children:"xfail"})," or ",e.jsx("code",{className:"text-amber-300 font-mono",children:"skip"}),") to individual parameter rows without affecting others."]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"Parametrization vs Native For-Loops"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Running assertions inside a native ",e.jsx("code",{className:"text-rose-400 font-mono",children:"for"})," loop means that if the 2nd item fails, ",e.jsx("span",{className:"text-rose-400 font-bold",children:"the entire test aborts and skips items 3, 4, 5"}),"! With ",e.jsx("code",{className:"text-teal-300 font-mono",children:"@pytest.mark.parametrize"}),", PyTest treats all 5 cases as independent tests, executing all of them and reporting exactly which ones succeeded or failed."]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Data Tables, Cartesian Products & Test IDs"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>p("tableMapping"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="tableMapping"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Table Vector Mapping"}),e.jsx("button",{onClick:()=>p("cartesianMatrix"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="cartesianMatrix"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Cartesian Product Matrix"}),e.jsx("button",{onClick:()=>p("pytestParamIds"),className:l("px-3 py-1.5 rounded-lg transition-all",r==="pytestParamIds"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Custom IDs & xfail Tags"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining parameter vector expansion, combinatorial decorator stacking, and granular test identification:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:r==="tableMapping"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"@PYTEST.MARK.PARAMETRIZE: VECTOR TUPLE TABLE ➔ INDEPENDENT TEST NODES"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("text",{x:"20",y:"30",fill:"#5eead4",fontSize:"12",fontWeight:"bold",children:"Input-Output Parameter Table:"}),e.jsx("rect",{x:"20",y:"50",width:"340",height:"35",rx:"4",fill:"#064e3b",stroke:"#10b981"}),e.jsx("text",{x:"30",y:"72",fill:"#d1fae5",fontSize:"10",fontFamily:"monospace",children:'(95.0, "Barrackpore") ➔ Rs. 5000 (Mamata)'}),e.jsx("rect",{x:"20",y:"95",width:"340",height:"35",rx:"4",fill:"#064e3b",stroke:"#10b981"}),e.jsx("text",{x:"30",y:"117",fill:"#d1fae5",fontSize:"10",fontFamily:"monospace",children:'(90.0, "Kolkata")     ➔ Rs. 5000 (Mahima)'}),e.jsx("rect",{x:"20",y:"140",width:"340",height:"35",rx:"4",fill:"#064e3b",stroke:"#10b981"}),e.jsx("text",{x:"30",y:"162",fill:"#d1fae5",fontSize:"10",fontFamily:"monospace",children:'(80.0, "Ichapur")     ➔ Rs. 3000 (Abhronila)'}),e.jsx("rect",{x:"20",y:"185",width:"340",height:"40",rx:"4",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"30",y:"210",fill:"#bae6fd",fontSize:"9",children:"⚡ 1 Function Definition ➔ 3 Clean Independent Tests"})]}),e.jsxs("g",{transform:"translate(470, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"245",rx:"8",fill:"#1e1e2e",stroke:"#38bdf8"}),e.jsx("text",{x:"20",y:"30",fill:"#93c5fd",fontSize:"12",fontWeight:"bold",children:"PyTest Test Runner Execution Tree:"}),e.jsx("rect",{x:"20",y:"50",width:"340",height:"45",rx:"4",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"30",y:"70",fill:"#ccfbf1",fontSize:"10",fontFamily:"monospace",children:"test_scholarship[95.0-Barrackpore]"}),e.jsx("text",{x:"30",y:"86",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"✅ PASSED (0.001s)"}),e.jsx("rect",{x:"20",y:"105",width:"340",height:"45",rx:"4",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"30",y:"125",fill:"#ccfbf1",fontSize:"10",fontFamily:"monospace",children:"test_scholarship[90.0-Kolkata]"}),e.jsx("text",{x:"30",y:"141",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"✅ PASSED (0.001s)"}),e.jsx("rect",{x:"20",y:"160",width:"340",height:"45",rx:"4",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"30",y:"180",fill:"#ccfbf1",fontSize:"10",fontFamily:"monospace",children:"test_scholarship[80.0-Ichapur]"}),e.jsx("text",{x:"30",y:"196",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"✅ PASSED (0.001s)"})]})]}):r==="cartesianMatrix"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"CARTESIAN PRODUCT MATRIX: STACKED PARAMETRIZE DECORATORS"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"40",width:"230",height:"60",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"62",fill:"#e0f2fe",fontSize:"10",fontWeight:"bold",children:"Decorator 1: Campus (N = 4)"}),e.jsx("text",{x:"35",y:"80",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"['BP', 'CC', 'IC', 'JU']"}),e.jsx("text",{x:"285",y:"75",fill:"#facc15",fontSize:"22",fontWeight:"bold",children:"✖"}),e.jsx("rect",{x:"325",y:"40",width:"230",height:"60",rx:"6",fill:"#064e3b",stroke:"#34d399"}),e.jsx("text",{x:"335",y:"62",fill:"#d1fae5",fontSize:"10",fontWeight:"bold",children:"Decorator 2: Course Tier (M = 3)"}),e.jsx("text",{x:"335",y:"80",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"['FOUNDATION', 'PRO', 'MASTER']"}),e.jsx("text",{x:"585",y:"75",fill:"#facc15",fontSize:"22",fontWeight:"bold",children:"="}),e.jsx("rect",{x:"625",y:"40",width:"165",height:"60",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"635",y:"62",fill:"#e0e7ff",fontSize:"11",fontWeight:"bold",children:"12 Total Tests"}),e.jsx("text",{x:"635",y:"80",fill:"#c7d2fe",fontSize:"9",children:"4 × 3 Combinations"}),e.jsx("rect",{x:"25",y:"115",width:"765",height:"110",rx:"6",fill:"#0f172a",stroke:"#334155"}),e.jsx("text",{x:"40",y:"137",fill:"#94a3b8",fontSize:"10",fontWeight:"bold",children:"Generated Combinatorial Permutations Grid:"}),e.jsx("text",{x:"40",y:"160",fill:"#cbd5e1",fontSize:"9",fontFamily:"monospace",children:"BP x FOUNDATION | BP x PRO | BP x MASTER | CC x FOUNDATION | CC x PRO | CC x MASTER"}),e.jsx("text",{x:"40",y:"180",fill:"#cbd5e1",fontSize:"9",fontFamily:"monospace",children:"IC x FOUNDATION | IC x PRO | IC x MASTER | JU x FOUNDATION | JU x PRO | JU x MASTER"}),e.jsx("text",{x:"40",y:"208",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"🚀 Fully tests all regional campus discount and course tier permutations automatically!"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"CUSTOM TEST IDS & PYTEST.PARAM(MARKS=PYTEST.MARK.XFAIL)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"45",width:"240",height:"120",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"35",y:"70",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:'pytest.param(id="mamata_bp")'}),e.jsx("text",{x:"35",y:"90",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:'token: "BP-2026-MAMATA01"'}),e.jsx("text",{x:"35",y:"108",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"expected: valid"}),e.jsx("text",{x:"35",y:"145",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"✅ Custom Named Pass"}),e.jsx("rect",{x:"290",y:"45",width:"240",height:"120",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"300",y:"70",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:'pytest.param(id="mahima_cc")'}),e.jsx("text",{x:"300",y:"90",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:'token: "CC-2026-MAHIMA02"'}),e.jsx("text",{x:"300",y:"108",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"expected: valid"}),e.jsx("text",{x:"300",y:"145",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"✅ Custom Named Pass"}),e.jsx("rect",{x:"555",y:"45",width:"240",height:"120",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"565",y:"70",fill:"#fda4af",fontSize:"11",fontWeight:"bold",children:"marks=pytest.mark.xfail"}),e.jsx("text",{x:"565",y:"90",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:'id="legacy_missing_year"'}),e.jsx("text",{x:"565",y:"108",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:'token: "BP-MAMATA01"'}),e.jsx("text",{x:"565",y:"145",fill:"#facc15",fontSize:"9",fontWeight:"bold",children:"⚠️ XFAIL (Expected Failure)"}),e.jsx("rect",{x:"25",y:"180",width:"770",height:"45",rx:"4",fill:"#0f172a",stroke:"#a855f7"}),e.jsx("text",{x:"40",y:"207",fill:"#e9d5ff",fontSize:"10",children:"🎯 pytest.param() attaches metadata to individual rows, documenting expected bugs without failing the CI build."})]})]})})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Combinatorial Test Matrix Simulator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Configure Cartesian product parameter dimensions and observe how PyTest dynamically generates multi-variable test suites:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Campus Dimension (N):"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{count:2,label:"2 Campuses",desc:"BP, Kolkata"},{count:4,label:"4 Campuses",desc:"BP, CC, IC, JU"}].map(t=>e.jsxs("button",{onClick:()=>b(t.count),className:l("p-3 rounded-xl border text-left transition-all",n===t.count?"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"),children:[e.jsx("div",{className:"text-xs sm:text-sm font-bold text-slate-200",children:t.label}),e.jsx("div",{className:"text-[10px] text-teal-400 font-mono",children:t.desc})]},t.count))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Course Tier Dimension (M):"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{count:2,label:"2 Tiers",desc:"Foundation, Pro"},{count:3,label:"3 Tiers",desc:"Foundation, Pro, Master"}].map(t=>e.jsxs("button",{onClick:()=>g(t.count),className:l("p-3 rounded-xl border text-left transition-all",u===t.count?"bg-cyan-950/60 border-cyan-500 shadow-md shadow-cyan-950/50":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"),children:[e.jsx("div",{className:"text-xs sm:text-sm font-bold text-slate-200",children:t.label}),e.jsx("div",{className:"text-[10px] text-cyan-400 font-mono",children:t.desc})]},t.count))})]})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-bold text-white",children:"Include pytest.param(marks=pytest.mark.xfail) Row"}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Simulates testing a known bug with graceful XFAIL handling"})]}),e.jsx("button",{onClick:()=>c(!o),className:l("px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all",o?"bg-purple-950 border border-purple-500 text-purple-300":"bg-slate-800 border border-slate-700 text-slate-400"),children:o?"XFAIL ROW: INCLUDED":"XFAIL ROW: DISABLED"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Generated Test Count"}),e.jsxs("div",{className:"text-2xl font-bold font-mono text-teal-300",children:[d," Independent Tests"]}),e.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:[n," × ",u," Cartesian Matrix"]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"Execution Time (Est.)"}),e.jsxs("div",{className:"text-2xl font-bold font-mono text-cyan-300",children:["~",(d*.001).toFixed(3),"s"]}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"Sub-second execution"})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"Code Duplication Saved"}),e.jsxs("div",{className:"text-2xl font-bold font-mono text-purple-300",children:[d*6," Lines of Code"]}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"100% DRY compliance"})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Generated Parametrized Implementation:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:h})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Parametrized Suites"})]}),e.jsxs("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:["Inspect, run, and master all four production-grade parameterized test labs covering boundary value testing, Cartesian product matrices, custom test IDs with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"pytest.param"}),", and the multi-campus institutional fee engine:"]}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Multi-Argument Parametrization & Academic Grade Boundaries"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Verifying 8 strict grade boundaries (39.9, 40.0, 89.9, 90.0, 98.5) across Mamata, Mahima, and Debangshu in a single clean test."})]}),e.jsx(x,{fileModule:J,title:"basic_parametrize_boundaries.py",highlightLines:[12,26,38]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Stacked Parametrize Decorators (Cartesian Product Matrix)"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Generating 12 combinatorial test runs across 4 campuses (Barrackpore, Kolkata, Ichapur, Jadavpur) and 3 course tiers (Foundation, Pro, Master)."})]}),e.jsx(x,{fileModule:$,title:"matrix_combinatorial_parametrize.py",highlightLines:[13,31,38]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Custom Test IDs & pytest.param(marks=pytest.mark.xfail)"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Assigning clear descriptive names to test variations and safely tagging a known defect row with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"xfail"}),"."]})]}),e.jsx(x,{fileModule:Z,title:"custom_parametrize_ids_and_xfail.py",highlightLines:[23,35,48]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Multi-Campus Enterprise Fee & Scholarship Matrix Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Comprehensive multi-variable test matrix verifying merit scholarships, early bird discounts, and 35% cap limits across Mamata, Mahima, Abhronila, and Susmita."})]}),e.jsx(x,{fileModule:ee,title:"institutional_fee_matrix_casestudy.py",highlightLines:[20,35,52,60]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Parametrization Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Combinatorial Explosion"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Stacking too many large parameter lists (e.g. 10 x 10 x 10 = 1,000 tests) causes massive test suite slowdown with diminishing testing value."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: 4 stacked decorators producing 5,000 tests",`
`,"# BEST PRACTICE: Focus on representative boundary pairs"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Unreadable Default IDs on Complex Objects"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Passing large objects without custom ",e.jsx("code",{className:"text-rose-400 font-mono",children:"ids"})," creates unreadable terminal test names like ",e.jsx("code",{className:"text-rose-400 font-mono",children:"test_calc[<Object at 0x7f...>]"}),"."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BAD: @pytest.mark.parametrize('obj', [User(1), User(2)])",`
`,"# GOOD: ids=['admin_user', 'student_user']"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Argument Name Typos in Parametrize String"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Mismatches between the comma-separated string (e.g. ",e.jsx("code",{className:"text-rose-400 font-mono",children:'"a, b"'}),") and function parameters (",e.jsx("code",{className:"text-rose-400 font-mono",children:"def test(a, c)"}),") raise PyTest fixture lookup errors."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# BUG: @pytest.mark.parametrize("score, grade") → def test(score, expected)',`
`,"# FIX: Keep argument names perfectly identical"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Testing Unrelated Behaviors in One Matrix"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Trying to test payment calculations, email dispatching, and user registration in one giant parametrized function creates brittle tests."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# BEST PRACTICE: Parametrize only one specific domain concern per test"})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional Parametrization Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use Meaningful Parameter Names:"})," Use clear names like ",e.jsx("code",{className:"text-teal-300 font-mono",children:"score, campus, expected_fee"})," rather than generic ",e.jsx("code",{className:"text-rose-400 font-mono",children:"x, y, z"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Assign Custom IDs for Readable Logs:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"ids=[...]"})," or ",e.jsx("code",{className:"text-teal-300 font-mono",children:'pytest.param(..., id="...")'})," to pinpoint scenarios in CI."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Cover Boundary Cutoffs:"})," Always include values just below, exactly at, and just above decision thresholds."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Tag Known Bugs with xfail:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"pytest.param(marks=pytest.mark.xfail)"})," to document known issues without failing CI."]})]})]})]}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(y,{title:"PyTest Parametrization FAQs",questions:se})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(_,{content:te,title:"Topic 4: Parametrized Tests with PyTest Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic4_note.txt"})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(T,{note:"Parametrization is the secret weapon for writing elegant, high-coverage test suites without drowning in duplicate code. In our institutional admission and tuition fee engines across Barrackpore, Kolkata, Ichapur, and Jadavpur, evaluating scholarship combinations for Mamata, Mahima, Abhronila, Susmita, and Debangshu requires testing dozens of edge cases. With @pytest.mark.parametrize, we define clean data tables that test every cutoff and campus multiplier in sub-milliseconds, giving us total confidence in our financial and grading logic."})})]})]})}const ue=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"}));export{oe as T,le as a,de as b,ce as c,ue as d};
