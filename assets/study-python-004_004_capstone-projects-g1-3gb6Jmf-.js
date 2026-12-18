import{b as h,j as e,a9 as d}from"./vendor-react-core-ChRuzK86.js";import{a as m}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{F as g,P as b,T as y}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const v=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 5: Top Python Technical Interview Questions & Coding Challenges\r
# File: python_internals_memory_gil_mro.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Deep dive into CPython runtime internals: Reference Counting, Cyclic GC,\r
#              C3 Linearization MRO, Mutable Defaults, and __slots__.\r
"""\r
\r
import sys\r
import gc\r
\r
# 1. C3 LINEARIZATION / METHOD RESOLUTION ORDER (MRO)\r
class BaseService:\r
    def execute(self) -> str:\r
        return "BaseService"\r
\r
class AuditService(BaseService):\r
    def execute(self) -> str:\r
        return f"Audit -> {super().execute()}"\r
\r
class AdmissionService(BaseService):\r
    def execute(self) -> str:\r
        return f"Admission -> {super().execute()}"\r
\r
class MultiCampusCoordinator(AuditService, AdmissionService):\r
    """Multiple inheritance MRO resolution order."""\r
    def execute(self) -> str:\r
        return f"Coordinator -> {super().execute()}"\r
\r
# 2. MUTABLE DEFAULT ARGUMENT TRAP & FIX\r
def buggy_append_enrollment(student: str, registry: list[str] = []) -> list[str]:\r
    registry.append(student)\r
    return registry\r
\r
def safe_append_enrollment(student: str, registry: list[str] | None = None) -> list[str]:\r
    if registry is None:\r
        registry = []\r
    registry.append(student)\r
    return registry\r
\r
# 3. __slots__ MEMORY OPTIMIZATION\r
class RegularStudent:\r
    def __init__(self, sid: str, name: str):\r
        self.sid = sid\r
        self.name = name\r
\r
class SlottedStudent:\r
    __slots__ = ("sid", "name")\r
    def __init__(self, sid: str, name: str):\r
        self.sid = sid\r
        self.name = name\r
\r
def test_internals():\r
    print("   [...] Testing CPython Memory, MRO & Slots Internals...")\r
\r
    # 1. MRO Verification (C3 Linearization)\r
    mro_names = [cls.__name__ for cls in MultiCampusCoordinator.__mro__]\r
    assert mro_names == ["MultiCampusCoordinator", "AuditService", "AdmissionService", "BaseService", "object"]\r
    print(f"   [PASS] 1. C3 Linearization MRO Order: {' -> '.join(mro_names)}")\r
\r
    # 2. Mutable Defaults Trap Verification\r
    b1 = buggy_append_enrollment("Mamata")\r
    b2 = buggy_append_enrollment("Mahima")\r
    assert b1 is b2 and len(b1) == 2, "Buggy function mutated shared default list"\r
    print("   [PASS] 2. Mutable default trap demonstrated (shared heap list instance)")\r
\r
    s1 = safe_append_enrollment("Mamata")\r
    s2 = safe_append_enrollment("Mahima")\r
    assert s1 is not s2 and len(s1) == 1 and len(s2) == 1\r
    print("   [PASS] 3. Safe default (target=None) verified with independent instances")\r
\r
    # 3. Memory Slots Check\r
    regular = RegularStudent("STU_BP_01", "Mamata")\r
    slotted = SlottedStudent("STU_BP_01", "Mamata")\r
    assert hasattr(regular, "__dict__")\r
    assert not hasattr(slotted, "__dict__")\r
    print("   [PASS] 4. __slots__ eliminated dynamic __dict__ heap overhead")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CPYTHON INTERNALS] Memory, MRO, GIL & Slots Mastery")\r
    print("=" * 75)\r
\r
    test_internals()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Mastering CPython reference counting, C3 linearization, and")\r
    print("           memory layouts separates senior engineers from juniors in interviews.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,w=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 5: Top Python Technical Interview Questions & Coding Challenges\r
# File: algorithmic_coding_challenges_solutions.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: High-frequency Python interview coding challenges: LRU Cache in O(1),\r
#              Two Sum HashMap, and Sliding Window.\r
"""\r
\r
from collections import OrderedDict\r
from typing import Any\r
\r
# ------------------------------------------------------------------------------\r
# 1. LRU CACHE (LEAST RECENTLY USED) IN O(1) TIME\r
# ------------------------------------------------------------------------------\r
class LRUCache:\r
    """Least Recently Used (LRU) Cache operating in O(1) get and put time."""\r
    def __init__(self, capacity: int):\r
        if capacity <= 0:\r
            raise ValueError("Capacity must be positive.")\r
        self.capacity = capacity\r
        self.cache: OrderedDict[str, Any] = OrderedDict()\r
\r
    def get(self, key: str) -> Any:\r
        if key not in self.cache:\r
            return -1\r
        # Move accessed key to the right (most recently used)\r
        self.cache.move_to_end(key)\r
        return self.cache[key]\r
\r
    def put(self, key: str, value: Any) -> None:\r
        if key in self.cache:\r
            self.cache.move_to_end(key)\r
        self.cache[key] = value\r
\r
        # Evict oldest from the left if capacity exceeded\r
        if len(self.cache) > self.capacity:\r
            self.cache.popitem(last=False)\r
\r
# ------------------------------------------------------------------------------\r
# 2. TWO SUM IN O(N) TIME & O(N) SPACE\r
# ------------------------------------------------------------------------------\r
def two_sum(nums: list[int], target: int) -> list[int]:\r
    """Finds indices of two numbers that add up to target in O(n) time."""\r
    seen: dict[int, int] = {}\r
    for idx, num in enumerate(nums):\r
        complement = target - num\r
        if complement in seen:\r
            return [seen[complement], idx]\r
        seen[num] = idx\r
    return []\r
\r
# ------------------------------------------------------------------------------\r
# 3. SLIDING WINDOW MAXIMUM / SUBARRAY SUM IN O(N) TIME\r
# ------------------------------------------------------------------------------\r
def max_consecutive_sum(nums: list[int], k: int) -> int:\r
    """Finds maximum sum of any contiguous subarray of size k in O(n) time."""\r
    if len(nums) < k or k <= 0:\r
        return 0\r
    \r
    current_sum = sum(nums[:k])\r
    max_sum = current_sum\r
\r
    for i in range(k, len(nums)):\r
        current_sum += nums[i] - nums[i - k]\r
        max_sum = max(max_sum, current_sum)\r
\r
    return max_sum\r
\r
def test_algorithms():\r
    print("   [...] Testing Classic Interview Algorithms & Data Structures...")\r
\r
    # 1. LRU Cache Verification\r
    lru = LRUCache(2)\r
    lru.put("STU_BP_01", "Mamata")\r
    lru.put("STU_CC_01", "Mahima")\r
    assert lru.get("STU_BP_01") == "Mamata" # Marks Mamata as MRU\r
\r
    lru.put("STU_IC_01", "Abhronila")      # Evicts Mahima (LRU)\r
    assert lru.get("STU_CC_01") == -1       # Mahima evicted\r
    assert lru.get("STU_BP_01") == "Mamata" # Mamata retained\r
    print("   [PASS] 1. O(1) LRU Cache operations and eviction verified")\r
\r
    # 2. Two Sum Verification\r
    indices = two_sum([2, 7, 11, 15], 9)\r
    assert indices == [0, 1]\r
    print(f"   [PASS] 2. Two Sum O(n) Hash Map found indices: {indices}")\r
\r
    # 3. Sliding Window Verification\r
    max_fee = max_consecutive_sum([1000, 2500, 3000, 1500, 5000], 3)\r
    assert max_fee == 9500 # [3000, 1500, 5000]\r
    print(f"   [PASS] 3. Sliding Window Max Sum (k=3): Rs. {max_fee:,}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[ALGORITHMIC CHALLENGES] High-Frequency Technical Interview Solutions")\r
    print("=" * 75)\r
