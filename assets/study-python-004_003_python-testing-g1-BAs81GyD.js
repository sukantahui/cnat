import{b as x,j as e,a9 as o}from"./vendor-react-core-ChRuzK86.js";import{a as h}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{F as y,P as v,T as w}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const j=`"""\r
# Module: 004_003_python-testing\r
# Topic 5: Testing exceptions with pytest.raises\r
# File: basic_pytest_raises_context.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating basic pytest.raises context manager exception validation.\r
"""\r
\r
def register_candidate(name: str, campus: str, age: int, initial_deposit: float):\r
    if not name or not name.strip():\r
        raise ValueError("Candidate name cannot be empty.")\r
    if campus.lower() not in ("barrackpore", "kolkata", "ichapur", "jadavpur"):\r
        raise ValueError(f"Invalid regional campus: '{campus}'")\r
    if age < 16:\r
        raise ValueError(f"Candidate age {age} is below the minimum requirement of 16 years.")\r
    if initial_deposit < 2000.0:\r
        raise ValueError(f"Initial deposit Rs. {initial_deposit} is below minimum requirement of Rs. 2,000.")\r
    return {"name": name, "campus": campus, "status": "REGISTERED"}\r
\r
# ------------------------------------------------------------------------------\r
# SIMULATED PYTEST.RAISES EXCEPTION TESTING\r
# ------------------------------------------------------------------------------\r
def test_empty_name_raises_value_error():\r
    print("   [...] Testing empty name validation contract...")\r
    try:\r
        register_candidate("", "Barrackpore", 18, 5000.0)\r
        assert False, "Expected ValueError on empty name"\r
    except ValueError as e:\r
        assert "name cannot be empty" in str(e).lower()\r
        print("   [PASS] test_empty_name_raises_value_error")\r
\r
def test_invalid_campus_raises_value_error():\r
    print("   [...] Testing invalid campus validation contract...")\r
    try:\r
        register_candidate("Mamata", "UnknownCity", 18, 5000.0)\r
        assert False, "Expected ValueError on invalid campus"\r
    except ValueError as e:\r
        assert "invalid regional campus" in str(e).lower()\r
        print("   [PASS] test_invalid_campus_raises_value_error")\r
\r
def test_underage_candidate_raises_value_error():\r
    print("   [...] Testing minimum age limit (Age 14 < 16)...")\r
    try:\r
        register_candidate("Debangshu", "Kolkata", 14, 5000.0)\r
        assert False, "Expected ValueError on underage candidate"\r
    except ValueError as e:\r
        assert "below the minimum requirement" in str(e).lower()\r
        print("   [PASS] test_underage_candidate_raises_value_error")\r
\r
def test_insufficient_deposit_raises_value_error():\r
    print("   [...] Testing insufficient deposit (Rs. 1000 < Rs. 2000)...")\r
    try:\r
        register_candidate("Mahima", "Ichapur", 20, 1000.0)\r
        assert False, "Expected ValueError on low deposit"\r
    except ValueError as e:\r
        assert "below minimum requirement" in str(e).lower()\r
        print("   [PASS] test_insufficient_deposit_raises_value_error")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PYTEST.RAISES] Basic Exception Context & Negative Testing")\r
    print("=" * 75)\r
\r
    test_empty_name_raises_value_error()\r
    test_invalid_campus_raises_value_error()\r
    test_underage_candidate_raises_value_error()\r
    test_insufficient_deposit_raises_value_error()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Negative testing with pytest.raises proves that systems reject")\r
    print("           malformed inputs defensively before invalid state corrupts data.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,T=`"""\r
# Module: 004_003_python-testing\r
# Topic 5: Testing exceptions with pytest.raises\r
# File: exception_message_regex_matching.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating regular expression error message matching and\r
#              ExceptionInfo attribute inspection.\r
"""\r
\r
import re\r
\r
def issue_course_certificate(student_id: str, marks_pct: float, attendance_pct: float) -> str:\r
    """Issues certificate or raises specific formatted exception."""\r
    if marks_pct < 50.0:\r
        raise ValueError(f"CERT_FAIL_401: Score {marks_pct:.1f}% is below passing mark 50.0%")\r
    if attendance_pct < 75.0:\r
        raise ValueError(f"CERT_FAIL_402: Attendance {attendance_pct:.1f}% is below required 75.0%")\r
    return f"CERT_SUCCESS_{student_id}"\r
\r
# ------------------------------------------------------------------------------\r
# SIMULATED REGEX MATCHING & ATTRIBUTE INSPECTION\r
# ------------------------------------------------------------------------------\r
def test_certificate_low_score_regex_matching():\r
    print("   [...] Testing regex message matching on low score (CERT_FAIL_401)...")\r
    expected_pattern = r"^CERT_FAIL_401: Score 42\\.5% is below passing.*"\r
    \r
    try:\r
        issue_course_certificate("STU_BP_01", marks_pct=42.5, attendance_pct=90.0)\r
        assert False, "Expected ValueError"\r
    except ValueError as e:\r
        msg = str(e)\r
        assert re.search(expected_pattern, msg), f"Message '{msg}' did not match regex '{expected_pattern}'"\r
        print(f"   [PASS] test_certificate_low_score_regex_matching -> Matched '{msg}'")\r
\r
def test_certificate_low_attendance_regex_matching():\r
    print("   [...] Testing regex message matching on low attendance (CERT_FAIL_402)...")\r
    expected_pattern = r"^CERT_FAIL_402: Attendance 68\\.0% is below required 75\\.0%"\r
    \r
    try:\r
        issue_course_certificate("STU_CC_02", marks_pct=95.0, attendance_pct=68.0)\r
        assert False, "Expected ValueError"\r
    except ValueError as e:\r
        msg = str(e)\r
        assert re.search(expected_pattern, msg)\r
        print(f"   [PASS] test_certificate_low_attendance_regex_matching -> Matched '{msg}'")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PYTEST MATCH] Error Message Regex Verification (match=r'...')")\r
    print("=" * 75)\r