\r
    test_algorithms()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Using optimal data structures (HashMaps, OrderedDict, Two Pointers)")\r
    print("           achieves linear O(n) and constant O(1) interview solutions.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,S=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 5: Top Python Technical Interview Questions & Coding Challenges\r
# File: concurrency_and_asyncio_interview_patterns.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating Threading vs Multiprocessing vs Asyncio paradigms.\r
"""\r
\r
import asyncio\r
import time\r
from typing import Any\r
\r
# 1. ASYNCIO CONCURRENT TASK RUNNER\r
async def fetch_campus_ledger_async(campus: str, delay: float) -> dict[str, Any]:\r
    """Simulates asynchronous non-blocking I/O network call."""\r
    await asyncio.sleep(delay)\r
    return {"campus": campus, "status": "SYNCED", "latency": delay}\r
\r
async def run_concurrent_campus_sync():\r
    """Runs multiple asynchronous I/O operations concurrently with asyncio.gather."""\r
    start_time = time.perf_counter()\r
    results = await asyncio.gather(\r
        fetch_campus_ledger_async("Barrackpore", 0.05),\r
        fetch_campus_ledger_async("Kolkata", 0.05),\r
        fetch_campus_ledger_async("Ichapur", 0.05)\r
    )\r
    elapsed = time.perf_counter() - start_time\r
    return results, elapsed\r
\r
def test_asyncio_concurrency():\r
    print("   [...] Testing Asyncio Event Loop Concurrency...")\r
    results, elapsed = asyncio.run(run_concurrent_campus_sync())\r
    assert len(results) == 3\r
    # Total runtime should be ~0.05s instead of sequential 0.15s\r
    assert elapsed < 0.12, f"Asyncio concurrency was slower than expected: {elapsed:.3f}s"\r
    print(f"   [PASS] 1. 3 Async tasks completed concurrently in {elapsed*1000:.1f}ms (vs 150ms sequential)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CONCURRENCY PATTERNS] Asyncio Event Loop vs Threads vs Processes")\r
    print("=" * 75)\r
\r
    test_asyncio_concurrency()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Use Asyncio for thousands of concurrent network I/O sockets,")\r
    print("           Threading for legacy I/O, and Multiprocessing for CPU bound loads.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,j=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 5: Top Python Technical Interview Questions & Coding Challenges\r
# File: institutional_interview_technical_assessment.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Live technical interview assessment combining LRU Caching,\r
#              Big-O query optimization, and thread-safe data pipelines.\r
"""\r
\r
from collections import OrderedDict\r
from dataclasses import dataclass\r
import threading\r
from typing import Optional\r
\r
@dataclass\r
class StudentDossier:\r
    sid: str\r
    name: str\r
    campus: str\r
    tuition_balance: float\r
\r
class ThreadSafeStudentCache:\r
    """Production thread-safe LRU cache for student profile lookups."""\r
    def __init__(self, capacity: int = 100):\r
        self.capacity = capacity\r
        self._cache: OrderedDict[str, StudentDossier] = OrderedDict()\r
        self._lock = threading.Lock()\r
\r
    def get(self, sid: str) -> Optional[StudentDossier]:\r
        with self._lock:\r
            if sid not in self._cache:\r
                return None\r
            self._cache.move_to_end(sid)\r
            return self._cache[sid]\r
\r
    def put(self, student: StudentDossier) -> None:\r
        with self._lock:\r
            if student.sid in self._cache:\r
                self._cache.move_to_end(student.sid)\r
            self._cache[student.sid] = student\r
            if len(self._cache) > self.capacity:\r
                self._cache.popitem(last=False)\r
\r
def test_interview_assessment():\r
    print("   [...] Running Institutional Live Technical Interview Assessment...")\r
    cache = ThreadSafeStudentCache(capacity=2)\r
\r
    s1 = StudentDossier("STU_BP_01", "Mamata", "Barrackpore", 10000.0)\r
    s2 = StudentDossier("STU_CC_01", "Mahima", "Kolkata", 12500.0)\r
    s3 = StudentDossier("STU_IC_01", "Abhronila", "Ichapur", 0.0)\r
\r
    # 1. Populate cache\r
    cache.put(s1)\r
    cache.put(s2)\r
    assert cache.get("STU_BP_01") is not None # Marks Mamata as MRU\r
\r
    # 2. Add 3rd student (triggers eviction of Mahima)\r
    cache.put(s3)\r
    assert cache.get("STU_CC_01") is None # Mahima evicted\r
    assert cache.get("STU_BP_01") is not None # Mamata kept\r
    assert cache.get("STU_IC_01") is not None # Abhronila present\r
    print("   [PASS] 1. Thread-Safe O(1) LRU eviction policy passed live assessment")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Live Python Technical Interview Coding Challenge")\r
    print("=" * 80)\r
\r
    test_interview_assessment()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Combining synchronization primitives (threading.Lock) with")\r
    print("           optimal data structures (OrderedDict) proves senior competence.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,k=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_004: CAPSTONE PROJECTS\r
           TOPIC 5: TOP PYTHON TECHNICAL INTERVIEW QUESTIONS & CODING CHALLENGES\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. CPYTHON RUNTIME INTERNALS CHEATSHEET\r
--------------------------------------------------------------------------------\r
  1. Memory Management:\r
     - Primary: Reference Counting (freed immediately when count reaches 0)\r
     - Secondary: Generational Cyclic Garbage Collector (Gen 0, 1, 2 for circular refs)\r
  \r
  2. GIL (Global Interpreter Lock):\r
     - A mutex that prevents multiple native threads from executing Python bytecodes simultaneously\r
     - I/O-bound tasks: Use threading or asyncio (GIL released during OS I/O calls)\r
     - CPU-bound tasks: Use multiprocessing (separate processes, separate GILs, separate memory)\r
\r
  3. MRO (Method Resolution Order):\r
     - Uses C3 Linearization algorithm to determine method inheritance order\r
     - Check order via: ClassName.__mro__ or ClassName.mro()\r
\r
--------------------------------------------------------------------------------\r
2. CLASSIC CODING CHALLENGES\r
--------------------------------------------------------------------------------\r
  1. LRU Cache (Least Recently Used) in O(1):\r
     from collections import OrderedDict\r
     class LRUCache:\r
         def __init__(self, capacity: int):\r
             self.cap = capacity\r
             self.cache = OrderedDict()\r
         def get(self, key):\r
             if key not in self.cache: return -1\r
             self.cache.move_to_end(key)\r
             return self.cache[key]\r
         def put(self, key, val):\r
             if key in self.cache: self.cache.move_to_end(key)\r
             self.cache[key] = val\r
             if len(self.cache) > self.cap: self.cache.popitem(last=False)\r
\r
--------------------------------------------------------------------------------\r
3. HIGH-FREQUENCY INTERVIEW TRAPS\r
--------------------------------------------------------------------------------\r
  - Trap 1: def append_to(x, target=[]):  # Mutates across function calls!\r
            # FIX: def append_to(x, target=None): if target is None: target = []\r
  - Trap 2: late binding closures in loops (use lambda x=i: x * 2)\r
  - Trap 3: 'is' (identity comparison) vs '==' (equality comparison)\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 5: TECHNICAL INTERVIEW MASTERY\r
================================================================================\r
`,T=[{question:"How does CPython manage memory and reclaim unused objects?",shortAnswer:"CPython uses Reference Counting as its primary memory management mechanism (deallocating an object immediately when its reference count drops to 0), supplemented by a Generational Cyclic Garbage Collector (Generations 0, 1, 2) to detect and reclaim isolated circular references.",explanation:"Reference counting combined with generational cyclic garbage collection.",hint:"Reference counting for immediate deallocation + cyclic generational GC for circular loops.",level:"moderate",codeExample:`import sys, gc
sys.getrefcount(obj) # Inspect ref count
gc.collect() # Trigger cyclic GC`},{question:"What is the Global Interpreter Lock (GIL) and how does it affect multi-threaded Python programs?",shortAnswer:"The GIL is a mutex that protects access to Python objects, preventing multiple native OS threads from executing Python bytecodes simultaneously; CPU-bound tasks do not achieve parallelism with threading, whereas I/O-bound tasks release the GIL during network/disk wait times.",explanation:"The GIL mutex and its concurrency implications.",hint:"Mutex allowing only one thread to execute bytecodes at a time; affects CPU-bound concurrency.",level:"moderate",codeExample:"# CPU-bound: use multiprocessing.Pool | I/O-bound: use threading or asyncio"},{question:"What is the 'Mutable Default Argument' trap in Python and how do you fix it?",shortAnswer:"Default parameter values are evaluated once when the function definition is executed, not at each call; passing a mutable object (e.g. 'def add(item, target=[])') shares that exact same list instance across all future function invocations. Fix it using 'target=None' and initializing inside the body.",explanation:"Function definition-time evaluation of default parameters.",hint:"Default arguments are evaluated once at definition time; use 'def f(x, target=None):' instead.",level:"basic",codeExample:`def append_item(item, target=None):
    if target is None: target = []
    target.append(item)
    return target`},{question:"How is Method Resolution Order (MRO) computed in Python 3 multiple inheritance?",shortAnswer:"Python uses the C3 Linearization algorithm to compute a deterministic, monotonic class hierarchy order that respects local precedence ordering and monotonicity; inspect it via 'ClassName.__mro__' or 'ClassName.mro()'.",explanation:"C3 Linearization algorithm and multiple inheritance order.",hint:"Uses C3 Linearization; inspect with ClassName.__mro__.",level:"complex",codeExample:`class D(B, C): pass
print(D.__mro__) # (D, B, C, A, object)`},{question:"What is the difference between 'is' and '==' in Python?",shortAnswer:"'is' checks identity (whether two references point to the exact same memory address, 'id(a) == id(b)'); '==' checks equality (whether two objects have the same value, evaluated via '__eq__').",explanation:"Identity comparison vs value equality.",hint:"'is' checks memory address (identity); '==' checks value equality.",level:"basic",codeExample:`a = [1, 2]; b = [1, 2]
a == b # True (values match)
a is b # False (different heap objects)`},{question:"How do you implement an O(1) LRU (Least Recently Used) Cache in Python?",shortAnswer:"Using 'collections.OrderedDict' (combining hash map lookups with doubly-linked list ordering) or a custom dictionary paired with a Doubly Linked List; lookups move the accessed key to the end, and evictions remove from the head ('popitem(last=False)').",explanation:"LRU Cache architecture and constant time operations.",hint:"Use collections.OrderedDict with move_to_end() and popitem(last=False).",level:"moderate",codeExample:`from collections import OrderedDict
cache = OrderedDict()
cache.move_to_end(key) # Mark as recently used
cache.popitem(last=False) # Evict oldest`},{question:"What is the difference between 'copy.copy()' (shallow) and 'copy.deepcopy()' in Python?",shortAnswer:"'copy.copy()' creates a new container object but inserts references to the original child objects; 'copy.deepcopy()' recursively duplicates the container and all nested objects, creating completely independent copies.",explanation:"Shallow vs deep object duplication.",hint:"Shallow copies the top container only; deepcopy recursively copies all nested objects.",level:"basic",codeExample:`import copy
shallow = copy.copy(nested_list)
deep = copy.deepcopy(nested_list)`},{question:"What is the 'Late Binding Closures' trap in Python loops and how do you resolve it?",shortAnswer:"Variables in closures are looked up when the inner function is called, not when defined; creating lambdas in a loop ('[lambda: i for i in range(3)]') makes all functions return the final loop value (2). Fix by capturing current value as a default argument: 'lambda i=i: i'.",explanation:"Late binding closure scope resolution.",hint:"Closures resolve variables when called; use default parameter capture 'lambda i=i: i * 2'.",level:"moderate",codeExample:`funcs = [lambda i=i: i * 2 for i in range(3)]
[f() for f in funcs] # [0, 2, 4]`},{question:"What are Python Generators and why do they save memory over lists?",shortAnswer:"Generators produce items on demand one at a time using 'yield' rather than allocating all elements in memory simultaneously, allowing lazy evaluation of infinite or massive datasets in O(1) space.",explanation:"Lazy evaluation and constant space streaming via generators.",hint:"Produce values on demand via 'yield', maintaining state with O(1) memory overhead.",level:"basic",codeExample:`def count_up():
    n = 1
    while True: yield n; n += 1`},{question:"How do Context Managers ('with' statement) work under the hood?",shortAnswer:"Context managers implement the Context Management Protocol: '__enter__()' runs upon entering the block, returning a resource; '__exit__(exc_type, exc_val, exc_tb)' guarantees cleanup and handles exceptions even if an error occurs inside the block.",explanation:"The Context Management protocol (__enter__ and __exit__).",hint:"Implements __enter__() for setup and __exit__() for guaranteed cleanup/exception handling.",level:"basic",codeExample:`class ManagedFile:
    def __enter__(self): return self
    def __exit__(self, exc_type, exc_val, tb): pass`},{question:"What is the difference between Threading, Multiprocessing, and Asyncio in Python?",shortAnswer:"Threading uses OS threads (ideal for I/O-bound concurrency, limited by GIL for CPU); Multiprocessing spawns separate OS processes with separate memory and GILs (ideal for CPU-bound tasks); Asyncio uses a single-threaded cooperative event loop (ideal for high-concurrency network I/O with minimal memory overhead).",explanation:"Concurrency paradigm tradeoffs in Python.",hint:"Threading (I/O, shared memory), Multiprocessing (CPU, isolated memory), Asyncio (cooperative I/O event loop).",level:"moderate",codeExample:"# Multiprocessing: CPU-bound | Asyncio: Network/Web servers"},{question:"What are '__slots__' in Python classes and when should they be used?",shortAnswer:"'__slots__' replaces the default dynamic instance '__dict__' dictionary with a fixed-size array of attribute descriptors, reducing memory footprint by ~60% and speeding up attribute access when creating millions of small objects.",explanation:"Memory optimization via __slots__.",hint:"Replaces __dict__ with a fixed tuple, reducing instance memory by ~60%.",level:"moderate",codeExample:`class Student:
    __slots__ = ('sid', 'name', 'gpa')`},{question:"How does Python handle integer caching (Small Integer Caching)?",shortAnswer:"CPython pre-allocates an array of small integer objects in memory between -5 and 256; any integer in this range shares the same singleton object reference ('a = 100; b = 100; a is b' is True).",explanation:"Small integer optimization in CPython (-5 to 256).",hint:"Integers between -5 and 256 are cached singletons in CPython.",level:"basic",codeExample:`x = 256; y = 256; x is y # True
x = 1000; y = 1000; x is y # False`},{question:"What is the time complexity of common Python dict and list operations?",shortAnswer:"Dict: Lookups O(1) average / O(n) worst; Insertion O(1) avg; Deletion O(1) avg. List: Append O(1) amortized; Pop end O(1); Pop index 0 O(n); Search O(n).",explanation:"Big-O complexities of core Python data structures.",hint:"Dict lookup is O(1) avg; List append is O(1) amortized, but insert/pop at index 0 is O(n).",level:"basic",codeExample:"# Use collections.deque for O(1) left pop/append operations"},{question:"What is a 'Metaclass' in Python?",shortAnswer:"A metaclass is a class whose instances are classes themselves ('type' is the default metaclass); metaclasses allow customizing class creation, validating class attributes, or registering plugins at import time.",explanation:"Class instantiation and metamodel customization.",hint:"The blueprint that defines how classes are created; 'type' is the base metaclass.",level:"complex",codeExample:`class Meta(type):
    def __new__(cls, name, bases, dct): return super().__new__(cls, name, bases, dct)`},{question:"How do Python Decorators work under the hood?",shortAnswer:"A decorator is a higher-order function that takes a callable as input and returns a modified wrapper function; the '@decorator' syntax is syntactic sugar for 'fn = decorator(fn)'. Use 'functools.wraps' to preserve original metadata.",explanation:"Higher-order functions and syntactic sugar for decorators.",hint:"Higher-order function wrapping another function; @dec is sugar for fn = dec(fn).",level:"basic",codeExample:`from functools import wraps
def log(f):
    @wraps(f)
    def w(*a, **kw): return f(*a, **kw)
    return w`},{question:"What is the difference between '__repr__' and '__str__'?",shortAnswer:"'__str__' is intended for end-user readable output ('print(obj)'); '__repr__' is intended for unambiguous developer debugging, ideally evaluating back to the object ('eval(repr(obj)) == obj').",explanation:"String representation protocols in Python data model.",hint:"__str__ is user-friendly; __repr__ is unambiguous developer/debugger representation.",level:"basic",codeExample:`class Student:
    def __str__(self): return self.name
    def __repr__(self): return f'Student(sid={self.sid!r})'`},{question:"What is 'Monkey Patching' in Python and what are its risks?",shortAnswer:"Monkey patching is dynamically modifying a module, class, or function at runtime (often used in testing with 'unittest.mock'); in production, it can cause unpredictable side effects, race conditions, and difficult-to-trace bugs.",explanation:"Runtime modification of classes and modules.",hint:"Modifying classes/modules at runtime; useful in tests but risky in production.",level:"moderate",codeExample:`import math
math.sin = lambda x: 0 # Monkey patching (Risky in prod!)`},{question:"How do you solve the classic 'Two Sum' problem in O(n) time in Python?",shortAnswer:"Iterate through the list while maintaining a hash map (dictionary) of 'seen_numbers → index'; for each element, check if 'target - num' exists in the dictionary in O(1) time.",explanation:"Two-sum hash map lookup algorithm.",hint:"Use a dictionary to store seen numbers and check for 'target - num' in O(1) time.",level:"basic",codeExample:`def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen: return [seen[target - n], i]
        seen[n] = i`},{question:"What is the ultimate golden rule for acing Python technical interviews?",shortAnswer:"Master CPython internals (reference counting, cyclic GC, GIL, MRO, data model dunders), write clean idiomatic Python (list comprehensions, generators, context managers), optimize algorithmic complexities with Big-O analysis, and communicate design tradeoffs clearly.",explanation:"The complete senior Python technical interview mastery standard.",hint:"CPython internals + data model dunders + Big-O optimization + clear tradeoff communication.",level:"basic",codeExample:"# Senior Python Technical Interview Mastery"}];function N(){const x=h.useRef([]),[a,u]=h.useState("memoryInternals"),[i,p]=h.useState("LRU");let o="O(1) Time for get() and put()",l="O(Capacity) auxiliary space",c="Combines a Hash Map with a Doubly Linked List (OrderedDict) to achieve constant time lookups, updates, and least-recently-used evictions.",r=`from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = OrderedDict()

    def get(self, key: str):
        if key not in self.cache: return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: str, value):
        if key in self.cache: self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False) # Evicts LRU`;i==="LRU"?(o="O(1) Constant Time (get & put)",l="O(N) where N = capacity",c="Combines a Hash Map with a Doubly Linked List (OrderedDict) to achieve constant time lookups, updates, and least-recently-used evictions."):i==="TWOSUM"?(o="O(N) Linear Time (Single Pass)",l="O(N) Hash Table Storage",c="Maintains a complement dictionary mapping seen values to indices, finding matching pairs in O(1) average lookup time.",r=`def two_sum(nums: list[int], target: int) → list[int]:
    seen = {}
    for idx, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], idx]
        seen[num] = idx
    return []`):i==="MRO"?(o="Deterministic C3 Resolution Order",l="O(Hierarchy Depth)",c="Python computes a monotonic inheritance order preserving local precedence and monotonicity across complex multiple inheritance diamonds.",r=`class D(B, C):
    pass

# C3 Linearization order:
# D.__mro__ == (D, B, C, A, object)`):i==="ASYNCIO"&&(o="O(Max Latency) Concurrency vs O(Sum) Sequential",l="O(Task Count) lightweight coroutines",c="Cooperative single-threaded event loop multiplexing thousands of concurrent network sockets without OS thread context switching overhead.",r=`async def fetch_campus(campus: str):
    await asyncio.sleep(0.05)
    return f"{campus} synced"

async def sync_all():
    return await asyncio.gather(
        fetch_campus("Barrackpore"),
        fetch_campus("Kolkata")
    )`),h.useEffect(()=>{const t=new IntersectionObserver(s=>{s.forEach(f=>{f.isIntersecting&&f.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return x.current.forEach(s=>{s&&t.observe(s)}),()=>t.disconnect()},[]);const n=t=>{t&&!x.current.includes(t)&&x.current.push(t)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:n,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_004"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 5"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Capstone Projects, Portfolio & Interview Mastery"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Top Python Interview Questions & ",e.jsx("span",{className:"text-teal-400",children:"Coding Challenges"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master senior and mid-level Python technical interviews: CPython memory model (reference counting, generational cyclic GC, ",e.jsx("code",{className:"text-teal-300 font-mono",children:"__slots__"}),"), the Global Interpreter Lock (GIL) and concurrency tradeoffs (Threading vs Multiprocessing vs Asyncio), C3 Linearization Method Resolution Order (MRO), mutable default arguments, solving classic coding algorithms (LRU Cache in O(1), Two Sum HashMap, Sliding Window), and communicating architectural tradeoffs."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🧠 CPython Memory & Cyclic GC"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🔒 GIL & Concurrency Paradigms"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⚡ O(1) LRU Cache & Data Structures"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🧬 C3 Linearization MRO Order"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Technical Interview Core Pillars"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsxs("p",{children:["Acing senior technical interviews requires answering the ",e.jsx("em",{children:"why"})," behind Python's design alongside executing optimal algorithmic solutions:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Memory Internals"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"Refcount + Cyclic GC"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Immediate deallocation on 0 refcount; 3-generation cyclic garbage collector detecting self-referential loops."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ GIL & Concurrency"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"Threads vs Asyncio vs Procs"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"The Global Interpreter Lock restricts CPU bytecode execution to 1 thread; solve CPU-bound tasks with Multiprocessing."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ O(1) Data Structures"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"LRU Cache / HashMaps"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Implementing constant-time eviction caches using OrderedDict or Doubly Linked Lists paired with Hash Tables."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ MRO & Dunder Model"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"C3 Linearization"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Deterministic method resolution order under multiple inheritance diamond patterns and dunder protocol mechanics."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The Mutable Default Parameter Trap"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Why does ",e.jsx("code",{className:"text-rose-400 font-mono",children:"def append_to(x, target=[]):"})," fail? Python evaluates default parameters once when the function is parsed at definition time. All future calls share the exact same list instance in heap memory. Fix it with ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"target=None"})," and initializing inside the function body!"]})]})]})]}),e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing CPython Memory, GIL Concurrency & LRU Architecture"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("memoryInternals"),className:d("px-3 py-1.5 rounded-lg transition-all",a==="memoryInternals"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Memory & Cyclic GC"}),e.jsx("button",{onClick:()=>u("gilConcurrency"),className:d("px-3 py-1.5 rounded-lg transition-all",a==="gilConcurrency"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"GIL & Concurrency Models"}),e.jsx("button",{onClick:()=>u("lruCache"),className:d("px-3 py-1.5 rounded-lg transition-all",a==="lruCache"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"O(1) LRU Cache Mechanics"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining CPython heap garbage collection cycles, GIL thread scheduling, and constant time cache eviction topologies:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:a==="memoryInternals"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"CPYTHON MEMORY MANAGEMENT: REFERENCE COUNTING + 3-GENERATION CYCLIC GC"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"240",height:"235",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"15",y:"25",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1. Reference Counting (Immediate)"}),e.jsx("text",{x:"15",y:"50",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"PyObject -> ob_refcnt"}),e.jsx("rect",{x:"10",y:"70",width:"220",height:"70",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"15",y:"90",fill:"#38bdf8",fontSize:"8",fontWeight:"bold",children:"Refcount Life Cycle:"}),e.jsx("text",{x:"15",y:"107",fill:"#e0f2fe",fontSize:"8",children:"a = [1, 2]  ➔  refcount = 1"}),e.jsx("text",{x:"15",y:"124",fill:"#e0f2fe",fontSize:"8",children:"b = a       ➔  refcount = 2"}),e.jsx("rect",{x:"10",y:"150",width:"220",height:"70",rx:"4",fill:"#042f2e"}),e.jsx("text",{x:"15",y:"170",fill:"#5eead4",fontSize:"8",fontWeight:"bold",children:"Deallocation Trigger:"}),e.jsx("text",{x:"15",y:"187",fill:"#ccfbf1",fontSize:"8",children:"del a; del b  ➔  refcount = 0"}),e.jsx("text",{x:"15",y:"204",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Instant Memory Free ✅"})]}),e.jsxs("g",{transform:"translate(290, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"260",height:"235",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"15",y:"25",fill:"#fda4af",fontSize:"11",fontWeight:"bold",children:"2. The Cyclic Reference Problem"}),e.jsx("text",{x:"15",y:"50",fill:"#fecdd3",fontSize:"8",children:"Self-referencing objects never reach 0!"}),e.jsx("rect",{x:"15",y:"70",width:"230",height:"145",rx:"4",fill:"#881337"}),e.jsx("text",{x:"25",y:"95",fill:"#ffe4e6",fontSize:"8",fontFamily:"monospace",children:"node_a.next = node_b"}),e.jsx("text",{x:"25",y:"115",fill:"#ffe4e6",fontSize:"8",fontFamily:"monospace",children:"node_b.next = node_a"}),e.jsx("text",{x:"25",y:"140",fill:"#fecdd3",fontSize:"8",children:"del node_a; del node_b"}),e.jsx("text",{x:"25",y:"165",fill:"#fda4af",fontSize:"8",fontWeight:"bold",children:"Refcount stays = 1 (Isolated!)"}),e.jsx("text",{x:"25",y:"195",fill:"#fb7185",fontSize:"8",children:"Causes Memory Leak without GC ⚠️"})]}),e.jsxs("g",{transform:"translate(570, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"250",height:"235",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"15",y:"25",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"3. Generational Cyclic GC"}),e.jsx("rect",{x:"10",y:"45",width:"230",height:"50",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"15",y:"65",fill:"#a7f3d0",fontSize:"8",fontWeight:"bold",children:"Generation 0: Youngest Objects"}),e.jsx("text",{x:"15",y:"80",fill:"#ccfbf1",fontSize:"7",children:"Collected frequently (High mortality)"}),e.jsx("rect",{x:"10",y:"105",width:"230",height:"50",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"15",y:"125",fill:"#a7f3d0",fontSize:"8",fontWeight:"bold",children:"Generation 1: Middle Tier"}),e.jsx("text",{x:"15",y:"140",fill:"#ccfbf1",fontSize:"7",children:"Surviving objects promoted here"}),e.jsx("rect",{x:"10",y:"165",width:"230",height:"55",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"15",y:"185",fill:"#a7f3d0",fontSize:"8",fontWeight:"bold",children:"Generation 2: Long-Lived Objects"}),e.jsx("text",{x:"15",y:"202",fill:"#86efac",fontSize:"7",children:"Full cycle collections (gc.collect()) ✅"})]})]}):a==="gilConcurrency"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"GLOBAL INTERPRETER LOCK (GIL) VS CONCURRENCY PARADIGMS"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"35",width:"240",height:"180",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"60",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1. Threading (threading)"}),e.jsx("text",{x:"35",y:"85",fill:"#e0f2fe",fontSize:"8",children:"• OS Threads, Shared Memory"}),e.jsx("text",{x:"35",y:"105",fill:"#fca5a5",fontSize:"8",children:"• GIL locked: 1 thread runs at a time"}),e.jsx("text",{x:"35",y:"125",fill:"#86efac",fontSize:"8",children:"• Best for: I/O-Bound (Disk/Network)"}),e.jsx("text",{x:"35",y:"145",fill:"#fca5a5",fontSize:"8",children:"• Bad for: CPU-Bound math/crypto"}),e.jsx("text",{x:"35",y:"195",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"GIL Released on OS I/O"}),e.jsx("rect",{x:"290",y:"35",width:"240",height:"180",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"300",y:"60",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"2. Multiprocessing"}),e.jsx("text",{x:"300",y:"85",fill:"#ccfbf1",fontSize:"8",children:"• Separate OS Processes"}),e.jsx("text",{x:"300",y:"105",fill:"#86efac",fontSize:"8",children:"• Separate Python GIL per process!"}),e.jsx("text",{x:"300",y:"125",fill:"#86efac",fontSize:"8",children:"• True Multi-Core CPU Parallelism"}),e.jsx("text",{x:"300",y:"145",fill:"#fca5a5",fontSize:"8",children:"• IPC Serialization overhead"}),e.jsx("text",{x:"300",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Best for Heavy CPU Tasks ✅"}),e.jsx("rect",{x:"555",y:"35",width:"240",height:"180",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"565",y:"60",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"3. Asyncio (Event Loop)"}),e.jsx("text",{x:"565",y:"85",fill:"#d8b4fe",fontSize:"8",children:"• Single Thread, Cooperative"}),e.jsx("text",{x:"565",y:"105",fill:"#86efac",fontSize:"8",children:"• 10,000+ Concurrent Sockets"}),e.jsx("text",{x:"565",y:"125",fill:"#86efac",fontSize:"8",children:"• Zero OS thread memory overhead"}),e.jsx("text",{x:"565",y:"145",fill:"#fca5a5",fontSize:"8",children:"• Blocking code halts event loop!"}),e.jsx("text",{x:"565",y:"195",fill:"#c084fc",fontSize:"8",fontWeight:"bold",children:"Best for Web APIs & Sockets"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"O(1) LRU CACHE TOPOLOGY: HASH TABLE + DOUBLY LINKED LIST"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"35",y:"55",width:"160",height:"120",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"45",y:"80",fill:"#fda4af",fontSize:"10",fontWeight:"bold",children:"HEAD (LRU Eviction)"}),e.jsx("text",{x:"45",y:"105",fill:"#fecdd3",fontSize:"8",fontFamily:"monospace",children:"Key: STU_IC_01"}),e.jsx("text",{x:"45",y:"122",fill:"#fecdd3",fontSize:"8",fontFamily:"monospace",children:"Val: Abhronila"}),e.jsx("text",{x:"45",y:"155",fill:"#fb7185",fontSize:"8",fontWeight:"bold",children:"Next to be evicted ❌"}),e.jsx("rect",{x:"250",y:"55",width:"160",height:"120",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"260",y:"80",fill:"#ffffff",fontSize:"10",fontWeight:"bold",children:"Middle Node"}),e.jsx("text",{x:"260",y:"105",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"Key: STU_CC_01"}),e.jsx("text",{x:"260",y:"122",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"Val: Mahima"}),e.jsx("text",{x:"260",y:"155",fill:"#38bdf8",fontSize:"8",children:"Active Cache Entry"}),e.jsx("rect",{x:"465",y:"55",width:"160",height:"120",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"475",y:"80",fill:"#5eead4",fontSize:"10",fontWeight:"bold",children:"TAIL (Most Recent)"}),e.jsx("text",{x:"475",y:"105",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"Key: STU_BP_01"}),e.jsx("text",{x:"475",y:"122",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"Val: Mamata"}),e.jsx("text",{x:"475",y:"155",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Protected from Eviction ✅"}),e.jsx("rect",{x:"660",y:"55",width:"130",height:"120",rx:"6",fill:"#0f172a",stroke:"#818cf8"}),e.jsx("text",{x:"670",y:"80",fill:"#e0e7ff",fontSize:"9",fontWeight:"bold",children:"Hash Map Index"}),e.jsx("text",{x:"670",y:"105",fill:"#a5b4fc",fontSize:"8",children:"key ➔ NodePtr"}),e.jsx("text",{x:"670",y:"125",fill:"#a5b4fc",fontSize:"8",children:"Lookup: O(1)"}),e.jsx("text",{x:"670",y:"145",fill:"#a5b4fc",fontSize:"8",children:"Move: O(1)"})]})]})})]}),e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Technical Interview Coding Sandbox"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Select high-frequency interview coding challenges to inspect optimal time/space complexities and Python solution architectures:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Select Technical Challenge:"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:[{id:"LRU",label:"O(1) LRU Cache",tag:"Data Structure"},{id:"TWOSUM",label:"Two Sum Hash Map",tag:"O(N) Lookup"},{id:"MRO",label:"C3 Linearization MRO",tag:"OOP Internals"},{id:"ASYNCIO",label:"Asyncio Concurrency",tag:"I/O Concurrency"}].map(t=>e.jsxs("button",{onClick:()=>p(t.id),className:d("p-2.5 rounded-xl border text-left transition-all",i===t.id?"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-slate-200",children:t.label}),e.jsx("div",{className:"text-[10px] text-cyan-400 font-mono mt-0.5",children:t.tag})]},t.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Time Complexity"}),e.jsx("div",{className:"text-base font-bold font-mono text-teal-300",children:o})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"Space Complexity"}),e.jsx("div",{className:"text-base font-bold font-mono text-cyan-300",children:l})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"Architectural Insight"}),e.jsx("div",{className:"text-xs text-slate-300 leading-snug",children:c})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Optimal Python Solution Implementation:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:r})]})]})]}),e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Interview Challenge Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade technical interview labs covering CPython internals, classic algorithms, Asyncio concurrency, and the complete institutional technical assessment:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: CPython Memory Internals, MRO & Slots Optimization"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Demonstrating C3 Linearization multiple inheritance resolution, mutable default argument traps, and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"__slots__"})," memory reduction."]})]}),e.jsx(m,{fileModule:v,title:"python_internals_memory_gil_mro.py",highlightLines:[14,30,48,62]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: High-Frequency Interview Algorithms (LRU Cache, Two Sum, Sliding Window)"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Implementing O(1) LRU Cache using ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"OrderedDict"})," and linear O(N) Two Sum Hash Map lookups."]})]}),e.jsx(m,{fileModule:w,title:"algorithmic_coding_challenges_solutions.py",highlightLines:[16,36,52,68]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Concurrency Paradigms: Asyncio Event Loop vs Threading"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Benchmarking cooperative asynchronous I/O with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"asyncio.gather()"})," against sequential execution."]})]}),e.jsx(m,{fileModule:S,title:"concurrency_and_asyncio_interview_patterns.py",highlightLines:[14,24,34]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Complete Institutional Live Technical Interview Assessment"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Full thread-safe LRU student caching engine combining synchronization locks with constant-time eviction policies for Mamata and Mahima across Barrackpore and Kolkata."})]}),e.jsx(m,{fileModule:j,title:"institutional_interview_technical_assessment.py",highlightLines:[18,30,46,58]})]})]})]}),e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Python Interview Gotchas & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Mutable Default Arguments"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Using ",e.jsx("code",{className:"text-rose-400 font-mono",children:"def append(item, target=[])"})," causes all callers to mutate the same list in memory."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: def f(x, target=[]) (Shared memory!)",`