\r
    test_certificate_low_score_regex_matching()\r
    test_certificate_low_attendance_regex_matching()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Using pytest.raises(Exception, match=r'...') asserts both the")\r
    print("           exact error type and ensures the error message contains the expected cause.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,N=`"""\r
# Module: 004_003_python-testing\r
# Topic 5: Testing exceptions with pytest.raises\r
# File: custom_exception_hierarchy_testing.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating testing custom enterprise domain exception hierarchies\r
#              and inspecting structured exception payload attributes.\r
"""\r
\r
# Enterprise Custom Domain Exception Hierarchy\r
class InstitutionalError(Exception):\r
    """Base domain exception."""\r
    pass\r
\r
class AdmissionQuotaExceededError(InstitutionalError):\r
    """Raised when campus batch reaches maximum seating capacity."""\r
    def __init__(self, campus: str, batch: str, capacity: int):\r
        self.campus = campus\r
        self.batch = batch\r
        self.capacity = capacity\r
        super().__init__(f"Quota full for {campus} [{batch}]: Maximum {capacity} students reached.")\r
\r
class PaymentDeclinedError(InstitutionalError):\r
    """Raised when tuition transaction is declined by bank."""\r
    def __init__(self, student_id: str, amount: float, decline_code: str):\r
        self.student_id = student_id\r
        self.amount = amount\r
        self.decline_code = decline_code\r
        super().__init__(f"Payment of Rs. {amount} declined for {student_id} (Code: {decline_code}).")\r
\r
# ------------------------------------------------------------------------------\r
# SIMULATED DOMAIN SERVICES\r
# ------------------------------------------------------------------------------\r
def enroll_in_batch(campus: str, batch: str, current_enrolled: int, max_cap: int = 30):\r
    if current_enrolled >= max_cap:\r
        raise AdmissionQuotaExceededError(campus, batch, max_cap)\r
    return {"status": "SUCCESS", "campus": campus, "batch": batch}\r
\r
def process_fee_charge(sid: str, amount: float, card_valid: bool):\r
    if not card_valid:\r
        raise PaymentDeclinedError(sid, amount, "BANK_ERR_INSUFFICIENT_FUNDS")\r
    return {"status": "PAID", "sid": sid, "amount": amount}\r
\r
# ------------------------------------------------------------------------------\r
# TESTS WITH EXCEPTION ATTRIBUTE INSPECTION\r
# ------------------------------------------------------------------------------\r
def test_quota_exceeded_exception_payload():\r
    print("   [...] Testing AdmissionQuotaExceededError structured payload attributes...")\r
    try:\r
        enroll_in_batch("Barrackpore", "Python_Batch_A", current_enrolled=30, max_cap=30)\r
        assert False, "Expected AdmissionQuotaExceededError"\r
    except AdmissionQuotaExceededError as err:\r
        # In PyTest: exc_info.value exposes all custom attributes\r
        assert isinstance(err, InstitutionalError), "Should inherit from base InstitutionalError"\r
        assert err.campus == "Barrackpore"\r
        assert err.batch == "Python_Batch_A"\r
        assert err.capacity == 30\r
        assert "Maximum 30 students reached" in str(err)\r
        print(f"   [PASS] test_quota_exceeded_exception_payload -> Payload verified: {err.campus}, Cap: {err.capacity}")\r
\r
def test_payment_declined_exception_payload():\r
    print("   [...] Testing PaymentDeclinedError structured payload attributes...")\r
    try:\r
        process_fee_charge("STU_MAMATA_01", 15000.0, card_valid=False)\r
        assert False, "Expected PaymentDeclinedError"\r
    except PaymentDeclinedError as err:\r
        assert err.student_id == "STU_MAMATA_01"\r
        assert err.amount == 15000.0\r
        assert err.decline_code == "BANK_ERR_INSUFFICIENT_FUNDS"\r
        print(f"   [PASS] test_payment_declined_exception_payload -> Code: {err.decline_code}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CUSTOM EXCEPTIONS] Structured Payload Inspection & Inheritance Testing")\r
    print("=" * 75)\r
\r
    test_quota_exceeded_exception_payload()\r
    test_payment_declined_exception_payload()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Testing custom exceptions ensures that error payloads carry rich")\r
    print("           structured context for logging, telemetry, and API responses.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,S=`"""\r
# Module: 004_003_python-testing\r
# Topic 5: Testing exceptions with pytest.raises\r
# File: institutional_admission_validation_suite.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: End-to-end multi-campus candidate validation suite testing\r
#              duplicate student IDs, age boundaries, negative scores, and voucher validation.\r
"""\r
\r
class AdmissionRegistry:\r
    def __init__(self):\r
        self.students = {}\r
        self.vouchers = {"SUMMER2026": 0.20, "MERIT50": 0.50}\r
\r
    def admit_candidate(self, sid: str, name: str, campus: str, age: int, voucher: str = None) -> dict:\r
        if not sid or not sid.strip():\r
            raise ValueError("Student ID cannot be empty.")\r
        if sid in self.students:\r
            raise KeyError(f"Student ID '{sid}' already registered in registry.")\r
        if age < 16 or age > 65:\r
            raise ValueError(f"Age {age} is outside eligible admission bracket (16-65).")\r
        \r
        discount = 0.0\r
        if voucher:\r
            if voucher not in self.vouchers:\r
                raise ValueError(f"Invalid or expired admission voucher code: '{voucher}'")\r
            discount = self.vouchers[voucher]\r
\r
        record = {\r
            "sid": sid,\r
            "name": name,\r
            "campus": campus,\r
            "age": age,\r
            "discount": discount,\r
            "status": "ACTIVE"\r
        }\r
        self.students[sid] = record\r
        return record\r
\r
# ------------------------------------------------------------------------------\r
# TEST SUITE\r
# ------------------------------------------------------------------------------\r
def test_successful_admission():\r
    reg = AdmissionRegistry()\r
    res = reg.admit_candidate("STU_BP_01", "Mamata", "Barrackpore", 19, "SUMMER2026")\r
    assert res["name"] == "Mamata"\r
    assert res["discount"] == 0.20\r
    print("   [PASS] test_successful_admission (Mamata admitted with 20% voucher)")\r
\r
def test_duplicate_sid_raises_key_error():\r
    reg = AdmissionRegistry()\r
    reg.admit_candidate("STU_CC_02", "Mahima", "Kolkata", 21)\r
    \r
    try:\r
        reg.admit_candidate("STU_CC_02", "Mahima Duplicate", "Kolkata", 21)\r
        assert False, "Expected KeyError on duplicate ID"\r
    except KeyError as e:\r
        assert "already registered" in str(e)\r
        print("   [PASS] test_duplicate_sid_raises_key_error")\r
\r
def test_invalid_voucher_raises_value_error():\r
    reg = AdmissionRegistry()\r
    try:\r
        reg.admit_candidate("STU_IC_03", "Abhronila", "Ichapur", 20, voucher="FAKE_CODE")\r
        assert False, "Expected ValueError on bad voucher"\r
    except ValueError as e:\r
        assert "Invalid or expired admission voucher" in str(e)\r
        print("   [PASS] test_invalid_voucher_raises_value_error")\r
\r
def test_invalid_age_boundary():\r
    reg = AdmissionRegistry()\r
    try:\r
        reg.admit_candidate("STU_JU_04", "Susmita", "Jadavpur", age=12)\r
        assert False, "Expected ValueError on age 12"\r
    except ValueError as e:\r
        assert "outside eligible admission bracket" in str(e)\r
        print("   [PASS] test_invalid_age_boundary")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Institutional Multi-Campus Admission Guard Test Suite")\r
    print("=" * 80)\r
\r
    test_successful_admission()\r
    test_duplicate_sid_raises_key_error()\r
    test_invalid_voucher_raises_value_error()\r
    test_invalid_age_boundary()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Exception testing ensures all domain integrity constraints are")\r
    print("           strictly enforced across all campus admission endpoints.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,k=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_003: PYTHON TESTING\r
                     TOPIC 5: TESTING EXCEPTIONS WITH PYTEST.RAISES\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. BASIC PYTEST.RAISES CONTEXT MANAGER\r
--------------------------------------------------------------------------------\r
  import pytest\r
\r
  def test_negative_fee_raises_value_error():\r
      # Passes only if ValueError is raised inside the block\r
      with pytest.raises(ValueError):\r
          calculate_fee(base_fee=-1000.0)\r
\r
--------------------------------------------------------------------------------\r
2. ERROR MESSAGE REGEX MATCHING\r
--------------------------------------------------------------------------------\r
  def test_exact_error_message():\r
      # Asserts exception type AND matches message against regular expression\r
      with pytest.raises(ValueError, match=r"Fee must be positive.*"):\r
          calculate_fee(base_fee=-500.0)\r
\r
--------------------------------------------------------------------------------\r
3. INSPECTING EXCEPTION ATTRIBUTES\r
--------------------------------------------------------------------------------\r
  def test_custom_exception_payload():\r
      with pytest.raises(QuotaExceededError) as exc_info:\r
          enroll_student("Barrackpore", "Python_Batch_1")\r
\r
      # Inspect exception object attributes\r
      err = exc_info.value\r
      assert err.campus == "Barrackpore"\r
      assert err.max_capacity == 40\r
      assert "Batch is full" in str(err)\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 5: TESTING EXCEPTIONS WITH PYTEST\r
================================================================================\r
`,C=[{question:"Why is exception testing ('Negative Testing') critical for building enterprise-grade Python software?",shortAnswer:"Negative testing proves that an application rejects invalid data, handles edge case violations defensively, raises specific error types rather than crashing unexpectedly, and provides actionable error diagnostics.",explanation:"Defensive programming and boundary error handling verification.",hint:"Verifies that code fails safely and predictably on invalid inputs.",level:"basic",codeExample:"with pytest.raises(ValueError): calculate_fee(-500)"},{question:"What is the primary syntax for testing an expected exception using 'pytest.raises'?",shortAnswer:"Using the context manager: 'with pytest.raises(ExpectedException):' around the line of code expected to raise the error.",explanation:"Standard context manager syntax for exception assertion in pytest.",hint:"with pytest.raises(ValueError): target_call()",level:"basic",codeExample:`with pytest.raises(KeyError):
    student_db.get_record('NONEXISTENT')`},{question:"How does the 'match' parameter in 'pytest.raises' verify exception error messages?",shortAnswer:`The 'match' argument accepts a regular expression string (e.g. 'match=r"must be positive.*"') and asserts that the string representation of the raised exception matches that regex pattern.`,explanation:"Regex-based error message assertion in pytest.",hint:"with pytest.raises(ValueError, match=r'regex pattern'):",level:"basic",codeExample:`with pytest.raises(ValueError, match=r'Invalid score: -5'):
    validate_score(-5)`},{question:"How can you capture and inspect custom attributes on a raised exception object in PyTest?",shortAnswer:"By capturing the exception info object with 'with pytest.raises(CustomError) as exc_info:' and then accessing the exception instance via 'exc_info.value' (e.g. 'assert exc_info.value.error_code == 4001').",explanation:"Exception instance inspection via ExceptionInfo wrapper.",hint:"Use 'as exc_info' and inspect 'exc_info.value.attribute'.",level:"moderate",codeExample:`with pytest.raises(QuotaError) as exc_info:
    enroll('BP')
assert exc_info.value.max_capacity == 50`},{question:"What happens if the code inside a 'with pytest.raises(ValueError):' block DOES NOT raise any exception?",shortAnswer:"The test immediately FAILS with a 'Failed: DID NOT RAISE <class 'ValueError'>' error message.",explanation:"Failure semantics when an expected exception is missing.",hint:"PyTest fails the test because the expected exception was not raised.",level:"basic",codeExample:"# Fails if no exception is raised inside the block"},{question:"What happens if code inside 'with pytest.raises(ValueError):' raises a 'TypeError' instead?",shortAnswer:"The test FAILS because a TypeError does not match the expected ValueError; PyTest lets the unexpected TypeError propagate as an unhandled error.",explanation:"Strict exception type matching and unhandled exception propagation.",hint:"The test fails because the raised type does not match the expected type.",level:"basic",codeExample:"# Fails because TypeError is not a subclass of ValueError"},{question:"Can 'pytest.raises' match multiple possible exception types?",shortAnswer:"Yes, by passing a tuple of exception classes: 'with pytest.raises((ValueError, TypeError)):', which succeeds if either exception type is raised.",explanation:"Multiple exception type matching via tuple argument.",hint:"Pass a tuple of exception classes: pytest.raises((ErrorA, ErrorB))",level:"moderate",codeExample:`with pytest.raises((ValueError, KeyError)):
    process_record(bad_data)`},{question:"How do you test both valid success cases and expected exception cases in a single '@pytest.mark.parametrize' test?",shortAnswer:"By passing the expected exception class (or 'contextlib.nullcontext()' for successful runs) as a parameter in the tuple, and using 'with expectation:' inside the test.",explanation:"Unified success and failure parametrization via contextlib.nullcontext.",hint:"Use contextlib.nullcontext() for successes and pytest.raises(Error) for failures.",level:"complex",codeExample:`from contextlib import nullcontext
@pytest.mark.parametrize('val, expectation', [
    (100, nullcontext()),
    (-1, pytest.raises(ValueError))
])
def test_fn(val, expectation):
    with expectation: validate(val)`},{question:"What is the danger of writing an overly broad 'with pytest.raises(Exception):' assertion?",shortAnswer:"Testing against the generic base 'Exception' can mask unintended bugs (such as NameErrors, SyntaxErrors, or TypeErrors occurring in fixture setup or earlier lines) that pass the test by accident.",explanation:"Specificity in exception contract testing vs masked defects.",hint:"Broad Exception masks accidental NameError or TypeError bugs; always specify the exact error type.",level:"moderate",codeExample:`# BAD: with pytest.raises(Exception):
# GOOD: with pytest.raises(AdmissionQuotaError):`},{question:"Why should you keep the code inside a 'with pytest.raises():' block as minimal as possible (ideally 1 line)?",shortAnswer:"Placing multiple lines of setup or calculation inside the context block creates ambiguity; an earlier line might raise the expected exception for the wrong reason rather than the actual function under test.",explanation:"Minimizing exception trapping scope to target operations.",hint:"Keep only the single target function call inside the with block.",level:"moderate",codeExample:`# GOOD:
student = setup_student() # Outside with block
with pytest.raises(ValueError):
    student.pay(-100) # Only 1 line inside!`},{question:"How does 'pytest.warns()' differ from 'pytest.raises()'?",shortAnswer:"'pytest.raises()' expects an exception that halts execution; 'pytest.warns(DeprecationWarning)' expects a non-fatal Python warning (via the 'warnings' module) that allows code execution to continue.",explanation:"Warning assertion vs exception trapping.",hint:"pytest.warns tests non-fatal warnings (e.g. deprecations) without stopping execution.",level:"moderate",codeExample:`with pytest.warns(DeprecationWarning, match=r'deprecated'):
    legacy_method()`},{question:"How can you test custom exception hierarchies where subclasses inherit from a domain base exception?",shortAnswer:"Testing against the base class (e.g. 'with pytest.raises(InstitutionalError):') will catch any custom subclass ('PaymentError', 'QuotaError'), or testing the specific subclass to verify exact error specialization.",explanation:"Object-oriented exception inheritance verification.",hint:"Subclasses are caught by their parent exception classes in pytest.raises.",level:"moderate",codeExample:`# class PaymentError(InstitutionalError): pass
with pytest.raises(InstitutionalError):
    raise PaymentError('Failed')`},{question:"What does 'exc_info.type' vs 'exc_info.typename' provide?",shortAnswer:`'exc_info.type' returns the actual exception class object (e.g. '<class ValueError>'), while 'exc_info.typename' returns the class name as a plain string (e.g. '"ValueError"').`,explanation:"Exception metadata properties on ExceptionInfo.",hint:"type returns the class; typename returns the class name string.",level:"basic",codeExample:"assert exc_info.typename == 'ValueError'"},{question:"Why is using 'try...except' with 'assert False' inside tests considered an anti-pattern compared to 'pytest.raises'?",shortAnswer:"Writing manual 'try...except' requires 6+ lines of boilerplate code, risks forgetting the 'assert False' in the try block (causing silent false passes), and lacks automatic regex matching and rich traceback reporting.",explanation:"Anti-pattern of manual try-except in test code.",hint:"Manual try-except is verbose, error-prone, and lacks pytest's match features.",level:"basic",codeExample:"# Anti-pattern: try: f() except: pass (Do NOT use! Use pytest.raises)"},{question:"How do you test that an exception contains specific structured JSON or dictionary details in an API test?",shortAnswer:`By catching the exception with 'as exc_info' and asserting on the structured payload properties (e.g. 'assert exc_info.value.details["field"] == "email"').`,explanation:"Testing structured API validation exception payloads.",hint:"Access exc_info.value.details and assert on the dictionary keys.",level:"moderate",codeExample:`with pytest.raises(ValidationError) as exc_info:
    parse_user({})
assert exc_info.value.field == 'email'`},{question:"What is 'exc_info.traceback' used for in advanced test scenarios?",shortAnswer:"It provides access to the captured traceback object, allowing advanced assertions on call stack depth or verifying that an exception originated in a specific source module.",explanation:"Traceback inspection in ExceptionInfo.",hint:"Allows inspecting the call stack and origin of the raised error.",level:"complex",codeExample:"assert 'admission.py' in str(exc_info.traceback)"},{question:"How do you test that an exception is raised from another exception ('raise ... from err')?",shortAnswer:"By asserting on 'exc_info.value.__cause__', which points to the underlying original cause exception chained by Python's exception handling syntax.",explanation:"Chained exception assertion in Python 3.",hint:"Check exc_info.value.__cause__ to verify the underlying cause exception.",level:"complex",codeExample:"assert isinstance(exc_info.value.__cause__, DatabaseError)"},{question:"What is the behavior of 'pytest.raises' when testing asynchronous coroutines?",shortAnswer:"Inside an 'async def test_*' function, place the 'await' call inside the context block: 'with pytest.raises(ValueError): await async_function()'.",explanation:"Async exception assertion syntax in pytest-asyncio.",hint:"Place 'await async_call()' inside the 'with pytest.raises' block.",level:"moderate",codeExample:`with pytest.raises(ValueError):
    await fetch_invalid_student()`},{question:"Why should regex special characters in the 'match' parameter be escaped when matching exact strings?",shortAnswer:`Characters like '(', ')', '[', ']', '.', and '*' have special meanings in regular expressions; if your error message contains parentheses (e.g. 'Invalid (code 400)'), you must escape them ('match=r"Invalid (code 400)"') or use re.escape.`,explanation:"Regex character escaping in pytest error message matching.",hint:"Escape parentheses and brackets with backslashes in regex match strings.",level:"moderate",codeExample:"with pytest.raises(ValueError, match=re.escape('Error (Code 400)')):"},{question:"What is the ultimate golden rule of exception testing in Python?",shortAnswer:`Always test the exact exception type, assert that the error message contains the expected cause via 'match=r"..."', and keep the context block focused to a single target line to eliminate false passes.`,explanation:"The complete enterprise exception testing standard.",hint:"Exact error type + regex message match + minimal single-line scope.",level:"basic",codeExample:"# Enterprise Exception Testing Standard"}];function A(){const p=x.useRef([]),[n,u]=x.useState("raisesFlow"),[t,b]=x.useState("ValueError"),[d,g]=x.useState(!0);let l="Verifies input validation failures",f="r'Candidate age .* is below minimum'",a="Catching underage candidates (<16 years old)";t==="ValueError"?(l="Validates numerical boundary and data type integrity",f="r'Candidate age .* is below minimum'",a="Catching negative tuition fees or invalid ages"):t==="KeyError"?(l="Guards dictionary lookups and duplicate identity keys",f="r'Student ID .* already registered'",a="Preventing duplicate student admission tokens"):t==="QuotaExceededError"&&(l="Custom domain exception with structured capacity metadata",f="r'Quota full for Barrackpore .*'",a="Enforcing maximum 30-student cohort caps per batch");const c=`# Exception Contract Testing with PyTest
# Target: ${t} | Match Mode: ${d?"Regex Enabled":"Type Only"}

import pytest

def test_${t.toLowerCase()}_contract():
${d?`    # Asserts exact exception type AND verifies error message via regex!
    with pytest.raises(${t}, match=${f}) as exc_info:
        # Minimal single-line execution scope
        enroll_student("STU_BP_01", campus="Barrackpore", age=14)

    # Inspect captured ExceptionInfo payload attributes:
    assert exc_info.typename == "${t}"`:`    # Asserts only the exception type
    with pytest.raises(${t}):
        enroll_student("STU_BP_01", campus="Barrackpore", age=14)`}
${t==="QuotaExceededError"?`    # Inspect custom domain attributes
    err = exc_info.value
    assert err.campus == "Barrackpore"
    assert err.capacity == 30`:""}`;x.useEffect(()=>{const r=new IntersectionObserver(m=>{m.forEach(i=>{i.isIntersecting&&i.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return p.current.forEach(m=>{m&&r.observe(m)}),()=>r.disconnect()},[]);const s=r=>{r&&!p.current.includes(r)&&p.current.push(r)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:s,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_003"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 5"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Automated Testing, PyTest & Quality Assurance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Testing Exceptions: ",e.jsx("span",{className:"text-teal-400",children:"pytest.raises"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master negative testing and exception contract verification in PyTest: asserting expected errors with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"with pytest.raises()"}),", verifying failure messages using regular expression matching with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:'match=r"..."'}),", inspecting custom exception attributes via ",e.jsx("code",{className:"text-purple-300 font-mono",children:"exc_info.value"}),", and validating domain error hierarchies."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🛡️ Defensive Negative Testing"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:'🔍 Regex Message match=r"..."'}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📦 exc_info.value Payload Inspection"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🏛️ Custom Domain Hierarchies"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Exception Contract Testing Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsxs("p",{children:["In robust software systems, proving that functions fail predictably and safely on invalid data is just as critical as proving they work on valid data. ",e.jsx("code",{className:"text-teal-300 font-mono",children:"pytest.raises"})," acts as a context manager that intercepts and validates expected exceptions:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Context Manager"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"with pytest.raises()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Wraps the target function call. Passes only if the specified exception is raised; fails if no error occurs."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Regex Message Match"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:'match=r"pattern"'}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Matches error message strings against regular expressions to ensure the exception was raised for the exact right reason."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Payload Inspection"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"exc_info.value"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Captures the live exception object to assert on custom attributes (",e.jsx("code",{className:"text-purple-300",children:"error_code"}),", ",e.jsx("code",{className:"text-purple-300",children:"capacity"}),", ",e.jsx("code",{className:"text-purple-300",children:"details"}),")."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Domain Hierarchies"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"class CustomError"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Tests enterprise domain exception trees (",e.jsx("code",{className:"text-amber-300",children:"QuotaExceededError"})," inheriting from ",e.jsx("code",{className:"text-amber-300",children:"AdmissionError"}),")."]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The Trap of Broad Exception Testing"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Writing ",e.jsx("code",{className:"text-rose-400 font-mono",children:"with pytest.raises(Exception):"})," is a dangerous anti-pattern. If a typo in your test creates an accidental ",e.jsx("code",{className:"text-rose-400 font-mono",children:"NameError"}),", the test passes by mistake! Always specify the ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"exact exception class"})," and use ",e.jsx("code",{className:"text-teal-300 font-mono",children:'match=r"..."'}),"."]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing pytest.raises Flow, Regex Matching & Payload Capture"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("raisesFlow"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="raisesFlow"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"pytest.raises Execution Flow"}),e.jsx("button",{onClick:()=>u("regexMatching"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="regexMatching"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Regex Message Matching"}),e.jsx("button",{onClick:()=>u("exceptionPayload"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="exceptionPayload"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Custom Exception Payload"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining context interception lifecycle, regex message verification, and structured exception attributes:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:n==="raisesFlow"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"PYTEST.RAISES CONTEXT MANAGER INTERCEPTION PIPELINE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("rect",{x:"25",y:"45",width:"220",height:"150",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"35",y:"70",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"1. Enter Context Block"}),e.jsx("rect",{x:"35",y:"85",width:"200",height:"40",rx:"4",fill:"#134e4a"}),e.jsx("text",{x:"45",y:"105",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"with pytest.raises(ValueError):"}),e.jsx("text",{x:"35",y:"145",fill:"#99f6e4",fontSize:"9",children:"PyTest installs active exception trap"}),e.jsx("text",{x:"35",y:"165",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Active Listener Ready"}),e.jsx("path",{d:"M 245 120 L 295 120",stroke:"#14b8a6",strokeWidth:"2"}),e.jsx("rect",{x:"300",y:"45",width:"230",height:"150",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"310",y:"70",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"2. Target Function Executes"}),e.jsx("rect",{x:"310",y:"85",width:"210",height:"40",rx:"4",fill:"#0369a1"}),e.jsx("text",{x:"320",y:"105",fill:"#ffffff",fontSize:"9",fontFamily:"monospace",children:"validate_age(14) # < 16"}),e.jsx("text",{x:"310",y:"145",fill:"#bae6fd",fontSize:"9",children:'Raises: ValueError("Age too low")'}),e.jsx("text",{x:"310",y:"165",fill:"#f87171",fontSize:"8",fontWeight:"bold",children:"Exception Propagates"}),e.jsx("path",{d:"M 530 120 L 580 120",stroke:"#14b8a6",strokeWidth:"2"}),e.jsx("rect",{x:"585",y:"45",width:"210",height:"150",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"595",y:"70",fill:"#e0e7ff",fontSize:"11",fontWeight:"bold",children:"3. Trap Matches & Passes"}),e.jsx("rect",{x:"595",y:"85",width:"190",height:"40",rx:"4",fill:"#312e81"}),e.jsx("text",{x:"605",y:"105",fill:"#86efac",fontSize:"9",fontFamily:"monospace",children:"Type Matches ValueError!"}),e.jsx("text",{x:"595",y:"145",fill:"#c7d2fe",fontSize:"9",children:"Suppresses crash cleanly"}),e.jsx("text",{x:"595",y:"170",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"✅ TEST PASSED"})]})]}):n==="regexMatching"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"REGEX MESSAGE MATCHING: PREVENTING WRONG-CAUSE FALSE PASSES"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"45",width:"370",height:"180",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"35",y:"70",fill:"#fda4af",fontSize:"12",fontWeight:"bold",children:'Type Only (No match=r"..."): Risky'}),e.jsx("rect",{x:"35",y:"85",width:"350",height:"30",rx:"4",fill:"#1c1917"}),e.jsx("text",{x:"45",y:"105",fill:"#fca5a5",fontSize:"9",fontFamily:"monospace",children:"with pytest.raises(ValueError):"}),e.jsx("rect",{x:"35",y:"120",width:"350",height:"40",rx:"4",fill:"#881337"}),e.jsx("text",{x:"45",y:"137",fill:"#fecdd3",fontSize:"9",children:'⚠️ If code raises ValueError("DB Down") instead'}),e.jsx("text",{x:"45",y:"152",fill:"#fecdd3",fontSize:"8",children:'of "Invalid fee", test STILL PASSES silently!'}),e.jsx("text",{x:"45",y:"195",fill:"#fda4af",fontSize:"9",fontWeight:"bold",children:"💥 Masks underlying functional regressions!"}),e.jsx("rect",{x:"425",y:"45",width:"370",height:"180",rx:"6",fill:"#042f2e",stroke:"#14b8a6"}),e.jsx("text",{x:"435",y:"70",fill:"#5eead4",fontSize:"12",fontWeight:"bold",children:'Type + match=r"..." (Strict & Safe)'}),e.jsx("rect",{x:"435",y:"85",width:"350",height:"30",rx:"4",fill:"#064e3b"}),e.jsx("text",{x:"445",y:"105",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:'with pytest.raises(ValueError, match=r"Fee.*positive"):'}),e.jsx("rect",{x:"435",y:"120",width:"350",height:"40",rx:"4",fill:"#134e4a"}),e.jsx("text",{x:"445",y:"137",fill:"#ccfbf1",fontSize:"9",children:"✅ Matches exact error cause string"}),e.jsx("text",{x:"445",y:"152",fill:"#ccfbf1",fontSize:"8",children:"Rejects unrelated ValueError exceptions"}),e.jsx("text",{x:"445",y:"195",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"🎯 Zero false passes. Enterprise precision."})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"CUSTOM EXCEPTION HIERARCHY & STRUCTURED PAYLOAD CAPTURE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"40",width:"380",height:"180",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"35",y:"65",fill:"#f3e8ff",fontSize:"12",fontWeight:"bold",children:"Captured exc_info.value Instance:"}),e.jsx("rect",{x:"35",y:"75",width:"360",height:"135",rx:"4",fill:"#0f172a",stroke:"#a855f7"}),e.jsx("text",{x:"45",y:"95",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"class AdmissionQuotaExceededError(InstitutionalError):"}),e.jsx("text",{x:"45",y:"115",fill:"#e9d5ff",fontSize:"9",fontFamily:"monospace",children:'  err.campus      ➔ "Barrackpore"'}),e.jsx("text",{x:"45",y:"135",fill:"#e9d5ff",fontSize:"9",fontFamily:"monospace",children:'  err.batch       ➔ "Python_Batch_1"'}),e.jsx("text",{x:"45",y:"155",fill:"#e9d5ff",fontSize:"9",fontFamily:"monospace",children:"  err.capacity    ➔ 30"}),e.jsx("text",{x:"45",y:"175",fill:"#e9d5ff",fontSize:"9",fontFamily:"monospace",children:"  err.error_code  ➔ 4001"}),e.jsx("text",{x:"45",y:"198",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"✅ Rich structured domain context"}),e.jsx("rect",{x:"425",y:"40",width:"370",height:"180",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"435",y:"65",fill:"#e0f2fe",fontSize:"12",fontWeight:"bold",children:"Test Assertion Verifications:"}),e.jsx("rect",{x:"435",y:"75",width:"350",height:"135",rx:"4",fill:"#0f172a",stroke:"#38bdf8"}),e.jsx("text",{x:"445",y:"95",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"assert isinstance(err, InstitutionalError)"}),e.jsx("text",{x:"445",y:"115",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:'assert err.campus == "Barrackpore"'}),e.jsx("text",{x:"445",y:"135",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"assert err.capacity == 30"}),e.jsx("text",{x:"445",y:"155",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"assert err.error_code == 4001"}),e.jsx("text",{x:"445",y:"198",fill:"#fde047",fontSize:"9",fontWeight:"bold",children:"⚡ Validates telemetry & API response contracts"})]})]})})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Exception & Regex Match Simulator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Select exception types and toggle regex error message validation to observe interception flows and inspect generated PyTest code:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3",children:"Select Exception Type to Test:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[{id:"ValueError",label:"ValueError",icon:"🔢",tag:"Invalid Data Value"},{id:"KeyError",label:"KeyError",icon:"🔑",tag:"Duplicate or Missing Key"},{id:"QuotaExceededError",label:"QuotaExceededError",icon:"🏛️",tag:"Domain Custom Exception"}].map(r=>e.jsxs("button",{onClick:()=>b(r.id),className:o("p-3 rounded-xl border text-left transition-all",t===r.id?"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"),children:[e.jsxs("div",{className:"text-base mb-1",children:[r.icon," ",e.jsx("strong",{className:"text-slate-200 text-xs sm:text-sm",children:r.label})]}),e.jsx("div",{className:"text-[11px] text-teal-400 font-mono",children:r.tag})]},r.id))})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-bold text-white",children:'Enable Regex Message Matching (match=r"...")'}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Enforces exact error cause verification instead of type-only trapping"})]}),e.jsx("button",{onClick:()=>g(!d),className:o("px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all",d?"bg-emerald-950 border border-emerald-500 text-emerald-300":"bg-slate-800 border border-slate-700 text-slate-400"),children:d?"REGEX MATCH: STRICT":"TYPE ONLY: LENIENT"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Contract Verification"}),e.jsx("div",{className:"text-xs font-bold font-mono text-teal-300 mt-1 leading-snug",children:l})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"Regex Pattern"}),e.jsx("div",{className:"text-xs font-bold font-mono text-cyan-300 mt-1 leading-snug",children:f})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"Institutional Use Case"}),e.jsx("div",{className:"text-xs font-bold font-mono text-purple-300 mt-1 leading-snug",children:a})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Generated pytest.raises Implementation:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:c})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Exception Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade exception testing labs covering basic contexts, regex error matching, structured custom exception payloads, and the complete institutional admission guard:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Basic pytest.raises Exception Validation"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Testing minimum age requirements (<16) and minimum initial deposit thresholds (Rs. 2,000) for candidate registrations."})]}),e.jsx(h,{fileModule:j,title:"basic_pytest_raises_context.py",highlightLines:[12,23,40]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:'Lab 2: Error Message Regex Matching (match=r"...")'}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Asserting specific certificate issuance error codes (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"CERT_FAIL_401"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"CERT_FAIL_402"}),") with strict regex expressions."]})]}),e.jsx(h,{fileModule:T,title:"exception_message_regex_matching.py",highlightLines:[14,25,36]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Custom Exception Hierarchy & Structured Payload Testing"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Inspecting structured attributes on ",e.jsx("code",{className:"text-purple-300 font-mono",children:"AdmissionQuotaExceededError"})," and bank decline codes on ",e.jsx("code",{className:"text-purple-300 font-mono",children:"PaymentDeclinedError"}),"."]})]}),e.jsx(h,{fileModule:N,title:"custom_exception_hierarchy_testing.py",highlightLines:[17,26,46,56]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Multi-Campus Admission Guard Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Comprehensive admission guard test suite guarding against duplicate student IDs, expired vouchers, and invalid age boundaries across Mamata, Mahima, and Abhronila."})]}),e.jsx(h,{fileModule:S,title:"institutional_admission_validation_suite.py",highlightLines:[17,36,44,53]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Exception Testing Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Trapping Generic 'Exception'"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Testing ",e.jsx("code",{className:"text-rose-400 font-mono",children:"with pytest.raises(Exception)"})," catches unintended SyntaxErrors, NameErrors, or TypeErrors, causing buggy tests to pass accidentally!"]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: with pytest.raises(Exception): f()",`
`,"# FIX: with pytest.raises(AdmissionQuotaError): f()"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Putting Setup Code Inside 'with' Block"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Placing fixture setup inside the ",e.jsx("code",{className:"text-rose-400 font-mono",children:"with pytest.raises"})," block risks catching exceptions from the setup rather than the function under test."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: with pytest.raises(...): s = User(); s.pay()",`
`,"# FIX: s = User(); with pytest.raises(...): s.pay()"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Unescaped Regex Special Characters"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["If the error string has parentheses (e.g. ",e.jsx("code",{className:"text-rose-400 font-mono",children:'"Error (Code 404)"'}),"), unescaped parentheses in ",e.jsx("code",{className:"text-teal-300 font-mono",children:"match"})," act as regex capture groups and fail to match."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# BUG: match="Error (Code 404)"',`
`,'# FIX: match=r"Error \\(Code 404\\)" or re.escape()']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Manual try...except Without assert False"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Writing manual ",e.jsx("code",{className:"text-rose-400 font-mono",children:"try: f() except: pass"})," without checking that the exception actually occurred will pass even if no exception was raised at all!"]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: try: f() except: pass",`
`,"# BEST PRACTICE: with pytest.raises(ExpectedError): f()"]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional Exception Testing Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Specify Exact Exception Types:"})," Always test against specific errors like ",e.jsx("code",{className:"text-teal-300 font-mono",children:"ValueError"})," or ",e.jsx("code",{className:"text-teal-300 font-mono",children:"KeyError"}),", never generic ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Exception"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Match Error Message Causes:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:'match=r"..."'})," to verify that the exception occurred for the expected underlying reason."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Keep Context Block Minimal:"})," Keep only the single target operation inside the ",e.jsx("code",{className:"text-teal-300 font-mono",children:"with pytest.raises()"})," block."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Assert on Custom Error Attributes:"})," Capture ",e.jsx("code",{className:"text-teal-300 font-mono",children:"exc_info.value"})," to assert on domain error payloads and HTTP status codes."]})]})]})]}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(y,{title:"Testing Exceptions with PyTest FAQs",questions:C})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(v,{content:k,title:"Topic 5: Testing Exceptions with PyTest Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic5_note.txt"})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(w,{note:"Defensive software architecture requires rigorous negative testing. In our multi-campus student management system across Barrackpore, Kolkata, Ichapur, and Jadavpur, proving that our admission pipeline rejects underage candidates, detects duplicate roll numbers, and blocks overpayment transactions with precise exception types is fundamental to data integrity. Using pytest.raises with regex message matching guarantees that every boundary rule for Mamata, Mahima, and Abhronila fails cleanly and informatively before any bad data hits production databases."})})]})]})}const te=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),I=`"""\r
# Module: 004_003_python-testing\r
# Topic 6: Mocking external dependencies with unittest.mock (patch, Mock, MagicMock)\r
# File: basic_mock_and_magicmock.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating Mock vs MagicMock, return_value, side_effect, and invocation assertions.\r
"""\r
\r
from unittest.mock import Mock, MagicMock, call\r
\r
def process_student_scholarship(calculator_service, student_id: str, marks: float) -> float:\r
    """Processes student scholarship using external calculator service."""\r
    if marks < 80.0:\r
        return 0.0\r
    return calculator_service.compute_merit_grant(student_id, marks)\r
\r
def notify_student_roster(notifier_service, student_names: list[str]):\r
    """Sends SMS alerts using notifier service."""\r
    for name in student_names:\r
        notifier_service.send_alert(f"Welcome {name} to Barrackpore Campus!")\r
\r
# ------------------------------------------------------------------------------\r
# TESTS\r
# ------------------------------------------------------------------------------\r
def test_mock_return_value_and_assertion():\r
    print("   [...] Testing Mock return_value and assert_called_once_with...")\r
    \r
    # 1. Create Mock object\r
    mock_calc = Mock()\r
    mock_calc.compute_merit_grant.return_value = 5000.0\r
\r
    # 2. Invoke domain logic\r
    grant = process_student_scholarship(mock_calc, "STU_BP_01", marks=95.0)\r
\r
    # 3. Assert outputs and invocation contract\r
    assert grant == 5000.0\r
    mock_calc.compute_merit_grant.assert_called_once_with("STU_BP_01", 95.0)\r
    print("   [PASS] test_mock_return_value_and_assertion (Grant Rs. 5000 verified)")\r
\r
def test_mock_side_effect_exceptions():\r
    print("   [...] Testing Mock side_effect raising network exceptions...")\r
    \r
    mock_calc = Mock()\r
    mock_calc.compute_merit_grant.side_effect = TimeoutError("External Banking API timed out")\r
\r
    try:\r
        process_student_scholarship(mock_calc, "STU_CC_02", marks=92.0)\r
        assert False, "Expected TimeoutError"\r
    except TimeoutError as e:\r
        assert "External Banking API timed out" in str(e)\r
        print("   [PASS] test_mock_side_effect_exceptions (TimeoutError intercepted cleanly)")\r
\r
def test_magicmock_dunder_protocols():\r
    print("   [...] Testing MagicMock context manager and len dunder protocols...")\r
    \r
    # MagicMock natively supports __enter__, __exit__, __len__, __iter__\r
    mock_session = MagicMock()\r
    mock_session.__enter__.return_value = "ACTIVE_DB_CONNECTION"\r
    mock_session.__len__.return_value = 42\r
\r
    with mock_session as conn:\r
        assert conn == "ACTIVE_DB_CONNECTION"\r
        assert len(mock_session) == 42\r
    \r
    mock_session.__enter__.assert_called_once()\r
    mock_session.__exit__.assert_called_once()\r
    print("   [PASS] test_magicmock_dunder_protocols (Dunder protocols verified)")\r
\r
def test_multiple_calls_inspection():\r
    print("   [...] Testing call_args_list across multi-student notification...")\r
    \r
    mock_notifier = Mock()\r
    students = ["Mamata", "Mahima", "Abhronila"]\r
    notify_student_roster(mock_notifier, students)\r
\r
    assert mock_notifier.send_alert.call_count == 3\r
    expected_calls = [\r
        call("Welcome Mamata to Barrackpore Campus!"),\r
        call("Welcome Mahima to Barrackpore Campus!"),\r
        call("Welcome Abhronila to Barrackpore Campus!"),\r
    ]\r
    mock_notifier.send_alert.assert_has_calls(expected_calls)\r
    print("   [PASS] test_multiple_calls_inspection (3 calls verified)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[UNITTEST.MOCK] Mock, MagicMock, return_value, side_effect & Assertions")\r
    print("=" * 75)\r
\r
    test_mock_return_value_and_assertion()\r
    test_mock_side_effect_exceptions()\r
    test_magicmock_dunder_protocols()\r
    test_multiple_calls_inspection()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] unittest.mock allows substituting external slow/flaky services")\r
    print("           with controllable test doubles and verifying exact call signatures.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,M=`"""\r
# Module: 004_003_python-testing\r
# Topic 6: Mocking external dependencies with unittest.mock (patch, Mock, MagicMock)\r
# File: patch_decorator_and_context_manager.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating @patch decorator and context managers adhering to\r
#              the golden rule: "Patch where it is used, not where defined".\r
"""\r
\r
from unittest.mock import patch, MagicMock\r
\r
# Simulated external service module\r
class ExternalBankingGateway:\r
    @staticmethod\r
    def transfer_tuition(student_id: str, amount: float) -> str:\r
        # In real life: makes live network HTTP POST call to bank!\r
        return "LIVE_TXN_SUCCESS"\r
\r
# Domain Service under test (Depends on ExternalBankingGateway)\r
def process_student_enrollment_fee(student_id: str, amount: float) -> dict:\r
    txn_id = ExternalBankingGateway.transfer_tuition(student_id, amount)\r
    return {\r
        "student_id": student_id,\r
        "amount": amount,\r
        "txn_id": txn_id,\r
        "status": "ENROLLED"\r
    }\r
\r
# ------------------------------------------------------------------------------\r
# TESTS USING @patch DECORATOR AND with patch() CONTEXT MANAGER\r
# ------------------------------------------------------------------------------\r
\r
# 1. Using @patch as a Decorator\r
@patch.object(ExternalBankingGateway, "transfer_tuition")\r
def test_enrollment_with_patch_decorator(mock_transfer):\r
    print("   [...] Testing @patch decorator on external banking gateway...")\r
    \r
    # Configure mock return value\r
    mock_transfer.return_value = "MOCK_TXN_BP_9988"\r
\r
    result = process_student_enrollment_fee("STU_BP_01", 12000.0)\r
\r
    assert result["status"] == "ENROLLED"\r
    assert result["txn_id"] == "MOCK_TXN_BP_9988"\r
    mock_transfer.assert_called_once_with("STU_BP_01", 12000.0)\r
    print("   [PASS] test_enrollment_with_patch_decorator (Mocked txn verified)")\r
\r
# 2. Using patch as a Context Manager\r
def test_enrollment_with_patch_context_manager():\r
    print("   [...] Testing with patch() context manager...")\r
    \r
    with patch.object(ExternalBankingGateway, "transfer_tuition") as mock_transfer:\r
        mock_transfer.return_value = "MOCK_TXN_CC_7766"\r
\r
        result = process_student_enrollment_fee("STU_CC_02", 15000.0)\r
        assert result["txn_id"] == "MOCK_TXN_CC_7766"\r
        mock_transfer.assert_called_once_with("STU_CC_02", 15000.0)\r
\r
    # Outside the 'with' block, the real method is automatically restored!\r
    print("   [PASS] test_enrollment_with_patch_context_manager (Scope isolation verified)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[UNITTEST.MOCK] @patch Decorators & Context Managers")\r
    print("=" * 75)\r
\r
    test_enrollment_with_patch_decorator()\r
    test_enrollment_with_patch_context_manager()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] patch temporarily replaces an object during test execution and")\r
    print("           guarantees complete restoration when the test finishes.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,D=`"""\r
# Module: 004_003_python-testing\r
# Topic 6: Mocking external dependencies with unittest.mock (patch, Mock, MagicMock)\r
# File: mocking_network_and_database_calls.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating mocking HTTP network calls (requests.get / post)\r
#              and external SMS webhook endpoints.\r
"""\r
\r
from unittest.mock import Mock, patch\r
import json\r
\r
# Simulated external API client\r
class RegionalNotificationClient:\r
    def __init__(self, api_url: str):\r
        self.api_url = api_url\r
\r
    def dispatch_sms(self, phone: str, message: str) -> dict:\r
        # In production: requests.post(self.api_url, json={"phone": phone, "msg": message})\r
        # For demonstration: calls network\r
        raise ConnectionError("Cannot reach live SMS gateway in unit tests!")\r
\r
class InstitutionalAdmissionCoordinator:\r
    def __init__(self, notifier: RegionalNotificationClient):\r
        self.notifier = notifier\r
\r
    def onboard_student(self, sid: str, name: str, phone: str, campus: str) -> dict:\r
        msg = f"Admission confirmed for {name} at {campus} Campus."\r
        response = self.notifier.dispatch_sms(phone, msg)\r
        return {\r
            "sid": sid,\r
            "name": name,\r
            "campus": campus,\r
            "sms_status": response.get("status", "FAILED")\r
        }\r
\r
# ------------------------------------------------------------------------------\r
# TESTS WITH NETWORK MOCKING\r
# ------------------------------------------------------------------------------\r
def test_student_onboarding_sms_dispatch():\r
    print("   [...] Testing student onboarding with mocked SMS network response...")\r
    \r
    # Create mock notifier\r
    mock_notifier = Mock(spec=RegionalNotificationClient)\r
    mock_notifier.dispatch_sms.return_value = {\r
        "status": "DELIVERED",\r
        "message_id": "MSG_SMS_8877",\r
        "phone": "9830001111"\r
    }\r
\r
    coordinator = InstitutionalAdmissionCoordinator(mock_notifier)\r
    result = coordinator.onboard_student("STU_BP_01", "Mamata", "9830001111", "Barrackpore")\r
\r
    # Assert business outcomes and mock invocations\r
    assert result["sms_status"] == "DELIVERED"\r
    assert result["name"] == "Mamata"\r
    \r
    mock_notifier.dispatch_sms.assert_called_once_with(\r
        "9830001111",\r
        "Admission confirmed for Mamata at Barrackpore Campus."\r
    )\r
    print("   [PASS] test_student_onboarding_sms_dispatch (SMS delivered without network calls)")\r
\r
def test_student_onboarding_network_failure_handling():\r
    print("   [...] Testing SMS network timeout handling...")\r
    \r
    mock_notifier = Mock(spec=RegionalNotificationClient)\r
    mock_notifier.dispatch_sms.side_effect = TimeoutError("SMS Gateway Connection Timed Out")\r
\r
    coordinator = InstitutionalAdmissionCoordinator(mock_notifier)\r
\r
    try:\r
        coordinator.onboard_student("STU_CC_02", "Mahima", "9830002222", "Kolkata")\r
        assert False, "Expected TimeoutError"\r
    except TimeoutError as e:\r
        assert "SMS Gateway Connection Timed Out" in str(e)\r
        print("   [PASS] test_student_onboarding_network_failure_handling (Timeout handled)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[UNITTEST.MOCK] Mocking External Network & Webhook Dispatches")\r
    print("=" * 75)\r
\r
    test_student_onboarding_sms_dispatch()\r
    test_student_onboarding_network_failure_handling()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Mocking network boundaries enables fast, deterministic tests that")\r
    print("           run reliably in offline CI/CD pipelines without sending real SMS.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,P=`"""\r
# Module: 004_003_python-testing\r
# Topic 6: Mocking external dependencies with unittest.mock (patch, Mock, MagicMock)\r
# File: institutional_payment_gateway_mock_suite.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Production-grade multi-campus institutional payment orchestration suite\r
#              mocking external banking gateways, SMS dispatchers, and audit loggers.\r
"""\r
\r
from unittest.mock import Mock, patch, call\r
\r
class PaymentGatewayClient:\r
    def charge_card(self, sid: str, amount: float, token: str) -> dict:\r
        raise NotImplementedError("Live banking API")\r
\r
class AuditLogService:\r
    def log_transaction(self, sid: str, status: str, txn_ref: str):\r
        raise NotImplementedError("Remote logging database")\r
\r
class InstitutionalTuitionProcessor:\r
    def __init__(self, gateway: PaymentGatewayClient, auditor: AuditLogService):\r
        self.gateway = gateway\r
        self.auditor = auditor\r
\r
    def pay_admission_fee(self, sid: str, name: str, campus: str, amount: float, token: str) -> dict:\r
        if amount <= 0:\r
            raise ValueError("Payment amount must be positive.")\r
        \r
        # 1. External Gateway Call\r
        gw_response = self.gateway.charge_card(sid, amount, token)\r
        \r
        if gw_response.get("status") != "SUCCESS":\r
            self.auditor.log_transaction(sid, "FAILED", gw_response.get("ref", "NO_REF"))\r
            raise RuntimeError(f"Payment failed: {gw_response.get('error', 'Unknown Error')}")\r
            \r
        txn_ref = gw_response["ref"]\r
        \r
        # 2. External Audit Call\r
        self.auditor.log_transaction(sid, "SETTLED", txn_ref)\r
        \r
        return {\r
            "sid": sid,\r
            "name": name,\r
            "campus": campus,\r
            "amount": amount,\r
            "status": "PAID",\r
            "txn_ref": txn_ref\r
        }\r
\r
# ------------------------------------------------------------------------------\r
# TEST SUITE\r
# ------------------------------------------------------------------------------\r
def test_successful_tuition_payment_workflow():\r
    print("   [...] Testing successful payment workflow with mock gateway & auditor...")\r
    \r
    mock_gw = Mock(spec=PaymentGatewayClient)\r
    mock_auditor = Mock(spec=AuditLogService)\r
    \r
    mock_gw.charge_card.return_value = {\r
        "status": "SUCCESS",\r
        "ref": "BANK_TXN_BP_1001",\r
        "auth_code": "AUTH_9988"\r
    }\r
\r
    processor = InstitutionalTuitionProcessor(mock_gw, mock_auditor)\r
    res = processor.pay_admission_fee("STU_BP_01", "Mamata", "Barrackpore", 15000.0, "TOK_CARD_777")\r
\r
    assert res["status"] == "PAID"\r
    assert res["txn_ref"] == "BANK_TXN_BP_1001"\r
    \r
    # Assert Gateway call contract\r
    mock_gw.charge_card.assert_called_once_with("STU_BP_01", 15000.0, "TOK_CARD_777")\r
    \r
    # Assert Auditor call contract\r
    mock_auditor.log_transaction.assert_called_once_with("STU_BP_01", "SETTLED", "BANK_TXN_BP_1001")\r
    print("   [PASS] test_successful_tuition_payment_workflow (Mamata fee processed)")\r
\r
def test_declined_tuition_payment_workflow():\r
    print("   [...] Testing declined payment workflow with mock gateway failure...")\r
    \r
    mock_gw = Mock(spec=PaymentGatewayClient)\r
    mock_auditor = Mock(spec=AuditLogService)\r
    \r
    mock_gw.charge_card.return_value = {\r
        "status": "DECLINED",\r
        "ref": "BANK_FAIL_CC_2002",\r
        "error": "Card limit exceeded"\r
    }\r
\r
    processor = InstitutionalTuitionProcessor(mock_gw, mock_auditor)\r
\r
    try:\r
        processor.pay_admission_fee("STU_CC_02", "Mahima", "Kolkata", 25000.0, "TOK_CARD_999")\r
        assert False, "Expected RuntimeError on declined payment"\r
    except RuntimeError as e:\r
        assert "Card limit exceeded" in str(e)\r
        \r
        # Verify auditor logged failure\r
        mock_auditor.log_transaction.assert_called_once_with("STU_CC_02", "FAILED", "BANK_FAIL_CC_2002")\r
        print("   [PASS] test_declined_tuition_payment_workflow (Mahima failure audited)")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Institutional Payment Gateway & Audit Mock Suite")\r
    print("=" * 80)\r
\r
    test_successful_tuition_payment_workflow()\r
    test_declined_tuition_payment_workflow()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Mocking multiple interacting dependencies allows end-to-end testing")\r
    print("           of complex transactional workflows without real financial transactions.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,R=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_003: PYTHON TESTING\r
                     TOPIC 6: MOCKING EXTERNAL DEPENDENCIES WITH MOCK\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. MOCK VS MAGICMOCK & RETURN_VALUE VS SIDE_EFFECT\r
--------------------------------------------------------------------------------\r
  from unittest.mock import Mock, MagicMock\r
\r
  # MagicMock implements Python magic dunder methods (__len__, __iter__, etc.)\r
  mock_service = MagicMock()\r
  mock_service.calculate_discount.return_value = 2500.0\r
  mock_service.send_sms.side_effect = [True, ConnectionError("Network timeout")]\r
\r
  # Assertion verification\r
  mock_service.calculate_discount(10000.0)\r
  mock_service.calculate_discount.assert_called_once_with(10000.0)\r
\r
--------------------------------------------------------------------------------\r
2. THE GOLDEN RULE OF PATCHING: WHERE TO PATCH\r
--------------------------------------------------------------------------------\r
  # GOLDEN RULE: Patch where an object is LOOKED UP / USED, NOT where defined!\r
  # If 'billing.py' imports 'requests', patch 'billing.requests.post', NOT 'requests.post'!\r
\r
  from unittest.mock import patch\r
\r
  @patch("institutional_service.requests.post")\r
  def test_payment_webhook(mock_post):\r
      mock_post.return_value.status_code = 200\r
      mock_post.return_value.json.return_value = {"status": "CAPTURED"}\r
\r
      result = process_payment("STU_1", 5000.0)\r
      assert result == "CAPTURED"\r
      mock_post.assert_called_once()\r
\r
--------------------------------------------------------------------------------\r
3. PREVENTING MOCK DRIFT WITH AUTOSPEC\r
--------------------------------------------------------------------------------\r
  # autospec=True ensures the mock mirrors real function signatures strictly\r
  @patch("institutional_service.send_sms", autospec=True)\r
  def test_sms(mock_sms):\r
      mock_sms("9830000000", "Welcome Mamata") # Valid\r
      # mock_sms(invalid_arg=123) # FAILS immediately due to signature mismatch!\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 6: MOCKING EXTERNAL DEPENDENCIES\r
================================================================================\r
`,O=[{question:"What is the primary purpose of mocking in unit tests?",shortAnswer:"To isolate the unit of code under test from external, non-deterministic, slow, or destructive dependencies (such as external HTTP APIs, payment gateways, live databases, or SMS gateways) by substituting them with controllable test doubles.",explanation:"Test isolation and external dependency replacement.",hint:"Replaces slow, flaky, or external services with controllable fake objects.",level:"basic",codeExample:"mock_api = Mock(); mock_api.get_balance.return_value = 5000.0"},{question:"What is the difference between 'Mock' and 'MagicMock' in Python's standard library?",shortAnswer:"'MagicMock' is a subclass of 'Mock' that provides default implementations for Python magic/dunder methods (such as '__len__', '__iter__', '__getitem__', '__enter__', and '__exit__'), making it suitable for mocking context managers, iterables, and container objects.",explanation:"Dunder magic method support in MagicMock.",hint:"MagicMock supports dunder methods like __iter__, __len__, and context managers (__enter__/__exit__).",level:"basic",codeExample:"m = MagicMock(); len(m); [x for x in m]; with m: pass"},{question:"What is the difference between 'return_value' and 'side_effect' on a Mock object?",shortAnswer:"'return_value' returns the exact same fixed value every time the mock is called; 'side_effect' can raise an exception, execute a custom callable function, or return successive values from an iterable upon each call.",explanation:"Static return values vs dynamic execution and exception simulation.",hint:"return_value returns static data; side_effect can raise errors, call functions, or iterate.",level:"basic",codeExample:`mock.return_value = 100
mock.side_effect = [1, 2, ConnectionError('Timeout')]`},{question:"What is the 'Where to Patch' golden rule in Python's unittest.mock?",shortAnswer:"Always patch where an object is LOOKED UP / IMPORTED (in the module under test), NOT where the object was originally defined (e.g. if 'billing.py' has 'import requests', patch 'billing.requests.post', not 'requests.post').",explanation:"The single most common mocking mistake in Python engineering.",hint:"Patch where the function is imported and used, not where it is defined.",level:"moderate",codeExample:"# In billing.py: import requests → Patch: @patch('billing.requests.post')"},{question:"How do you verify that a mock function was called exactly once with specific arguments?",shortAnswer:"Using 'mock_fn.assert_called_once_with(arg1, arg2, kwarg=val)', which verifies both the call count and the exact arguments passed to the mock.",explanation:"Strict invocation contract assertion in unittest.mock.",hint:"Use mock_fn.assert_called_once_with(*args, **kwargs).",level:"basic",codeExample:"mock_mailer.assert_called_once_with('mamata@email.com', 'Welcome')"},{question:"How does 'patch' work as a decorator vs as a context manager?",shortAnswer:`As a decorator ('@patch("module.func")'), it passes the created mock object as an argument to the test function; as a context manager ('with patch("module.func") as mock_f:'), it restricts mocking to the enclosed block.`,explanation:"Decorator vs context manager scopes for patch.",hint:"@patch passes the mock as a parameter; with patch(...) as mock restricts scope.",level:"basic",codeExample:`@patch('app.api')
def test_fn(mock_api): ... 
# vs: with patch('app.api') as m: ...`},{question:"What is the danger of mocking without 'autospec=True' (Mock Drift)?",shortAnswer:"Standard mocks accept any method name and any number of arguments without complaining, allowing tests to pass even if the real production function's signature or method names have changed or been deleted.",explanation:"Mock drift and false positive tests caused by unconstrained mocks.",hint:"Unconstrained mocks allow calling nonexistent methods or wrong arguments without errors.",level:"moderate",codeExample:"@patch('service.send_email', autospec=True) # Enforces real signature"},{question:"How do you mock Python's built-in 'open()' function for file reading/writing tests?",shortAnswer:`Using 'unittest.mock.mock_open(read_data="sample file content")' paired with '@patch("builtins.open", mock_open(...))'.`,explanation:"Standard library helper for mocking file I/O streams.",hint:"@patch('builtins.open', mock_open(read_data='content'))",level:"moderate",codeExample:`with patch('builtins.open', mock_open(read_data='{"status": "OK"}')):`},{question:"How do you inspect all calls made to a mock over its lifecycle?",shortAnswer:"By inspecting 'mock_fn.call_args_list' (a list of 'call(args, kwargs)' objects) or checking 'mock_fn.call_count'.",explanation:"Call history and multi-invocation inspection.",hint:"mock_fn.call_args_list contains the history of all calls.",level:"moderate",codeExample:`assert mock_fn.call_count == 3
assert mock_fn.call_args_list[0] == call('first_arg')`},{question:"What is 'unittest.mock.PropertyMock' used for?",shortAnswer:"'PropertyMock' is specialized for mocking '@property' getter/setter attributes on classes that are accessed without parentheses (e.g. 'obj.status').",explanation:"Class property attribute mocking.",hint:"Used to mock properties accessed without calling parentheses (e.g. obj.balance).",level:"moderate",codeExample:`with patch.object(Student, 'balance', new_callable=PropertyMock) as mock_bal:
    mock_bal.return_value = 5000.0`},{question:"How do you simulate a network timeout or connection error using a mock?",shortAnswer:`Assign the exception class or instance to the mock's 'side_effect' attribute (e.g. 'mock_post.side_effect = requests.exceptions.Timeout("Gateway down")').`,explanation:"Network failure simulation with side_effect.",hint:"mock.side_effect = requests.exceptions.Timeout('Connection timed out')",level:"basic",codeExample:"mock_gateway.side_effect = TimeoutError('Bank API unreachable')"},{question:"What is the difference between 'patch.object(target, 'attribute')' and 'patch('target.module.attribute')'?",shortAnswer:"'patch.object' takes the actual Python class/module object as its first argument and the attribute name as a string; 'patch' takes a single complete import path string.",explanation:"Direct object attribute patching vs string module path patching.",hint:"patch.object takes the actual imported class/module object directly.",level:"moderate",codeExample:"patch.object(MyService, 'send_sms') vs patch('my_pkg.MyService.send_sms')"},{question:"How do you mock an asynchronous function in Python 3.8+?",shortAnswer:"Using 'unittest.mock.AsyncMock', which natively returns an awaitable coroutine and provides assertions like 'assert_awaited_once_with()'.",explanation:"Native asyncio coroutine mocking with AsyncMock.",hint:"Use unittest.mock.AsyncMock for async def functions.",level:"moderate",codeExample:`mock_async_fetch = AsyncMock(return_value={'status': 200})
await mock_async_fetch()`},{question:"What does 'mock_fn.assert_not_called()' verify?",shortAnswer:"It asserts that the mock was NEVER invoked during the test execution (useful for verifying that caching prevented an API call or error conditions aborted early).",explanation:"Zero invocation contract verification.",hint:"Verifies that the mock was never called during the test.",level:"basic",codeExample:"cache_hit_func(); mock_database.assert_not_called()"},{question:"Can multiple '@patch' decorators be stacked on a single test function?",shortAnswer:"Yes, but remember that stacked patches are passed as arguments to the test function in BOTTOM-TO-TOP (reverse) order.",explanation:"Stacked patch argument ordering rule.",hint:"Bottom-most patch is passed as the first argument, top-most patch is passed last.",level:"complex",codeExample:`@patch('module.email') # Passed 2nd
@patch('module.db')    # Passed 1st
def test_fn(mock_db, mock_email): ... `},{question:"What is a 'Spy' in the test doubles taxonomy and how is it created with unittest.mock?",shortAnswer:"A spy wraps a real object, delegating calls to the real implementation while secretly recording all invocation arguments and call counts; created with 'Mock(wraps=real_object)'.",explanation:"Delegating mock wrapper for behavior verification.",hint:"Mock(wraps=real_instance) executes real code while recording calls.",level:"complex",codeExample:"real_calc = Calculator(); spy = Mock(wraps=real_calc)"},{question:"Why should you avoid over-mocking (mocking internal private functions)?",shortAnswer:"Over-mocking ties unit tests to implementation details rather than public contracts, creating brittle tests that break during internal refactoring even when overall behavior is correct.",explanation:"Over-mocking anti-pattern and refactoring fragility.",hint:"Mock only external boundaries (APIs, DBs, I/O), not internal private helpers.",level:"moderate",codeExample:"# Mock external HTTP APIs, not your internal private helper functions"},{question:"What happens if a mock method name is misspelled when 'spec=True' is NOT set?",shortAnswer:"The mock dynamically creates a brand-new Mock attribute for the misspelled name without error, causing assertions like 'assert mock.misspelled_method.called' to pass or fail unexpectedly.",explanation:"Silent attribute creation hazards on un-specced mocks.",hint:"Without spec, mocks dynamically create attributes on the fly for any typo.",level:"basic",codeExample:"mock.asert_called_once() # Typo in 'assert' creates a new mock silently!"},{question:"What does 'mock_fn.reset_mock()' do?",shortAnswer:"It clears all captured call history ('call_count', 'call_args', 'call_args_list') while preserving configured 'return_value' and 'side_effect' settings.",explanation:"Call history resetting between test steps.",hint:"Resets call counts and argument histories without wiping configured return values.",level:"basic",codeExample:"mock.reset_mock() # Clears call history"},{question:"What is the ultimate golden rule of mocking in Python?",shortAnswer:"Mock at the architectural boundaries (HTTP, DB, Filesystem, Clock), patch where objects are used, enforce signatures with 'autospec=True', and assert both return values and invocation arguments.",explanation:"The complete enterprise mocking best practice standard.",hint:"Boundary mocking + where-used patching + autospec=True.",level:"basic",codeExample:"# Enterprise Mocking Standard"}];function B(){const p=x.useRef([]),[n,u]=x.useState("mockVsMagic"),[t,b]=x.useState("RETURN_VALUE"),[d,g]=x.useState(!0);let l="Returns fixed simulated JSON payload",f="mock_gw.charge.assert_called_once_with('STU_BP_01', 15000.0)",a="Simulating successful 200 OK bank transaction";t==="RETURN_VALUE"?(l="Returns fixed simulated JSON payload",f="mock_gw.charge.assert_called_once_with('STU_BP_01', 15000.0)",a="Simulating successful 200 OK bank transaction"):t==="SIDE_EFFECT_ERROR"?(l="Raises TimeoutError / ConnectionError on call",f="with pytest.raises(TimeoutError): process_tuition(...)",a="Testing system resilience against banking gateway downtime"):t==="ITERABLE_SEQUENCE"&&(l="Returns [Fail_1, Fail_2, Success_3] on successive calls",f="assert mock_gw.charge.call_count == 3",a="Testing automatic retry loop logic with exponential backoff");const c=`# unittest.mock Test Suite
# Mock Mode: ${t} | autospec: ${d}

from unittest.mock import Mock, patch
import pytest

# GOLDEN RULE: Patch where an object is USED, NOT where defined!
@patch("institutional_billing.PaymentGatewayClient"${d?", autospec=True":""})
def test_tuition_payment_mock(mock_gateway_class):
    mock_gw = mock_gateway_class.return_value
${t==="RETURN_VALUE"?`    # Configure static simulated return value
    mock_gw.charge.return_value = {
        "status": "SUCCESS",
        "txn_id": "BANK_TXN_BP_8899"
    }

    result = process_tuition("STU_BP_01", 15000.0)
    assert result["txn_id"] == "BANK_TXN_BP_8899"
    mock_gw.charge.assert_called_once_with("STU_BP_01", 15000.0)`:t==="SIDE_EFFECT_ERROR"?`    # Simulate external network outage with side_effect
    mock_gw.charge.side_effect = TimeoutError("Bank Gateway Down")

    with pytest.raises(TimeoutError, match=r"Bank Gateway Down"):
        process_tuition("STU_BP_01", 15000.0)`:`    # Simulate retry sequence with side_effect iterable
    mock_gw.charge.side_effect = [
        TimeoutError("Retry 1"),
        TimeoutError("Retry 2"),
        {"status": "SUCCESS", "txn_id": "RETRY_SUCCESS"}
    ]

    result = process_tuition_with_retry("STU_BP_01", 15000.0)
    assert result["txn_id"] == "RETRY_SUCCESS"
    assert mock_gw.charge.call_count == 3`}`;x.useEffect(()=>{const r=new IntersectionObserver(m=>{m.forEach(i=>{i.isIntersecting&&i.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return p.current.forEach(m=>{m&&r.observe(m)}),()=>r.disconnect()},[]);const s=r=>{r&&!p.current.includes(r)&&p.current.push(r)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:s,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_003"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 6"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Automated Testing, PyTest & Quality Assurance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Mocking External Dependencies: ",e.jsx("span",{className:"text-teal-400",children:"unittest.mock"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master Python's built-in ",e.jsx("code",{className:"text-teal-300 font-mono",children:"unittest.mock"})," framework: isolating unit tests from external HTTP APIs, payment gateways, and databases using ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"Mock"})," and ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"MagicMock"}),", controlling behavior with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"return_value"})," and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"side_effect"}),", mastering the golden rule of ",e.jsx("code",{className:"text-amber-300 font-mono",children:"patch()"}),' ("patch where it is used, not defined"), and preventing mock drift with ',e.jsx("code",{className:"text-teal-300 font-mono",children:"autospec=True"}),"."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🎭 Mock vs MagicMock Dunders"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🎯 Where-to-Patch Golden Rule"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"💥 side_effect Exception Simulation"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🛡️ autospec=True Drift Guard"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Test Double & Mocking Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsxs("p",{children:["Unit tests must run in sub-milliseconds without depending on external web APIs, database connections, or sending live SMS alerts to student phones. Python's ",e.jsx("code",{className:"text-teal-300 font-mono",children:"unittest.mock"})," provides a complete suite of test doubles to simulate external boundaries:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Mock vs MagicMock"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"MagicMock"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:[e.jsx("code",{className:"text-teal-300",children:"MagicMock"})," adds magic dunder methods (",e.jsx("code",{className:"text-teal-300",children:"__len__"}),", ",e.jsx("code",{className:"text-teal-300",children:"__iter__"}),", ",e.jsx("code",{className:"text-teal-300",children:"__enter__"}),"), supporting context managers and iterables."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Return vs side_effect"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"side_effect=Error"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:[e.jsx("code",{className:"text-cyan-300",children:"return_value"})," returns static data; ",e.jsx("code",{className:"text-cyan-300",children:"side_effect"})," raises exceptions or yields sequences for retry testing."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Where-to-Patch"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"@patch('pkg.used')"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Patch where an object is ",e.jsx("strong",{children:"imported/used"})," in the module under test, NOT where the class was originally defined."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Invocation Assertions"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"assert_called_once()"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Verify invocation contracts: ",e.jsx("code",{className:"text-amber-300",children:"assert_called_once_with()"}),", ",e.jsx("code",{className:"text-amber-300",children:"call_args_list"}),", and ",e.jsx("code",{className:"text-amber-300",children:"assert_not_called()"}),"."]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The Where to Patch Rule Explained"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["If ",e.jsx("code",{className:"text-purple-300 font-mono",children:"admission_service.py"})," contains ",e.jsx("code",{className:"text-purple-300 font-mono",children:"import requests"}),", patching ",e.jsx("code",{className:"text-rose-400 font-mono",children:'@patch("requests.get")'})," fails because the module has already bound its own reference! You MUST patch ",e.jsx("code",{className:"text-emerald-400 font-bold",children:'@patch("admission_service.requests.get")'}),"."]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Mock Protocols, Patching Targets & Gateway Doubles"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("mockVsMagic"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="mockVsMagic"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Mock vs MagicMock"}),e.jsx("button",{onClick:()=>u("whereToPatch"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="whereToPatch"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"The Where to Patch Rule"}),e.jsx("button",{onClick:()=>u("gatewayPipeline"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="gatewayPipeline"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Gateway Mocking Pipeline"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining dunder protocol support, namespace lookup resolution during patching, and transactional banking doubles:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:n==="mockVsMagic"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"TEST DOUBLE ARCHITECTURE: STANDARD MOCK VS MAGICMOCK"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("rect",{x:"25",y:"40",width:"370",height:"180",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"65",fill:"#e0f2fe",fontSize:"12",fontWeight:"bold",children:"unittest.mock.Mock"}),e.jsx("rect",{x:"35",y:"75",width:"350",height:"30",rx:"4",fill:"#0369a1"}),e.jsx("text",{x:"45",y:"95",fill:"#ffffff",fontSize:"9",fontFamily:"monospace",children:"mock.fn() ➔ Returns Child Mock"}),e.jsx("rect",{x:"35",y:"110",width:"350",height:"30",rx:"4",fill:"#0369a1"}),e.jsx("text",{x:"45",y:"130",fill:"#ffffff",fontSize:"9",fontFamily:"monospace",children:"mock.return_value / mock.side_effect"}),e.jsx("rect",{x:"35",y:"145",width:"350",height:"60",rx:"4",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"45",y:"165",fill:"#fca5a5",fontSize:"9",children:"❌ Lacks magic dunders: len(mock), with mock:,"}),e.jsx("text",{x:"45",y:"180",fill:"#fca5a5",fontSize:"9",children:"   mock[0], and [x for x in mock] raise TypeError!"}),e.jsx("rect",{x:"425",y:"40",width:"370",height:"180",rx:"6",fill:"#042f2e",stroke:"#14b8a6"}),e.jsx("text",{x:"435",y:"65",fill:"#5eead4",fontSize:"12",fontWeight:"bold",children:"unittest.mock.MagicMock (Default)"}),e.jsx("rect",{x:"435",y:"75",width:"350",height:"30",rx:"4",fill:"#064e3b"}),e.jsx("text",{x:"445",y:"95",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"All Mock capabilities PLUS Magic Dunders!"}),e.jsx("rect",{x:"435",y:"110",width:"350",height:"30",rx:"4",fill:"#064e3b"}),e.jsx("text",{x:"445",y:"130",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"__enter__ / __exit__ (Context Managers)"}),e.jsx("rect",{x:"435",y:"145",width:"350",height:"60",rx:"4",fill:"#134e4a",stroke:"#10b981"}),e.jsx("text",{x:"445",y:"165",fill:"#ccfbf1",fontSize:"9",children:"✅ Supports: len(), iterators, indexing,"}),e.jsx("text",{x:"445",y:"180",fill:"#ccfbf1",fontSize:"9",children:"   contextlib with blocks, and arithmetic operators!"})]})]}):n==="whereToPatch"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"THE GOLDEN RULE OF PATCHING: WHERE AN OBJECT IS USED VS DEFINED"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"40",width:"230",height:"180",rx:"6",fill:"#0f172a",stroke:"#475569"}),e.jsx("text",{x:"35",y:"65",fill:"#94a3b8",fontSize:"11",fontWeight:"bold",children:"📁 external_bank.py"}),e.jsx("text",{x:"35",y:"85",fill:"#64748b",fontSize:"9",children:"Where function is DEFINED:"}),e.jsx("rect",{x:"35",y:"100",width:"210",height:"50",rx:"4",fill:"#1e293b"}),e.jsx("text",{x:"45",y:"120",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:"def transfer():"}),e.jsx("text",{x:"55",y:"135",fill:"#94a3b8",fontSize:"9",fontFamily:"monospace",children:'  return "LIVE_HTTP"'}),e.jsx("text",{x:"35",y:"185",fill:"#f43f5e",fontSize:"9",fontWeight:"bold",children:"❌ DO NOT PATCH HERE!"}),e.jsx("text",{x:"35",y:"200",fill:"#fda4af",fontSize:"8",children:'@patch("external_bank.transfer") FAILS!'}),e.jsx("path",{d:"M 260 130 L 290 130",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"295",y:"40",width:"240",height:"180",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"305",y:"65",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"📁 admission_service.py"}),e.jsx("text",{x:"305",y:"85",fill:"#a7f3d0",fontSize:"9",children:"Module Under Test (Where USED):"}),e.jsx("rect",{x:"305",y:"100",width:"220",height:"50",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"315",y:"120",fill:"#5eead4",fontSize:"9",fontFamily:"monospace",children:"from external_bank import transfer"}),e.jsx("text",{x:"315",y:"135",fill:"#5eead4",fontSize:"9",fontFamily:"monospace",children:"def pay(): transfer()"}),e.jsx("text",{x:"305",y:"185",fill:"#2dd4bf",fontSize:"9",fontWeight:"bold",children:"✅ PATCH TARGET LOCATION!"}),e.jsx("text",{x:"305",y:"200",fill:"#ccfbf1",fontSize:"8",children:'@patch("admission_service.transfer")'}),e.jsx("path",{d:"M 540 130 L 570 130",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"575",y:"40",width:"220",height:"180",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"585",y:"65",fill:"#e0e7ff",fontSize:"11",fontWeight:"bold",children:"📁 test_admission.py"}),e.jsx("rect",{x:"585",y:"80",width:"200",height:"125",rx:"4",fill:"#0f172a",stroke:"#818cf8"}),e.jsx("text",{x:"595",y:"100",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:'@patch("admission_service.transfer")'}),e.jsx("text",{x:"595",y:"115",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"def test_pay(mock_t):"}),e.jsx("text",{x:"605",y:"135",fill:"#86efac",fontSize:"9",fontFamily:"monospace",children:'mock_t.return_value = "OK"'}),e.jsx("text",{x:"605",y:"150",fill:"#86efac",fontSize:"9",fontFamily:"monospace",children:"pay()"}),e.jsx("text",{x:"605",y:"175",fill:"#facc15",fontSize:"9",fontWeight:"bold",children:"🎯 Perfect Isolation"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"MULTI-SERVICE BANKING & AUDIT LOGGING MOCK PIPELINE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"45",width:"220",height:"140",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"35",y:"70",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"TuitionProcessor"}),e.jsx("text",{x:"35",y:"90",fill:"#d8b4fe",fontSize:"9",children:"Real Domain Logic"}),e.jsx("text",{x:"35",y:"110",fill:"#e9d5ff",fontSize:"8",fontFamily:"monospace",children:'pay_fee("STU_1", 15000)'}),e.jsx("text",{x:"35",y:"145",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Tested in Total Isolation"}),e.jsx("path",{d:"M 245 85 L 295 85",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("rect",{x:"300",y:"35",width:"240",height:"90",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"310",y:"55",fill:"#5eead4",fontSize:"10",fontWeight:"bold",children:"Mock 1: PaymentGatewayClient"}),e.jsx("text",{x:"310",y:"72",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:'mock_gw.charge.return_value = {"status": "SUCCESS"}'}),e.jsx("text",{x:"310",y:"95",fill:"#86efac",fontSize:"8",children:'✅ assert_called_once_with("STU_1", 15000)'}),e.jsx("path",{d:"M 245 145 L 295 145",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("rect",{x:"300",y:"135",width:"240",height:"90",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"310",y:"155",fill:"#e0f2fe",fontSize:"10",fontWeight:"bold",children:"Mock 2: AuditLogService"}),e.jsx("text",{x:"310",y:"172",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"mock_audit.log.return_value = True"}),e.jsx("text",{x:"310",y:"195",fill:"#86efac",fontSize:"8",children:'✅ assert_called_once_with("STU_1", "SETTLED")'}),e.jsx("rect",{x:"560",y:"45",width:"235",height:"180",rx:"6",fill:"#0f172a",stroke:"#818cf8"}),e.jsx("text",{x:"575",y:"70",fill:"#e0e7ff",fontSize:"11",fontWeight:"bold",children:"Test Outcomes Verified:"}),e.jsx("text",{x:"575",y:"95",fill:"#86efac",fontSize:"9",children:"1. Zero live bank HTTP calls made"}),e.jsx("text",{x:"575",y:"115",fill:"#86efac",fontSize:"9",children:"2. Exact payment payload verified"}),e.jsx("text",{x:"575",y:"135",fill:"#86efac",fontSize:"9",children:"3. Audit ledger entry confirmed"}),e.jsx("text",{x:"575",y:"155",fill:"#86efac",fontSize:"9",children:"4. Runtime: 0.001s in CI pipeline"}),e.jsx("text",{x:"575",y:"190",fill:"#facc15",fontSize:"9",fontWeight:"bold",children:"⚡ High-Velocity Determinism"})]})]})})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Mock Configuration & Invocation Simulator"})]}),e.jsxs("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:["Configure mock execution behaviors (",e.jsx("code",{className:"text-teal-300 font-mono",children:"return_value"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"side_effect"})," exception, or iterable sequence) and toggle ",e.jsx("code",{className:"text-purple-300 font-mono",children:"autospec=True"})," to inspect live test code:"]}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3",children:"Select Mock Behavior:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[{id:"RETURN_VALUE",label:"return_value",icon:"📦",tag:"Static JSON Payload"},{id:"SIDE_EFFECT_ERROR",label:"side_effect (Error)",icon:"💥",tag:"Network Timeout Exception"},{id:"ITERABLE_SEQUENCE",label:"side_effect (Iterable)",icon:"🔄",tag:"Successive Retry Sequence"}].map(r=>e.jsxs("button",{onClick:()=>b(r.id),className:o("p-3 rounded-xl border text-left transition-all",t===r.id?"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"),children:[e.jsxs("div",{className:"text-base mb-1",children:[r.icon," ",e.jsx("strong",{className:"text-slate-200 text-xs sm:text-sm",children:r.label})]}),e.jsx("div",{className:"text-[11px] text-teal-400 font-mono",children:r.tag})]},r.id))})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-bold text-white",children:"Enable autospec=True (Signature Drift Guard)"}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Strictly enforces real class/function signatures, rejecting invalid method calls and typos"})]}),e.jsx("button",{onClick:()=>g(!d),className:o("px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all",d?"bg-emerald-950 border border-emerald-500 text-emerald-300":"bg-slate-800 border border-slate-700 text-slate-400"),children:d?"AUTOSPEC: ACTIVE":"UNCONSTRAINED MOCK"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Simulation Behavior"}),e.jsx("div",{className:"text-xs font-bold font-mono text-teal-300 mt-1 leading-snug",children:l})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"Contract Assertion"}),e.jsx("div",{className:"text-xs font-bold font-mono text-cyan-300 mt-1 leading-snug",children:f})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"Production Scenario"}),e.jsx("div",{className:"text-xs font-bold font-mono text-purple-300 mt-1 leading-snug",children:a})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Generated unittest.mock Implementation:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:c})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Mock Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade mock suites covering basic mocks, patch decorators, network SMS dispatches, and the multi-campus institutional payment gateway:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Mock vs MagicMock & Invocation Assertions"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Configuring ",e.jsx("code",{className:"text-teal-300 font-mono",children:"return_value"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"side_effect"}),", and asserting ",e.jsx("code",{className:"text-teal-300 font-mono",children:"assert_called_once_with()"})," on scholarship calculators."]})]}),e.jsx(h,{fileModule:I,title:"basic_mock_and_magicmock.py",highlightLines:[25,36,47,59]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: @patch Decorators & with patch() Context Managers"}),e.jsx("p",{className:"text-sm text-slate-400",children:'Adhering to the "Where to Patch" rule and isolating external banking gateway transfer methods.'})]}),e.jsx(h,{fileModule:M,title:"patch_decorator_and_context_manager.py",highlightLines:[27,43]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Mocking Network Calls & Webhook SMS Dispatches"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Mocking HTTP notification clients for candidate onboarding across Barrackpore and Kolkata without sending real SMS alerts."})]}),e.jsx(h,{fileModule:D,title:"mocking_network_and_database_calls.py",highlightLines:[32,45,52]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Payment Gateway & Audit Mock Suite Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Production-grade suite coordinating payment gateway doubles and audit logging mocks for Mamata and Mahima across Barrackpore and Kolkata."})]}),e.jsx(h,{fileModule:P,title:"institutional_payment_gateway_mock_suite.py",highlightLines:[42,58,69]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Mocking Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Patching Where Defined, Not Where Used"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Patching ",e.jsx("code",{className:"text-rose-400 font-mono",children:"requests.get"})," instead of ",e.jsx("code",{className:"text-teal-300 font-mono",children:"my_module.requests.get"})," has no effect if the module used ",e.jsx("code",{className:"text-rose-400 font-mono",children:"from requests import get"}),"."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# BUG: @patch("requests.get")',`
`,'# FIX: @patch("my_app.services.admission.requests.get")']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Silent Typos on Un-Specced Mocks"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Writing ",e.jsx("code",{className:"text-rose-400 font-mono",children:"mock.asert_called()"})," (typo in assert) dynamically creates a new Mock attribute rather than raising an error! Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"autospec=True"}),"."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: mock.asert_called_once() # Silently passes!",`
`,"# FIX: Use autospec=True to catch typos"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Over-Mocking Internal Private Logic"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Mocking internal private helper functions ties tests to implementation details, causing tests to break during harmless internal refactorings."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: Mocking internal _compute_tax() helper",`
`,"# BEST PRACTICE: Mock only external APIs, DBs, and I/O"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Reversed Parameter Order in Stacked @patch"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Stacked patch decorators pass mock arguments to test functions in ",e.jsx("strong",{children:"bottom-to-top"})," (reverse) order!"]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# @patch("module.email") # 2nd argument',`
`,'# @patch("module.db")    # 1st argument',`
`,"# def test_fn(mock_db, mock_email): ..."]})]})]})]}),e.jsxs("section",{ref:s,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional Mocking Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Mock Only at Architectural Boundaries:"})," Mock network HTTP calls, SMS dispatchers, databases, and clocks; test business logic directly."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Adhere to Where-to-Patch:"})," Patch objects in the namespace where they are imported and used by the module under test."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use autospec=True:"})," Prevent mock drift and catch renamed or deleted methods immediately."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Verify Invocation Contracts:"})," Always assert that mocks received the exact expected arguments via ",e.jsx("code",{className:"text-teal-300 font-mono",children:"assert_called_once_with()"}),"."]})]})]})]}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(y,{title:"Mocking External Dependencies FAQs",questions:O})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(v,{content:R,title:"Topic 6: Mocking External Dependencies Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic6_note.txt"})}),e.jsx("section",{ref:s,className:"section-hidden",children:e.jsx(w,{note:"Mocking is the bridge that enables professional test suites to run hundreds of tests per second without spending real money on SMS credits or hitting live banking APIs. In our institutional software across Barrackpore, Kolkata, Ichapur, and Jadavpur, testing student tuition payments for Mamata and Mahima requires isolating payment gateway webhooks and audit loggers. Master the where-to-patch golden rule and autospec=True, and your tests will remain resilient, fast, and completely deterministic."})})]})]})}const se=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),L=`"""\r
# Module: 004_003_python-testing\r
# Topic 7: Measuring Code Coverage with coverage.py / pytest-cov\r
# File: basic_statement_vs_branch_coverage.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating statement (line) coverage vs branch coverage\r
#              and exposing hidden logic flaws in partial branch execution.\r
"""\r
\r
def evaluate_scholarship_tier(score: float, is_economically_weak: bool) -> float:\r
    """Calculates scholarship percentage.\r
    \r
    Branch 1: score >= 90 (True branch / False branch)\r
    Branch 2: is_economically_weak (True branch / False branch)\r
    """\r
    discount = 0.0\r
    \r
    # Branch 1\r
    if score >= 90.0:\r
        discount += 0.20  # 20% merit\r
    elif score >= 80.0:\r
        discount += 0.10  # 10% merit\r
    \r
    # Branch 2\r
    if is_economically_weak:\r
        discount += 0.15  # 15% need-based grant\r
        \r
    return min(0.35, discount)\r
\r
# ------------------------------------------------------------------------------\r
# TESTS\r
# ------------------------------------------------------------------------------\r
def test_partial_branch_coverage():\r
    print("   [...] Running Test 1 (High Score + EWS)...")\r
    # Score 95 + EWS=True executes Lines 16, 17, 22, 23, 25 (100% Line Coverage!)\r
    # BUT completely misses score < 90 False branch and score in [80, 90) branch!\r
    res = evaluate_scholarship_tier(95.0, is_economically_weak=True)\r
    assert res == 0.35\r
    print("   [PASS] Test 1: Achieves high line coverage BUT misses critical branches!")\r
\r
def test_full_branch_coverage():\r
    print("   [...] Running Comprehensive Branch Coverage Suite...")\r
    \r
    # 1. Score >= 90 + No EWS (True branch 1, False branch 2)\r
    assert evaluate_scholarship_tier(95.0, False) == 0.20\r
    \r
    # 2. 80 <= Score < 90 + EWS (Elif branch 1, True branch 2)\r
    assert evaluate_scholarship_tier(85.0, True) == 0.25\r
    \r
    # 3. Score < 80 + EWS (False branch 1, True branch 2)\r
    assert evaluate_scholarship_tier(70.0, True) == 0.15\r
    \r
    # 4. Score < 80 + No EWS (False branch 1, False branch 2)\r
    assert evaluate_scholarship_tier(60.0, False) == 0.0\r
    \r
    print("   [PASS] Full Branch Suite: 100% Statements + 100% Branches Traversed!")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CODE COVERAGE] Statement Coverage vs Branch Decision Coverage")\r
    print("=" * 75)\r
\r
    test_partial_branch_coverage()\r
    test_full_branch_coverage()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Branch coverage (--cov-branch) ensures all True/False decisions")\r
    print("           are tested, exposing edge cases that line coverage overlooks.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,F=`"""\r
# Module: 004_003_python-testing\r
# Topic 7: Measuring Code Coverage with coverage.py / pytest-cov\r
# File: coverage_configuration_and_exclusions.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating .coveragerc / pyproject.toml configuration and # pragma: no cover.\r
"""\r
\r
# Example Production Class with Pragmas and Untestable Boilerplate\r
class CampusLocation:\r
    def __init__(self, name: str, code: str, max_capacity: int):\r
        self.name = name\r
        self.code = code\r
        self.max_capacity = max_capacity\r
\r
    def get_regional_tax_rate(self) -> float:\r
        """Tested business logic."""\r
        if self.code.upper() in ("BP", "IC", "CC"):\r
            return 0.18  # 18% GST West Bengal\r
        return 0.12\r
\r
    def __repr__(self) -> str:  # pragma: no cover\r
        # Excluded from coverage calculations via pragma\r
        return f"<CampusLocation: {self.name} ({self.code})>"\r
\r
    def emergency_failover_dump(self):  # pragma: no cover\r
        # Diagnostic debug code never triggered in unit tests\r
        import sys\r
        print(f"Dumping state to {sys.stderr}")\r
\r
# ------------------------------------------------------------------------------\r
# TESTS\r
# ------------------------------------------------------------------------------\r
def test_campus_tax_rate():\r
    print("   [...] Testing business logic for regional tax rates...")\r
    \r
    bp = CampusLocation("Barrackpore", "BP", 100)\r
    assert bp.get_regional_tax_rate() == 0.18\r
    \r
    other = CampusLocation("Outstation", "OTHER", 50)\r
    assert other.get_regional_tax_rate() == 0.12\r
    \r
    print("   [PASS] test_campus_tax_rate (100% covered, __repr__ cleanly excluded)")\r
\r
def print_coverage_toml_sample():\r
    print("\\n   [CONFIG] Recommended pyproject.toml Coverage Table:")\r
    toml_content = """\r
[tool.coverage.run]\r
branch = true\r
source = ["src"]\r
omit = ["*/migrations/*", "*/tests/*"]\r
\r
[tool.coverage.report]\r
fail_under = 85.0\r
show_missing = true\r
exclude_lines = [\r
    "pragma: no cover",\r
    "def __repr__",\r
    "raise NotImplementedError",\r
    "if __name__ == .__main__.:",\r
    "if TYPE_CHECKING:"\r
]\r
    """\r
    print(toml_content.strip())\r
\r
def main():\r
    print("=" * 75)\r
    print("[COVERAGE CONFIG] Exclusion Pragmas & pyproject.toml Standards")\r
    print("=" * 75)\r
\r
    test_campus_tax_rate()\r
    print_coverage_toml_sample()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Using exclusion pragmas and pyproject.toml coverage tables")\r
    print("           keeps reports clean and focuses auditing on real business logic.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,W=`"""\r
# Module: 004_003_python-testing\r
# Topic 7: Measuring Code Coverage with coverage.py / pytest-cov\r
# File: pytest_cov_cli_and_html_reports.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating pytest-cov CLI commands, terminal missing line tables,\r
#              and automated quality gate thresholds.\r
"""\r
\r
def generate_simulated_coverage_table():\r
    """Simulates pytest --cov=src --cov-report=term-missing output."""\r
    report = """\r
----------- coverage: platform win32, python 3.11.8 -----------\r
Name                                      Stmts   Miss Branch BrPart  Cover   Missing\r
-------------------------------------------------------------------------------------\r
src/admission_engine.py                      45      0     12      0   100%   \r
src/billing_processor.py                     60      3     16      2    93%   45-47, 88->92\r
src/transcript_generator.py                  35      1      8      1    95%   24\r
src/campus_notification.py                   20      0      4      0   100%   \r
-------------------------------------------------------------------------------------\r
TOTAL                                       160      4     40      3    96%\r
\r
========================= 45 passed in 0.42s =========================\r
Required test coverage of 90.0% reached. Total coverage: 96.25%\r
"""\r
    return report\r
\r
def main():\r
    print("=" * 75)\r
    print("[PYTEST-COV CLI] Terminal Diagnostic Reports & Quality Gates")\r
    print("=" * 75)\r
\r
    print(generate_simulated_coverage_table())\r
\r
    print("=" * 75)\r
    print("[EXPLANATION OF COLUMNS]")\r
    print("  • Stmts: Total executable Python code statements")\r
    print("  • Miss: Count of lines NEVER executed during test run")\r
    print("  • Missing: Exact line ranges (e.g. 45-47) needing test coverage")\r
    print("  • Branch / BrPart: Total decision branches and partial branches")\r
    print("  • Cover: Computed coverage percentage (Target: >= 85%)")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,U=`"""\r
# Module: 004_003_python-testing\r
# Topic 7: Measuring Code Coverage with coverage.py / pytest-cov\r
# File: institutional_coverage_audit_suite.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: End-to-end multi-campus student admission & fee mutation engine\r
#              audited for 100% statement and branch coverage.\r
"""\r
\r
class InstitutionalStudentLedger:\r
    """Production financial ledger engine."""\r
    def __init__(self, sid: str, name: str, campus: str, base_fee: float):\r
        if base_fee <= 0:\r
            raise ValueError("Base fee must be positive.")\r
        self.sid = sid\r
        self.name = name\r
        self.campus = campus\r
        self.balance = float(base_fee)\r
        self.scholarship_pct = 0.0\r
\r
    def apply_merit_scholarship(self, score: float):\r
        if score >= 90.0:\r
            self.scholarship_pct = 0.20\r
        elif score >= 80.0:\r
            self.scholarship_pct = 0.10\r
        else:\r
            self.scholarship_pct = 0.0\r
            \r
        discount = self.balance * self.scholarship_pct\r
        self.balance -= discount\r
        return self.balance\r
\r
    def pay_amount(self, amount: float):\r
        if amount <= 0:\r
            raise ValueError("Payment amount must be positive.")\r
        if amount > self.balance:\r
            raise ValueError("Payment cannot exceed total due balance.")\r
        self.balance -= amount\r
        return self.balance\r
\r
    def is_fully_settled(self) -> bool:\r
        return self.balance == 0.0\r
\r
# ------------------------------------------------------------------------------\r
# 100% STATEMENT & BRANCH COVERAGE AUDIT SUITE\r
# ------------------------------------------------------------------------------\r
def run_100_percent_coverage_audit():\r
    print("   [...] Auditing InstitutionalStudentLedger for 100% statement & branch coverage...")\r
    \r
    # 1. Invalid base fee constructor exception (Line 14)\r
    try:\r
        InstitutionalStudentLedger("STU_ERR", "Err", "Barrackpore", -100)\r
        assert False\r
    except ValueError:\r
        pass\r
\r
    # 2. Score >= 90 branch (Line 23)\r
    s1 = InstitutionalStudentLedger("STU_BP_01", "Mamata", "Barrackpore", 10000.0)\r
    s1.apply_merit_scholarship(95.0)\r
    assert s1.balance == 8000.0\r
\r
    # 3. 80 <= Score < 90 branch (Line 25)\r
    s2 = InstitutionalStudentLedger("STU_CC_02", "Mahima", "Kolkata", 10000.0)\r
    s2.apply_merit_scholarship(85.0)\r
    assert s2.balance == 9000.0\r
\r
    # 4. Score < 80 else branch (Line 27)\r
    s3 = InstitutionalStudentLedger("STU_IC_03", "Abhronila", "Ichapur", 10000.0)\r
    s3.apply_merit_scholarship(70.0)\r
    assert s3.balance == 10000.0\r
\r
    # 5. Negative payment exception (Line 34)\r
    try:\r
        s1.pay_amount(-500)\r
        assert False\r
    except ValueError:\r
        pass\r
\r
    # 6. Overpayment exception (Line 36)\r
    try:\r
        s1.pay_amount(50000)\r
        assert False\r
    except ValueError:\r
        pass\r
\r
    # 7. Valid partial payment & settle check (Lines 38, 41)\r
    s1.pay_amount(8000.0)\r
    assert s1.is_fully_settled() is True\r
\r
    print("   [PASS] 100% Statement & Branch Coverage Verified: All 7 execution paths traversed!")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Institutional Student Ledger 100% Coverage Audit")\r
    print("=" * 80)\r
\r
    run_100_percent_coverage_audit()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Achieving 100% statement and branch coverage on critical financial")\r
    print("           engines eliminates silent defects and guards all boundary conditions.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,G=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_003: PYTHON TESTING\r
              TOPIC 7: MEASURING CODE COVERAGE WITH COVERAGE.PY & PYTEST-COV\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. STATEMENT VS BRANCH COVERAGE\r
--------------------------------------------------------------------------------\r
  # Statement (Line) Coverage: Measures % of lines executed during tests.\r
  # Branch Coverage: Measures % of decision branches (True AND False) taken.\r
\r
  def compute_status(score):\r
      if score >= 90:       # Branch 1: score >= 90 (True branch / False branch)\r
          return "MERIT"\r
      return "REGULAR"\r
\r
  # Testing ONLY score=95 gives 100% line coverage BUT misses the False branch!\r
  # Branch coverage (pytest --cov-branch) catches this gap.\r
\r
--------------------------------------------------------------------------------\r
2. PYTEST-COV POWER CLI COMMANDS\r
--------------------------------------------------------------------------------\r
  pytest --cov=src                              # Basic coverage summary\r
  pytest --cov=src --cov-report=term-missing    # Shows exact unexecuted line numbers\r
  pytest --cov=src --cov-report=html            # Generates interactive HTML report\r
  pytest --cov=src --cov-fail-under=90          # Fails CI build if coverage < 90%\r
  pytest --cov=src --cov-branch                 # Enables strict branch coverage\r
\r
--------------------------------------------------------------------------------\r
3. EXCLUSION PRAGMAS IN CODE & CONFIG\r
--------------------------------------------------------------------------------\r
  def debug_dump(self): # pragma: no cover\r
      # Ignored by coverage calculation\r
      print("Debugging details...")\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 7: CODE COVERAGE WITH PYTEST-COV\r
================================================================================\r
`,z=[{question:"What is Code Coverage and why is it measured during automated software testing?",shortAnswer:"Code coverage is a metric that calculates the percentage of source code executed while running a test suite, helping engineering teams identify untested code paths, dead code, and missing edge cases.",explanation:"Code execution measurement during automated testing.",hint:"Measures what percentage of your source code is executed when tests run.",level:"basic",codeExample:"# pytest --cov=src --cov-report=term-missing"},{question:"What is the critical difference between Statement (Line) Coverage and Branch Coverage?",shortAnswer:"Statement coverage measures whether each line of code was executed at least once; Branch coverage measures whether every possible decision outcome (both the True AND False branches of every 'if', 'elif', or 'while' condition) was taken.",explanation:"Line execution vs full decision path traversal.",hint:"Statement coverage checks lines; Branch coverage checks both True and False branches of conditions.",level:"basic",codeExample:"# pytest --cov=src --cov-branch"},{question:"Why can 100% Statement (Line) Coverage give developers a false sense of security?",shortAnswer:"100% line coverage only proves that every line was executed once; it does NOT prove that assertions were meaningful, that all combination branches were tested, that edge case data was verified, or that exceptions were handled properly.",explanation:"The limitation of raw line coverage metrics without assertion quality.",hint:"Code can execute without having valid assertions, and line coverage doesn't test both True/False branches.",level:"moderate",codeExample:"def f(x): return 10/x # Line executed with x=2 (Passes), crashes on x=0!"},{question:"What does the PyTest CLI flag '--cov-report=term-missing' do?",shortAnswer:"It displays a terminal table summarizing the total statements, missed statements, and coverage percentage for each file, explicitly listing the exact line numbers (e.g. '14-18, 42') that were never executed.",explanation:"Terminal missing line diagnostic reporting.",hint:"Lists the exact missing line numbers in the terminal output.",level:"basic",codeExample:"pytest --cov=src --cov-report=term-missing"},{question:"How do you enforce a minimum coverage quality gate that automatically fails CI builds if coverage drops?",shortAnswer:"By adding '--cov-fail-under=<percentage>' (e.g. 'pytest --cov=src --cov-fail-under=85'), which exits with a non-zero exit code if the total coverage is below the specified threshold.",explanation:"Automated CI/CD quality gate enforcement.",hint:"Use --cov-fail-under=85 to fail the test run if coverage is below 85%.",level:"basic",codeExample:"pytest --cov=src --cov-fail-under=90"},{question:"How do you generate an interactive visual HTML coverage report?",shortAnswer:"Run 'pytest --cov=src --cov-report=html', which generates an 'htmlcov/index.html' directory containing color-coded line-by-line interactive source code views.",explanation:"HTML visual coverage report generation.",hint:"pytest --cov=src --cov-report=html generates an htmlcov directory.",level:"basic",codeExample:"pytest --cov=src --cov-report=html && open htmlcov/index.html"},{question:"What is '# pragma: no cover' and when should it be used?",shortAnswer:"'# pragma: no cover' is an inline comment directive that tells coverage.py to exclude that specific line or block (such as 'def __repr__', abstract methods, or OS-specific fallbacks) from coverage calculations.",explanation:"Targeted coverage calculation exclusion.",hint:"Add '# pragma: no cover' to lines you want coverage tools to ignore.",level:"basic",codeExample:`if __name__ == '__main__': # pragma: no cover
    main()`},{question:"What are common lines that should typically be excluded in '.coveragerc' or 'pyproject.toml'?",shortAnswer:"1. '# pragma: no cover', 2. 'def __repr__', 3. 'raise NotImplementedError', 4. 'if __name__ == .__main__.:', 5. 'if TYPE_CHECKING:', and 6. '@overload' signatures.",explanation:"Standard exclusion configuration rules for clean coverage reports.",hint:"repr methods, type checking guards, main blocks, and NotImplementedErrors.",level:"moderate",codeExample:`[tool.coverage.report]
exclude_lines = ['pragma: no cover', 'if __name__ == .__main__.:']`},{question:"Where is coverage configuration typically stored in modern Python projects?",shortAnswer:"Inside 'pyproject.toml' under the '[tool.coverage.run]' and '[tool.coverage.report]' tables (or in a legacy '.coveragerc' file).",explanation:"Configuration file locations for coverage.py.",hint:"Inside pyproject.toml under [tool.coverage] or in .coveragerc.",level:"basic",codeExample:`# pyproject.toml
[tool.coverage.run]
branch = true
source = ['src']`},{question:"What is the difference between including vs omitting the '--cov-branch' flag?",shortAnswer:"Without '--cov-branch', coverage.py measures only statement (line) coverage; with '--cov-branch', it analyzes both statement coverage and branch decision permutations, reporting missed branch jumps.",explanation:"Enabling strict branch decision coverage.",hint:"--cov-branch forces coverage to evaluate whether all True/False branches were tested.",level:"moderate",codeExample:"pytest --cov=src --cov-branch"},{question:"How do you exclude test files themselves from being counted in code coverage?",shortAnswer:`By targeting only the application source directory (e.g. '--cov=src' or 'source = ["src"]' in config), ensuring test files under 'tests/' are not counted as application code.`,explanation:"Source directory targeting for accurate coverage calculations.",hint:"Set --cov=src so only source application code is measured, not tests.",level:"basic",codeExample:"pytest --cov=src # Measures only files in src/"},{question:"What happens when multiple test jobs run in parallel (e.g. with pytest-xdist)?",shortAnswer:"Each parallel worker generates its own coverage data file (e.g. '.coverage.worker1'); the 'coverage combine' command merges them together into a single unified coverage report.",explanation:"Parallel test coverage aggregation with coverage combine.",hint:"Use 'coverage combine' to merge parallel coverage data files.",level:"complex",codeExample:"pytest -n auto --cov=src && coverage combine"},{question:"What is an acceptable / realistic target code coverage percentage for enterprise systems?",shortAnswer:"Typically 80% to 90% for business logic and core libraries; striving for 100% often yields diminishing returns as teams write brittle tests for trivial boilerplate rather than testing complex domain edge cases.",explanation:"Pragmatic coverage targets and diminishing returns.",hint:"80% to 90% is industry standard; 100% on trivial getters often wastes time.",level:"moderate",codeExample:"# 85% is a healthy, robust enterprise quality gate"},{question:"What does a partial branch coverage indicator (e.g. yellow highlight in HTML report) mean?",shortAnswer:"It indicates that the line containing the 'if' condition was executed, but only one of its branches was taken (e.g. the condition was always True in tests, and never False).",explanation:"Partial branch execution diagnostics in coverage reports.",hint:"Means the condition was tested for True, but never tested for False.",level:"moderate",codeExample:"# 'if score >= 90:' was tested with score=95, but never score=70"},{question:"How do you run coverage directly using Python's standard CLI without pytest-cov?",shortAnswer:"Run: 'coverage run -m pytest' followed by 'coverage report -m' (or 'coverage html').",explanation:"Standalone coverage.py CLI execution workflow.",hint:"coverage run -m pytest && coverage report -m",level:"basic",codeExample:"coverage run -m pytest && coverage report -m"},{question:"How can high code coverage hide concurrency bugs or race conditions?",shortAnswer:"Coverage only tracks that code lines were traversed sequentially; it does not test thread interleaving, deadlock hazards, or race condition permutations during concurrent execution.",explanation:"Limitations of coverage metrics regarding asynchronous/concurrency bugs.",hint:"Coverage tests lines executed sequentially, not concurrent thread race conditions.",level:"moderate",codeExample:"# Concurrency locks require specialized stress/load tests"},{question:"What is 'Mutation Testing' and how does it complement Code Coverage?",shortAnswer:"Mutation testing (e.g. with 'mutmut') injects subtle bugs/mutations into your source code and checks if your test suite catches them ('kills the mutants'), verifying whether assertions are actually effective rather than just executing lines.",explanation:"Mutation testing as a quality check on test assertions.",hint:"Mutates source code to verify that test assertions actually catch bugs.",level:"complex",codeExample:"mutmut run # Tests assertion strength by mutating source code"},{question:"How do you ignore specific files (like migrations or auto-generated code) in coverage reports?",shortAnswer:`By configuring 'omit = ["*/migrations/*", "*/generated/*"]' inside the '[tool.coverage.run]' configuration table.`,explanation:"File pattern omission in coverage configuration.",hint:"Add omit patterns like omit = ['*/migrations/*'] in pyproject.toml.",level:"basic",codeExample:`[tool.coverage.run]
omit = ['*/migrations/*', '*/__init__.py']`},{question:"What does the 'Stmts', 'Miss', and 'Cover' columns represent in pytest-cov output?",shortAnswer:"'Stmts' is the total executable statements; 'Miss' is the count of statements not executed; 'Cover' is the computed percentage formula: ((Stmts - Miss) / Stmts) * 100.",explanation:"Mathematical formula and column definitions in coverage tables.",hint:"Stmts = Total, Miss = Unexecuted, Cover = ((Stmts-Miss)/Stmts)*100%.",level:"basic",codeExample:"# Name: billing.py | Stmts: 100 | Miss: 10 | Cover: 90%"},{question:"What is the ultimate golden rule of Code Coverage in professional software engineering?",shortAnswer:"Treat coverage as a diagnostic tool to find untested blind spots rather than a target to game; combine 85%+ branch coverage with strong assertion testing, negative exception validation, and property-based testing.",explanation:"The complete enterprise code coverage philosophy.",hint:"Use coverage to find blind spots, not to game vanity 100% metrics.",level:"basic",codeExample:"# Enterprise Code Coverage Standard"}];function V(){const p=x.useRef([]),[n,u]=x.useState("branchAnalysis"),[t,b]=x.useState(85),[d,g]=x.useState(4),[l,f]=x.useState(!0),a=4,c=l?Math.round(d/a*100):100,s=c>=t,r=`# pyproject.toml - Enterprise Code Coverage Standards
[tool.coverage.run]
branch = ${l?"true":"false"}
source = ["src"]
omit = [
    "*/migrations/*",
    "*/tests/*",
    "*/__init__.py"
]

[tool.coverage.report]
fail_under = ${t}.0
show_missing = true
precision = 2
exclude_lines = [
    "pragma: no cover",
    "def __repr__",
    "raise NotImplementedError",
    "if __name__ == .__main__.:",
    "if TYPE_CHECKING:",
    "@overload"
]

# Command Line Execution in CI/CD:
# pytest --cov=src --cov-branch --cov-report=term-missing --cov-fail-under=${t}`;x.useEffect(()=>{const i=new IntersectionObserver(_=>{_.forEach(E=>{E.isIntersecting&&E.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return p.current.forEach(_=>{_&&i.observe(_)}),()=>i.disconnect()},[]);const m=i=>{i&&!p.current.includes(i)&&p.current.push(i)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:m,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_003"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 7"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Automated Testing, PyTest & Quality Assurance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Measuring Code Coverage: ",e.jsx("span",{className:"text-teal-400",children:"pytest-cov & coverage.py"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master test suite auditing, coverage metrics, and CI/CD quality gates in Python: distinguishing Statement (Line) Coverage from Branch Decision Coverage, reading terminal missing-line traces with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"--cov-report=term-missing"}),", generating interactive HTML reports, excluding boilerplate with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"# pragma: no cover"}),", and enforcing automated build failure thresholds with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"--cov-fail-under=85"}),"."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📊 Statement vs Branch Metrics"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🚦 CI/CD Quality Gates (--cov-fail-under)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🚫 Exclusion Pragmas (# pragma: no cover)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📑 HTML Interactive Heatmaps"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:m,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Code Coverage & Quality Gate Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"Code coverage acts as an automated audit of your test suite, measuring which parts of your codebase were executed during test execution and highlighting untested blind spots before deployment:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Statement Coverage"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"Line Traversal %"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Measures the fraction of executable lines reached. High line coverage is necessary but does not guarantee correctness."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Branch Coverage"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"--cov-branch"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Verifies that every decision branch (both the True AND False outcomes of every ",e.jsx("code",{className:"text-cyan-300",children:"if"})," statement) was traversed."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Quality Gates"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"--cov-fail-under=85"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Enforces minimum coverage thresholds in CI/CD, automatically rejecting PRs that cause coverage regressions."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Exclusion Pragmas"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"# pragma: no cover"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Cleanly excludes abstract methods, debug dumps, and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"if __name__ == '__main__':"})," from coverage metrics."]})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The 100% Coverage Myth"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["A test with zero assertions can achieve ",e.jsx("span",{className:"text-rose-400 font-bold",children:"100% line coverage"})," simply by calling the function! Code coverage measures ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"what code was executed"}),", not whether the output was verified correctly. Aim for 85%+ branch coverage paired with rigorous assertion testing."]})]})]})]}),e.jsxs("section",{ref:m,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Branch Paths, Terminal Reports & HTML Heatmaps"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("branchAnalysis"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="branchAnalysis"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Statement vs Branch Paths"}),e.jsx("button",{onClick:()=>u("terminalReport"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="terminalReport"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Terminal Report Breakdown"}),e.jsx("button",{onClick:()=>u("htmlHeatmap"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="htmlHeatmap"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"HTML Visual Heatmap"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining decision branch coverage gaps, terminal table metric columns, and interactive HTML line traces:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:n==="branchAnalysis"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"STATEMENT VS BRANCH DECISION COVERAGE: THE HIDDEN FALSE BRANCH GAP"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("text",{x:"20",y:"30",fill:"#5eead4",fontSize:"12",fontWeight:"bold",children:"Code Flow with Single Test (Score=95, EWS=True):"}),e.jsx("rect",{x:"20",y:"50",width:"340",height:"50",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"30",y:"70",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"if score >= 90: discount += 0.20"}),e.jsx("text",{x:"30",y:"88",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"if is_ews: discount += 0.15"}),e.jsx("rect",{x:"20",y:"115",width:"340",height:"110",rx:"4",fill:"#134e4a"}),e.jsx("text",{x:"30",y:"137",fill:"#86efac",fontSize:"10",fontWeight:"bold",children:"Statement (Line) Coverage: 100% ✅"}),e.jsx("text",{x:"30",y:"157",fill:"#fca5a5",fontSize:"10",fontWeight:"bold",children:"Branch Coverage: 50% ❌ (2 of 4 branches missed!)"}),e.jsx("text",{x:"30",y:"180",fill:"#fecdd3",fontSize:"8",children:"• Never tested when score < 90 (False branch 1 missed)"}),e.jsx("text",{x:"30",y:"198",fill:"#fecdd3",fontSize:"8",children:"• Never tested when is_ews is False (False branch 2 missed)"})]}),e.jsxs("g",{transform:"translate(470, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"380",height:"245",rx:"8",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"20",y:"30",fill:"#5eead4",fontSize:"12",fontWeight:"bold",children:"Comprehensive Branch Coverage (4 Tests):"}),e.jsx("rect",{x:"20",y:"50",width:"340",height:"30",rx:"4",fill:"#064e3b"}),e.jsx("text",{x:"30",y:"70",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"1. Score=95, EWS=False ➔ True / False"}),e.jsx("rect",{x:"20",y:"85",width:"340",height:"30",rx:"4",fill:"#064e3b"}),e.jsx("text",{x:"30",y:"105",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"2. Score=85, EWS=True  ➔ Elif / True"}),e.jsx("rect",{x:"20",y:"120",width:"340",height:"30",rx:"4",fill:"#064e3b"}),e.jsx("text",{x:"30",y:"140",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"3. Score=70, EWS=True  ➔ False / True"}),e.jsx("rect",{x:"20",y:"155",width:"340",height:"30",rx:"4",fill:"#064e3b"}),e.jsx("text",{x:"30",y:"175",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"4. Score=60, EWS=False ➔ False / False"}),e.jsx("text",{x:"30",y:"215",fill:"#facc15",fontSize:"10",fontWeight:"bold",children:"🚀 100% Statement + 100% Branch Coverage Achieved!"})]})]}):n==="terminalReport"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"PYTEST-COV TERMINAL REPORT DECOMPOSITION (--cov-report=term-missing)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"35",width:"770",height:"35",rx:"4",fill:"#0369a1"}),e.jsx("text",{x:"35",y:"57",fill:"#ffffff",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",children:"Name                      Stmts   Miss  Branch BrPart  Cover  Missing Lines"}),e.jsx("rect",{x:"25",y:"75",width:"770",height:"28",rx:"2",fill:"#0c4a6e"}),e.jsx("text",{x:"35",y:"93",fill:"#e0f2fe",fontSize:"9",fontFamily:"monospace",children:"src/admission_engine.py      45      0     12      0   100%   (All covered)"}),e.jsx("rect",{x:"25",y:"105",width:"770",height:"28",rx:"2",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"35",y:"123",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:"src/billing_processor.py     60      3     16      2    93%   45-47, 88->92"}),e.jsx("rect",{x:"25",y:"135",width:"770",height:"28",rx:"2",fill:"#0c4a6e"}),e.jsx("text",{x:"35",y:"153",fill:"#e0f2fe",fontSize:"9",fontFamily:"monospace",children:"src/transcript_engine.py     35      0      8      0   100%   (All covered)"}),e.jsx("rect",{x:"25",y:"175",width:"770",height:"50",rx:"4",fill:"#0f172a",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"195",fill:"#facc15",fontSize:"9",fontWeight:"bold",children:"Missing Diagnostic: Lines 45-47 in billing_processor.py were never executed!"}),e.jsx("text",{x:"35",y:"212",fill:"#94a3b8",fontSize:"8",children:"Missing Branch: 88->92 indicates condition at line 88 was never evaluated as False."})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"HTML INTERACTIVE COVERAGE HEATMAP (--cov-report=html)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"30",width:"770",height:"195",rx:"6",fill:"#090d16",stroke:"#475569"}),e.jsx("rect",{x:"25",y:"30",width:"770",height:"30",rx:"6",fill:"#1e293b"}),e.jsx("text",{x:"35",y:"50",fill:"#cbd5e1",fontSize:"10",fontFamily:"monospace",children:"htmlcov/src_billing_processor_py.html • 93.3% Coverage"}),e.jsx("rect",{x:"35",y:"70",width:"750",height:"22",rx:"2",fill:"#064e3b"}),e.jsx("text",{x:"45",y:"85",fill:"#86efac",fontSize:"9",fontFamily:"monospace",children:"44:   def pay_tuition(self, amount: float):"}),e.jsx("rect",{x:"35",y:"95",width:"750",height:"42",rx:"2",fill:"#881337",stroke:"#fb7185"}),e.jsx("text",{x:"45",y:"110",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:"45:       if amount <= 0:"}),e.jsx("text",{x:"45",y:"128",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:'46:           raise ValueError("Payment must be positive")  # MISSED (RED)'}),e.jsx("rect",{x:"35",y:"140",width:"750",height:"22",rx:"2",fill:"#78350f",stroke:"#f59e0b"}),e.jsx("text",{x:"45",y:"155",fill:"#fef3c7",fontSize:"9",fontFamily:"monospace",children:"88:       if self.is_scholarship_eligible():  # PARTIAL BRANCH (YELLOW)"}),e.jsx("text",{x:"45",y:"195",fill:"#e9d5ff",fontSize:"9",children:"🟢 Green = Executed in tests | 🔴 Red = Never executed | 🟡 Yellow = Partial branch (True or False missed)"})]})]})})]}),e.jsxs("section",{ref:m,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Quality Gate & Branch Coverage Simulator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Adjust tested decision branch counts, toggle branch coverage evaluation, and set CI/CD quality gate failure thresholds:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"CI Quality Gate Threshold (--cov-fail-under):"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:[80,85,90].map(i=>e.jsxs("button",{onClick:()=>b(i),className:o("p-2.5 rounded-xl border text-center font-mono font-bold transition-all",t===i?"bg-teal-950/60 border-teal-500 text-teal-300 shadow-md":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:[i,"% Threshold"]},i))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Tested Decision Branches:"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{count:2,label:"2 of 4 Branches (50%)",desc:"Misses False paths"},{count:4,label:"4 of 4 Branches (100%)",desc:"All paths tested"}].map(i=>e.jsxs("button",{onClick:()=>g(i.count),className:o("p-2.5 rounded-xl border text-left transition-all",d===i.count?"bg-cyan-950/60 border-cyan-500 shadow-md":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-slate-200",children:i.label}),e.jsx("div",{className:"text-[10px] text-cyan-400 font-mono",children:i.desc})]},i.count))})]})]}),e.jsxs("div",{className:"flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-bold text-white",children:"Enable Strict Branch Coverage (--cov-branch)"}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Forces coverage calculation to evaluate both True and False outcomes"})]}),e.jsx("button",{onClick:()=>f(!l),className:o("px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all",l?"bg-emerald-950 border border-emerald-500 text-emerald-300":"bg-slate-800 border border-slate-700 text-slate-400"),children:l?"BRANCH COVERAGE: ACTIVE":"STATEMENT ONLY (LENIENT)"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Computed Code Coverage"}),e.jsxs("div",{className:"text-3xl font-bold font-mono text-teal-300",children:[c,"%"]}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:l?`${d}/${a} branches`:"100% statements"})]}),e.jsxs("div",{className:o("p-4 rounded-xl border transition-all",s?"bg-emerald-950/40 border-emerald-500/70":"bg-rose-950/40 border-rose-500/70"),children:[e.jsx("div",{className:o("text-xs font-medium mb-1",s?"text-emerald-400":"text-rose-400"),children:"CI/CD Build Quality Gate"}),e.jsx("div",{className:o("text-2xl font-bold font-mono",s?"text-emerald-300":"text-rose-300"),children:s?"✅ BUILD PASSED":"❌ BUILD FAILED"}),e.jsx("div",{className:"text-[11px] text-slate-300 mt-1",children:s?`Coverage >= ${t}%`:`Required ${t}%, Got ${c}%`})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"Diagnostic Quality"}),e.jsx("div",{className:"text-xs font-bold font-mono text-purple-300 mt-1 leading-snug",children:l&&d===4?"Production Ready: 100% Robustness":"Untested False branches exist!"})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Generated pyproject.toml Configuration & CLI:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:r})]})]})]}),e.jsxs("section",{ref:m,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Coverage Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade code coverage labs covering statement vs branch metrics, exclusion pragmas, terminal diagnostic tables, and the complete institutional audit:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Statement Coverage vs Branch Decision Coverage"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Demonstrating how a single test achieves 100% line coverage while missing critical False branches in scholarship calculations."})]}),e.jsx(h,{fileModule:L,title:"basic_statement_vs_branch_coverage.py",highlightLines:[18,24,34,46]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Exclusion Pragmas & pyproject.toml Standards"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Using ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"# pragma: no cover"})," on untestable boilerplate and configuring project-wide coverage rules."]})]}),e.jsx(h,{fileModule:F,title:"coverage_configuration_and_exclusions.py",highlightLines:[20,24,42]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: pytest-cov CLI Reports & Missing Line Diagnostics"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Interpreting terminal missing line number ranges (",e.jsx("code",{className:"text-purple-300 font-mono",children:"45-47"}),") and branch decision markers (",e.jsx("code",{className:"text-purple-300 font-mono",children:"88->92"}),")."]})]}),e.jsx(h,{fileModule:W,title:"pytest_cov_cli_and_html_reports.py",highlightLines:[14,21]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Student Ledger 100% Coverage Audit"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Complete audit of student fee mutations, merit tiers, and settlement logic for Mamata, Mahima, and Abhronila across Barrackpore, Kolkata, and Ichapur."})]}),e.jsx(h,{fileModule:U,title:"institutional_coverage_audit_suite.py",highlightLines:[19,31,48,64]})]})]})]}),e.jsxs("section",{ref:m,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Code Coverage Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Chasing 100% Vanity Coverage"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Writing low-value tests for trivial getters, setters, or Django settings files to hit 100% creates maintenance drag with zero reliability gain."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: Testing trivial def get_name(self): return self.name",`
`,"# BEST PRACTICE: Focus on 85%+ branch coverage on core logic"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Ignoring Branch Coverage (--cov-branch)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Evaluating only statement coverage hides untested ",e.jsx("code",{className:"text-rose-400 font-mono",children:"else:"})," branches and unhandled boolean decision conditions."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: pytest --cov=src (Misses False branches!)",`
`,"# FIX: pytest --cov=src --cov-branch"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Counting Test Files as Source Code"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Running ",e.jsx("code",{className:"text-rose-400 font-mono",children:"pytest --cov=."})," includes test files in the coverage calculation, artificially inflating coverage numbers."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: --cov=. (Counts tests as source!)",`
`,'# FIX: --cov=src or source = ["src"]']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Tests with Zero Assertions"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Executing code without asserting on the return value gives high line coverage while testing absolutely nothing!"}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: def test_f(): calculate_fee() # 100% coverage, 0 checks!",`
`,"# FIX: assert calculate_fee() == 8500.0"]})]})]})]}),e.jsxs("section",{ref:m,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional Code Coverage Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Enable Branch Coverage:"})," Always include ",e.jsx("code",{className:"text-teal-300 font-mono",children:"--cov-branch"})," to test both True and False decision paths."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Set CI Quality Gates:"})," Enforce ",e.jsx("code",{className:"text-teal-300 font-mono",children:"--cov-fail-under=85"})," to block pull requests that degrade coverage."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Exclude Boilerplate via Pragmas:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"# pragma: no cover"})," for untestable ",e.jsx("code",{className:"text-teal-300 font-mono",children:"__repr__"})," and debug fallbacks."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Audit Missing Lines with HTML Reports:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"--cov-report=html"})," to visually inspect uncovered red lines."]})]})]})]}),e.jsx("section",{ref:m,className:"section-hidden",children:e.jsx(y,{title:"Measuring Code Coverage with pytest-cov FAQs",questions:z})}),e.jsx("section",{ref:m,className:"section-hidden",children:e.jsx(v,{content:G,title:"Topic 7: Measuring Code Coverage with pytest-cov Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic7_note.txt"})}),e.jsx("section",{ref:m,className:"section-hidden",children:e.jsx(w,{note:"Code coverage is not a competition to reach vanity 100% metrics—it is a diagnostic flashlight that reveals untested logical blind spots. In our institutional student management systems across Barrackpore, Kolkata, Ichapur, and Jadavpur, auditing branch coverage ensures that every discount tier, scholarship boundary, and payment exception for Mamata, Mahima, and Abhronila is verified under both True and False conditions. Enforcing an 85% branch coverage gate in your CI pipeline guarantees rock-solid reliability across every production deployment."})})]})]})}const re=Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})),q=`"""\r
# Module: 004_003_python-testing\r
# Topic 8: Introduction to Test-Driven Development (TDD) workflow\r
# File: tdd_red_green_refactor_cycle.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Step-by-step Red-Green-Refactor cycle implementing a student GPA calculator.\r
"""\r
\r
# ==============================================================================\r
# TDD CYCLE 1: EMPTY INPUT HANDLING\r
# ==============================================================================\r
\r
# STEP 1: 🔴 RED (Write failing test)\r
def test_calculate_gpa_empty_list_returns_zero():\r
    # Production code not written yet!\r
    # assert calculate_gpa([]) == 0.0\r
    pass\r
\r
# STEP 2: 🟢 GREEN (Write minimum code to pass)\r
def calculate_gpa_v1(marks: list[float]) -> float:\r
    if not marks:\r
        return 0.0\r
    return marks[0]\r
\r
# ==============================================================================\r
# TDD CYCLE 2: SINGLE AND MULTIPLE MARKS CALCULATION\r
# ==============================================================================\r
\r
# STEP 1: 🔴 RED (Write failing test for multiple grades)\r
def test_calculate_gpa_multiple_grades():\r
    # assert calculate_gpa([80.0, 90.0, 100.0]) == 90.0\r
    pass\r
\r
# STEP 2: 🟢 GREEN (Implement arithmetic mean)\r
def calculate_gpa_v2(marks: list[float]) -> float:\r
    if not marks:\r
        return 0.0\r
    total = 0.0\r
    for m in marks:\r
        total += m\r
    return total / len(marks)\r
\r
# ==============================================================================\r
# TDD CYCLE 3: 🔵 REFACTOR (Clean, idiomatic Python with rounding)\r
# ==============================================================================\r
\r
def calculate_gpa(marks: list[float], decimal_places: int = 2) -> float:\r
    """Refactored production implementation: clean, functional, and guarded."""\r
    if not marks:\r
        return 0.0.as_integer_ratio() and 0.0\r
    for score in marks:\r
        if not (0.0 <= score <= 100.0):\r
            raise ValueError(f"Score {score} outside valid range [0, 100].")\r
    return round(sum(marks) / len(marks), decimal_places)\r
\r
# ------------------------------------------------------------------------------\r
# TEST SUITE VERIFYING FINAL REFACTORED TDD ARTIFACT\r
# ------------------------------------------------------------------------------\r
def run_tdd_test_suite():\r
    print("   [...] Running TDD Verification Test Suite...")\r
\r
    # Cycle 1: Empty list specification\r
    assert calculate_gpa([]) == 0.0\r
    print("   [PASS] 1. Empty marks list returns 0.0 (Green verified)")\r
\r
    # Cycle 2: Single item specification\r
    assert calculate_gpa([88.5]) == 88.5\r
    print("   [PASS] 2. Single mark returns exact value (Green verified)")\r
\r
    # Cycle 3: Multi-course mean specification for Mamata (Barrackpore)\r
    mamata_marks = [95.0, 92.5, 98.0, 90.5]\r
    assert calculate_gpa(mamata_marks) == 94.0\r
    print("   [PASS] 3. Mamata 4-course GPA -> 94.0 (Green verified)")\r
\r
    # Cycle 4: Edge case validation error\r
    try:\r
        calculate_gpa([95.0, -10.0])\r
        assert False, "Expected ValueError on negative score"\r
    except ValueError as e:\r
        assert "outside valid range" in str(e)\r
        print("   [PASS] 4. Negative score rejected via ValueError (Green verified)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[TDD MICRO-CYCLE] Red -> Green -> Refactor Workflow")\r
    print("=" * 75)\r
\r
    run_tdd_test_suite()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] TDD drives design through tiny micro-specifications, producing")\r
    print("           bulletproof, self-documenting code with 100% test coverage.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,H=`"""\r
# Module: 004_003_python-testing\r
# Topic 8: Introduction to Test-Driven Development (TDD) workflow\r
# File: tdd_incremental_feature_development.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating incremental baby-step feature expansion via TDD.\r
"""\r
\r
# Story 1: Calculate basic fee\r
# Story 2: Add merit discount for scores >= 90\r
# Story 3: Add regional campus grant for Barrackpore and Ichapur\r
\r
class AdmissionFeeCalculator:\r
    REGIONAL_GRANTS = {\r
        "barrackpore": 0.10,\r
        "ichapur": 0.08,\r
        "kolkata": 0.05,\r
        "jadavpur": 0.00\r
    }\r
\r
    def compute_fee(self, base_fee: float, score: float = 0.0, campus: str = "jadavpur") -> float:\r
        if base_fee <= 0:\r
            raise ValueError("Base fee must be positive.")\r
        \r
        # 1. Merit discount\r
        merit_pct = 0.20 if score >= 90.0 else 0.0\r
        \r
        # 2. Regional grant\r
        regional_pct = self.REGIONAL_GRANTS.get(campus.lower(), 0.0)\r
        \r
        total_discount = min(0.35, merit_pct + regional_pct)\r
        return round(base_fee * (1.0 - total_discount), 2)\r
\r
# ------------------------------------------------------------------------------\r
# TDD INCREMENTAL TEST SPECIFICATIONS\r
# ------------------------------------------------------------------------------\r
def test_story_1_basic_fee():\r
    calc = AdmissionFeeCalculator()\r
    assert calc.compute_fee(10000.0) == 10000.0\r
    print("   [PASS] Story 1: Basic fee without discounts (Rs. 10,000)")\r
\r
def test_story_2_merit_discount():\r
    calc = AdmissionFeeCalculator()\r
    # 20% merit discount on 10,000 -> 8,000\r
    assert calc.compute_fee(10000.0, score=95.0) == 8000.0\r
    print("   [PASS] Story 2: Merit discount for score 95.0 (Rs. 8,000)")\r
\r
def test_story_3_regional_grant_stacking():\r
    calc = AdmissionFeeCalculator()\r
    # Barrackpore (10%) + Merit (20%) = 30% discount on 20,000 -> Rs. 14,000\r
    res = calc.compute_fee(20000.0, score=92.0, campus="Barrackpore")\r
    assert res == 14000.0\r
    print("   [PASS] Story 3: Stacking merit + Barrackpore regional grant (Rs. 14,000)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[TDD INCREMENTAL] Baby-Step Feature Expansion from User Stories")\r
    print("=" * 75)\r
\r
    test_story_1_basic_fee()\r
    test_story_2_merit_discount()\r
    test_story_3_regional_grant_stacking()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Building features incrementally with TDD prevents scope creep")\r
    print("           and ensures every business requirement is covered by a test.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,K=`"""\r
# Module: 004_003_python-testing\r
# Topic 8: Introduction to Test-Driven Development (TDD) workflow\r
# File: tdd_edge_cases_and_refactoring.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating writing edge case test specifications first and safe refactoring.\r
"""\r
\r
def generate_student_registration_code(campus_code: str, year: int, sequence_num: int) -> str:\r
    """Generates standardized student registration ID string e.g. 'BP-2026-0042'."""\r
    if not campus_code or len(campus_code.strip()) != 2:\r
        raise ValueError(f"Campus code must be exactly 2 characters (e.g. 'BP', 'CC').")\r
    if year < 2020 or year > 2099:\r
        raise ValueError(f"Invalid academic year: {year}")\r
    if sequence_num <= 0 or sequence_num > 9999:\r
        raise ValueError(f"Sequence number must be between 1 and 9999.")\r
    \r
    return f"{campus_code.upper().strip()}-{year}-{sequence_num:04d}"\r
\r
# ------------------------------------------------------------------------------\r
# TDD EDGE CASE TEST SPECIFICATIONS\r
# ------------------------------------------------------------------------------\r
def test_valid_standard_code():\r
    code = generate_student_registration_code("BP", 2026, 42)\r
    assert code == "BP-2026-0042"\r
    print("   [PASS] 1. Standard format formatting verified ('BP-2026-0042')")\r
\r
def test_lowercase_and_whitespace_campus_trimmed():\r
    code = generate_student_registration_code(" ic ", 2026, 7)\r
    assert code == "IC-2026-0007"\r
    print("   [PASS] 2. Whitespace and lowercase campus normalized ('IC-2026-0007')")\r
\r
def test_invalid_campus_length_raises():\r
    try:\r
        generate_student_registration_code("BARRACKPORE", 2026, 1)\r
        assert False, "Expected ValueError on long campus code"\r
    except ValueError as e:\r
        assert "exactly 2 characters" in str(e)\r
        print("   [PASS] 3. Long campus code rejected via ValueError")\r
\r
def test_out_of_range_sequence_raises():\r
    try:\r
        generate_student_registration_code("CC", 2026, 10000)\r
        assert False, "Expected ValueError on sequence > 9999"\r
    except ValueError as e:\r
        assert "between 1 and 9999" in str(e)\r
        print("   [PASS] 4. Sequence number overflow rejected via ValueError")\r
\r
def main():\r
    print("=" * 75)\r
    print("[TDD EDGE CASES] Test-First Boundary & Error Specification")\r
    print("=" * 75)\r
\r
    test_valid_standard_code()\r
    test_lowercase_and_whitespace_campus_trimmed()\r
    test_invalid_campus_length_raises()\r
    test_out_of_range_sequence_raises()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Writing edge-case tests before code guarantees robust input")\r
    print("           validation and eliminates boundary defect leaks.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,Y=`"""\r
# Module: 004_003_python-testing\r
# Topic 8: Introduction to Test-Driven Development (TDD) workflow\r
# File: institutional_tdd_admission_engine_case_study.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: End-to-end multi-campus student admission, scholarship calculation,\r
#              and academic transcript engine designed 100% via TDD workflow.\r
"""\r
\r
class InstitutionalAdmissionEngine:\r
    """Production domain engine designed 100% via TDD."""\r
    def __init__(self):\r
        self.students = {}\r
        self.grades = {}\r
\r
    def admit_student(self, sid: str, name: str, campus: str, base_fee: float, score: float) -> dict:\r
        if not sid:\r
            raise ValueError("Student ID required.")\r
        if sid in self.students:\r
            raise KeyError(f"Student '{sid}' already admitted.")\r
        if base_fee <= 0:\r
            raise ValueError("Base fee must be positive.")\r
\r
        # Merit waiver\r
        waiver_pct = 0.20 if score >= 90.0 else (0.10 if score >= 80.0 else 0.0)\r
        net_fee = round(base_fee * (1.0 - waiver_pct), 2)\r
\r
        student_record = {\r
            "sid": sid,\r
            "name": name,\r
            "campus": campus,\r
            "base_fee": base_fee,\r
            "net_fee": net_fee,\r
            "score": score,\r
            "status": "ENROLLED"\r
        }\r
        self.students[sid] = student_record\r
        self.grades[sid] = {}\r
        return student_record\r
\r
    def submit_course_grade(self, sid: str, course_name: str, grade_score: float):\r
        if sid not in self.students:\r
            raise KeyError(f"Student '{sid}' not enrolled.")\r
        if not (0.0 <= grade_score <= 100.0):\r
            raise ValueError("Grade must be between 0 and 100.")\r
        self.grades[sid][course_name] = grade_score\r
\r
    def generate_transcript(self, sid: str) -> dict:\r
        if sid not in self.students:\r
            raise KeyError(f"Student '{sid}' not enrolled.")\r
        \r
        scores = list(self.grades[sid].values())\r
        gpa = round(sum(scores) / len(scores), 2) if scores else 0.0\r
        \r
        status = "PASSED" if gpa >= 40.0 else "FAILED"\r
        if gpa >= 90.0:\r
            honors = "DISTINCTION"\r
        elif gpa >= 75.0:\r
            honors = "FIRST_CLASS"\r
        else:\r
            honors = "GENERAL"\r
\r
        return {\r
            "student": self.students[sid]["name"],\r
            "campus": self.students[sid]["campus"],\r
            "courses_completed": len(scores),\r
            "gpa": gpa,\r
            "honors": honors,\r
            "status": status\r
        }\r
\r
# ------------------------------------------------------------------------------\r
# COMPREHENSIVE TDD SPECIFICATION SUITE\r
# ------------------------------------------------------------------------------\r
def run_institutional_tdd_suite():\r
    print("   [...] Running Comprehensive Institutional TDD Specification Suite...")\r
    engine = InstitutionalAdmissionEngine()\r
\r
    # Spec 1: Admit Mamata at Barrackpore Campus with 20% Top Merit Waiver\r
    mamata = engine.admit_student("STU_BP_01", "Mamata", "Barrackpore", 20000.0, score=96.0)\r
    assert mamata["net_fee"] == 16000.0\r
    assert mamata["status"] == "ENROLLED"\r
    print("   [PASS] Spec 1: Mamata admitted at Barrackpore with 20% waiver (Net: Rs. 16,000)")\r
\r
    # Spec 2: Duplicate admission prevention\r
    try:\r
        engine.admit_student("STU_BP_01", "Mamata Duplicate", "Barrackpore", 20000.0, 96.0)\r
        assert False\r
    except KeyError:\r
        print("   [PASS] Spec 2: Duplicate student ID rejected via KeyError")\r
\r
    # Spec 3: Course grades submission and transcript generation with Distinction honors\r
    engine.submit_course_grade("STU_BP_01", "Python Mastery", 96.0)\r
    engine.submit_course_grade("STU_BP_01", "Automated Testing", 94.0)\r
    engine.submit_course_grade("STU_BP_01", "Data Structures", 92.0)\r
\r
    transcript = engine.generate_transcript("STU_BP_01")\r
    assert transcript["student"] == "Mamata"\r
    assert transcript["courses_completed"] == 3\r
    assert transcript["gpa"] == 94.0\r
    assert transcript["honors"] == "DISTINCTION"\r
    assert transcript["status"] == "PASSED"\r
    print("   [PASS] Spec 3: Mamata transcript generated: 94.0 GPA with DISTINCTION")\r
\r
    # Spec 4: Admit Mahima at Kolkata Campus with First Class honors\r
    mahima = engine.admit_student("STU_CC_02", "Mahima", "Kolkata", 15000.0, score=85.0)\r
    assert mahima["net_fee"] == 13500.0\r
    engine.submit_course_grade("STU_CC_02", "Python Mastery", 84.0)\r
    engine.submit_course_grade("STU_CC_02", "Automated Testing", 86.0)\r
    \r
    t_mahima = engine.generate_transcript("STU_CC_02")\r
    assert t_mahima["gpa"] == 85.0\r
    assert t_mahima["honors"] == "FIRST_CLASS"\r
    print("   [PASS] Spec 4: Mahima admitted at Kolkata: 85.0 GPA with FIRST_CLASS")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Complete Institutional Admission & Transcript Engine via TDD")\r
    print("=" * 80)\r
\r
    run_institutional_tdd_suite()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] TDD guarantees that complex business domains are designed with")\r
    print("           clean modular boundaries, self-documenting APIs, and 100% test coverage.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,X=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_003: PYTHON TESTING\r
            TOPIC 8: INTRODUCTION TO TEST-DRIVEN DEVELOPMENT (TDD) WORKFLOW\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. THE RED-GREEN-REFACTOR MICRO-CYCLE\r
--------------------------------------------------------------------------------\r
  1. 🔴 RED:\r
     Write a small, focused test for a new requirement before writing code.\r
     Run test → Verify it FAILS for the expected reason (e.g. function missing).\r
\r
  2. 🟢 GREEN:\r
     Write the MINIMUM amount of production code to make the test pass.\r
     Run test → Verify it PASSES.\r
\r
  3. 🔵 REFACTOR:\r
     Clean up duplication, improve variable names, optimize algorithms.\r
     Run test → Verify suite REMAINS GREEN.\r
\r
--------------------------------------------------------------------------------\r
2. THE THREE LAWS OF TDD (UNCLE BOB)\r
--------------------------------------------------------------------------------\r
  Law 1: You may not write production code until you have written a failing test.\r
  Law 2: You may not write more of a unit test than is sufficient to fail.\r
  Law 3: You may not write more production code than is sufficient to pass.\r
\r
--------------------------------------------------------------------------------\r
3. TDD EXAMPLE: ADMISSION WAIVER CALCULATION\r
--------------------------------------------------------------------------------\r
  # Step 1: Write Test (RED)\r
  def test_full_waiver_for_top_performer():\r
      assert calculate_waiver(score=95.0, fee=10000.0) == 10000.0\r
\r
  # Step 2: Implement Minimum Code (GREEN)\r
  def calculate_waiver(score: float, fee: float) → float:\r
      if score >= 90.0:\r
          return fee\r
      return 0.0\r
\r
  # Step 3: Refactor cleanly with constants and type hints (REFACTOR)\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 8: TEST-DRIVEN DEVELOPMENT (TDD)\r
================================================================================\r
`,Q=[{question:"What is Test-Driven Development (TDD) and what is its core philosophy?",shortAnswer:"TDD is a software engineering practice where unit tests are written BEFORE writing the production code, using the tests as executable specifications to drive software design, ensure high modularity, and guarantee high test coverage.",explanation:"Core definition and philosophy of TDD.",hint:"Writing failing tests first to guide and drive the implementation of production code.",level:"basic",codeExample:"# 1. Write failing test → 2. Write minimum code → 3. Refactor"},{question:"What are the three distinct phases of the TDD 'Red-Green-Refactor' micro-cycle?",shortAnswer:"1. 🔴 RED: Write a failing unit test for a new feature requirement. 2. 🟢 GREEN: Write the minimum necessary production code to make the test pass. 3. 🔵 REFACTOR: Clean up code structure and remove duplication while keeping tests green.",explanation:"The foundational Red-Green-Refactor rhythm of TDD.",hint:"RED = failing test, GREEN = make it pass, REFACTOR = clean code while green.",level:"basic",codeExample:"# RED: test fails | GREEN: test passes | REFACTOR: clean design"},{question:"What are the 'Three Laws of TDD' formulated by Robert C. Martin (Uncle Bob)?",shortAnswer:"1. You may not write any production code unless it is to pass a failing unit test. 2. You may not write more of a unit test than is sufficient to fail. 3. You may not write more production code than is sufficient to pass the currently failing test.",explanation:"Uncle Bob's foundational Three Laws of TDD.",hint:"1. No code without a failing test, 2. Only enough test to fail, 3. Only enough code to pass.",level:"moderate",codeExample:"# The Three Laws of TDD govern the baby-step rhythm of TDD"},{question:"Why is it mandatory to see a test FAIL (RED) before writing production code in TDD?",shortAnswer:"Seeing the test fail proves that the test actually executes, that the assertion is capable of detecting a defect, and that the test is not giving a false positive pass due to flawed test logic.",explanation:"Proving test efficacy and eliminating false positive passes.",hint:"Confirms that the test is capable of catching errors and isn't passing accidentally.",level:"basic",codeExample:"# Verify test fails for the expected reason before implementing logic"},{question:"What does 'Write the Minimum Code to Pass' mean during the GREEN phase?",shortAnswer:"Implement only the simplest, most straightforward code necessary to make the failing test pass (even hardcoding return values initially if appropriate), avoiding premature optimization or speculative features.",explanation:"Simplicity and avoiding over-engineering in the GREEN phase.",hint:"Do not write complex abstractions or extra features; write just enough code to turn the test green.",level:"basic",codeExample:"# If test asserts 2+2==4, return 4; then write next test with different inputs"},{question:"What is the purpose of the REFACTOR phase in TDD and when should it happen?",shortAnswer:"The REFACTOR phase is where developers eliminate code duplication, improve variable names, extract helper functions, and optimize algorithms with the 100% confidence that the existing green test harness will immediately catch regressions.",explanation:"Safe architectural cleanup under green test protection.",hint:"Refactoring cleans code without changing external behavior, protected by passing tests.",level:"basic",codeExample:"# Improve naming, eliminate duplication, extract classes while tests stay green"},{question:"How does TDD prevent 'Over-Engineering' and uphold the YAGNI principle (You Aren't Gonna Need It)?",shortAnswer:"Because developers are forbidden from writing production code without a corresponding failing test specification, code is only written to satisfy real, tested requirements rather than speculative future possibilities.",explanation:"YAGNI compliance through test-directed scope constraint.",hint:"Stops you from building speculative unused features because every line must satisfy a test.",level:"moderate",codeExample:"# Only write what is requested by the current failing test"},{question:"How does TDD compare to 'Test-Last' (writing tests after writing all production code)?",shortAnswer:"Writing tests last often produces hard-to-test monolithic code, incomplete edge case coverage, and tests biased to match existing implementation quirks; TDD forces modular, decoupled, testable API design from day one.",explanation:"Design pressure of TDD vs retrospective test writing.",hint:"TDD designs testable APIs upfront; Test-Last often struggles with tightly coupled code.",level:"moderate",codeExample:"# TDD drives clean API contracts; Test-Last tests whatever was already built"},{question:"What is 'Baby Steps' in TDD and why is it recommended for complex algorithms?",shortAnswer:"Baby steps involve writing tiny incremental test cases (e.g. testing 0 inputs first, then 1 item, then multiple items, then edge cases), allowing developers to build complex logic systematically without becoming overwhelmed by debugging large chunks of code.",explanation:"Incremental algorithmic development via micro-specifications.",hint:"Start with trivial inputs (0, empty, 1 item) and build up complexity gradually.",level:"basic",codeExample:"# 1. test_empty_list() → 2. test_single_item() → 3. test_multiple_items()"},{question:"How does TDD serve as 'Executable Documentation' for other developers on the team?",shortAnswer:"TDD test suites explicitly document how functions, classes, and APIs are expected to be instantiated, called, and what outputs/exceptions they produce under every known scenario, serving as living documentation that never goes out of date.",explanation:"Living specifications and self-documenting codebases.",hint:"Tests show exact real-world usage examples and contract expectations.",level:"basic",codeExample:"# Reading test_admit_student() shows exactly how to use AdmissionEngine"},{question:"What is the 'Transformation Priority Premise' (TPP) in TDD?",shortAnswer:"A concept proposed by Uncle Bob suggesting that during the GREEN phase, code should progress through simpler transformations (e.g. constant → variable → conditional → loop → recursion) to avoid taking overly large algorithmic jumps.",explanation:"Algorithmic transformation hierarchy in TDD.",hint:"Prefer simple transformations (like variables or if statements) before adding complex loops.",level:"complex",codeExample:"# Transform constant → variable → if/else → loop"},{question:"What should you do if a test fails unexpectedly during the REFACTOR phase?",shortAnswer:"Immediately revert the refactoring change (e.g. 'git checkout' or undo), return to a known green state, and retry the refactoring in smaller, safer incremental steps.",explanation:"Disciplined recovery during refactoring regressions.",hint:"Undo the edit immediately to return to GREEN, then take smaller steps.",level:"basic",codeExample:"# Never continue refactoring on a RED test suite! Return to GREEN first."},{question:"Can TDD be practiced effectively when building GUI frontend applications?",shortAnswer:"Yes, by separating business domain logic, state management, and calculation engines from UI rendering, practicing strict TDD on the core logic and using component testing libraries for views.",explanation:"Separation of concerns enabling TDD in frontend/full-stack architectures.",hint:"Separate business state from UI rendering and drive state transitions with TDD.",level:"moderate",codeExample:"# TDD student_ledger_state.js independently of React DOM rendering"},{question:"What is the role of Mocking in a TDD workflow?",shortAnswer:"In TDD (especially the London/Mockist school), mocks allow developers to define the interface contracts between collaborating objects and external services before those services are even implemented.",explanation:"Outside-in TDD and interface discovery via test doubles.",hint:"Mocks let you design interfaces for external dependencies before implementing them.",level:"moderate",codeExample:"# Mocks help define external collaborators during outside-in TDD"},{question:"What is the difference between 'Inside-Out' (Chicago / Classicist) and 'Outside-In' (London / Mockist) TDD?",shortAnswer:"Inside-Out starts by driving core domain models and pure algorithmic units first, working outwards toward API layers; Outside-In starts at user boundaries/entry points with mock doubles, discovering internal component contracts downwards.",explanation:"Classicist vs Mockist TDD schools of thought.",hint:"Inside-Out starts with core data models; Outside-In starts at the user interface/API boundary.",level:"complex",codeExample:"# Inside-Out: Student → Ledger → AdmissionEngine | Outside-In: API → Engine → Storage"},{question:"Why is TDD considered a design technique rather than just a testing technique?",shortAnswer:"Because writing tests first forces the developer to think about API usability, naming, loose coupling, and modularity from the client's perspective before getting lost in implementation details.",explanation:"Design feedback loops driven by test-first engineering.",hint:"Writing tests first forces you to design clean, caller-friendly APIs before writing code.",level:"basic",codeExample:"# Design API from the caller's perspective first"},{question:"How does TDD impact long-term debugging time and defect resolution costs?",shortAnswer:"TDD catches defects within seconds of creation at the developer's workstation, reducing production bugs by 40-80% and drastically cutting expensive post-deployment debugging cycles.",explanation:"Defect reduction economics and ROI of TDD.",hint:"Bugs are caught immediately within seconds, preventing expensive production debugging.",level:"basic",codeExample:"# Defects caught within 5 seconds of writing the code"},{question:"What is a common pitfall for developers beginning TDD?",shortAnswer:"Writing tests that are too large (taking giant leaps instead of baby steps), or jumping ahead to write production code before having a clean, failing test specification.",explanation:"Common beginner TDD anti-patterns.",hint:"Writing huge tests or writing code before having a failing test.",level:"basic",codeExample:"# Take small, bite-sized baby steps"},{question:"How do you know when you are done implementing a feature in TDD?",shortAnswer:"When all acceptance criteria have corresponding passing unit tests, all edge cases and boundary conditions are covered, code is cleanly refactored, and all tests in the suite are green.",explanation:"Definition of done in TDD workflows.",hint:"When all requirements have green tests, edge cases are covered, and code is refactored.",level:"basic",codeExample:"# All acceptance tests passing + clean refactored code = Done"},{question:"What is the ultimate golden rule of Test-Driven Development?",shortAnswer:"Never write a single line of production code without a failing unit test to justify it, keep micro-cycles short (seconds, not hours), and refactor ruthlessly under the safety of a 100% green test suite.",explanation:"The complete enterprise TDD standard.",hint:"Never code without a failing test, keep cycles fast, refactor while green.",level:"basic",codeExample:"# Enterprise Test-Driven Development Standard"}];function $(){const p=x.useRef([]),[n,u]=x.useState("redGreenCycle"),[t,b]=x.useState("RED");let d="🔴 PHASE 1: RED (Failing Test Specification)",g="Write a failing test for a new requirement before implementing code",l="FAILED: AssertionError: Expected Rs. 16,000, got None";t==="RED"?(d="🔴 PHASE 1: RED (Failing Specification)",g="Write a clear failing test verifying admission waiver calculation for Mamata",l="FAILED: AssertionError / NameError (No production code yet!)"):t==="GREEN"?(d="🟢 PHASE 2: GREEN (Minimum Viable Implementation)",g="Write the simplest possible code to pass the test without over-engineering",l="PASSED: calculate_waiver(95.0, 20000.0) == 16000.0 ✅"):t==="REFACTOR"&&(d="🔵 PHASE 3: REFACTOR (Design Optimization)",g="Clean up code duplication, extract regional constants, and add type hints",l="PASSED: 100% Green Suite protecting clean refactored architecture ✅");const f=`# Test-Driven Development (TDD) - Phase: ${t}
# Target: Mamata Admission Waiver Calculation (Barrackpore Campus)

${t==="RED"?`# 🔴 STEP 1: Write the failing test FIRST!
def test_mamata_top_merit_waiver():
    # Production function 'calculate_waiver' does NOT exist yet!
    result = calculate_waiver(score=95.0, base_fee=20000.0)
    assert result == 16000.0  # 20% merit discount applied

# CLI Execution:
# > pytest test_waiver.py
# FAILED: NameError: name 'calculate_waiver' is not defined`:t==="GREEN"?`# 🟢 STEP 2: Write the MINIMUM code to turn the test green!
def calculate_waiver(score: float, base_fee: float) → float:
    if score >= 90.0:
        return base_fee * 0.80  # Minimum direct code
    return base_fee

def test_mamata_top_merit_waiver():
    assert calculate_waiver(95.0, 20000.0) == 16000.0

# CLI Execution:
# > pytest test_waiver.py
# 1 passed in 0.01s (GREEN!)`:`# 🔵 STEP 3: REFACTOR cleanly with guard clauses, constants & type hints!
from typing import Final

TOP_MERIT_THRESHOLD: Final[float] = 90.0
TOP_MERIT_DISCOUNT_PCT: Final[float] = 0.20

def calculate_waiver(score: float, base_fee: float) → float:
    """Calculates final net tuition after applying institutional merit rules."""
    if base_fee <= 0:
        raise ValueError("Base tuition fee must be positive.")
    if not (0.0 <= score <= 100.0):
        raise ValueError(f"Score {score} outside valid bracket [0, 100].")

    discount_rate = TOP_MERIT_DISCOUNT_PCT if score >= TOP_MERIT_THRESHOLD else 0.0
    return round(base_fee * (1.0 - discount_rate), 2)

# Existing test suite proves refactored code has ZERO regressions!
def test_mamata_top_merit_waiver():
    assert calculate_waiver(95.0, 20000.0) == 16000.0`}`;x.useEffect(()=>{const c=new IntersectionObserver(s=>{s.forEach(r=>{r.isIntersecting&&r.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return p.current.forEach(s=>{s&&c.observe(s)}),()=>c.disconnect()},[]);const a=c=>{c&&!p.current.includes(c)&&p.current.push(c)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:a,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_003"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 8"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Automated Testing, PyTest & Quality Assurance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Test-Driven Development (",e.jsx("span",{className:"text-teal-400",children:"TDD"}),") Workflow"]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master the disciplined engineering methodology of Test-Driven Development: the ",e.jsx("span",{className:"text-rose-400 font-bold",children:"Red"}),"-",e.jsx("span",{className:"text-emerald-400 font-bold",children:"Green"}),"-",e.jsx("span",{className:"text-blue-400 font-bold",children:"Refactor"})," micro-cycle, Uncle Bob's Three Laws of TDD, incremental baby-step design, driving modular domain models from executable specifications, and eliminating over-engineering with YAGNI principles."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🔴 Red: Failing Test First"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🟢 Green: Minimum Code to Pass"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🔵 Refactor: Safe Cleanup"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📜 The Three Laws of TDD"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:a,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Test-Driven Development Philosophy"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsxs("p",{children:["TDD is primarily a ",e.jsx("strong",{children:"software design methodology"})," disguised as a testing practice. By forcing developers to write the test specification before implementing production code, TDD guarantees modular, loosely coupled, and highly testable APIs while catching defects within seconds of inception:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/40 border border-rose-800/60 shadow-lg",children:[e.jsx("div",{className:"text-rose-400 font-bold text-sm mb-1",children:"1️⃣ Phase 1: 🔴 RED"}),e.jsx("code",{className:"text-xs font-mono text-rose-300 block mb-1",children:"Write Failing Test"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Write a small unit test for the next requirement. Run the test to prove it fails for the expected reason."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 shadow-lg",children:[e.jsx("div",{className:"text-emerald-400 font-bold text-sm mb-1",children:"2️⃣ Phase 2: 🟢 GREEN"}),e.jsx("code",{className:"text-xs font-mono text-emerald-300 block mb-1",children:"Minimum Code"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Write the simplest possible production code to turn the failing test green without speculative features."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"3️⃣ Phase 3: 🔵 REFACTOR"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"Clean & Optimize"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Clean up duplication, improve naming, and optimize performance under the protection of passing tests."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"4️⃣ Uncle Bob's 3 Laws"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"Micro-Step Discipline"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Strict baby-step rhythm: no production code without a failing test, and only enough code to pass."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"TDD vs Test-Last (Retrospective Testing)"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Writing tests ",e.jsx("span",{className:"text-rose-400 font-bold",children:"after writing code"})," often results in monolithic, tightly coupled functions that are difficult to isolate. Writing tests ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"first"})," forces developers to design caller-friendly APIs, modular interfaces, and boundary-checked contracts from line one."]})]})]})]}),e.jsxs("section",{ref:a,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing the Red-Green-Refactor Cycle & Defect Economics"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("redGreenCycle"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="redGreenCycle"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Red-Green-Refactor Loop"}),e.jsx("button",{onClick:()=>u("babySteps"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="babySteps"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Baby Steps Progression"}),e.jsx("button",{onClick:()=>u("defectEconomics"),className:o("px-3 py-1.5 rounded-lg transition-all",n==="defectEconomics"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Defect Cost Curve"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining the continuous feedback micro-cycle, baby-step algorithmic expansion, and defect mitigation ROI:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:n==="redGreenCycle"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"THE TDD CONTINUOUS FEEDBACK LOOP: RED ➔ GREEN ➔ REFACTOR"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("rect",{x:"35",y:"45",width:"225",height:"150",rx:"8",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"45",y:"70",fill:"#fda4af",fontSize:"13",fontWeight:"bold",children:"🔴 1. RED PHASE"}),e.jsx("text",{x:"45",y:"90",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:"Write failing test"}),e.jsx("text",{x:"45",y:"110",fill:"#ffe4e6",fontSize:"8",children:"• Define new requirement"}),e.jsx("text",{x:"45",y:"125",fill:"#ffe4e6",fontSize:"8",children:"• Assert expected outcome"}),e.jsx("text",{x:"45",y:"140",fill:"#ffe4e6",fontSize:"8",children:"• Prove test fails (RED)"}),e.jsx("text",{x:"45",y:"175",fill:"#fda4af",fontSize:"8",fontWeight:"bold",children:"Target: Detect Defect"}),e.jsx("path",{d:"M 265 120 L 295 120",stroke:"#14b8a6",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"300",y:"45",width:"225",height:"150",rx:"8",fill:"#022c22",stroke:"#10b981"}),e.jsx("text",{x:"310",y:"70",fill:"#a7f3d0",fontSize:"13",fontWeight:"bold",children:"🟢 2. GREEN PHASE"}),e.jsx("text",{x:"310",y:"90",fill:"#d1fae5",fontSize:"9",fontFamily:"monospace",children:"Minimum code to pass"}),e.jsx("text",{x:"310",y:"110",fill:"#ccfbf1",fontSize:"8",children:"• Quickest working solution"}),e.jsx("text",{x:"310",y:"125",fill:"#ccfbf1",fontSize:"8",children:"• No premature optimization"}),e.jsx("text",{x:"310",y:"140",fill:"#ccfbf1",fontSize:"8",children:"• Turn suite green (GREEN)"}),e.jsx("text",{x:"310",y:"175",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Target: Turn Green"}),e.jsx("path",{d:"M 530 120 L 560 120",stroke:"#14b8a6",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"565",y:"45",width:"220",height:"150",rx:"8",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"575",y:"70",fill:"#e0f2fe",fontSize:"13",fontWeight:"bold",children:"🔵 3. REFACTOR PHASE"}),e.jsx("text",{x:"575",y:"90",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"Clean design & speed"}),e.jsx("text",{x:"575",y:"110",fill:"#e0f2fe",fontSize:"8",children:"• Eliminate duplication"}),e.jsx("text",{x:"575",y:"125",fill:"#e0f2fe",fontSize:"8",children:"• Improve variable names"}),e.jsx("text",{x:"575",y:"140",fill:"#e0f2fe",fontSize:"8",children:"• Tests remain 100% GREEN"}),e.jsx("text",{x:"575",y:"175",fill:"#38bdf8",fontSize:"8",fontWeight:"bold",children:"Target: Clean Quality"})]})]}):n==="babySteps"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"TDD BABY STEPS: INCREMENTAL ALGORITHMIC EVOLUTION (GPA CALCULATOR)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"40",width:"180",height:"160",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"65",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"Step 1: Empty List"}),e.jsx("text",{x:"35",y:"85",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"assert calc([]) == 0.0"}),e.jsx("rect",{x:"35",y:"95",width:"160",height:"40",rx:"4",fill:"#0c4a6e"}),e.jsx("text",{x:"45",y:"115",fill:"#86efac",fontSize:"8",fontFamily:"monospace",children:"if not marks: return 0.0"}),e.jsx("text",{x:"35",y:"175",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Trivial Base Case"}),e.jsx("rect",{x:"220",y:"40",width:"180",height:"160",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"230",y:"65",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"Step 2: Single Mark"}),e.jsx("text",{x:"230",y:"85",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"assert calc([90]) == 90.0"}),e.jsx("rect",{x:"230",y:"95",width:"160",height:"40",rx:"4",fill:"#0c4a6e"}),e.jsx("text",{x:"240",y:"115",fill:"#86efac",fontSize:"8",fontFamily:"monospace",children:"return marks[0]"}),e.jsx("text",{x:"230",y:"175",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Single Item Case"}),e.jsx("rect",{x:"415",y:"40",width:"185",height:"160",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"425",y:"65",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"Step 3: Multi-Courses"}),e.jsx("text",{x:"425",y:"85",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"assert calc([80, 100]) == 90"}),e.jsx("rect",{x:"425",y:"95",width:"165",height:"40",rx:"4",fill:"#0c4a6e"}),e.jsx("text",{x:"435",y:"115",fill:"#86efac",fontSize:"8",fontFamily:"monospace",children:"return sum(m) / len(m)"}),e.jsx("text",{x:"425",y:"175",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"General Algorithm"}),e.jsx("rect",{x:"615",y:"40",width:"180",height:"160",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"625",y:"65",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"Step 4: Guards & Edge"}),e.jsx("text",{x:"625",y:"85",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"assert raises(ValueError)"}),e.jsx("rect",{x:"625",y:"95",width:"160",height:"40",rx:"4",fill:"#134e4a"}),e.jsx("text",{x:"635",y:"115",fill:"#86efac",fontSize:"8",fontFamily:"monospace",children:"if score < 0: raise Err"}),e.jsx("text",{x:"625",y:"175",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Production Hardened"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"DEFECT DETECTION TIMELINE: TDD (SECONDS) VS PRODUCTION (WEEKS/MONTHS)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"45",width:"240",height:"170",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"35",y:"70",fill:"#5eead4",fontSize:"12",fontWeight:"bold",children:"1. TDD Workstation (Seconds)"}),e.jsx("text",{x:"35",y:"95",fill:"#ccfbf1",fontSize:"9",children:"Time to catch bug: ~5 Seconds"}),e.jsx("text",{x:"35",y:"115",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"Cost to fix: $1 (Instant)"}),e.jsx("text",{x:"35",y:"145",fill:"#a7f3d0",fontSize:"8",children:"• Caught by failing unit test"}),e.jsx("text",{x:"35",y:"160",fill:"#a7f3d0",fontSize:"8",children:"• Fixed immediately in code editor"}),e.jsx("text",{x:"35",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"✅ Zero Customer Impact"}),e.jsx("rect",{x:"290",y:"45",width:"240",height:"170",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"300",y:"70",fill:"#e0f2fe",fontSize:"12",fontWeight:"bold",children:"2. CI Pipeline (Minutes)"}),e.jsx("text",{x:"300",y:"95",fill:"#bae6fd",fontSize:"9",children:"Time to catch bug: ~5 Minutes"}),e.jsx("text",{x:"300",y:"115",fill:"#fde047",fontSize:"9",fontWeight:"bold",children:"Cost to fix: $10 (Minor)"}),e.jsx("text",{x:"300",y:"145",fill:"#e0f2fe",fontSize:"8",children:"• Caught by GitHub Actions"}),e.jsx("text",{x:"300",y:"160",fill:"#e0f2fe",fontSize:"8",children:"• Blocks pull request merge"}),e.jsx("text",{x:"300",y:"195",fill:"#fde047",fontSize:"8",fontWeight:"bold",children:"⚠️ Minor Dev Interruption"}),e.jsx("rect",{x:"555",y:"45",width:"240",height:"170",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"565",y:"70",fill:"#fda4af",fontSize:"12",fontWeight:"bold",children:"3. Production (Months)"}),e.jsx("text",{x:"565",y:"95",fill:"#fecdd3",fontSize:"9",children:"Time to catch bug: ~30 Days"}),e.jsx("text",{x:"565",y:"115",fill:"#fb7185",fontSize:"9",fontWeight:"bold",children:"Cost to fix: $1000+ (Critical)"}),e.jsx("text",{x:"565",y:"145",fill:"#ffe4e6",fontSize:"8",children:"• Customer escalations & data corruption"}),e.jsx("text",{x:"565",y:"160",fill:"#ffe4e6",fontSize:"8",children:"• Emergency hotfixes & downtime"}),e.jsx("text",{x:"565",y:"195",fill:"#fb7185",fontSize:"8",fontWeight:"bold",children:"💥 Catastrophic Business Cost"})]})]})})]}),e.jsxs("section",{ref:a,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive TDD Step-by-Step Cycle Simulator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Walk through the Red, Green, and Refactor phases of implementing an institutional admission fee discount algorithm:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3",children:"Select Active TDD Phase:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[{id:"RED",label:"Phase 1: 🔴 RED",tag:"Failing Test Spec"},{id:"GREEN",label:"Phase 2: 🟢 GREEN",tag:"Minimum Working Code"},{id:"REFACTOR",label:"Phase 3: 🔵 REFACTOR",tag:"Clean Architecture"}].map(c=>e.jsxs("button",{onClick:()=>b(c.id),className:o("p-3 rounded-xl border text-left transition-all",t===c.id?c.id==="RED"?"bg-rose-950/60 border-rose-500 shadow-md shadow-rose-950/50":c.id==="GREEN"?"bg-emerald-950/60 border-emerald-500 shadow-md shadow-emerald-950/50":"bg-cyan-950/60 border-cyan-500 shadow-md shadow-cyan-950/50":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"),children:[e.jsx("div",{className:"text-xs sm:text-sm font-bold text-slate-200",children:c.label}),e.jsx("div",{className:"text-[11px] text-teal-400 font-mono mt-0.5",children:c.tag})]},c.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Current TDD Stage"}),e.jsx("div",{className:"text-xs font-bold font-mono text-teal-300 mt-1 leading-snug",children:d})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"Developer Goal"}),e.jsx("div",{className:"text-xs font-bold text-cyan-300 mt-1 leading-snug",children:g})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"Test Runner State"}),e.jsx("div",{className:"text-xs font-bold font-mono text-purple-300 mt-1 leading-snug",children:l})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"TDD Source Artifacts at Current Step:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:f})]})]})]}),e.jsxs("section",{ref:a,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & TDD Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade TDD suites covering Red-Green-Refactor cycles, baby-step incremental features, edge-case specifications, and the complete institutional admission engine:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Red-Green-Refactor Cycle (Student GPA Calculator)"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Step-by-step TDD progression from empty list handling (Red) to arithmetic mean calculation (Green) and defensive guard refactoring (Refactor)."})]}),e.jsx(h,{fileModule:q,title:"tdd_red_green_refactor_cycle.py",highlightLines:[15,23,44,58]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Incremental Baby-Step Feature Expansion from User Stories"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Implementing admission fees, merit scholarships, and stacked Barrackpore regional grants incrementally one story at a time."})]}),e.jsx(h,{fileModule:H,title:"tdd_incremental_feature_development.py",highlightLines:[19,34,40,47]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Test-First Boundary & Edge Case Specifications"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Specifying registration token formatting, whitespace trimming, and sequence number overflow exceptions before implementing code."})]}),e.jsx(h,{fileModule:K,title:"tdd_edge_cases_and_refactoring.py",highlightLines:[12,23,29,35]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Admission & Transcript Engine (100% TDD Case Study)"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Comprehensive multi-campus engine designed 100% via TDD, managing student enrollment, grade submission, and distinction honors across Mamata and Mahima."})]}),e.jsx(h,{fileModule:Y,title:"institutional_tdd_admission_engine_case_study.py",highlightLines:[17,36,42,69]})]})]})]}),e.jsxs("section",{ref:a,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. TDD Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Writing Code Before a Failing Test"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Writing production code before having a failing test violates Law 1 of TDD, creating untestable code and missing the design feedback of test-first."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: Implement engine → write test later",`
`,"# BEST PRACTICE: Write failing test → write code to pass"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Skipping the REFACTOR Phase"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Stopping as soon as tests turn green without cleaning duplication and naming creates accumulated technical debt and messy codebases."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: Red → Green → Red → Green",`
`,"# BEST PRACTICE: Red → Green → Refactor → Red → Green"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Taking Giant Leaps (Skipping Baby Steps)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Writing massive, 50-line unit tests that try to test an entire subsystem at once causes debugging paralysis when tests fail."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: Testing 10 interacting features in 1 test",`
`,"# BEST PRACTICE: Test 0 cases → 1 case → multiple → edge"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Testing Implementation Details Instead of Behavior"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Asserting on internal private variables (",e.jsx("code",{className:"text-rose-400 font-mono",children:"engine._temp_cache"}),") makes tests brittle during internal refactorings."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: assert obj._internal_counter == 1",`
`,'# BEST PRACTICE: assert obj.get_public_status() == "ACTIVE"']})]})]})]}),e.jsxs("section",{ref:a,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional TDD Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Verify the Red Failure:"})," Ensure the test fails for the expected reason before writing production code."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Write the Minimum Code:"})," Implement only what is required to pass the currently failing test (YAGNI)."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Refactor on Green Only:"})," Clean code, remove duplication, and optimize design while all tests remain green."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Treat Tests as Living Specifications:"})," Write self-documenting tests that clearly describe business behavior to future maintainers."]})]})]})]}),e.jsx("section",{ref:a,className:"section-hidden",children:e.jsx(y,{title:"Test-Driven Development (TDD) FAQs",questions:Q})}),e.jsx("section",{ref:a,className:"section-hidden",children:e.jsx(v,{content:X,title:"Topic 8: Test-Driven Development (TDD) Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic8_note.txt"})}),e.jsx("section",{ref:a,className:"section-hidden",children:e.jsx(w,{note:"Test-Driven Development transforms coding from an anxious guesswork process into a calm, confident engineering discipline. When building mission-critical student admission, fee waiver, and transcript generation engines across Barrackpore, Kolkata, Ichapur, and Jadavpur, writing our tests first for Mamata, Mahima, Abhronila, Susmita, and Debangshu ensures our API design is intuitive, our edge cases are covered from day one, and our code is refactored cleanly under the protection of a 100% green test harness."})})]})]})}const ne=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"}));export{te as T,se as a,re as b,ne as c};