`,"# BEST PRACTICE: def f(x, target=None): if target is None: target = []"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Confusing 'is' with '=='"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:[e.jsx("code",{className:"text-rose-400 font-mono",children:"is"})," checks memory address identity, whereas ",e.jsx("code",{className:"text-teal-300 font-mono",children:"=="})," checks equality of value."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# ANTI-PATTERN: if name is "Mamata": (Wrong!)',`
`,'# BEST PRACTICE: if name == "Mamata": (Value equality)']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Late Binding Closures in Loops"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Creating lambdas inside loops looks up variables when called, returning the final loop value for all functions."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: [lambda: i for i in range(3)] ➔ [2, 2, 2]",`
`,"# FIX: [lambda i=i: i for i in range(3)] ➔ [0, 1, 2]"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Threading for CPU-Bound Tasks"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Spawning OS threads for heavy math computations is slowed down by GIL context switching overhead."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Use multiprocessing.Pool or ProcessPoolExecutor"})]})]})]}),e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Senior Technical Interview Mastery Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Explain CPython Internals:"})," Reference counting for instant free, 3-generation cyclic GC for circular reference detection."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Articulate Concurrency Tradeoffs:"})," Threading for I/O, Multiprocessing for CPU bound loads, and Asyncio for massive socket scaling."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Write O(1) Cache Architectures:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"OrderedDict"})," with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"move_to_end()"})," and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"popitem(last=False)"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"State Big-O Complexities:"})," Always state both Time and Auxiliary Space complexity before and after writing algorithms."]})]})]})]}),e.jsx("section",{ref:n,className:"section-hidden",children:e.jsx(g,{title:"Python Technical Interview & Coding FAQs",questions:T})}),e.jsx("section",{ref:n,className:"section-hidden",children:e.jsx(b,{content:k,title:"Topic 5: Technical Interview Questions & Challenges Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic5_note.txt"})}),e.jsx("section",{ref:n,className:"section-hidden",children:e.jsx(y,{note:"Technical interviews do not test memorization; they test your engineering intuition and deep understanding of runtime tradeoffs. In our institutional student management systems across Barrackpore, Kolkata, Ichapur, and Jadavpur, applying O(1) LRU caching and thread-safe data structures keeps student fee queries and admission pipelines instantaneous, while understanding CPython's reference counting and GIL behavior lets you build high-performance systems with confidence."})})]})]})}const F=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),C=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 6: System design basics for Python backends\r
# File: horizontal_scaling_stateless_architecture.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating Load Balancing algorithms, Stateless Backend Workers,\r
#              and Externalized Session State.\r
"""\r
\r
from dataclasses import dataclass\r
from typing import Optional\r
\r
@dataclass\r
class BackendWorker:\r
    worker_id: str\r
    campus_region: str\r
    active_connections: int = 0\r
\r
    def process_request(self, path: str) -> str:\r
        return f"Worker {self.worker_id} ({self.campus_region}) handled: {path}"\r
\r
class RoundRobinLoadBalancer:\r
    """Distributes incoming requests evenly across stateless backend instances."""\r
    def __init__(self, workers: list[BackendWorker]):\r
        if not workers:\r
            raise ValueError("Load balancer requires at least one worker.")\r
        self.workers = workers\r
        self._current_index = 0\r
\r
    def route_request(self, path: str) -> tuple[str, str]:\r
        worker = self.workers[self._current_index]\r
        self._current_index = (self._current_index + 1) % len(self.workers)\r
        response = worker.process_request(path)\r
        return worker.worker_id, response\r
\r
class LeastConnectionsLoadBalancer:\r
    """Routes requests to the worker handling the fewest active connections."""\r
    def __init__(self, workers: list[BackendWorker]):\r
        self.workers = workers\r
\r
    def route_request(self, path: str) -> tuple[str, str]:\r
        worker = min(self.workers, key=lambda w: w.active_connections)\r
        worker.active_connections += 1\r
        response = worker.process_request(path)\r
        return worker.worker_id, response\r
\r
def test_stateless_architecture():\r
    print("   [...] Testing Load Balancing & Stateless Worker Dispatch...")\r
\r
    workers = [\r
        BackendWorker("SRV_01", "Barrackpore"),\r
        BackendWorker("SRV_02", "Kolkata"),\r
        BackendWorker("SRV_03", "Ichapur")\r
    ]\r
\r
    # 1. Round Robin Dispatch Verification\r
    lb_rr = RoundRobinLoadBalancer(workers)\r
    routes = [lb_rr.route_request(f"/api/v1/students/{i}")[0] for i in range(6)]\r
    assert routes == ["SRV_01", "SRV_02", "SRV_03", "SRV_01", "SRV_02", "SRV_03"]\r
    print(f"   [PASS] 1. Round Robin Load Balancer evenly cycled: {' -> '.join(routes)}")\r
\r
    # 2. Least Connections Dispatch Verification\r
    workers[0].active_connections = 5\r
    workers[1].active_connections = 1  # Least busy\r
    workers[2].active_connections = 4\r
\r
    lb_lc = LeastConnectionsLoadBalancer(workers)\r
    assigned_worker_id, _ = lb_lc.route_request("/api/v1/enroll")\r
    assert assigned_worker_id == "SRV_02"\r
    print(f"   [PASS] 2. Least Connections routed request to least busy server: {assigned_worker_id}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[SYSTEM DESIGN] Horizontal Scaling & Stateless Load Balancing")\r
    print("=" * 75)\r
\r
    test_stateless_architecture()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Stateless backend workers paired with intelligent load balancers")\r
    print("           enable elastic scale-out across multi-cloud and regional datacenters.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,A=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 6: System design basics for Python backends\r
# File: caching_strategies_and_invalidation.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating Cache-Aside (Lazy Loading), TTL Invalidation,\r
#              and Mutex Locking to prevent Cache Stampede (Thundering Herd).\r
"""\r
\r
import time\r
import threading\r
from typing import Any, Optional\r
\r
class CacheEntry:\r
    def __init__(self, value: Any, expires_at: float):\r
        self.value = value\r
        self.expires_at = expires_at\r
\r
    @property\r
    def is_expired(self) -> bool:\r
        return time.time() > self.expires_at\r
\r
class CacheAsideService:\r
    """Thread-safe Cache-Aside implementation with TTL and Mutex locking against Stampedes."""\r
    def __init__(self, ttl_seconds: float = 60.0):\r
        self.ttl = ttl_seconds\r
        self._cache: dict[str, CacheEntry] = {}\r
        self._lock = threading.Lock()\r
        self.db_queries_count = 0\r
\r
    def _simulate_slow_database_fetch(self, student_id: str) -> dict[str, Any]:\r
        """Simulates an expensive 10ms disk database query."""\r
        self.db_queries_count += 1\r
        time.sleep(0.01)\r
        return {"sid": student_id, "name": "Mamata", "campus": "Barrackpore", "balance": 10000.0}\r
\r
    def get_student_profile(self, student_id: str) -> dict[str, Any]:\r
        now = time.time()\r
        # 1. Fast Cache Read\r
        entry = self._cache.get(student_id)\r
        if entry and not entry.is_expired:\r
            return entry.value\r
\r
        # 2. Cache Miss / Expired -> Acquire Lock to prevent Cache Stampede (Thundering Herd)\r
        with self._lock:\r
            # Double-check inside lock\r
            entry = self._cache.get(student_id)\r
            if entry and not entry.is_expired:\r
                return entry.value\r
\r
            # Query primary database\r
            db_data = self._simulate_slow_database_fetch(student_id)\r
            self._cache[student_id] = CacheEntry(db_data, expires_at=now + self.ttl)\r
            return db_data\r
\r
    def invalidate(self, student_id: str) -> None:\r
        """Evicts key on write mutations."""\r
        with self._lock:\r
            self._cache.pop(student_id, None)\r
\r
def test_caching():\r
    print("   [...] Testing Cache-Aside & Stampede Prevention...")\r
    cache_svc = CacheAsideService(ttl_seconds=2.0)\r
\r
    # 1. Initial Fetch -> Cache Miss (DB query triggered)\r
    res1 = cache_svc.get_student_profile("STU_BP_01")\r
    assert cache_svc.db_queries_count == 1\r
    assert res1["name"] == "Mamata"\r
    print("   [PASS] 1. Initial Cache Miss populated cache from simulated database")\r
\r
    # 2. Subsequent 100 requests -> Cache Hits (0 additional DB queries)\r
    for _ in range(100):\r
        cache_svc.get_student_profile("STU_BP_01")\r
    assert cache_svc.db_queries_count == 1\r
    print("   [PASS] 2. 100 consecutive requests served from Cache (0 DB queries)")\r
\r
    # 3. Explicit Invalidation\r
    cache_svc.invalidate("STU_BP_01")\r
    cache_svc.get_student_profile("STU_BP_01")\r
    assert cache_svc.db_queries_count == 2\r
    print("   [PASS] 3. Explicit cache invalidation forced fresh DB reload")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CACHING TOPOLOGY] Cache-Aside, Invalidation & Stampede Defense")\r
    print("=" * 75)\r
\r
    test_caching()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] The Cache-Aside pattern paired with Mutex locking slashes database")\r
    print("           load by >95% while preventing destructive Thundering Herd outages.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,R=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 6: System design basics for Python backends\r
# File: rate_limiting_and_token_bucket.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating Token Bucket Rate Limiting algorithm for API gateways.\r
"""\r
\r
import time\r
import threading\r
\r
class TokenBucketRateLimiter:\r
    """Thread-safe Token Bucket Rate Limiter accommodating burst traffic."""\r
    def __init__(self, capacity: int, refill_rate_per_sec: float):\r
        self.capacity = float(capacity)\r
        self.refill_rate = float(refill_rate_per_sec)\r
        self.tokens = float(capacity)\r
        self.last_refill_time = time.time()\r
        self._lock = threading.Lock()\r
\r
    def _refill(self, now: float) -> None:\r
        elapsed = now - self.last_refill_time\r
        new_tokens = elapsed * self.refill_rate\r
        self.tokens = min(self.capacity, self.tokens + new_tokens)\r
        self.last_refill_time = now\r
\r
    def allow_request(self, tokens_required: float = 1.0) -> bool:\r
        with self._lock:\r
            now = time.time()\r
            self._refill(now)\r
            if self.tokens >= tokens_required:\r
                self.tokens -= tokens_required\r
                return True\r
            return False\r
\r
def test_rate_limiter():\r
    print("   [...] Testing Token Bucket Rate Limiter...")\r
    # Capacity 3 tokens, refills 2 tokens per second\r
    limiter = TokenBucketRateLimiter(capacity=3, refill_rate_per_sec=2.0)\r
\r
    # 1. Burst of 3 requests -> All Allowed\r
    assert limiter.allow_request() is True\r
    assert limiter.allow_request() is True\r
    assert limiter.allow_request() is True\r
    print("   [PASS] 1. Initial burst of 3 requests allowed (Bucket emptied)")\r
\r
    # 2. 4th immediate request -> Throttled (HTTP 429)\r
    assert limiter.allow_request() is False\r
    print("   [PASS] 2. 4th immediate request throttled safely (0 tokens remaining)")\r
\r
    # 3. Wait 0.6 seconds (refills ~1.2 tokens) -> Allowed\r
    time.sleep(0.6)\r
    assert limiter.allow_request() is True\r
    print("   [PASS] 3. Token refill confirmed: Request allowed after waiting 0.6s")\r
\r
def main():\r
    print("=" * 75)\r
    print("[API RATE LIMITING] Token Bucket Algorithm & Throttling (HTTP 429)")\r
    print("=" * 75)\r
\r
    test_rate_limiter()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Token Bucket algorithms protect Python backends from DoS attacks,")\r
    print("           brute-force login attempts, and runaway client scripts.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,P=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 6: System design basics for Python backends\r
# File: institutional_distributed_backend_case_study.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: End-to-end distributed system design case study combining API Gateway\r
#              Rate Limiting, Load Balancing, Redis Caching, and Read Replica routing.\r
"""\r
\r
from dataclasses import dataclass\r
from typing import Optional\r
import time\r
\r
@dataclass\r
class StudentRecord:\r
    sid: str\r
    name: str\r
    campus: str\r
    balance: float\r
\r
class DistributedInstitutionalBackend:\r
    """Full distributed backend hub coordinating caching, load balancing, and persistence."""\r
    def __init__(self):\r
        # 1. Primary Database (Master Writes)\r
        self.master_db: dict[str, StudentRecord] = {}\r
        # 2. In-Memory Distributed Cache (Redis simulation)\r
        self.redis_cache: dict[str, StudentRecord] = {}\r
        # 3. Metrics\r
        self.cache_hits = 0\r
        self.cache_misses = 0\r
\r
    def handle_admission_write(self, sid: str, name: str, campus: str, fee: float) -> str:\r
        """Write path: Writes to Master DB and evicts stale cache."""\r
        record = StudentRecord(sid, name, campus, fee)\r
        self.master_db[sid] = record\r
        self.redis_cache.pop(sid, None)  # Evict stale cache key\r
        return f"Enrolled {name} ({sid}) in Primary Master DB."\r
\r
    def handle_profile_read(self, sid: str) -> StudentRecord:\r
        """Read path: Cache-Aside pattern."""\r
        if sid in self.redis_cache:\r
            self.cache_hits += 1\r
            return self.redis_cache[sid]\r
\r
        # Cache Miss\r
        self.cache_misses += 1\r
        if sid not in self.master_db:\r
            raise KeyError(f"Student {sid} not found in database.")\r
        \r
        record = self.master_db[sid]\r
        self.redis_cache[sid] = record\r
        return record\r
\r
def test_distributed_system_design():\r
    print("   [...] Running Institutional Distributed System Architecture Test...")\r
    backend = DistributedInstitutionalBackend()\r
\r
    # 1. Write student to master DB\r
    msg = backend.handle_admission_write("STU_BP_01", "Mamata", "Barrackpore", 25000.0)\r
    assert "Enrolled Mamata" in msg\r
    print("   [PASS] 1. Admission write committed to Master DB & Cache invalidated")\r
\r
    # 2. First Read -> Cache Miss\r
    s1 = backend.handle_profile_read("STU_BP_01")\r
    assert s1.name == "Mamata"\r
    assert backend.cache_misses == 1 and backend.cache_hits == 0\r
    print("   [PASS] 2. First read populated Redis cache (Cache Miss)")\r
\r
    # 3. 500 subsequent reads -> Cache Hits\r
    for _ in range(500):\r
        backend.handle_profile_read("STU_BP_01")\r
    assert backend.cache_hits == 500\r
    print(f"   [PASS] 3. 500 queries served directly from Redis cache ({backend.cache_hits} hits / 1 miss)")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Complete Institutional Distributed Backend Architecture")\r
    print("=" * 80)\r
\r
    test_distributed_system_design()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Combining stateless load balancing, Redis Cache-Aside, and")\r
    print("           primary-replica database partitioning powers enterprise backends.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,E=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_004: CAPSTONE PROJECTS\r
           TOPIC 6: SYSTEM DESIGN BASICS FOR PYTHON BACKENDS\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. DISTRIBUTED ARCHITECTURE PATTERNS\r
--------------------------------------------------------------------------------\r
  1. Stateless Application Tier:\r
     - No user session data stored in Python process memory\r
     - Sessions externalized to Redis / Key-Value store\r
     - Enables adding/removing server instances behind a Load Balancer seamlessly\r
\r
  2. Caching Strategies:\r
     - Cache-Aside (Lazy Loading): App checks cache → on miss, reads DB → populates cache\r
     - Write-Through: App writes to cache and DB simultaneously\r
     - Write-Behind (Write-Back): App writes to cache → background worker syncs to DB\r
\r
  3. Rate Limiting:\r
     - Token Bucket: Refills tokens at constant rate; bursts allowed up to bucket capacity\r
     - Sliding Window Counter: Smoothes out boundary traffic spikes\r
\r
--------------------------------------------------------------------------------\r
2. DATABASE SCALING & ASYNC QUEUES\r
--------------------------------------------------------------------------------\r
  - Read Replicas: Master handles writes (INSERT/UPDATE), Replicas handle reads (SELECT)\r
  - Connection Pooling: Pre-allocated persistent DB connections (SQLAlchemy / pgbouncer)\r
  - Task Queues: Decouple slow operations (PDF generation, SMS alerts) with Celery + Redis\r
\r
--------------------------------------------------------------------------------\r
3. THE CAP THEOREM\r
--------------------------------------------------------------------------------\r
  In a distributed network partition (P), you must choose between:\r
  - Consistency (C): Every read receives the most recent write or an error\r
  - Availability (A): Every non-failing node returns a response, but may be stale\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 6: SYSTEM DESIGN BASICS\r
================================================================================\r
`,I=[{question:"What is the fundamental difference between Vertical Scaling and Horizontal Scaling?",shortAnswer:"Vertical Scaling (Scale-Up) increases CPU, RAM, or disk capacity on a single machine (limited by hardware ceilings and single-point-of-failure); Horizontal Scaling (Scale-Out) adds multiple commodity server instances behind a load balancer, providing near-infinite elastic scale and high availability.",explanation:"Scaling paradigms in distributed backend systems.",hint:"Vertical = bigger machine; Horizontal = more machines behind a load balancer.",level:"basic",codeExample:`# Vertical: upgrade from 8GB to 64GB RAM
# Horizontal: run 10 stateless Gunicorn instances behind NGINX`},{question:"Why must Python web backend instances be 'Stateless' to achieve horizontal scalability?",shortAnswer:"Stateless servers do not store client session data or state in local process memory, allowing any random incoming request to be routed to any backend server instance without session loss; user sessions and state are externalized into shared distributed stores like Redis or Memcached.",explanation:"Statelessness as the foundation of elastic scaling.",hint:"Allows any server to handle any request by storing sessions externally in Redis.",level:"basic",codeExample:"# Sessions stored in Redis key-value store, not server RAM"},{question:"How does the 'Cache-Aside' (Lazy Loading) pattern work?",shortAnswer:"The application first checks the cache for the requested key; on a cache hit, it returns data immediately; on a cache miss, it queries the database, writes the result to the cache with a TTL, and returns the response to the client.",explanation:"The standard Cache-Aside lazy loading pattern.",hint:"Check cache → on miss, read DB → populate cache → return data.",level:"basic",codeExample:`val = cache.get(key)
if not val:
    val = db.fetch(key)
    cache.set(key, val, ttl=300)`},{question:"What is a 'Cache Stampede' (Thundering Herd) and how is it prevented?",shortAnswer:"A Cache Stampede occurs when a high-traffic cache key expires, causing hundreds of concurrent requests to experience a cache miss simultaneously and hammer the underlying database; it is prevented using distributed mutex locks, probabilistic early expiration (XFetch), or background cache warmers.",explanation:"Cache stampede mitigation in high-traffic backends.",hint:"Simultaneous DB hit on cache expiration; prevented via mutex locks or background pre-refresh.",level:"complex",codeExample:"# Acquire distributed lock to allow only 1 process to regenerate cache"},{question:"How does the 'Token Bucket' rate limiting algorithm operate?",shortAnswer:"A bucket holds a maximum capacity of tokens, refilled at a constant rate per second; each incoming request consumes one token; if tokens are available, the request is allowed; if empty, the request is rejected with HTTP 429 Too Many Requests. It accommodates burst traffic smoothly.",explanation:"Token bucket rate limiting mechanics.",hint:"Tokens refill at constant rate; requests consume tokens; allows controlled bursts up to capacity.",level:"moderate",codeExample:`if bucket.consume(1): process_request()
else: return 429 # Rate limited`},{question:"What are Database Read Replicas and how do they scale database operations?",shortAnswer:"Read Replicas are synchronized read-only copies of the primary database; write operations (INSERT/UPDATE/DELETE) go to the primary master, while read queries (SELECT) are distributed across read replicas, removing read bottlenecks from the master.",explanation:"Primary-replica database scaling topology.",hint:"Master handles writes, read-only replicas handle high-volume SELECT queries.",level:"basic",codeExample:`# Master DB: Writes (Transfers, Admissions)
# Replica DBs: Reads (Transcripts, Student search)`},{question:"What is Database Connection Pooling (e.g. SQLAlchemy Pool / PgBouncer) and why is it essential?",shortAnswer:"Opening TCP connections and authenticating with a database for every incoming HTTP request is slow and memory-intensive; connection pooling maintains a warm pool of pre-established reusable database connections, slashing request latency and preventing DB connection exhaustion.",explanation:"Connection pooling latency reduction and resource defense.",hint:"Maintains a pool of reusable connections to avoid TCP handshake overhead on every request.",level:"basic",codeExample:"engine = create_engine('postgresql://...', pool_size=20, max_overflow=10)"},{question:"What is an Asynchronous Background Task Queue (e.g. Celery + Redis / RabbitMQ)?",shortAnswer:"A distributed job queue that offloads slow, compute-heavy, or non-blocking operations (such as generating PDF invoices, sending bulk admission emails, or encoding video) away from the HTTP request-response cycle to background worker processes.",explanation:"Asynchronous task offloading via message queues.",hint:"Offloads slow tasks (PDF generation, emails) to background workers so HTTP endpoints return instantly.",level:"basic",codeExample:`@celery.task
def send_admission_email(sid): ...
send_admission_email.delay('STU_01')`},{question:"What are the core tradeoffs stated by the CAP Theorem in distributed databases?",shortAnswer:"The CAP Theorem states that in the event of a network Partition (P), a distributed system can guarantee either Consistency (C - all nodes see the same data simultaneously) OR Availability (A - every non-failing node returns a response, though possibly stale), but never both simultaneously.",explanation:"CAP theorem consistency vs availability tradeoffs under partition.",hint:"Under network partition (P), you must choose between Consistency (C) and Availability (A).",level:"moderate",codeExample:`# CP System: Bank ledgers (reject write if partition occurs)
# AP System: Social feeds (return stale feed during partition)`},{question:"What is 'Consistent Hashing' and why is it used in distributed caching (e.g. Memcached / Cassandra)?",shortAnswer:"Consistent Hashing maps both keys and server nodes onto a virtual 360-degree hash ring; when a node is added or removed, only K/N keys need to be remapped on average (compared to traditional modulo hashing where nearly all keys are invalidated).",explanation:"Consistent hashing for minimal key remapping during cluster resizing.",hint:"Maps nodes & keys onto a hash ring so adding/removing nodes remaps minimal keys.",level:"complex",codeExample:"# Consistent Hashing: Minimizes cache misses when cache servers scale up/down"},{question:"What is an 'API Gateway' (e.g. Kong, NGINX, Traefik)?",shortAnswer:"A reverse proxy entry point sitting between external clients and internal microservices that handles cross-cutting concerns: SSL termination, authentication/JWT validation, rate limiting, request routing, and load balancing.",explanation:"API Gateway pattern and centralized cross-cutting concerns.",hint:"Centralized entrypoint handling SSL, auth, rate limiting, and reverse proxy routing.",level:"basic",codeExample:"# Client → API Gateway (Auth & Rate Limit) → Python Backend Services"},{question:"What is the difference between Write-Through and Write-Behind (Write-Back) caching?",shortAnswer:"Write-Through updates the cache and database synchronously (high consistency, higher write latency); Write-Behind updates the cache immediately and enqueues the database write asynchronously in the background (ultra-fast writes, risk of data loss on sudden power failure).",explanation:"Write-through vs write-behind caching strategies.",hint:"Write-Through updates DB synchronously; Write-Behind updates cache first and DB asynchronously.",level:"moderate",codeExample:"# Write-Through: Safe & consistent | Write-Behind: Maximum write throughput"},{question:"What is 'Database Sharding' (Horizontal Partitioning)?",shortAnswer:"Database Sharding splits large database tables across multiple independent physical database instances based on a shard key (e.g. student ID hash or geographical campus region), scaling storage and write throughput beyond single-machine limits.",explanation:"Horizontal database partitioning via shard keys.",hint:"Splitting data across multiple physical databases using a shard key.",level:"moderate",codeExample:"# Shard 1: Barrackpore & Kolkata (North) | Shard 2: Jadavpur (South)"},{question:"What is the 'Circuit Breaker' pattern in distributed microservices?",shortAnswer:"A stability pattern that wraps remote service calls; if downstream failures exceed a threshold, the circuit 'trips open' immediately failing subsequent requests without calling the dead dependency, preventing cascading cascading failures and allowing the downstream service to recover.",explanation:"Cascading failure prevention via Circuit Breaker.",hint:"Trips open when downstream service fails, returning fallback errors and preventing cascading crashes.",level:"moderate",codeExample:"# Closed (Normal) → Open (Fast Fail) → Half-Open (Testing Recovery)"},{question:"What is 'Idempotency' in REST APIs and why is it critical for payment and admission endpoints?",shortAnswer:"An operation is idempotent if performing it multiple times produces the exact same system state as performing it once; using unique 'Idempotency-Key' headers ensures that accidental duplicate form submissions or network retries do not charge a student's card twice.",explanation:"Idempotent API design for reliable transactions.",hint:"Guarantees that repeated requests (e.g. retried payments) produce the exact same outcome.",level:"moderate",codeExample:"# Header: Idempotency-Key: req_bp_2026_042 (Replay returns cached receipt)"},{question:"What is 'Content Delivery Network' (CDN) caching?",shortAnswer:"A geographically distributed network of proxy edge servers that caches static assets (images, CSS, JS, video) close to end users, reducing latency and offloading up to 90% of traffic from backend origin servers.",explanation:"Edge caching and latency reduction via CDNs.",hint:"Caches static assets at edge locations close to users, reducing origin server load.",level:"basic",codeExample:"# Cloudflare / CloudFront caching static images and JS bundles"},{question:"What is the difference between Load Balancing algorithms: Round Robin vs Least Connections?",shortAnswer:"Round Robin distributes requests sequentially across servers in order (best when requests have uniform processing time); Least Connections routes requests to the server currently handling the fewest active connections (best for long-lived WebSocket or variable compute requests).",explanation:"Load balancing scheduling algorithms.",hint:"Round Robin rotates sequentially; Least Connections picks the least busy server.",level:"basic",codeExample:"# Round Robin: Server 1 → 2 → 3 → 1 | Least Connections: server with min active load"},{question:"How do you handle Distributed Transactions across independent microservices?",shortAnswer:"Using the Saga Pattern (orchestrated or choreographed series of local transactions with compensating rollback actions) or Eventual Consistency via message brokers, avoiding heavyweight 2-Phase Commit (2PC) bottlenecks.",explanation:"Distributed transaction patterns (Sagas & compensating actions).",hint:"Use Saga Pattern with compensating rollback transactions instead of 2-Phase Commit.",level:"complex",codeExample:"# Saga: EnrollStudent → DeductBalance (Fail) → Compensate: UnenrollStudent"},{question:"What is 'Database Indexing' and what are the trade-offs of adding too many indexes?",shortAnswer:"Indexes (B-Trees / Hash) dramatically accelerate SELECT query filtering and joins from O(n) table scans to O(log n); however, every index slows down INSERT, UPDATE, and DELETE operations because all index trees must be synchronously updated on every mutation.",explanation:"B-Tree indexing speedups vs write amplification trade-off.",hint:"Accelerates SELECT queries to O(log n), but adds write overhead to INSERTs/UPDATEs.",level:"basic",codeExample:"CREATE INDEX idx_student_campus ON students(campus);"},{question:"What is the ultimate golden rule of backend system design in Python?",shortAnswer:"Keep application servers stateless behind load balancers, cache aggressively with Cache-Aside + TTLs, offload slow I/O to background task queues (Celery/Redis), rate-limit incoming endpoints, and use connection pooling for persistent databases.",explanation:"The complete enterprise Python backend system design standard.",hint:"Stateless app tier + Redis caching + Celery task queues + DB connection pooling + Rate limiting.",level:"basic",codeExample:"# Enterprise Python Backend System Design Standard"}];function M(){const x=h.useRef([]),[a,u]=h.useState("systemTopology"),[i,p]=h.useState("NORMAL");let o="1,000 req/sec",l="3 Stateless Instances",c="98.5% (Redis)",r="12% CPU (Master + 2 Replicas)",n="0 requests throttled (Normal)";i==="NORMAL"?(o="1,200 req/sec",l="3 Stateless Gunicorn Instances",c="98.5% (Redis Cluster)",r="14% CPU (Master Writes + Replicas)",n="0 requests throttled (Normal flow)"):i==="PEAK"?(o="45,000 req/sec",l="18 Auto-Scaled Pods (Kubernetes)",c="99.4% (Cache-Aside + Mutex Lock)",r="48% CPU (Read Replicas Absorb Queries)",n="120 abusive IPs throttled (Token Bucket)"):i==="SURGE"&&(o="250,000 req/sec",l="60 Max Auto-Scaled Instances",c="99.8% (Edge CDN + Redis Cluster)",r="72% CPU (Celery Queue Buffers Writes)",n="14,500 brute-force calls dropped (HTTP 429)"),h.useEffect(()=>{const s=new IntersectionObserver(f=>{f.forEach(_=>{_.isIntersecting&&_.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return x.current.forEach(f=>{f&&s.observe(f)}),()=>s.disconnect()},[]);const t=s=>{s&&!x.current.includes(s)&&x.current.push(s)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:t,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_004"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 6"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Capstone Projects, Portfolio & Interview Mastery"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["System Design Basics for ",e.jsx("span",{className:"text-teal-400",children:"Python Backends"})]}),e.jsx("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:"Master the architectural foundations of highly scalable, fault-tolerant Python distributed backend systems: stateless application server tiers behind load balancers (Round Robin, Least Connections), Cache-Aside lazy loading with Redis, defending against Thundering Herd cache stampedes, Token Bucket rate limiting, database scaling with Read Replicas and Connection Pooling, asynchronous task queues with Celery, and CAP Theorem tradeoffs."}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⚖️ Horizontal Load Balancing"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⚡ Redis Cache-Aside & Stampede Defense"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🛡️ Token Bucket Rate Limiting"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🌐 Read Replicas & CAP Theorem"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Distributed Python Backend Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"Designing backend architectures capable of scaling from 1,000 to 1,000,000 users relies on modular, decoupled components:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Stateless App Tier"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"Load Balancers + NGINX"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Zero session state in server RAM; sessions externalized to Redis, allowing seamless elastic auto-scaling."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Caching & Stampede"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"Cache-Aside + Mutex"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Redis in-memory caching with TTLs and distributed locks preventing database overload when popular keys expire."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ API Rate Limiting"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"Token Bucket (HTTP 429)"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Protects backend endpoints from denial-of-service surges, brute force attacks, and runaway scrapers."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Async Task Queues"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"Celery + RabbitMQ/Redis"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Offloads slow tasks (PDF generation, bulk emails, payment webhooks) to background workers for instant API responses."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The CAP Theorem in a Nutshell"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["When network partitions (P) occur in distributed databases, you must choose between ",e.jsx("span",{className:"text-teal-300 font-bold",children:"Consistency (C)"})," (all nodes return exact latest state or fail) vs ",e.jsx("span",{className:"text-cyan-300 font-bold",children:"Availability (A)"})," (all nodes respond immediately, though possibly with slightly stale data). Financial ledgers pick CP; social feeds pick AP."]})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Multi-Tier Topologies, Cache Flows & CAP Theorem"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("systemTopology"),className:d("px-3 py-1.5 rounded-lg transition-all",a==="systemTopology"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Multi-Tier Distributed Topology"}),e.jsx("button",{onClick:()=>u("cacheFlow"),className:d("px-3 py-1.5 rounded-lg transition-all",a==="cacheFlow"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Cache-Aside & Stampede Defense"}),e.jsx("button",{onClick:()=>u("capMatrix"),className:d("px-3 py-1.5 rounded-lg transition-all",a==="capMatrix"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"CAP Theorem Tradeoff Matrix"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining edge reverse proxies, stateless app clusters, distributed in-memory caches, and database replication:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:a==="systemTopology"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"HIGH-CONCURRENCY DISTRIBUTED PYTHON BACKEND TOPOLOGY"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"160",height:"235",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"15",y:"25",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"Tier 1: Edge & Gateway"}),e.jsx("rect",{x:"10",y:"45",width:"140",height:"50",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"15",y:"65",fill:"#38bdf8",fontSize:"9",fontWeight:"bold",children:"Clients / Mobile Apps"}),e.jsx("text",{x:"15",y:"80",fill:"#bae6fd",fontSize:"8",children:"HTTPS / WebSockets"}),e.jsx("rect",{x:"10",y:"115",width:"140",height:"105",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"15",y:"135",fill:"#38bdf8",fontSize:"9",fontWeight:"bold",children:"NGINX / API Gateway"}),e.jsx("text",{x:"15",y:"152",fill:"#e0f2fe",fontSize:"8",children:"• SSL Termination"}),e.jsx("text",{x:"15",y:"169",fill:"#e0f2fe",fontSize:"8",children:"• Token Bucket Rate Limit"}),e.jsx("text",{x:"15",y:"186",fill:"#e0f2fe",fontSize:"8",children:"• Round Robin Routing"})]}),e.jsx("path",{d:"M 200 160 L 230 160",stroke:"#14b8a6",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(240, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"220",height:"235",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"15",y:"25",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"Tier 2: Stateless App Pods"}),e.jsx("rect",{x:"10",y:"45",width:"200",height:"48",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"15",y:"65",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Gunicorn 1 (Barrackpore)"}),e.jsx("text",{x:"15",y:"80",fill:"#ccfbf1",fontSize:"8",children:"Uvicorn ASGI Workers"}),e.jsx("rect",{x:"10",y:"105",width:"200",height:"48",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"15",y:"125",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Gunicorn 2 (Kolkata)"}),e.jsx("text",{x:"15",y:"140",fill:"#ccfbf1",fontSize:"8",children:"Uvicorn ASGI Workers"}),e.jsx("rect",{x:"10",y:"165",width:"200",height:"48",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"15",y:"185",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Gunicorn 3 (Ichapur)"}),e.jsx("text",{x:"15",y:"200",fill:"#86efac",fontSize:"8",children:"Auto-Scaled Cluster ✅"})]}),e.jsx("path",{d:"M 470 160 L 500 160",stroke:"#14b8a6",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(510, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"160",height:"235",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"15",y:"25",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"Tier 3: Cache & Queue"}),e.jsx("rect",{x:"10",y:"45",width:"140",height:"80",rx:"4",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"15",y:"65",fill:"#e0e7ff",fontSize:"9",fontWeight:"bold",children:"Redis Cache Cluster"}),e.jsx("text",{x:"15",y:"82",fill:"#c7d2fe",fontSize:"8",children:"• Sub-millisecond reads"}),e.jsx("text",{x:"15",y:"99",fill:"#c7d2fe",fontSize:"8",children:"• Externalized Sessions"}),e.jsx("text",{x:"15",y:"116",fill:"#86efac",fontSize:"8",children:"99% Hit Ratio ✅"}),e.jsx("rect",{x:"10",y:"140",width:"140",height:"80",rx:"4",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"15",y:"160",fill:"#e0e7ff",fontSize:"9",fontWeight:"bold",children:"Celery Workers"}),e.jsx("text",{x:"15",y:"177",fill:"#c7d2fe",fontSize:"8",children:"• Background Invoices"}),e.jsx("text",{x:"15",y:"194",fill:"#c7d2fe",fontSize:"8",children:"• SMS/Email Notifications"})]}),e.jsx("path",{d:"M 680 160 L 710 160",stroke:"#14b8a6",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(720, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"130",height:"235",rx:"6",fill:"#1e293b",stroke:"#64748b"}),e.jsx("text",{x:"10",y:"25",fill:"#f8fafc",fontSize:"10",fontWeight:"bold",children:"Tier 4: DB Layer"}),e.jsx("rect",{x:"10",y:"45",width:"110",height:"75",rx:"4",fill:"#0f172a",stroke:"#3b82f6"}),e.jsx("text",{x:"15",y:"65",fill:"#60a5fa",fontSize:"8",fontWeight:"bold",children:"Primary Master"}),e.jsx("text",{x:"15",y:"80",fill:"#93c5fd",fontSize:"7",children:"Writes & Transactions"}),e.jsx("text",{x:"15",y:"100",fill:"#86efac",fontSize:"7",children:"ACID Strict ✅"}),e.jsx("rect",{x:"10",y:"135",width:"110",height:"85",rx:"4",fill:"#0f172a",stroke:"#10b981"}),e.jsx("text",{x:"15",y:"155",fill:"#34d399",fontSize:"8",fontWeight:"bold",children:"Read Replicas"}),e.jsx("text",{x:"15",y:"170",fill:"#6ee7b7",fontSize:"7",children:"Sync Replication"}),e.jsx("text",{x:"15",y:"187",fill:"#6ee7b7",fontSize:"7",children:"High-Volume Queries"})]})]}):a==="cacheFlow"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"CACHE-ASIDE LAZY LOADING PATTERN & MUTEX STAMPEDE DEFENSE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"35",width:"230",height:"180",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"60",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1. Read Request"}),e.jsx("text",{x:"35",y:"85",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"val = redis.get(key)"}),e.jsx("text",{x:"35",y:"115",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Case A: Cache Hit (98%)"}),e.jsx("text",{x:"35",y:"132",fill:"#bae6fd",fontSize:"8",children:"Return sub-ms response instantly"}),e.jsx("text",{x:"35",y:"160",fill:"#fca5a5",fontSize:"8",fontWeight:"bold",children:"Case B: Cache Miss (2%)"}),e.jsx("text",{x:"35",y:"177",fill:"#bae6fd",fontSize:"8",children:"Proceed to Mutex Lock ➔"})]}),e.jsx("path",{d:"M 295 125 L 325 125",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(335, 50)",children:[e.jsx("rect",{x:"0",y:"35",width:"220",height:"180",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"15",y:"60",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"2. Stampede Mutex Lock"}),e.jsx("text",{x:"15",y:"85",fill:"#ccfbf1",fontSize:"8",children:"Acquire distributed lock:"}),e.jsx("text",{x:"15",y:"105",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:"with lock.acquire(key):"}),e.jsx("text",{x:"15",y:"130",fill:"#ccfbf1",fontSize:"8",children:"• Only 1 process queries DB"}),e.jsx("text",{x:"15",y:"150",fill:"#ccfbf1",fontSize:"8",children:"• Other 999 requests wait"}),e.jsx("text",{x:"15",y:"180",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Prevents DB Crash ✅"})]}),e.jsx("path",{d:"M 565 125 L 595 125",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(605, 50)",children:[e.jsx("rect",{x:"0",y:"35",width:"215",height:"180",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"15",y:"60",fill:"#e0e7ff",fontSize:"11",fontWeight:"bold",children:"3. Fetch & Re-populate"}),e.jsx("text",{x:"15",y:"85",fill:"#c7d2fe",fontSize:"8",fontFamily:"monospace",children:"data = db.query(key)"}),e.jsx("text",{x:"15",y:"105",fill:"#c7d2fe",fontSize:"8",fontFamily:"monospace",children:"redis.setex(key, 300, data)"}),e.jsx("text",{x:"15",y:"135",fill:"#e0e7ff",fontSize:"8",children:"Sets 5-minute TTL."}),e.jsx("text",{x:"15",y:"155",fill:"#e0e7ff",fontSize:"8",children:"Releases lock."}),e.jsx("text",{x:"15",y:"180",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Cache Warm & Ready ✅"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"THE CAP THEOREM DISTRIBUTED TRADEOFF MATRIX"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"35",width:"240",height:"180",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"35",y:"60",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"1. CP (Consistency + Partition)"}),e.jsx("text",{x:"35",y:"85",fill:"#ccfbf1",fontSize:"8",children:"• Strict Data Correctness"}),e.jsx("text",{x:"35",y:"105",fill:"#ccfbf1",fontSize:"8",children:"• Rejects writes on network split"}),e.jsx("text",{x:"35",y:"125",fill:"#a7f3d0",fontSize:"8",children:"• Examples: PostgreSQL, Redis, HBase"}),e.jsx("text",{x:"35",y:"150",fill:"#fde047",fontSize:"8",children:"• Use: Student Fee & Ledger Transfers"}),e.jsx("text",{x:"35",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Zero Balance Inconsistencies ✅"}),e.jsx("rect",{x:"290",y:"35",width:"240",height:"180",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"300",y:"60",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"2. AP (Availability + Partition)"}),e.jsx("text",{x:"300",y:"85",fill:"#bae6fd",fontSize:"8",children:"• 100% Uptime Guaranteed"}),e.jsx("text",{x:"300",y:"105",fill:"#bae6fd",fontSize:"8",children:"• Eventual Consistency"}),e.jsx("text",{x:"300",y:"125",fill:"#bae6fd",fontSize:"8",children:"• Examples: Cassandra, DynamoDB, DNS"}),e.jsx("text",{x:"300",y:"150",fill:"#fde047",fontSize:"8",children:"• Use: Campus Noticeboard & Social"}),e.jsx("text",{x:"300",y:"195",fill:"#38bdf8",fontSize:"8",fontWeight:"bold",children:"Never Drops Client Traffic ✅"}),e.jsx("rect",{x:"555",y:"35",width:"240",height:"180",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"565",y:"60",fill:"#fda4af",fontSize:"11",fontWeight:"bold",children:"3. CA (Single Node Only)"}),e.jsx("text",{x:"565",y:"85",fill:"#fecdd3",fontSize:"8",children:"• Consistency + Availability"}),e.jsx("text",{x:"565",y:"105",fill:"#fca5a5",fontSize:"8",children:"• Impossible in Distributed Networks!"}),e.jsx("text",{x:"565",y:"125",fill:"#fecdd3",fontSize:"8",children:"• Only exists on single monolithic DB"}),e.jsx("text",{x:"565",y:"150",fill:"#fb7185",fontSize:"8",children:"• Network partitions are inevitable"}),e.jsx("text",{x:"565",y:"195",fill:"#fb7185",fontSize:"8",fontWeight:"bold",children:"Not Fault Tolerant ⚠️"})]})]})})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive High-Concurrency Traffic & Scaling Simulator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Adjust incoming traffic loads to observe automatic worker pod scaling, Redis cache hit efficiencies, and Token Bucket rate limiting throttling:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Select Simulation Traffic Scenario:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2",children:[{id:"NORMAL",label:"Normal Daily Load (1k RPS)",desc:"Standard multi-campus operations"},{id:"PEAK",label:"Admission Surge (45k RPS)",desc:"Merit result publishing day"},{id:"SURGE",label:"DDoS Surge (250k RPS)",desc:"Brute-force attack & massive traffic"}].map(s=>e.jsxs("button",{onClick:()=>p(s.id),className:d("p-3 rounded-xl border text-left transition-all",i===s.id?s.id==="SURGE"?"bg-rose-950/60 border-rose-500 shadow-md shadow-rose-950/50":"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-slate-200",children:s.label}),e.jsx("div",{className:"text-[10px] text-cyan-400 font-mono mt-0.5",children:s.desc})]},s.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-3.5 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-[11px] text-teal-400 font-medium mb-1",children:"Throughput Rate"}),e.jsx("div",{className:"text-lg font-bold font-mono text-teal-300",children:o})]}),e.jsxs("div",{className:"bg-slate-900/90 p-3.5 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-[11px] text-cyan-400 font-medium mb-1",children:"Active Backend Pods"}),e.jsx("div",{className:"text-xs font-bold font-mono text-cyan-300",children:l})]}),e.jsxs("div",{className:"bg-slate-900/90 p-3.5 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-[11px] text-purple-400 font-medium mb-1",children:"Cache Hit Ratio"}),e.jsx("div",{className:"text-xs font-bold font-mono text-purple-300",children:c})]}),e.jsxs("div",{className:"bg-slate-900/90 p-3.5 rounded-xl border border-amber-900/50",children:[e.jsx("div",{className:"text-[11px] text-amber-400 font-medium mb-1",children:"Database CPU Load"}),e.jsx("div",{className:"text-xs font-bold font-mono text-amber-300",children:r})]})]}),e.jsxs("div",{className:"p-3.5 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-slate-300 font-bold",children:"API Gateway Token Bucket Filter:"}),e.jsx("span",{className:d("px-2.5 py-1 rounded font-semibold",i==="SURGE"?"bg-rose-950 text-rose-300 border border-rose-800":"bg-emerald-950 text-emerald-300 border border-emerald-800"),children:n})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Distributed Backend Engines"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade system design labs covering load balancing algorithms, Cache-Aside with stampede protection, Token Bucket rate limiting, and the complete institutional distributed backend case study:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Load Balancing & Stateless Worker Dispatch"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Implementing Round Robin and Least Connections request distribution across multi-campus stateless backend instances."})]}),e.jsx(m,{fileModule:C,title:"horizontal_scaling_stateless_architecture.py",highlightLines:[18,30,44,58]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Cache-Aside Pattern, TTL Invalidation & Mutex Stampede Defense"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Defending databases against Thundering Herd spikes using distributed mutex locking and automatic TTL expiration."})]}),e.jsx(m,{fileModule:A,title:"caching_strategies_and_invalidation.py",highlightLines:[20,36,52,68]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Token Bucket Rate Limiting Algorithm & Throttling"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Thread-safe Token Bucket algorithm accommodating traffic bursts while throttling abusive requests with HTTP 429."})]}),e.jsx(m,{fileModule:R,title:"rate_limiting_and_token_bucket.py",highlightLines:[12,22,34,46]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Complete Institutional Distributed Backend Hub Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"End-to-end backend architecture coordinating master write pathways, cache invalidation, and 500+ cached queries for Mamata across Barrackpore and Kolkata."})]}),e.jsx(m,{fileModule:P,title:"institutional_distributed_backend_case_study.py",highlightLines:[18,30,48,62]})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Backend System Design Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Stateful Application Servers"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Storing user login sessions in server RAM breaks horizontal auto-scaling and drops user logins when servers restart."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: global_sessions[user_id] = session",`
`,"# BEST PRACTICE: Store in Redis Key-Value Store"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Unbounded Cache Without TTL"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Writing items into in-memory caches without TTLs or eviction policies causes Redis to run out of memory (OOM crash)."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: redis.set(key, val) (No TTL!)",`
`,"# BEST PRACTICE: redis.setex(key, 300, val)"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Direct Database Hits on Every Request"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Querying the SQL database for static data (like course catalogs) on every HTTP request brings the master DB down during traffic spikes."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Use Cache-Aside pattern + Read Replicas"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Synchronous Heavy I/O in HTTP Handlers"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Generating 50-page PDF invoices inside the HTTP request handler blocks web worker threads from processing incoming traffic."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Offload to Celery: generate_pdf_task.delay(sid)"})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Backend System Design Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Keep Web Servers Stateless:"})," Externalize all session tokens and cache keys to Redis or Memcached."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Implement Cache-Aside with Mutex:"})," Prevent Thundering Herd database crashes on cache misses."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Rate-Limit Gateway Endpoints:"})," Use Token Bucket algorithms to protect APIs from abuse and DoS attacks."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Asynchronous Task Offloading:"})," Use Celery workers to handle slow I/O and PDF generation."]})]})]})]}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(g,{title:"System Design & Scalable Python Backends FAQs",questions:I})}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(b,{content:E,title:"Topic 6: System Design Basics for Python Backends Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic6_note.txt"})}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(y,{note:"Building software that works for 10 users is easy; building software that maintains sub-millisecond response times during a 50,000-student admission surge requires rigorous system design. In our institutional multi-campus architecture across Barrackpore, Kolkata, Ichapur, and Jadavpur, combining stateless Gunicorn workers, Redis Cache-Aside, Token Bucket rate limiting, and primary-replica database replication guarantees that Mamata, Mahima, and Susmita can check merit rankings and settle tuition fees instantly without system downtime."})})]})]})}const Y=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"})),L=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 7: Resume and portfolio presentation strategies\r
# File: resume_ats_parser_and_keyword_optimizer.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating ATS keyword matching, action verb scoring,\r
#              and Google X-Y-Z formula evaluation.\r
"""\r
\r
import re\r
from dataclasses import dataclass\r
\r
@dataclass\r
class ResumeAuditResult:\r
    keyword_match_score: float\r
    action_verbs_found: list[str]\r
    xyz_bullets_count: int\r
    missing_keywords: list[str]\r
\r
class ResumeATSOptimizer:\r
    """Evaluates software engineering resume bullet points for ATS compliance and high impact."""\r
    ACTION_VERBS = {"architected", "engineered", "optimized", "implemented", "reduced", "scaled", "designed", "deployed"}\r
\r
    def __init__(self, target_keywords: list[str]):\r
        self.target_keywords = [k.lower() for k in target_keywords]\r
\r
    def audit_resume_bullets(self, bullet_points: list[str]) -> ResumeAuditResult:\r
        full_text = " ".join(bullet_points).lower()\r
        \r
        # 1. Keyword matching\r
        found_keywords = [k for k in self.target_keywords if re.search(rf"\\b{re.escape(k)}\\b", full_text)]\r
        missing_keywords = [k for k in self.target_keywords if k not in found_keywords]\r
        match_score = (len(found_keywords) / len(self.target_keywords)) * 100.0 if self.target_keywords else 100.0\r
\r
        # 2. Action verbs\r
        found_verbs = [v for v in self.ACTION_VERBS if re.search(rf"\\b{v}\\b", full_text)]\r
\r
        # 3. Google X-Y-Z formula check (Checks for percentages or numbers + action verb + outcome)\r
        xyz_count = 0\r
        for b in bullet_points:\r
            has_metric = bool(re.search(r"(\\d+%)|(\\d+x)|(\\d+,\\d+)|\\b\\d+\\b", b))\r
            has_verb = any(v in b.lower() for v in self.ACTION_VERBS)\r
            if has_metric and has_verb:\r
                xyz_count += 1\r
\r
        return ResumeAuditResult(\r
            keyword_match_score=round(match_score, 1),\r
            action_verbs_found=found_verbs,\r
            xyz_bullets_count=xyz_count,\r
            missing_keywords=missing_keywords\r
        )\r
\r
def test_resume_optimizer():\r
    print("   [...] Testing ATS Resume Keyword & X-Y-Z Formula Optimizer...")\r
    target_skills = ["Python", "SQLite", "Redis", "pytest", "Docker", "CI/CD", "Asyncio"]\r
    optimizer = ResumeATSOptimizer(target_skills)\r
\r
    sample_bullets = [\r
        "Architected a multi-campus student admission ledger using Python and SQLite WAL mode.",\r
        "Optimized query response latency by 85% for 5,000 active student records by implementing a Redis Cache-Aside layer.",\r
        "Engineered automated CI/CD matrix testing pipeline using GitHub Actions, achieving 96% branch coverage with pytest."\r
    ]\r
\r
    result = optimizer.audit_resume_bullets(sample_bullets)\r
    assert result.keyword_match_score > 70.0\r
    assert result.xyz_bullets_count >= 2\r
    assert "architected" in result.action_verbs_found\r
    print(f"   [PASS] 1. ATS Match Score: {result.keyword_match_score}% | X-Y-Z Formatted Bullets: {result.xyz_bullets_count}/3")\r
    print(f"   [PASS] 2. Action verbs identified: {', '.join(result.action_verbs_found)}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[RESUME OPTIMIZER] ATS Keyword Extraction & Google X-Y-Z Formula")\r
    print("=" * 75)\r
\r
    test_resume_optimizer()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Quantified Google X-Y-Z bullets and high-density ATS keywords")\r
    print("           ensure your resume passes automated filters and catches recruiter attention.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,O=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 7: Resume and portfolio presentation strategies\r
# File: portfolio_project_curation_and_readme_evaluator.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Automated GitHub repository auditor grading README completeness,\r
#              badges, quickstart guides, and test coverage %.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class PortfolioProjectScore:\r
    project_name: str\r
    total_score: int\r
    has_ci_badge: bool\r
    has_coverage_badge: bool\r
    has_quickstart: bool\r
    has_architecture_diagram: bool\r
    feedback: list[str]\r
\r
class GitHubPortfolioEvaluator:\r
    """Audits and grades open-source repository manifests for technical hiring managers."""\r
\r
    @classmethod\r
    def evaluate_readme(cls, project_name: str, readme_text: str, coverage_pct: float) -> PortfolioProjectScore:\r
        score = 0\r
        feedback = []\r
\r
        # 1. CI & Coverage Badges\r
        has_ci = "shields.io" in readme_text and "build" in readme_text\r
        has_cov = "coverage" in readme_text or coverage_pct >= 85.0\r
\r
        if has_ci:\r
            score += 25\r
        else:\r
            feedback.append("Missing CI status badge in README.")\r
\r
        if has_cov:\r
            score += 25\r
        else:\r
            feedback.append("Test coverage below 85% or missing coverage badge.")\r
\r
        # 2. Quickstart & Installation\r
        has_quickstart = "pip install" in readme_text or "Quickstart" in readme_text\r
        if has_quickstart:\r
            score += 25\r
        else:\r
            feedback.append("Missing copy-paste quickstart installation commands.")\r
\r
        # 3. Architecture Overview / Diagram\r
        has_arch = "Features" in readme_text or "Architecture" in readme_text or "mermaid" in readme_text\r
        if has_arch:\r
            score += 25\r
        else:\r
            feedback.append("Missing architecture overview or system diagram.")\r
\r
        return PortfolioProjectScore(\r
            project_name=project_name,\r
            total_score=score,\r
            has_ci_badge=has_ci,\r
            has_coverage_badge=has_cov,\r
            has_quickstart=has_quickstart,\r
            has_architecture_diagram=has_arch,\r
            feedback=feedback\r
        )\r
\r
def test_portfolio_evaluator():\r
    print("   [...] Testing Portfolio README & Quality Auditor...")\r
    sample_readme = """\r
    # Institutional Student Manager\r
    [![CI Build](https://img.shields.io/badge/build-passing-brightgreen.svg)]\r
    [![Coverage](https://img.shields.io/badge/coverage-96%25-brightgreen.svg)]\r
    \r
    ## Key Features & Architecture\r
    - SQLite persistence with strict foreign keys\r
    - Layered decoupled domain architecture\r
    \r
    ## Quickstart & Installation\r
    \`\`\`bash\r
    pip install -e .\r
    \`\`\`\r
    """\r
\r
    audit = GitHubPortfolioEvaluator.evaluate_readme("Institutional Manager", sample_readme, 96.0)\r
    assert audit.total_score == 100\r
    assert audit.has_ci_badge and audit.has_coverage_badge and audit.has_quickstart\r
    print(f"   [PASS] 1. Portfolio project audited: Score {audit.total_score}/100 (Full 4-Quadrant Grade)")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PORTFOLIO AUDIT] GitHub README & Engineering Standards Evaluator")\r
    print("=" * 75)\r
\r
    test_portfolio_evaluator()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Pinned repositories that score 100/100 on documentation, badges,")\r
    print("           and test coverage immediately signal senior engineering competence.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,z=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 7: Resume and portfolio presentation strategies\r
# File: behavioral_star_interview_response_generator.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating structured STAR behavioral interview response generation.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class STARStory:\r
    question: str\r
    situation: str\r
    task: str\r
    action: str\r
    result: str\r
\r
    def format_script(self) -> str:\r
        return f"""\r
[INTERVIEW QUESTION]: "{self.question}"\r
\r
1. [SITUATION]:\r
   {self.situation.strip()}\r
\r
2. [TASK]:\r
   {self.task.strip()}\r
\r
3. [ACTION]:\r
   {self.action.strip()}\r
\r
4. [RESULT]:\r
   {self.result.strip()}\r
"""\r
\r
def generate_production_bug_star_story() -> STARStory:\r
    return STARStory(\r
        question="Tell me about a difficult production bug you diagnosed and solved.",\r
        situation="During peak student admission week across Barrackpore and Kolkata campuses, concurrent tuition payment settlements were causing intermittent database lock timeouts in SQLite.",\r
        task="I needed to eliminate transaction lock contention and ensure zero payment data corruption under 50 concurrent administrative transactions.",\r
        action="I enabled SQLite Write-Ahead Logging (WAL mode), implemented a dedicated transaction context manager with automatic rollback on error, and added a Redis Cache-Aside layer for read-only queries.",\r
        result="Database lock errors dropped to 0%, fee reconciliation throughput increased by 4x, and all 3,500 admissions completed without a single dropped transaction."\r
    )\r
\r
def test_star_generator():\r
    print("   [...] Testing STAR Behavioral Response Engine...")\r
    story = generate_production_bug_star_story()\r
    script = story.format_script()\r
    assert "SITUATION" in script\r
    assert "ACTION" in script\r
    assert "RESULT" in script\r
    print("   [PASS] 1. STAR technical interview response formatted and verified")\r
\r
def main():\r
    print("=" * 75)\r
    print("[STAR METHOD] Behavioral & Technical Interview Storytelling")\r
    print("=" * 75)\r
\r
    test_star_generator()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Structuring interview responses with the STAR method showcases")\r
    print("           problem-solving maturity, technical depth, and quantifiable impact.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,D=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 7: Resume and portfolio presentation strategies\r
# File: institutional_career_portfolio_audit_suite.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: End-to-end career portfolio audit engine evaluating student portfolios\r
#              and mock interview scores for Mamata, Mahima, and Susmita.\r
"""\r
\r
from dataclasses import dataclass\r
\r
@dataclass\r
class CandidatePortfolio:\r
    candidate_name: str\r
    campus_location: str\r
    github_url: str\r
    capstone_coverage_pct: float\r
    ats_score: float\r
    star_story_rating: int  # 1 to 10\r
\r
    @property\r
    def is_hire_ready(self) -> bool:\r
        return (\r
            self.capstone_coverage_pct >= 85.0 and\r
            self.ats_score >= 80.0 and\r
            self.star_story_rating >= 8\r
        )\r
\r
class InstitutionalCareerPortal:\r
    """Evaluates student portfolios and generates hiring readiness certificates."""\r
    def __init__(self):\r
        self.candidates: list[CandidatePortfolio] = []\r
\r
    def enroll_candidate(self, candidate: CandidatePortfolio):\r
        self.candidates.append(candidate)\r
\r
    def generate_batch_audit_report(self) -> list[str]:\r
        results = []\r
        for c in self.candidates:\r
            status = "HIRE-READY (PRO LEVEL) [APPROVED]" if c.is_hire_ready else "NEEDS REFINEMENT [PENDING]"\r
            results.append(\r
                f"[{status}] Candidate: {c.candidate_name} ({c.campus_location}) | "\r
                f"Coverage: {c.capstone_coverage_pct}% | ATS: {c.ats_score}% | STAR: {c.star_story_rating}/10"\r
            )\r
        return results\r
\r
def test_career_audit():\r
    print("   [...] Running Institutional Career & Portfolio Audit...")\r
    portal = InstitutionalCareerPortal()\r
\r
    # Enroll Mamata, Mahima, and Susmita\r
    portal.enroll_candidate(CandidatePortfolio("Mamata", "Barrackpore", "https://github.com/mamata/student-manager", 96.0, 92.5, 9))\r
    portal.enroll_candidate(CandidatePortfolio("Mahima", "Kolkata", "https://github.com/mahima/ledger-engine", 94.0, 88.0, 8))\r
    portal.enroll_candidate(CandidatePortfolio("Susmita", "Ichapur", "https://github.com/susmita/capstone-portal", 91.5, 85.0, 8))\r
\r
    reports = portal.generate_batch_audit_report()\r
    assert len(reports) == 3\r
    for r in reports:\r
        assert "HIRE-READY" in r\r
        print(f"   [PASS] {r}")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Institutional Student Portfolio Audit & Hiring Readiness")\r
    print("=" * 80)\r
\r
    test_career_audit()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Combining deep technical mastery, 85%+ test coverage, and")\r
    print("           STAR interview storytelling transforms learners into senior hires.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,B=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_004: CAPSTONE PROJECTS\r
           TOPIC 7: RESUME & PORTFOLIO PRESENTATION STRATEGIES\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. THE GOOGLE X-Y-Z RESUME FORMULA\r
--------------------------------------------------------------------------------\r
  Formula: "Accomplished [X], as measured by [Y], by doing [Z]"\r
\r
  Weak Bullet (Amateur):\r
  - "Worked on student fee management system and wrote Python code."\r
\r
  Strong Bullet (Pro):\r
  - "Architected a multi-campus Python student ledger engine, reducing fee reconciliation\r
     time by 75% for 3,500 active records by integrating SQLite WAL persistence and Redis caching."\r
\r
--------------------------------------------------------------------------------\r
2. GITHUB PORTFOLIO CURATION CHECKLIST\r
--------------------------------------------------------------------------------\r
  1. Pin 2-3 High-Impact Repositories (Quality over quantity).\r
  2. Every pinned repository MUST have:\r
     - Clear Shields.io badges (CI status, 85%+ coverage, Python version, license)\r
     - 2-sentence value proposition\r
     - Architectural mermaid / SVG system diagram\r
     - Copy-paste quickstart installation commands\r
     - 100% passing automated test suite (pytest)\r
     - PEP 257 Google-style docstrings and PEP 484 static types\r
\r
--------------------------------------------------------------------------------\r
3. THE STAR BEHAVIORAL INTERVIEW METHOD\r
--------------------------------------------------------------------------------\r
  - Situation: Context and problem background\r
  - Task: Specific challenge and technical goal\r
  - Action: Engineering steps, architecture decisions, and code implemented\r
  - Result: Quantified impact, performance metrics, and lessons learned\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 7: RESUME & PORTFOLIO STRATEGIES\r
================================================================================\r
`,W=[{question:"What is the Google X-Y-Z formula for writing engineering resume bullet points?",shortAnswer:"The formula states: 'Accomplished [X], as measured by [Y], by doing [Z]' (e.g. 'Reduced query latency by 85% [Y] across 10,000 daily active student records [X] by implementing a Redis Cache-Aside layer [Z]').",explanation:"The standard high-impact resume bullet writing formula.",hint:"Accomplished [X], as measured by [Y], by doing [Z].",level:"basic",codeExample:"# Example: Built [X], improved [Y] by 40%, by implementing [Z]"},{question:"How do Applicant Tracking Systems (ATS) scan and rank software engineering resumes?",shortAnswer:"ATS parsers extract plain text and match candidate skills against job description keywords (e.g. 'Python', 'SQLite', 'Redis', 'Docker', 'pytest', 'CI/CD', 'Asyncio'); complex multi-column graphics or non-standard fonts can cause parsing failures.",explanation:"ATS parsing mechanics and keyword extraction.",hint:"Parses text and matches keywords; multi-column or graphic-heavy PDFs can break parsing.",level:"basic",codeExample:"# Maintain clean, single-column, standard-font PDF resume layouts"},{question:"Why is pinning 2-3 polished GitHub repositories better than having 50 unmaintained toy scripts?",shortAnswer:"Hiring managers spend only 1-2 minutes reviewing GitHub profiles; having 2-3 exceptional, fully-tested, badge-decorated, and well-documented capstone projects provides an immediate high-signal demonstration of senior craftsmanship, whereas dozens of abandoned repos create noise.",explanation:"Curating high-signal portfolio repositories.",hint:"Quality over quantity: 2-3 deep, tested repos create a stronger impression than 50 unfinished scripts.",level:"basic",codeExample:"# Pin: 1. Institutional Student Manager (Full Capstone with 96% coverage)"},{question:"What are the 4 stages of the STAR method for behavioral and technical interviews?",shortAnswer:"1. Situation (set the context and challenge), 2. Task (your specific technical responsibility), 3. Action (the architectural and coding decisions you took), and 4. Result (quantified business or technical outcome).",explanation:"The STAR behavioral interview storytelling framework.",hint:"Situation, Task, Action, Result.",level:"basic",codeExample:"# STAR: Context → Challenge → Engineering Action → Measurable Impact"},{question:"What should you do when an interviewer asks: 'Tell me about a difficult bug you solved'?",shortAnswer:"Use STAR to explain: 1. The bug's symptom and business impact, 2. The diagnostic hypothesis and tools used (logging, debugger, git bisect), 3. The root cause analysis, 4. The surgical fix, and 5. The preventive automated regression test added to CI.",explanation:"Root cause analysis storytelling and regression prevention.",hint:"Explain symptom → diagnostic tools → root cause → surgical fix → regression test added.",level:"moderate",codeExample:"# Structure: Symptom → Debugging → Root Cause → Fix → Automated Test"},{question:"Why should every portfolio repository include an architectural diagram in its README.md?",shortAnswer:"Architectural diagrams (Mermaid / SVG) communicate high-level system comprehension in 5 seconds, proving to hiring managers that you understand layered design, separation of concerns, and data flow beyond basic scripting.",explanation:"Visual communication of software architecture.",hint:"Visually communicates system design, data flow, and decoupled layers at a glance.",level:"basic",codeExample:"```mermaid\ngraph LR\nClient → API_Gateway → Gunicorn → SQLite\n```"},{question:"What length should a software engineer's resume be?",shortAnswer:"A single page (1 page) for engineers with under 8-10 years of experience; concise, quantified bullet points with zero fluff allow recruiters to scan core competencies in under 10 seconds.",explanation:"Standard engineering resume length guidelines.",hint:"1 page is standard for under 8-10 years of experience.",level:"basic",codeExample:"# 1-Page Clean Layout: Contact → Skills → Experience → Projects → Education"},{question:"How do you demonstrate 'Seniority' in a Python portfolio without 10 years of formal experience?",shortAnswer:"By implementing production-grade engineering standards: strict static typing ('mypy --strict'), 85%+ branch test coverage with pytest, CI/CD matrix workflows (.github), structured logging, defensive custom exceptions, and clear architecture documentation.",explanation:"Signaling professional engineering maturity through code quality.",hint:"Strict static typing + 85%+ branch coverage + multi-OS CI/CD + clean architecture.",level:"moderate",codeExample:"# Signals maturity: pytest-cov + mypy strict + conventional commits"},{question:"What is the best way to handle live technical coding whiteboard/screen-share rounds?",shortAnswer:"1. Clarify requirements and constraints upfront, 2. State assumptions and edge cases, 3. Discuss Time/Space Big-O complexity before writing code, 4. Think out loud, 5. Write clean modular code, and 6. Walk through test cases manually to verify correctness.",explanation:"Live technical coding interview protocol.",hint:"Clarify inputs/edge cases → state Big-O → think out loud → write code → verify with test cases.",level:"moderate",codeExample:"# Step 1: Clarify → Step 2: Big-O → Step 3: Code → Step 4: Trace"},{question:"How should you list your technical skills on a resume to maximize ATS matching?",shortAnswer:"Group skills into clear, categorized sections (e.g. Languages: Python, SQL; Backend & Web: FastAPI, Django; Persistence & Cache: SQLite, PostgreSQL, Redis; Tooling & DevOps: Docker, Git, GitHub Actions, pytest, Mypy).",explanation:"Categorized skills organization for ATS and recruiters.",hint:"Categorize into Languages, Backend, Databases/Caching, and DevOps/Testing.",level:"basic",codeExample:`Skills:
- Languages: Python 3.12, SQL
- Testing & Quality: pytest, pytest-cov, mypy, ruff`},{question:"What is the role of a GitHub Profile README ('username/username')?",shortAnswer:"It acts as your personal engineering landing page, highlighting your primary technical stack, featured open-source capstone projects with links and badges, and professional contact links.",explanation:"GitHub profile landing page branding.",hint:"Personal developer landing page showcasing tech stack, pinned projects, and bio.",level:"basic",codeExample:"# Hi, I'm Sukanta! | Python Engineer | Pinned Projects: Institutional Manager"},{question:"How should you answer: 'What is your biggest weakness as an engineer?'",shortAnswer:"State a genuine technical or workflow area you identified in the past, followed immediately by the concrete proactive steps and tools you are currently using to overcome it (growth mindset).",explanation:"Handling behavioral self-awareness questions.",hint:"Pick a real area of past improvement and explain the concrete actions you took to improve.",level:"moderate",codeExample:"# E.g. 'I used to under-document code; now I mandate Google docstrings and doctests.'"},{question:"Why should you avoid putting skill rating percentage bars (e.g. 'Python: 90%') on a resume?",shortAnswer:"Arbitrary percentage bars are unquantifiable and subjective (what does 90% Python mean?), confuse ATS parsers, and waste valuable resume space that should instead showcase real quantified achievements.",explanation:"Anti-pattern of subjective skill meters on resumes.",hint:"Subjective and meaningless; replace with real project bullet points and metrics.",level:"basic",codeExample:"# ANTI-PATTERN: 'Python: 85%' | BEST PRACTICE: 'Architected Python API with 96% coverage'"},{question:"What questions should you ask the interviewer when they ask: 'Do you have any questions for us?'",shortAnswer:"Ask high-signal technical and cultural questions: 'What does your CI/CD deployment rhythm look like?', 'How does the engineering team handle technical debt and refactoring?', and 'What is the biggest technical scaling bottleneck the team is currently tackling?'.",explanation:"Reverse interviewing and demonstrating genuine engineering curiosity.",hint:"Ask about their CI/CD release cadence, tech debt management, and architecture challenges.",level:"basic",codeExample:"# High-signal questions prove you think about team workflows and engineering scale"},{question:"How should you describe academic or bootcamp capstone projects on a resume?",shortAnswer:"Treat the capstone as a real software engineering product: highlight user problems solved, system architecture choices (SQLite, Redis, OOP layers), test coverage percentages, and GitHub links with live demonstrations.",explanation:"Presenting capstone projects as production software.",hint:"Frame as a production software product with architectural tradeoffs and test metrics.",level:"basic",codeExample:"# Capstone: Institutional Student Ledger System (github.com/org/repo)"},{question:"What is the importance of a clean Git commit history in your public portfolio?",shortAnswer:"A clean history using Conventional Commits ('feat:', 'fix:') and atomic pull requests demonstrates that you know how to collaborate effectively in professional engineering teams.",explanation:"Git hygiene as a proxy for professional collaboration skills.",hint:"Proves you follow professional team workflows, atomic commits, and release hygiene.",level:"basic",codeExample:"# Conventional commits prove professional collaboration standards"},{question:"How do you prepare for system design rounds for junior/mid-level Python roles?",shortAnswer:"Focus on fundamentals: drawing clear data flow diagrams, separating stateless application servers from stateful databases, applying caching (Redis Cache-Aside), using database indexes/replicas, and explaining CAP theorem tradeoffs.",explanation:"System design preparation strategies for backend interviews.",hint:"Master stateless app tiers, Redis caching, DB indexing/replicas, and message queues.",level:"moderate",codeExample:"# Diagram: Client → NGINX → Gunicorn → Redis / PostgreSQL"},{question:"Why should you deploy a live demo or provide pre-recorded asciinema/GIFs in your GitHub README?",shortAnswer:"Technical recruiters and hiring managers may not have time to clone and run code locally; a 10-second GIF or live link provides instant visual proof that the software functions as advertised.",explanation:"Instant visual verification of working software.",hint:"A 10-second GIF or demo link gives recruiters instant proof of working software.",level:"basic",codeExample:"![Demo Animation](assets/demo.gif)"},{question:"What is the rule for negotiating compensation offers?",shortAnswer:"Never accept an initial offer on the spot; thank the recruiter enthusiastically, ask for the complete offer in writing (base, bonus, equity, benefits), research market rates, and negotiate professionally based on value and competing opportunities.",explanation:"Salary negotiation fundamentals.",hint:"Request complete written offer, research market data, and negotiate based on value.",level:"basic",codeExample:"# Always review total compensation in writing before making decisions"},{question:"What is the ultimate golden rule of resume and portfolio presentation?",shortAnswer:"Lead with quantified impact (Google X-Y-Z formula), showcase 2-3 exceptional, fully-tested, and badge-decorated capstone repositories, communicate technical tradeoffs clearly using STAR, and demonstrate professional engineering discipline in every commit.",explanation:"The complete career portfolio and technical presentation standard.",hint:"Quantified X-Y-Z metrics + top 2-3 tested repos + STAR storytelling + clean Git hygiene.",level:"basic",codeExample:"# Enterprise Resume & Portfolio Presentation Standard"}];function q(){const x=h.useRef([]),[a,u]=h.useState("xyzFormula"),[i,p]=h.useState("PRO");let o="Architected a multi-campus student admission ledger engine with SQLite WAL persistence and Redis Cache-Aside, reducing query latency by 85% for 5,000 active records while maintaining 96% branch test coverage.",l="92.5% (High Match)",c="Senior Craftsmanship: Clear quantifiable impact, architecture justification, and test metrics.";i==="AMATEUR"?(o="Worked on student fee management app and wrote Python code to save records in a database.",l="38.0% (Low Match - Rejected by ATS)",c="Junior / Amateur Signal: Lacks metrics, no action verbs, missing architecture context."):(o="Architected a multi-campus student admission ledger engine with SQLite WAL persistence and Redis Cache-Aside, reducing query latency by 85% for 5,000 active records while maintaining 96% branch test coverage.",l="92.5% (High Match - Top 5% ATS Tier)",c="Senior Craftsmanship: Google X-Y-Z formula, quantifiable business metrics, and testing rigor."),h.useEffect(()=>{const n=new IntersectionObserver(t=>{t.forEach(s=>{s.isIntersecting&&s.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return x.current.forEach(t=>{t&&n.observe(t)}),()=>n.disconnect()},[]);const r=n=>{n&&!x.current.includes(n)&&x.current.push(n)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:r,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_004"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 7 (Capstone Finale)"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Capstone Projects, Portfolio & Interview Mastery"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Resume & Portfolio ",e.jsx("span",{className:"text-teal-400",children:"Presentation Strategies"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master the art of software engineering resumes, GitHub portfolio curation, and technical interview storytelling: formulating quantified bullet points using the Google X-Y-Z formula (",e.jsx("code",{className:"text-teal-300 font-mono",children:"Accomplished [X] by [Y] doing [Z]"}),"), beating Applicant Tracking Systems (ATS), curating top-tier GitHub capstone repositories, mastering the STAR behavioral interview framework, and navigating technical hiring loops with executive confidence."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🎯 Google X-Y-Z Resume Formula"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⭐ STAR Behavioral Interview Framework"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🌟 Top 3 Pinned GitHub Repositories"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🤖 ATS Keyword Optimization"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Professional Career & Portfolio Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"Landing senior engineering roles requires presenting your technical abilities with mathematical clarity, structured storytelling, and verifiable proof of competence:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Google X-Y-Z Formula"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"Impact = [X] + [Y] + [Z]"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Accomplished [X], as measured by [Y] (metrics/percentages), by doing [Z] (concrete technical implementation)."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ High-Signal GitHub"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"Top 2-3 Pinned Repos"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Curate 2-3 deep, tested (85%+ coverage), badge-decorated repositories with architecture diagrams rather than 50 toy scripts."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ STAR Interviewing"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"Situation ➔ Action ➔ Result"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Structure responses around real engineering challenges, root cause analysis, and measurable system outcomes."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ ATS Optimization"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"Single-Column + Keywords"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Clean, machine-parseable single-column layout matching job description keywords without confusing table graphics."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The Anti-Pattern of Subjective Skill Bars"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Never put subjective percentage bars (e.g. ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Python: 90%"}),") on your resume! They confuse ATS parsers and tell recruiters nothing. Replace them with concrete quantified engineering accomplishments: ",e.jsx("span",{className:"text-emerald-400 font-bold",children:'"Architected a Python multi-campus backend with 96% branch test coverage"'}),"!"]})]})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing X-Y-Z Bullet Anatomy, GitHub Curation & STAR Flow"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("xyzFormula"),className:d("px-3 py-1.5 rounded-lg transition-all",a==="xyzFormula"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Google X-Y-Z Formula"}),e.jsx("button",{onClick:()=>u("portfolioCuration"),className:d("px-3 py-1.5 rounded-lg transition-all",a==="portfolioCuration"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"GitHub Portfolio Top 3"}),e.jsx("button",{onClick:()=>u("starMethod"),className:d("px-3 py-1.5 rounded-lg transition-all",a==="starMethod"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"STAR Storytelling Cycle"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining resume bullet point deconstructions, high-signal GitHub pinning topologies, and behavioral interview arcs:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:a==="xyzFormula"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"DECONSTRUCTING THE GOOGLE X-Y-Z HIGH-IMPACT RESUME FORMULA"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("rect",{x:"20",y:"20",width:"780",height:"40",rx:"4",fill:"#042f2e",stroke:"#0d9488"}),e.jsx("text",{x:"30",y:"45",fill:"#5eead4",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",children:'"Architected a student ledger engine [X], cutting query latency by 85% [Y], by adding Redis Cache-Aside [Z]."'}),e.jsx("rect",{x:"20",y:"80",width:"245",height:"140",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"30",y:"105",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1. Accomplished [X]"}),e.jsx("text",{x:"30",y:"130",fill:"#bae6fd",fontSize:"9",children:"The core technical project:"}),e.jsx("text",{x:"30",y:"150",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:'• "Multi-campus admission engine"'}),e.jsx("text",{x:"30",y:"168",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:'• "SQLite WAL persistence layer"'}),e.jsx("text",{x:"30",y:"200",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Strong Action Verbs (Architected)"}),e.jsx("rect",{x:"285",y:"80",width:"250",height:"140",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"295",y:"105",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"2. Measured By [Y]"}),e.jsx("text",{x:"295",y:"130",fill:"#ccfbf1",fontSize:"9",children:"Quantified metrics & impact:"}),e.jsx("text",{x:"295",y:"150",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:'• "Reduced latency by 85%"'}),e.jsx("text",{x:"295",y:"168",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:'• "Scaled to 5,000 active students"'}),e.jsx("text",{x:"295",y:"200",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Numerical Proof of Value ✅"}),e.jsx("rect",{x:"555",y:"80",width:"245",height:"140",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"565",y:"105",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"3. By Doing [Z]"}),e.jsx("text",{x:"565",y:"130",fill:"#d8b4fe",fontSize:"9",children:"Specific engineering methodology:"}),e.jsx("text",{x:"565",y:"150",fill:"#f3e8ff",fontSize:"8",fontFamily:"monospace",children:'• "Redis Cache-Aside with Mutex"'}),e.jsx("text",{x:"565",y:"168",fill:"#f3e8ff",fontSize:"8",fontFamily:"monospace",children:'• "96% branch coverage with pytest"'}),e.jsx("text",{x:"565",y:"200",fill:"#c084fc",fontSize:"8",fontWeight:"bold",children:"Technical Depth & Tooling"})]})]}):a==="portfolioCuration"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"HIGH-SIGNAL GITHUB PROFILE TOPOLOGY: PINNED CAPSTONE SHOWCASES"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"35",width:"240",height:"180",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"60",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"📌 Pinned Repo 1 (Flagship)"}),e.jsx("text",{x:"35",y:"85",fill:"#e0f2fe",fontSize:"9",fontFamily:"monospace",children:"institutional-student-manager"}),e.jsx("text",{x:"35",y:"108",fill:"#a7f3d0",fontSize:"8",children:"✓ 96% Coverage Badge"}),e.jsx("text",{x:"35",y:"125",fill:"#a7f3d0",fontSize:"8",children:"✓ Mermaid Architecture Diagram"}),e.jsx("text",{x:"35",y:"142",fill:"#a7f3d0",fontSize:"8",children:"✓ Google Docstrings + Mypy Strict"}),e.jsx("text",{x:"35",y:"159",fill:"#a7f3d0",fontSize:"8",children:"✓ 1-line pip install Quickstart"}),e.jsx("text",{x:"35",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Flagship Capstone Project"}),e.jsx("rect",{x:"290",y:"35",width:"240",height:"180",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"300",y:"60",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"📌 Pinned Repo 2"}),e.jsx("text",{x:"300",y:"85",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"distributed-task-worker"}),e.jsx("text",{x:"300",y:"108",fill:"#a7f3d0",fontSize:"8",children:"✓ Asyncio + Redis Queue"}),e.jsx("text",{x:"300",y:"125",fill:"#a7f3d0",fontSize:"8",children:"✓ Multi-OS CI/CD Workflow"}),e.jsx("text",{x:"300",y:"142",fill:"#a7f3d0",fontSize:"8",children:"✓ Token Bucket Rate Limiter"}),e.jsx("text",{x:"300",y:"159",fill:"#a7f3d0",fontSize:"8",children:"✓ Benchmark Graph in README"}),e.jsx("text",{x:"300",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Distributed Systems Depth"}),e.jsx("rect",{x:"555",y:"35",width:"240",height:"180",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"565",y:"60",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"👤 GitHub Profile README"}),e.jsx("text",{x:"565",y:"85",fill:"#d8b4fe",fontSize:"8",children:"• Categorized Tech Stack Badges"}),e.jsx("text",{x:"565",y:"105",fill:"#d8b4fe",fontSize:"8",children:"• Links to Live Demos & Docs"}),e.jsx("text",{x:"565",y:"125",fill:"#d8b4fe",fontSize:"8",children:"• Conventional Commit Activity"}),e.jsx("text",{x:"565",y:"145",fill:"#d8b4fe",fontSize:"8",children:"• Professional Contact Links"}),e.jsx("text",{x:"565",y:"195",fill:"#c084fc",fontSize:"8",fontWeight:"bold",children:"Executive First Impression ✅"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"THE STAR BEHAVIORAL INTERVIEW STORYTELLING CYCLE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"35",width:"180",height:"180",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"60",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1. SITUATION (20%)"}),e.jsx("text",{x:"35",y:"85",fill:"#bae6fd",fontSize:"8",children:"Set the context & business stakes:"}),e.jsx("text",{x:"35",y:"115",fill:"#e0f2fe",fontSize:"8",children:'"During peak admission week across Barrackpore and Kolkata campuses..."'}),e.jsx("text",{x:"35",y:"195",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Context & Constraints"}),e.jsx("rect",{x:"220",y:"35",width:"180",height:"180",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"230",y:"60",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"2. TASK (15%)"}),e.jsx("text",{x:"230",y:"85",fill:"#bae6fd",fontSize:"8",children:"Your specific ownership:"}),e.jsx("text",{x:"230",y:"115",fill:"#e0f2fe",fontSize:"8",children:'"I needed to eliminate SQLite database lock timeouts under 50 concurrent transactions."'}),e.jsx("text",{x:"230",y:"195",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Goal Definition"}),e.jsx("rect",{x:"415",y:"35",width:"190",height:"180",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"425",y:"60",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"3. ACTION (50%)"}),e.jsx("text",{x:"425",y:"85",fill:"#ccfbf1",fontSize:"8",children:"The core engineering solution:"}),e.jsx("text",{x:"425",y:"110",fill:"#a7f3d0",fontSize:"8",children:"• Enabled SQLite WAL Mode"}),e.jsx("text",{x:"425",y:"125",fill:"#a7f3d0",fontSize:"8",children:"• Added Transaction Contexts"}),e.jsx("text",{x:"425",y:"140",fill:"#a7f3d0",fontSize:"8",children:"• Implemented Redis Caching"}),e.jsx("text",{x:"425",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Technical Execution"}),e.jsx("rect",{x:"620",y:"35",width:"175",height:"180",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"630",y:"60",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"4. RESULT (15%)"}),e.jsx("text",{x:"630",y:"85",fill:"#d8b4fe",fontSize:"8",children:"Quantified business outcome:"}),e.jsx("text",{x:"630",y:"110",fill:"#86efac",fontSize:"8",children:"• 0% lock errors"}),e.jsx("text",{x:"630",y:"125",fill:"#86efac",fontSize:"8",children:"• 4x throughput"}),e.jsx("text",{x:"630",y:"140",fill:"#86efac",fontSize:"8",children:"• 3,500 admissions ✅"}),e.jsx("text",{x:"630",y:"195",fill:"#c084fc",fontSize:"8",fontWeight:"bold",children:"Measurable Impact"})]})]})})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Resume Bullet & STAR Story Evaluator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Toggle between an amateur resume draft and a senior quantified Google X-Y-Z bullet point to see real-time ATS match scoring and recruiter impression analysis:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Select Resume Bullet Point Version:"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[e.jsxs("button",{onClick:()=>p("AMATEUR"),className:d("p-3 rounded-xl border text-left transition-all",i==="AMATEUR"?"bg-rose-950/60 border-rose-500 shadow-md shadow-rose-950/50":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-slate-200",children:"❌ Amateur / Junior Draft"}),e.jsx("div",{className:"text-[10px] text-rose-400 font-mono mt-0.5",children:"Vague, unquantified, passive wording"})]}),e.jsxs("button",{onClick:()=>p("PRO"),className:d("p-3 rounded-xl border text-left transition-all",i==="PRO"?"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-slate-200",children:"✅ Senior Google X-Y-Z Bullet"}),e.jsx("div",{className:"text-[10px] text-teal-400 font-mono mt-0.5",children:"Quantified metrics, action verbs, testing rigor"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"ATS Parser Keyword Match"}),e.jsx("div",{className:"text-xl font-bold font-mono text-teal-300",children:l})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"Hiring Manager Perception"}),e.jsx("div",{className:"text-xs text-slate-300 leading-snug",children:c})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Resume Bullet Point Preview:"}),e.jsxs("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:["• ",o]})]})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Career Audit Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade career optimization labs covering ATS keyword matching, automated GitHub README grading, STAR interview script generation, and institutional candidate evaluations:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: ATS Resume Parser & Google X-Y-Z Formula Optimizer"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Extracting keywords, identifying power action verbs, and scoring quantified metric density in resume bullet points."})]}),e.jsx(m,{fileModule:L,title:"resume_ats_parser_and_keyword_optimizer.py",highlightLines:[18,30,44,58]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: GitHub Portfolio Curation & README Quality Evaluator"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Grading open-source repository manifests on CI status badges, test coverage %, quickstart guides, and architecture diagrams."})]}),e.jsx(m,{fileModule:O,title:"portfolio_project_curation_and_readme_evaluator.py",highlightLines:[16,28,44,58]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Behavioral STAR Interview Script Generator"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Generating structured behavioral interview scripts covering difficult production bugs, concurrency bottlenecks, and quantified outcomes."})]}),e.jsx(m,{fileModule:z,title:"behavioral_star_interview_response_generator.py",highlightLines:[16,28,40]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Complete Institutional Career & Portfolio Audit Suite"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Full hiring readiness engine evaluating portfolio projects, test coverage, and mock interview scores for Mamata, Mahima, and Susmita across Barrackpore and Kolkata."})]}),e.jsx(m,{fileModule:D,title:"institutional_career_portfolio_audit_suite.py",highlightLines:[18,32,48,62]})]})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Resume & Portfolio Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Subjective Skill Percentage Bars"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:'Adding "Python 90%" or "SQL 80%" meters conveys zero technical information and confuses ATS parsers.'}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# ANTI-PATTERN: "Python: 85%" (Meaningless!)',`
`,'# BEST PRACTICE: "Engineered Python API with 96% coverage"']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Dozens of Unfinished Toy Repositories"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Flooding your public GitHub with 50 abandoned, undocumented tutorial clones creates a chaotic, junior impression."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Pin top 2-3 deep, tested capstone projects"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Vague Unquantified Resume Bullets"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:'Writing "Worked on database" fails to communicate the technical complexity, scale, or business value you delivered.'}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:'# FIX: Apply Google X-Y-Z: "Cut latency by 85% for 5k records"'})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Omitting Test Coverage & Badges"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Publishing repositories without automated test suites or coverage badges signals that you only write untested prototype scripts."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Include pytest-cov badge (--cov-fail-under=85)"})]})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Career & Portfolio Presentation Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use Google X-Y-Z Formula:"})," Quantify every resume bullet with metrics, percentages, and concrete technical actions."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Pin Top 2-3 Flagship Repositories:"})," Ensure each pinned repository has 85%+ coverage badges, quickstarts, and diagrams."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Structure Stories with STAR:"})," Answer behavioral questions with Situation, Task, Action, and Quantified Result."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Maintain Clean Single-Column Resumes:"})," Format for seamless ATS parsing with categorized technical skills."]})]})]})]}),e.jsx("section",{ref:r,className:"section-hidden",children:e.jsx(g,{title:"Resume, Portfolio & Career Presentation FAQs",questions:W})}),e.jsx("section",{ref:r,className:"section-hidden",children:e.jsx(b,{content:B,title:"Topic 7: Resume and Portfolio Presentation Strategies Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic7_note.txt"})}),e.jsx("section",{ref:r,className:"section-hidden",children:e.jsx(y,{note:"Technical mastery is only half the battle; the other half is communicating your engineering impact with clarity, precision, and humility. By mastering clean directory architecture, persistence, logging, documentation, CI/CD, algorithms, and system design across our capstone modules for Mamata, Mahima, and Susmita in Barrackpore, Kolkata, Ichapur, and Jadavpur, you now possess the complete toolkit to build world-class Python software and ace any technical interview in the industry."})})]})]})}const Q=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"}));export{F as T,Y as a,Q as b};
