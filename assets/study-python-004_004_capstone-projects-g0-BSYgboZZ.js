import{b as c,j as e,a9 as d}from"./vendor-react-core-ChRuzK86.js";import{a as p}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{F as y,P as _,T as S}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const j=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 0: End-to-End project architecture & clean directory layout\r
# File: src_layout_vs_flat_layout.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating the architectural advantages of the src/ layout vs flat layout.\r
"""\r
\r
def get_recommended_project_tree() -> str:\r
    """Returns the gold-standard enterprise Python project directory tree in clean ASCII."""\r
    tree = """\r
institutional_capstone/\r
|-- .env.example                  <- Template for environment secrets\r
|-- .gitignore                    <- Git exclusion list (.venv, __pycache__, .coverage)\r
|-- pyproject.toml                <- Modern build & tool manifest (PEP 621)\r
|-- README.md                     <- Comprehensive project documentation\r
|-- LICENSE                       <- MIT / Apache 2.0 open-source license\r
|-- src/                          <- SOURCE ROOT (Prevents import parity bugs!)\r
|   +-- institutional_manager/    <- Core Python Package\r
|       |-- __init__.py           <- Package version & public API (__all__)\r
|       |-- __main__.py           <- Enables: python -m institutional_manager\r
|       |-- config.py             <- Strongly-typed AppConfig dataclass\r
|       |-- models/               <- Domain Entities & Enums\r
|       |   |-- __init__.py\r
|       |   |-- student.py        <- StudentProfile domain class\r
|       |   +-- campus.py         <- CampusLocation enum\r
|       |-- repositories/         <- Database persistence & I/O\r
|       |   |-- __init__.py\r
|       |   +-- student_repo.py   <- SQLite / JSON student persistence\r
|       |-- services/             <- Pure business logic & calculation\r
|       |   |-- __init__.py\r
|       |   +-- admission_svc.py  <- Fee waiver & enrollment calculations\r
|       +-- cli/                  <- Terminal user interface\r
|           |-- __init__.py\r
|           +-- main.py           <- Click / Argparse CLI commands\r
+-- tests/                        <- TEST ROOT\r
    |-- conftest.py               <- Shared PyTest fixtures & mocks\r
    |-- unit/                     <- Fast, isolated unit tests\r
    |   |-- test_models.py\r
    |   +-- test_services.py\r
    +-- integration/              <- End-to-end database & CLI tests\r
        +-- test_sqlite_persistence.py\r
"""\r
    return tree\r
\r
def explain_src_layout_benefits():\r
    print("=" * 75)\r
    print("[ARCHITECTURAL PATTERN] Why the 'src/' Layout Dominates Flat Layouts")\r
    print("=" * 75)\r
    print(get_recommended_project_tree())\r
    print("-" * 75)\r
    print("KEY BENEFITS OF THE 'src/' LAYOUT:")\r
    print("  1. Import Parity: Prevents pytest from testing uninstalled local code.")\r
    print("  2. Packaging Cleanliness: Guarantees only files inside src/ are packaged in wheels.")\r
    print("  3. Forced Editable Mode: Enforces clean 'pip install -e .' workflow.")\r
    print("  4. Eliminates Root Clutter: Keeps test runners and linters isolated from source code.")\r
    print("=" * 75)\r
\r
def main():\r
    explain_src_layout_benefits()\r
\r
if __name__ == "__main__":\r
    main()\r
`,v=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 0: End-to-End project architecture & clean directory layout\r
# File: package_modularity_and_init.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating package modularity, __init__.py, __all__ exports,\r
#              and one-directional dependency flows.\r
"""\r
\r
from enum import Enum\r
from dataclasses import dataclass\r
\r
# 1. MODELS LAYER (No dependencies on other application layers)\r
class CampusBranch(Enum):\r
    BARRACKPORE = "Barrackpore"\r
    KOLKATA = "Kolkata"\r
    ICHAPUR = "Ichapur"\r
    JADAVPUR = "Jadavpur"\r
\r
@dataclass\r
class StudentDossier:\r
    sid: str\r
    name: str\r
    campus: CampusBranch\r
    base_tuition: float\r
    is_active: bool = True\r
\r
# 2. SERVICES LAYER (Depends only on Models)\r
class AdmissionFeeService:\r
    DISCOUNT_RATES = {\r
        CampusBranch.BARRACKPORE: 0.15,\r
        CampusBranch.ICHAPUR: 0.10,\r
        CampusBranch.KOLKATA: 0.05,\r
        CampusBranch.JADAVPUR: 0.00\r
    }\r
\r
    @classmethod\r
    def calculate_net_fee(cls, student: StudentDossier, merit_score: float) -> float:\r
        merit_pct = 0.20 if merit_score >= 90.0 else 0.0\r
        regional_pct = cls.DISCOUNT_RATES.get(student.campus, 0.0)\r
        total_discount = min(0.35, merit_pct + regional_pct)\r
        return round(student.base_tuition * (1.0 - total_discount), 2)\r
\r
# 3. PUBLIC API EXPORTS (__init__.py simulation)\r
__all__ = [\r
    "CampusBranch",\r
    "StudentDossier",\r
    "AdmissionFeeService"\r
]\r
\r
def test_package_layering():\r
    print("   [...] Testing Clean Layered Architecture & Exports...")\r
    \r
    # Instantiate domain entity\r
    student = StudentDossier("STU_BP_01", "Mamata", CampusBranch.BARRACKPORE, 20000.0)\r
    \r
    # Execute service computation\r
    net = AdmissionFeeService.calculate_net_fee(student, merit_score=95.0)\r
    \r
    # 20% merit + 15% Barrackpore = 35% discount -> 13,000.0\r
    assert net == 13000.0\r
    print(f"   [PASS] Student: {student.name} ({student.campus.value}) -> Net Fee: Rs. {net:,.2f}")\r
    print(f"   [PASS] Package public __all__ exports: {__all__}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PACKAGE MODULARITY] Clean Tiered Architecture & __all__ Exports")\r
    print("=" * 75)\r
\r
    test_package_layering()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Strict one-directional dependency flows (Models -> Repositories ->")\r
    print("           Services -> CLI) eliminate circular imports and keep packages clean.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,N=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 0: End-to-End project architecture & clean directory layout\r
# File: environment_and_config_loader.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating 12-factor configuration loading via environment variables and dataclasses.\r
"""\r
\r
import os\r
from dataclasses import dataclass\r
from pathlib import Path\r
\r
@dataclass(frozen=True)\r
class AppConfig:\r
    """Type-safe, immutable application configuration container."""\r
    app_env: str\r
    database_url: str\r
    log_level: str\r
    default_campus: str\r
    max_batch_size: int\r
    enable_sms_alerts: bool\r
\r
    @classmethod\r
    def from_env(cls) -> "AppConfig":\r
        """Loads and parses environment configuration with sensible defaults."""\r
        return cls(\r
            app_env=os.environ.get("APP_ENV", "development"),\r
            database_url=os.environ.get("DATABASE_URL", "sqlite:///institutional_data.db"),\r
            log_level=os.environ.get("LOG_LEVEL", "INFO").upper(),\r
            default_campus=os.environ.get("DEFAULT_CAMPUS", "Barrackpore"),\r
            max_batch_size=int(os.environ.get("MAX_BATCH_SIZE", "30")),\r
            enable_sms_alerts=os.environ.get("ENABLE_SMS_ALERTS", "false").lower() in ("true", "1", "yes")\r
        )\r
\r
def test_config_loader():\r
    print("   [...] Testing AppConfig Environment Loader...")\r
\r
    # 1. Test default configuration loading\r
    cfg = AppConfig.from_env()\r
    assert cfg.default_campus == "Barrackpore"\r
    assert cfg.max_batch_size == 30\r
    assert cfg.enable_sms_alerts is False\r
    print("   [PASS] 1. Default configuration loaded cleanly:")\r
    print(f"          - Environment: {cfg.app_env}")\r
    print(f"          - DB URL:      {cfg.database_url}")\r
    print(f"          - Campus:      {cfg.default_campus} (Batch Max: {cfg.max_batch_size})")\r
\r
    # 2. Test environment variable overrides\r
    os.environ["DEFAULT_CAMPUS"] = "Kolkata"\r
    os.environ["MAX_BATCH_SIZE"] = "50"\r
    os.environ["ENABLE_SMS_ALERTS"] = "true"\r
\r
    custom_cfg = AppConfig.from_env()\r
    assert custom_cfg.default_campus == "Kolkata"\r
    assert custom_cfg.max_batch_size == 50\r
    assert custom_cfg.enable_sms_alerts is True\r
    print("   [PASS] 2. Environment overrides parsed successfully:")\r
    print(f"          - Campus:      {custom_cfg.default_campus} (Batch Max: {custom_cfg.max_batch_size})")\r
    print(f"          - SMS Alerts:  {custom_cfg.enable_sms_alerts}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[12-FACTOR CONFIG] Strongly-Typed Immutable Configuration Loader")\r
    print("=" * 75)\r
\r
    test_config_loader()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Using frozen dataclasses for configuration ensures all environment")\r
    print("           secrets and flags are validated and typed before application startup.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,E=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 0: End-to-End project architecture & clean directory layout\r
# File: institutional_capstone_scaffold.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Production scaffolding and structure generator for the Multi-Campus\r
#              Student Management System across Barrackpore, Kolkata, Ichapur, and Jadavpur.\r
"""\r
\r
from dataclasses import dataclass\r
from typing import Optional\r
import sqlite3\r
\r
# ------------------------------------------------------------------------------\r
# 1. DOMAIN MODELS (models/student.py)\r
# ------------------------------------------------------------------------------\r
@dataclass\r
class Student:\r
    sid: str\r
    name: str\r
    campus: str\r
    course: str\r
    base_fee: float\r
    paid_fee: float = 0.0\r
\r
    @property\r
    def balance(self) -> float:\r
        return self.base_fee - self.paid_fee\r
\r
# ------------------------------------------------------------------------------\r
# 2. REPOSITORY LAYER (repositories/student_repo.py)\r
# ------------------------------------------------------------------------------\r
class SQLiteStudentRepository:\r
    def __init__(self, conn: sqlite3.Connection):\r
        self.conn = conn\r
        self._init_db()\r
\r
    def _init_db(self):\r
        with self.conn:\r
            self.conn.execute("""\r
                CREATE TABLE IF NOT EXISTS students (\r
                    sid TEXT PRIMARY KEY,\r
                    name TEXT NOT NULL,\r
                    campus TEXT NOT NULL,\r
                    course TEXT NOT NULL,\r
                    base_fee REAL NOT NULL,\r
                    paid_fee REAL NOT NULL\r
                )\r
            """)\r
\r
    def save(self, student: Student):\r
        with self.conn:\r
            self.conn.execute("""\r
                INSERT OR REPLACE INTO students VALUES (?, ?, ?, ?, ?, ?)\r
            """, (student.sid, student.name, student.campus, student.course, student.base_fee, student.paid_fee))\r
\r
    def get_by_id(self, sid: str) -> Optional[Student]:\r
        cursor = self.conn.cursor()\r
        cursor.execute("SELECT sid, name, campus, course, base_fee, paid_fee FROM students WHERE sid = ?", (sid,))\r
        row = cursor.fetchone()\r
        if not row:\r
            return None\r
        return Student(*row)\r
\r
# ------------------------------------------------------------------------------\r
# 3. SERVICE LAYER (services/admission_service.py)\r
# ------------------------------------------------------------------------------\r
class InstitutionalAdmissionService:\r
    def __init__(self, repo: SQLiteStudentRepository):\r
        self.repo = repo\r
\r
    def enroll_new_student(self, sid: str, name: str, campus: str, course: str, fee: float) -> Student:\r
        existing = self.repo.get_by_id(sid)\r
        if existing:\r
            raise KeyError(f"Student ID '{sid}' already registered.")\r
        \r
        student = Student(sid, name, campus, course, fee, paid_fee=0.0)\r
        self.repo.save(student)\r
        return student\r
\r
    def record_payment(self, sid: str, amount: float) -> float:\r
        student = self.repo.get_by_id(sid)\r
        if not student:\r
            raise KeyError(f"Student '{sid}' not found.")\r
        if amount <= 0:\r
            raise ValueError("Payment amount must be positive.")\r
        if amount > student.balance:\r
            raise ValueError("Payment exceeds remaining balance.")\r
            \r
        student.paid_fee += amount\r
        self.repo.save(student)\r
        return student.balance\r
\r
# ------------------------------------------------------------------------------\r
# VERIFICATION SUITE\r
# ------------------------------------------------------------------------------\r
def test_institutional_scaffold():\r
    print("   [...] Testing Scaffolding Workflow: Models -> Repository -> Service...")\r
    \r
    # In-memory DB connection\r
    conn = sqlite3.connect(":memory:")\r
    repo = SQLiteStudentRepository(conn)\r
    service = InstitutionalAdmissionService(repo)\r
\r
    # 1. Enroll Mamata at Barrackpore\r
    s1 = service.enroll_new_student("STU_BP_01", "Mamata", "Barrackpore", "Python Pro", 20000.0)\r
    assert s1.balance == 20000.0\r
    print("   [PASS] 1. Mamata enrolled via Service Layer (Saved to SQLite Repository)")\r
\r
    # 2. Record Payment of Rs. 12,000\r
    rem = service.record_payment("STU_BP_01", 12000.0)\r
    assert rem == 8000.0\r
    print(f"   [PASS] 2. Payment recorded: New Balance = Rs. {rem:,.2f}")\r
\r
    # 3. Verify persistence reload\r
    reloaded = repo.get_by_id("STU_BP_01")\r
    assert reloaded.paid_fee == 12000.0\r
    assert reloaded.balance == 8000.0\r
    print("   [PASS] 3. Database persistence verified across transactions")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Multi-Campus Scaffolding: Layered Architecture in Action")\r
    print("=" * 80)\r
\r
    test_institutional_scaffold()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Clean tiered architectures allow each layer to be developed,")\r
    print("           tested in isolation, and maintained with effortless scalability.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,w=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_004: CAPSTONE PROJECTS\r
           TOPIC 0: END-TO-END PROJECT ARCHITECTURE & CLEAN DIRECTORY LAYOUT\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. THE PROFESSIONAL SRC/ DIRECTORY LAYOUT\r
--------------------------------------------------------------------------------\r
  my_project/\r
  ├── pyproject.toml              # Modern build & packaging manifest (PEP 621)\r
  ├── README.md                   # Project overview & quickstart instructions\r
  ├── LICENSE                     # MIT / Apache 2.0 open-source license\r
  ├── .gitignore                  # Ignore .venv, __pycache__, .coverage, .env\r
  ├── .env.example                # Sample environment variables template\r
  ├── src/                        # SOURCE DIRECTORY (Prevents accidental imports!)\r
  │   └── my_package/             # Core Python package namespace\r
  │       ├── __init__.py         # Package version & public API exports (__all__)\r
  │       ├── __main__.py         # Allows: python -m my_package\r
  │       ├── config.py           # Dataclass environment configuration\r
  │       ├── models/             # Domain entities (Data classes, Enums)\r
  │       ├── repositories/       # Database queries & storage persistence\r
  │       ├── services/           # Business logic & calculation rules\r
  │       └── cli/                # CLI commands & user interfaces\r
  └── tests/                      # AUTOMATED TEST SUITE\r
      ├── conftest.py             # Shared pytest fixtures\r
      ├── unit/                   # Fast isolated unit tests\r
      └── integration/            # Multi-component & database tests\r
\r
--------------------------------------------------------------------------------\r
2. MODERN PYPROJECT.TOML PACKAGING\r
--------------------------------------------------------------------------------\r
  [build-system]\r
  requires = ["hatchling"]\r
  build-backend = "hatchling.build"\r
\r
  [project]\r
  name = "institutional-manager"\r
  version = "1.0.0"\r
  description = "Multi-campus student admission & ledger system"\r
  readme = "README.md"\r
  requires-python = ">=3.10"\r
  dependencies = ["requests>=2.31.0"]\r
\r
  [project.scripts]\r
  campus-cli = "my_package.cli.main:run_cli"\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 0: PROJECT ARCHITECTURE & LAYOUT\r
================================================================================\r
`,T=[{question:"What is the 'src/ layout' in Python project architecture and why is it superior to a flat layout?",shortAnswer:"The 'src/ layout' places all source packages inside a 'src/' subfolder (e.g. 'src/my_pkg/'), which prevents Python from accidentally importing local uninstalled development files when running test runners or CLI tools from the repository root, guaranteeing import parity with production installations.",explanation:"Import isolation and package testing parity provided by src/ layout.",hint:"Puts code inside src/ to prevent tests from accidentally importing local uninstalled modules.",level:"basic",codeExample:`# Project root:
my_project/src/my_app/__init__.py
my_project/tests/test_app.py`},{question:"What is the purpose of 'pyproject.toml' in modern Python development (PEP 517/518/621)?",shortAnswer:"'pyproject.toml' is the standardized, unified configuration file for Python packaging, specifying build backends (Hatch, Flit, Setuptools), project metadata (name, version, dependencies), entrypoint CLI scripts, and tool configurations (pytest, ruff, black, mypy, coverage).",explanation:"Modern centralized Python packaging and tooling standard.",hint:"Replaces setup.py, setup.cfg, and requirements.txt with a single standardized TOML manifest.",level:"basic",codeExample:`[project]
name = 'campus-manager'
version = '1.0.0'
dependencies = ['pydantic>=2.0']`},{question:"What is the function of '__all__' inside a package's '__init__.py' file?",shortAnswer:"'__all__' is a list of strings that explicitly defines the public API of the package, controlling exactly which symbols and classes are exported when a user writes 'from my_package import *'.",explanation:"Explicit public namespace export control via __all__.",hint:"__all__ = ['Student', 'AdmissionEngine'] defines the public exports for wildcard imports.",level:"basic",codeExample:`# src/my_package/__init__.py
__all__ = ['StudentProfile', 'calculate_fee']`},{question:"What does '__main__.py' do inside a Python package directory?",shortAnswer:"'__main__.py' serves as the default entry point when a package is executed directly via Python's module flag: 'python -m <package_name>'.",explanation:"Executable package entry point convention.",hint:"Allows executing the package directly from terminal using python -m my_package.",level:"basic",codeExample:"# Allows: python -m my_app"},{question:"Why should you separate 'repositories/' (data persistence) from 'services/' (business logic) in layered architecture?",shortAnswer:"Separation of concerns allows business calculation rules (services) to remain pure and independent of database choices (repositories), enabling easy unit testing without database dependencies and effortless swapping of storage engines (e.g. SQLite to PostgreSQL).",explanation:"Architectural decoupling and repository pattern benefits.",hint:"Services handle business calculations; repositories handle database reading/writing.",level:"moderate",codeExample:"# Service: calculates discount | Repository: saves student to SQLite table"},{question:"What essential files must be present at the root of every professional Python repository?",shortAnswer:"1. 'pyproject.toml' (build/metadata), 2. 'README.md' (documentation/quickstart), 3. 'LICENSE' (open source legal license), 4. '.gitignore' (ignoring virtual environments, pycache, .env), and 5. '.env.example' (template for environment variables).",explanation:"Standard root repository manifest artifacts.",hint:"pyproject.toml, README.md, LICENSE, .gitignore, and .env.example.",level:"basic",codeExample:"# Root manifest files for open-source and enterprise repositories"},{question:"How does the 12-Factor App methodology recommend handling environment configuration in Python?",shortAnswer:"Store configuration that varies across deployment environments (database URLs, API keys, secret tokens, debug flags) in Environment Variables rather than hardcoding them in Python source code.",explanation:"Decoupling configuration from code according to 12-Factor principles.",hint:"Use environment variables (loaded via .env or os.environ) instead of hardcoding secrets.",level:"moderate",codeExample:"DATABASE_URL = os.environ.get('DATABASE_URL', 'sqlite:///dev.db')"},{question:"What is the difference between relative imports ('from .models import Student') and absolute imports ('from my_pkg.models import Student')?",shortAnswer:"Relative imports navigate based on current module location in the package hierarchy (using dots '.'); absolute imports specify the full path starting from the package root, which is generally preferred for clarity and refactoring stability.",explanation:"Relative vs absolute import semantics in Python packages.",hint:"Absolute imports specify the full package path; relative imports use dot notation.",level:"moderate",codeExample:"from my_package.models.student import Student # Absolute (Preferred)"},{question:"What entries should always be included in a Python '.gitignore' file?",shortAnswer:"'.venv/', 'venv/', '__pycache__/', '*.pyc', '.pytest_cache/', '.coverage', 'htmlcov/', '.mypy_cache/', '.ruff_cache/', 'dist/', 'build/', and '.env' (to prevent secret leaks).",explanation:"Standard gitignore entries for Python repositories.",hint:"Virtual environments, bytecode pycache, test coverage caches, and sensitive .env files.",level:"basic",codeExample:`# .gitignore
__pycache__/
.venv/
.env
.coverage`},{question:"How do you create an editable install of your local package for development?",shortAnswer:"Run 'pip install -e .' (or 'pip install --editable .') from the project root containing 'pyproject.toml', which links the package to your virtual environment so code edits take effect immediately without reinstalling.",explanation:"Editable development mode installation.",hint:"pip install -e . installs the current project in editable mode.",level:"basic",codeExample:"pip install -e ."},{question:"What is the purpose of configuring '[project.scripts]' in 'pyproject.toml'?",shortAnswer:`It defines command-line console scripts (CLI commands) that pip automatically installs into the environment's bin/Scripts path (e.g. 'campus-cli = "my_pkg.cli:main"').`,explanation:"Automated CLI executable entrypoint generation.",hint:"Creates terminal commands that run Python functions directly (e.g. campus-cli).",level:"moderate",codeExample:`[project.scripts]
campus-cli = 'my_package.cli.main:run_cli'`},{question:"Why should you never commit your '.env' file containing real API keys or passwords to Git?",shortAnswer:"Committing '.env' leaks sensitive credentials (database passwords, payment API tokens) into Git history, creating severe security vulnerabilities and credential compromise.",explanation:"Secret protection and git security hygiene.",hint:"Committing .env leaks passwords to Git history; always add .env to .gitignore.",level:"basic",codeExample:"# Add .env to .gitignore and commit .env.example with dummy placeholders"},{question:"What is the role of a 'dataclass' in structuring application configuration?",shortAnswer:"A frozen dataclass (e.g. '@dataclass(frozen=True)') provides a strongly-typed, immutable, self-documenting configuration container that validates and holds parsed environment variables.",explanation:"Type-safe immutable configuration container pattern.",hint:"Provides a strongly typed, immutable container for environment variables.",level:"moderate",codeExample:`@dataclass(frozen=True)
class AppConfig:
    db_path: str
    debug_mode: bool = False`},{question:"How should the 'tests/' directory be structured in relation to the 'src/' directory?",shortAnswer:"'tests/' should sit alongside 'src/' at the project root, mirroring the sub-package structure of 'src/' and separated into 'unit/' (fast, isolated tests) and 'integration/' (database/API tests).",explanation:"Test directory organization mirroring source code packages.",hint:"tests/ sits at the root next to src/ with conftest.py and unit/integration folders.",level:"basic",codeExample:`tests/unit/test_models.py
tests/integration/test_db.py`},{question:"What is the difference between 'requirements.txt' and dependencies in 'pyproject.toml'?",shortAnswer:"'pyproject.toml' declares abstract library dependencies (e.g. 'requests>=2.31.0') required for the package to function; 'requirements.txt' (or lockfiles like poetry.lock/Pipfile.lock) pins exact concrete versions for reproducible deployment environments.",explanation:"Abstract library dependencies vs concrete deployment pins.",hint:"pyproject.toml defines minimum package requirements; requirements.txt pins exact build versions.",level:"moderate",codeExample:"# pyproject.toml: requests>=2.30 | requirements.txt: requests==2.31.0"},{question:"What is a 'Virtual Environment' (.venv) and why must every project have its own isolated environment?",shortAnswer:"A virtual environment isolates project dependencies, preventing version conflicts between different Python projects and avoiding polluting the global system Python installation.",explanation:"Dependency isolation via virtual environments.",hint:"Prevents dependency version conflicts between different projects.",level:"basic",codeExample:"python -m venv .venv && source .venv/bin/activate"},{question:"What is the purpose of 'conftest.py' in the root of the 'tests/' directory?",shortAnswer:"It acts as the central fixture configuration root for PyTest, automatically sharing global test fixtures (e.g. mock databases, test clients) across all test subdirectories without requiring explicit imports.",explanation:"Central fixture sharing root in tests.",hint:"Provides shared fixtures to all test files across the tests/ directory.",level:"basic",codeExample:`# tests/conftest.py
@pytest.fixture
def mock_db(): return MemoryDB()`},{question:"How do you define optional dependency groups (extras) in 'pyproject.toml' (e.g. dev, test, docs)?",shortAnswer:`Under the '[project.optional-dependencies]' table, defining groups like 'dev = ["pytest", "ruff", "mypy", "pytest-cov"]', which users can install via 'pip install -e .[dev]'.`,explanation:"Optional extras and development dependency grouping in pyproject.toml.",hint:"Use [project.optional-dependencies] with groups like dev = ['pytest', 'ruff'].",level:"moderate",codeExample:`[project.optional-dependencies]
dev = ['pytest>=8.0', 'pytest-cov>=5.0']`},{question:"What is 'Circular Import' in Python and how does clean architecture prevent it?",shortAnswer:"A circular import occurs when Module A imports Module B while Module B imports Module A during module initialization; clean layered architecture prevents this by enforcing strict one-directional dependency flows (e.g. Services → Repositories → Models).",explanation:"Circular dependency hazards and strict one-directional layering.",hint:"When module A imports B and B imports A; prevented by strict one-way layer dependencies.",level:"complex",codeExample:"# Enforce: controllers → services → repositories → models (Never backwards!)"},{question:"What is the ultimate golden rule of professional Python project architecture?",shortAnswer:"Use the 'src/' layout, centralize configuration in 'pyproject.toml', enforce strict one-directional tiered layering (models → repositories → services → interfaces), isolate secrets in '.env', and test continuously in editable mode.",explanation:"The complete enterprise Python project architecture standard.",hint:"src/ layout + pyproject.toml + layered architecture + .env secret isolation.",level:"basic",codeExample:"# Enterprise Python Architecture Standard"}];function A(){const x=c.useRef([]),[i,u]=c.useState("srcBlueprint"),[a,g]=c.useState("CLI_APP"),[m,f]=c.useState("hatchling");let l="models/, repositories/, services/, cli/",o="python -m institutional_manager or campus-cli",n="Multi-campus student ledger & terminal management";a==="CLI_APP"?(l="models/, repositories/, services/, cli/",o="campus-cli (via [project.scripts])",n="Interactive administrative command-line toolkit"):a==="REST_API"?(l="models/, repositories/, services/, api/routes/",o="uvicorn institutional_manager.api:app --reload",n="High-concurrency microservice backend with SQLite/Postgres"):a==="DATA_ENGINE"&&(l="models/, pipelines/, analytics/, exporters/",o="python -m institutional_manager.analytics",n="Automated student performance & financial reporting engine");const r=`# pyproject.toml - Modern Enterprise Packaging (PEP 621)
# Project: institutional-manager | Build Backend: ${m}

[build-system]
requires = ["${m}"]
build-backend = "${m}.build"

[project]
name = "institutional-manager"
version = "1.0.0"
description = "Enterprise multi-campus student admission & ledger system"
readme = "README.md"
requires-python = ">=3.10"
license = { text = "MIT" }
authors = [
    { name = "Sukanta Hui", email = "contact@codernaccotax.co.in" }
]
dependencies = [
    "pydantic>=2.6.0",
    "rich>=13.7.0"
]

[project.optional-dependencies]
dev = [
    "pytest>=8.0.0",
    "pytest-cov>=5.0.0",
    "ruff>=0.3.0",
    "mypy>=1.9.0"
]

[project.scripts]
campus-cli = "institutional_manager.cli.main:run_cli"

[tool.pytest.ini_options]
testpaths = ["tests"]
addopts = "-v --cov=src --cov-report=term-missing"`;c.useEffect(()=>{const s=new IntersectionObserver(h=>{h.forEach(b=>{b.isIntersecting&&b.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return x.current.forEach(h=>{h&&s.observe(h)}),()=>s.disconnect()},[]);const t=s=>{s&&!x.current.includes(s)&&x.current.push(s)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:t,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_004"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 0"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Capstone Projects, Portfolio & Interview Mastery"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Project Architecture & ",e.jsx("span",{className:"text-teal-400",children:"Clean Directory Layout"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master the architectural foundations of production Python software: structuring modular codebases with the industry-standard ",e.jsx("code",{className:"text-teal-300 font-mono",children:"src/"})," layout, unifying builds with modern ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"pyproject.toml"})," (PEP 621), enforcing layered separation of concerns (Models, Repositories, Services, CLI), managing 12-factor configuration with immutable dataclasses, and controlling public APIs with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"__all__"}),"."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📁 src/ Layout Standard"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⚙️ pyproject.toml (PEP 621)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🏛️ Layered Separation of Concerns"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🔐 12-Factor App Configuration"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Professional Python Project Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsxs("p",{children:["Professional software is distinguished from amateur scripts by its architectural clarity, package isolation, and modular organization. The modern Python ecosystem has converged on the ",e.jsx("code",{className:"text-teal-300 font-mono",children:"src/"})," layout and unified ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"pyproject.toml"})," manifest:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ src/ Layout"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"src/package_name/"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Isolates source code from the current working directory, guaranteeing test runners execute against installed package binaries."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ pyproject.toml"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"PEP 517 / 621"}),e.jsxs("p",{className:"text-[11px] text-slate-300",children:["Standardized declarative manifest replacing legacy ",e.jsx("code",{className:"text-cyan-300",children:"setup.py"}),", centralizing build, dependencies, and tool settings."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Layered Architecture"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"Models ➔ Repos ➔ Services"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Strict one-directional dependencies preventing circular imports and isolating database SQL from business rules."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ 12-Factor Config"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:".env + AppConfig"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Decouples environment secrets from source code, validating configuration into typed immutable dataclasses."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"Why Flat Layouts Cause Subtle Production Outages"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["In a flat layout (where package folders sit directly at root), running ",e.jsx("code",{className:"text-teal-300 font-mono",children:"pytest"})," imports local uninstalled files because ",e.jsx("code",{className:"text-teal-300 font-mono",children:'""'})," (current directory) is prepended to ",e.jsx("code",{className:"text-teal-300 font-mono",children:"sys.path"}),". Tests pass locally even if package packaging manifests omit critical files, only to crash when deployed to production servers! The ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"src/ layout permanently solves this bug"}),"."]})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Directory Layouts, Layered Tiers & Config Flows"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("srcBlueprint"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="srcBlueprint"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"src/ Layout Blueprint"}),e.jsx("button",{onClick:()=>u("layerTiers"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="layerTiers"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Layered Dependency Tiers"}),e.jsx("button",{onClick:()=>u("configHierarchy"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="configHierarchy"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"12-Factor Config Flow"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining standard project directory trees, strict one-way architectural layer boundaries, and environment parsing:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:i==="srcBlueprint"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"ENTERPRISE PYTHON SRC/ DIRECTORY LAYOUT BLUEPRINT"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("rect",{x:"25",y:"35",width:"230",height:"185",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"35",y:"60",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"📁 Root Manifests"}),e.jsx("text",{x:"35",y:"85",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"📄 pyproject.toml"}),e.jsx("text",{x:"35",y:"105",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"📄 README.md"}),e.jsx("text",{x:"35",y:"125",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"📄 LICENSE (MIT)"}),e.jsx("text",{x:"35",y:"145",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"📄 .gitignore"}),e.jsx("text",{x:"35",y:"165",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"📄 .env.example"}),e.jsx("text",{x:"35",y:"195",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"PEP 621 Standard Root"}),e.jsx("rect",{x:"280",y:"35",width:"280",height:"185",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"290",y:"60",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"📁 src/institutional_manager/"}),e.jsx("text",{x:"290",y:"85",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"├── __init__.py (__all__)"}),e.jsx("text",{x:"290",y:"105",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"├── __main__.py (Entrypoint)"}),e.jsx("text",{x:"290",y:"125",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"├── config.py (Dataclass)"}),e.jsx("text",{x:"290",y:"145",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"├── models/ (Student, Campus)"}),e.jsx("text",{x:"290",y:"165",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"├── services/ (Admission, Fee)"}),e.jsx("text",{x:"290",y:"185",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"└── repositories/ (SQLite)"}),e.jsx("rect",{x:"585",y:"35",width:"210",height:"185",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"595",y:"60",fill:"#e0e7ff",fontSize:"11",fontWeight:"bold",children:"📁 tests/"}),e.jsx("text",{x:"595",y:"85",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"├── conftest.py"}),e.jsx("text",{x:"595",y:"110",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"├── unit/"}),e.jsx("text",{x:"610",y:"130",fill:"#a5b4fc",fontSize:"8",fontFamily:"monospace",children:"test_models.py"}),e.jsx("text",{x:"610",y:"145",fill:"#a5b4fc",fontSize:"8",fontFamily:"monospace",children:"test_services.py"}),e.jsx("text",{x:"595",y:"170",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"└── integration/"}),e.jsx("text",{x:"610",y:"190",fill:"#a5b4fc",fontSize:"8",fontFamily:"monospace",children:"test_db_repo.py"})]})]}):i==="layerTiers"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"ONE-DIRECTIONAL ARCHITECTURAL TIERS: PREVENTING CIRCULAR IMPORTS"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"40",width:"165",height:"160",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"35",y:"65",fill:"#e0e7ff",fontSize:"11",fontWeight:"bold",children:"1. Entry Tier"}),e.jsx("text",{x:"35",y:"85",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"cli/ & api/"}),e.jsx("text",{x:"35",y:"115",fill:"#e0e7ff",fontSize:"8",children:"CLI commands & REST"}),e.jsx("text",{x:"35",y:"130",fill:"#e0e7ff",fontSize:"8",children:"routes receive user input"}),e.jsx("text",{x:"35",y:"175",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Calls Services"}),e.jsx("path",{d:"M 195 120 L 225 120",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"230",y:"40",width:"170",height:"160",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"240",y:"65",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"2. Service Tier"}),e.jsx("text",{x:"240",y:"85",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"services/"}),e.jsx("text",{x:"240",y:"115",fill:"#e0f2fe",fontSize:"8",children:"Pure business logic,"}),e.jsx("text",{x:"240",y:"130",fill:"#e0f2fe",fontSize:"8",children:"fee calculations, waiver rules"}),e.jsx("text",{x:"240",y:"175",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Zero SQL or CLI logic"}),e.jsx("path",{d:"M 405 120 L 435 120",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"440",y:"40",width:"175",height:"160",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"450",y:"65",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"3. Repository Tier"}),e.jsx("text",{x:"450",y:"85",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"repositories/"}),e.jsx("text",{x:"450",y:"115",fill:"#ccfbf1",fontSize:"8",children:"SQLite / Postgres queries,"}),e.jsx("text",{x:"450",y:"130",fill:"#ccfbf1",fontSize:"8",children:"JSON files, save/get"}),e.jsx("text",{x:"450",y:"175",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Translates to Models"}),e.jsx("path",{d:"M 620 120 L 650 120",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"655",y:"40",width:"140",height:"160",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"665",y:"65",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"4. Domain Core"}),e.jsx("text",{x:"665",y:"85",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"models/"}),e.jsx("text",{x:"665",y:"115",fill:"#f3e8ff",fontSize:"8",children:"Dataclasses, Enums,"}),e.jsx("text",{x:"665",y:"130",fill:"#f3e8ff",fontSize:"8",children:"domain invariants"}),e.jsx("text",{x:"665",y:"175",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Pure Zero-Dep"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"12-FACTOR CONFIGURATION LOADING & IMMUTABLE DATACLASS PIPELINE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"40",width:"220",height:"85",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"35",y:"65",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"1. .env Local File"}),e.jsx("text",{x:"35",y:"85",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"DEFAULT_CAMPUS=Barrackpore"}),e.jsx("text",{x:"35",y:"105",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"DATABASE_URL=sqlite:///app.db"}),e.jsx("rect",{x:"25",y:"135",width:"220",height:"85",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"35",y:"160",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"2. OS Environment Variables"}),e.jsx("text",{x:"35",y:"180",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"export LOG_LEVEL=DEBUG"}),e.jsx("text",{x:"35",y:"200",fill:"#d8b4fe",fontSize:"9",fontFamily:"monospace",children:"export APP_ENV=production"}),e.jsx("path",{d:"M 250 130 L 290 130",stroke:"#a855f7",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"295",y:"40",width:"240",height:"180",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"305",y:"65",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"AppConfig.from_env()"}),e.jsx("text",{x:"305",y:"88",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:"1. Reads os.environ with fallbacks"}),e.jsx("text",{x:"305",y:"105",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:"2. Coerces int: int(os.getenv(...))"}),e.jsx("text",{x:"305",y:"122",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:"3. Coerces bool: 'true' ➔ True"}),e.jsx("text",{x:"305",y:"140",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:"4. Validates database path presence"}),e.jsx("text",{x:"305",y:"175",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Type-Safe Parsing Gate"}),e.jsx("path",{d:"M 540 130 L 580 130",stroke:"#a855f7",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"585",y:"40",width:"210",height:"180",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"595",y:"65",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"@dataclass(frozen=True)"}),e.jsx("text",{x:"595",y:"88",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"config.default_campus"}),e.jsx("text",{x:"595",y:"105",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"config.database_url"}),e.jsx("text",{x:"595",y:"122",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"config.max_batch_size: int"}),e.jsx("text",{x:"595",y:"140",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"config.enable_sms: bool"}),e.jsx("text",{x:"595",y:"175",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Immutable Across App"})]})]})})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Project Scaffolder & pyproject.toml Generator"})]}),e.jsxs("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:["Configure application project templates and build backends to inspect dynamic architectural scaffolding and generated ",e.jsx("code",{className:"text-teal-300 font-mono",children:"pyproject.toml"})," manifests:"]}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3",children:"Select Project Architectural Template:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[{id:"CLI_APP",label:"CLI Console Tool",icon:"💻",tag:"Click / Rich Entrypoint"},{id:"REST_API",label:"REST Microservice",icon:"🚀",tag:"FastAPI / SQLite Backend"},{id:"DATA_ENGINE",label:"Data Analytics Engine",icon:"📊",tag:"Pandas / Reporting Hub"}].map(s=>e.jsxs("button",{onClick:()=>g(s.id),className:d("p-3 rounded-xl border text-left transition-all",a===s.id?"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"),children:[e.jsxs("div",{className:"text-base mb-1",children:[s.icon," ",e.jsx("strong",{className:"text-slate-200 text-xs sm:text-sm",children:s.label})]}),e.jsx("div",{className:"text-[11px] text-teal-400 font-mono",children:s.tag})]},s.id))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Select Modern Build Backend (PEP 517):"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:["hatchling","flit_core","setuptools"].map(s=>e.jsxs("button",{onClick:()=>f(s),className:d("px-3 py-1.5 rounded-lg border text-xs font-mono transition-all",m===s?"bg-cyan-950/80 border-cyan-500 text-cyan-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:['build-backend = "',s,'"']},s))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Architectural Layer Structure"}),e.jsx("div",{className:"text-xs font-bold font-mono text-teal-300 mt-1 leading-snug",children:l})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"Application Entrypoint"}),e.jsx("div",{className:"text-xs font-bold font-mono text-cyan-300 mt-1 leading-snug",children:o})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"Production Domain"}),e.jsx("div",{className:"text-xs font-bold font-mono text-purple-300 mt-1 leading-snug",children:n})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Generated pyproject.toml Manifest:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:r})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Architectural Scaffolds"})]}),e.jsxs("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:["Inspect, run, and master all four production-grade architectural labs covering the ",e.jsx("code",{className:"text-teal-300 font-mono",children:"src/"})," layout, clean package exports with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"__all__"}),", 12-factor configuration loaders, and the complete institutional multi-campus scaffold:"]}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: src/ Layout Blueprint vs Flat Layout Parity"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Inspecting the gold-standard enterprise project tree and understanding how ",e.jsx("code",{className:"text-teal-300 font-mono",children:"src/"})," prevents subtle test runner import bugs."]})]}),e.jsx(p,{fileModule:j,title:"src_layout_vs_flat_layout.py",highlightLines:[12,25,42]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Package Modularity, Layering & __all__ Public Exports"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Enforcing one-directional dependency flows (Models → Services) and declaring public API symbols via ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"__all__"}),"."]})]}),e.jsx(p,{fileModule:v,title:"package_modularity_and_init.py",highlightLines:[15,27,43]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: 12-Factor AppConfig Environment Loader"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Parsing environment variables with fallback defaults into an immutable ",e.jsx("code",{className:"text-purple-300 font-mono",children:"@dataclass(frozen=True)"})," container."]})]}),e.jsx(p,{fileModule:N,title:"environment_and_config_loader.py",highlightLines:[15,25,40]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Multi-Campus Institutional System Scaffolding Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Complete end-to-end scaffolding coordinating SQLite repositories, admission services, and student domain models for Mamata across Barrackpore and Kolkata."})]}),e.jsx(p,{fileModule:E,title:"institutional_capstone_scaffold.py",highlightLines:[16,32,58,80]})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Architecture Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Committing .env Secrets to Git"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Committing ",e.jsx("code",{className:"text-rose-400 font-mono",children:".env"})," files containing live database passwords or API tokens exposes credentials permanently in Git commit history!"]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: git add .env (Leaks passwords to GitHub!)",`
`,"# FIX: Add .env to .gitignore; commit .env.example"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Circular Layer Imports"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Having a model import a service while the service imports the model creates circular import crashes on module initialization."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: student.py imports fee_service.py",`
`,"# FIX: Enforce one-way flow: services ➔ models"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Legacy setup.py / setup.cfg Bloat"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Scattering configurations across ",e.jsx("code",{className:"text-rose-400 font-mono",children:"setup.py"}),", ",e.jsx("code",{className:"text-rose-400 font-mono",children:"setup.cfg"}),", and ",e.jsx("code",{className:"text-rose-400 font-mono",children:"requirements.txt"})," creates outdated fragmentation."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: setup.py + setup.cfg + requirements.txt",`
`,"# MODERN STANDARD: pyproject.toml (PEP 621)"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. God Modules with Mixed Concerns"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Writing SQL database queries, business math, and terminal ",e.jsx("code",{className:"text-rose-400 font-mono",children:"print()"})," prompts in a single 1,000-line file destroys testability."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: 1 file doing DB + Business + UI",`
`,"# BEST PRACTICE: Separate models, repos, services, CLI"]})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional Project Architecture Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Adopt the src/ Layout:"})," Place source packages inside ",e.jsx("code",{className:"text-teal-300 font-mono",children:"src/my_package/"})," to guarantee packaging import parity."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Centralize in pyproject.toml:"})," Manage project metadata, dependencies, scripts, and linters in a single TOML manifest."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Isolate Layer Concerns:"})," Keep models pure, repositories focused on SQL, services on business logic, and CLI on user I/O."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Decouple Environment Variables:"})," Load secrets via ",e.jsx("code",{className:"text-teal-300 font-mono",children:".env"})," and parse into strongly-typed immutable ",e.jsx("code",{className:"text-teal-300 font-mono",children:"@dataclass(frozen=True)"})," containers."]})]})]})]}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(y,{title:"Project Architecture & Layout FAQs",questions:T})}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(_,{content:w,title:"Topic 0: Project Architecture & Clean Directory Layout Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic0_note.txt"})}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(S,{note:"A clean, standardized project architecture is what separates hobbyist code from enterprise software engineering. In our institutional capstone projects across Barrackpore, Kolkata, Ichapur, and Jadavpur, adopting the src/ layout and pyproject.toml ensures that managing student data for Mamata, Mahima, Abhronila, Susmita, and Debangshu is modular, maintainable, and ready for immediate deployment. Structure your layers cleanly from day one, and your projects will scale effortlessly."})})]})]})}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),P=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 1: Integrating SQLite / JSON persistence, OOP models, and business logic\r
# File: sqlite_schema_migrations_and_ddl.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating SQLite schema DDL, Foreign Keys PRAGMA, indexes, and migrations.\r
"""\r
\r
import sqlite3\r
\r
def create_institutional_database(conn: sqlite3.Connection):\r
    """Initializes normalized tables with strict referential constraints and indexes."""\r
    # MANDATORY: Enable Foreign Key constraint checking in SQLite\r
    conn.execute("PRAGMA foreign_keys = ON;")\r
    \r
    with conn:\r
        # 1. Campuses Table\r
        conn.execute("""\r
            CREATE TABLE IF NOT EXISTS campuses (\r
                campus_id TEXT PRIMARY KEY,\r
                name TEXT NOT NULL UNIQUE,\r
                city TEXT NOT NULL,\r
                regional_grant_pct REAL DEFAULT 0.0\r
            );\r
        """)\r
\r
        # 2. Students Table (with Foreign Key to campuses)\r
        conn.execute("""\r
            CREATE TABLE IF NOT EXISTS students (\r
                sid TEXT PRIMARY KEY,\r
                name TEXT NOT NULL,\r
                campus_id TEXT NOT NULL,\r
                base_fee REAL NOT NULL CHECK(base_fee > 0),\r
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\r
                FOREIGN KEY (campus_id) REFERENCES campuses(campus_id) ON DELETE RESTRICT\r
            );\r
        """)\r
\r
        # 3. Ledger Transactions Table (Child records)\r
        conn.execute("""\r
            CREATE TABLE IF NOT EXISTS ledger_entries (\r
                entry_id INTEGER PRIMARY KEY AUTOINCREMENT,\r
                sid TEXT NOT NULL,\r
                entry_type TEXT NOT NULL CHECK(entry_type IN ('CHARGE', 'PAYMENT', 'SCHOLARSHIP')),\r
                amount REAL NOT NULL CHECK(amount > 0),\r
                description TEXT NOT NULL,\r
                FOREIGN KEY (sid) REFERENCES students(sid) ON DELETE CASCADE\r
            );\r
        """)\r
\r
        # 4. Indexes for high-speed queries\r
        conn.execute("CREATE INDEX IF NOT EXISTS idx_student_campus ON students(campus_id);")\r
        conn.execute("CREATE INDEX IF NOT EXISTS idx_ledger_student ON ledger_entries(sid);")\r
\r
def seed_campuses(conn: sqlite3.Connection):\r
    with conn:\r
        conn.executemany("""\r
            INSERT OR IGNORE INTO campuses (campus_id, name, city, regional_grant_pct)\r
            VALUES (?, ?, ?, ?)\r
        """, [\r
            ("BP", "Barrackpore Campus", "Barrackpore", 0.15),\r
            ("CC", "Kolkata City Hub", "Kolkata", 0.05),\r
            ("IC", "Ichapur Tech Campus", "Ichapur", 0.10),\r
            ("JU", "Jadavpur Center", "Kolkata", 0.00)\r
        ])\r
\r
def test_database_integrity():\r
    print("   [...] Testing SQLite Schema, Foreign Keys & Integrity...")\r
    conn = sqlite3.connect(":memory:")\r
    conn.row_factory = sqlite3.Row\r
    create_institutional_database(conn)\r
    seed_campuses(conn)\r
\r
    # 1. Insert valid student linked to Barrackpore campus\r
    with conn:\r
        conn.execute("INSERT INTO students (sid, name, campus_id, base_fee) VALUES (?, ?, ?, ?);",\r
                     ("STU_BP_01", "Mamata", "BP", 20000.0))\r
    print("   [PASS] 1. Mamata registered under valid Barrackpore Campus (BP)")\r
\r
    # 2. Verify Foreign Key violation on invalid campus\r
    try:\r
        with conn:\r
            conn.execute("INSERT INTO students (sid, name, campus_id, base_fee) VALUES (?, ?, ?, ?);",\r
                         ("STU_XX_99", "Invalid Student", "INVALID_CAMPUS", 10000.0))\r
        assert False, "Expected IntegrityError on invalid foreign key"\r
    except sqlite3.IntegrityError:\r
        print("   [PASS] 2. Referential integrity: Invalid campus foreign key blocked")\r
\r
    # 3. Add ledger transactions\r
    with conn:\r
        conn.execute("INSERT INTO ledger_entries (sid, entry_type, amount, description) VALUES (?, ?, ?, ?);",\r
                     ("STU_BP_01", "CHARGE", 20000.0, "Admission Tuition Fee"))\r
        conn.execute("INSERT INTO ledger_entries (sid, entry_type, amount, description) VALUES (?, ?, ?, ?);",\r
                     ("STU_BP_01", "PAYMENT", 12000.0, "Online NetBanking Settlement"))\r
\r
    cursor = conn.cursor()\r
    cursor.execute("""\r
        SELECT s.name, c.name AS campus_name,\r
               SUM(CASE WHEN l.entry_type = 'CHARGE' THEN l.amount ELSE 0 END) -\r
               SUM(CASE WHEN l.entry_type = 'PAYMENT' THEN l.amount ELSE 0 END) AS net_balance\r
        FROM students s\r
        JOIN campuses c ON s.campus_id = c.campus_id\r
        JOIN ledger_entries l ON s.sid = l.sid\r
        WHERE s.sid = ?\r
        GROUP BY s.sid;\r
    """, ("STU_BP_01",))\r
    \r
    row = cursor.fetchone()\r
    assert row["name"] == "Mamata"\r
    assert row["net_balance"] == 8000.0\r
    print(f"   [PASS] 3. Relational JOIN Query: {row['name']} at {row['campus_name']} -> Balance: Rs. {row['net_balance']:,.2f}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[SQLITE DDL & PRAGMAS] Strict Foreign Keys, Schemas & Indexes")\r
    print("=" * 75)\r
\r
    test_database_integrity()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Enabling 'PRAGMA foreign_keys = ON' and indexes guarantees")\r
    print("           bulletproof referential integrity and ultra-fast query performance.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,C=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 1: Integrating SQLite / JSON persistence, OOP models, and business logic\r
# File: json_document_store_and_serializer.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating crash-proof atomic JSON persistence and custom encoders.\r
"""\r
\r
import json\r
import os\r
from dataclasses import dataclass, asdict\r
from datetime import datetime, timezone\r
from pathlib import Path\r
import tempfile\r
\r
@dataclass\r
class StudentProfileDocument:\r
    sid: str\r
    name: str\r
    campus: str\r
    enrolled_courses: list[str]\r
    last_updated: datetime\r
\r
class InstitutionalJSONEncoder(json.JSONEncoder):\r
    """Custom JSON encoder handling datetime objects and custom domain models."""\r
    def default(self, obj):\r
        if isinstance(obj, datetime):\r
            return obj.isoformat()\r
        if hasattr(obj, "__dataclass_fields__"):\r
            return asdict(obj)\r
        return super().default(obj)\r
\r
def atomic_save_json(filepath: Path, data: dict | list):\r
    """Atomically writes JSON to disk via temporary file and atomic swap."""\r
    filepath = Path(filepath)\r
    filepath.parent.mkdir(parents=True, exist_ok=True)\r
\r
    # 1. Write to temporary file in the same directory\r
    temp_file = filepath.with_suffix(".tmp")\r
    with open(temp_file, "w", encoding="utf-8") as f:\r
        json.dump(data, f, cls=InstitutionalJSONEncoder, indent=2)\r
\r
    # 2. Atomic OS replace - atomic across modern filesystems\r
    os.replace(temp_file, filepath)\r
\r
def load_json(filepath: Path) -> dict:\r
    with open(filepath, "r", encoding="utf-8") as f:\r
        return json.load(f)\r
\r
def test_atomic_json_store():\r
    print("   [...] Testing Crash-Resilient Atomic JSON Persistence...")\r
    with tempfile.TemporaryDirectory() as tmpdir:\r
        json_path = Path(tmpdir) / "students_registry.json"\r
\r
        # 1. Create document with datetime\r
        doc = StudentProfileDocument(\r
            sid="STU_BP_01",\r
            name="Mamata",\r
            campus="Barrackpore",\r
            enrolled_courses=["Python Pro", "Automated Testing"],\r
            last_updated=datetime.now(timezone.utc)\r
        )\r
\r
        # 2. Atomic save\r
        atomic_save_json(json_path, [doc])\r
        print("   [PASS] 1. Document serialized and atomically written to disk")\r
\r
        # 3. Reload and inspect\r
        loaded = load_json(json_path)\r
        assert len(loaded) == 1\r
        assert loaded[0]["name"] == "Mamata"\r
        assert loaded[0]["campus"] == "Barrackpore"\r
        print(f"   [PASS] 2. Reloaded JSON: {loaded[0]['name']} ({loaded[0]['campus']}) -> Courses: {loaded[0]['enrolled_courses']}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[JSON ATOMIC STORAGE] Crash-Resilient Document Persistence")\r
    print("=" * 75)\r
\r
    test_atomic_json_store()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Writing JSON through a temporary file with os.replace() prevents")\r
    print("           corrupted 0-byte files if a system loses power during saving.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,I=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 1: Integrating SQLite / JSON persistence, OOP models, and business logic\r
# File: repository_pattern_crud_operations.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating the Repository Pattern for clean CRUD abstraction.\r
"""\r
\r
from abc import ABC, abstractmethod\r
from dataclasses import dataclass\r
from typing import Optional\r
import sqlite3\r
\r
# 1. DOMAIN MODEL\r
@dataclass\r
class StudentRecord:\r
    sid: str\r
    name: str\r
    campus: str\r
    gpa: float = 0.0\r
\r
# 2. ABSTRACT REPOSITORY INTERFACE\r
class IStudentRepository(ABC):\r
    @abstractmethod\r
    def add(self, student: StudentRecord) -> None:\r
        pass\r
\r
    @abstractmethod\r
    def get(self, sid: str) -> Optional[StudentRecord]:\r
        pass\r
\r
    @abstractmethod\r
    def list_by_campus(self, campus: str) -> list[StudentRecord]:\r
        pass\r
\r
    @abstractmethod\r
    def update_gpa(self, sid: str, new_gpa: float) -> bool:\r
        pass\r
\r
# 3. SQLITE CONCRETE IMPLEMENTATION\r
class SQLiteStudentRepository(IStudentRepository):\r
    def __init__(self, conn: sqlite3.Connection):\r
        self.conn = conn\r
        self._init_schema()\r
\r
    def _init_schema(self):\r
        with self.conn:\r
            self.conn.execute("""\r
                CREATE TABLE IF NOT EXISTS student_registry (\r
                    sid TEXT PRIMARY KEY,\r
                    name TEXT NOT NULL,\r
                    campus TEXT NOT NULL,\r
                    gpa REAL DEFAULT 0.0\r
                );\r
            """)\r
\r
    def add(self, student: StudentRecord) -> None:\r
        with self.conn:\r
            self.conn.execute(\r
                "INSERT INTO student_registry (sid, name, campus, gpa) VALUES (?, ?, ?, ?);",\r
                (student.sid, student.name, student.campus, student.gpa)\r
            )\r
\r
    def get(self, sid: str) -> Optional[StudentRecord]:\r
        cursor = self.conn.cursor()\r
        cursor.execute("SELECT sid, name, campus, gpa FROM student_registry WHERE sid = ?;", (sid,))\r
        row = cursor.fetchone()\r
        if not row:\r
            return None\r
        return StudentRecord(*row)\r
\r
    def list_by_campus(self, campus: str) -> list[StudentRecord]:\r
        cursor = self.conn.cursor()\r
        cursor.execute("SELECT sid, name, campus, gpa FROM student_registry WHERE campus = ? ORDER BY name ASC;", (campus,))\r
        return [StudentRecord(*row) for row in cursor.fetchall()]\r
\r
    def update_gpa(self, sid: str, new_gpa: float) -> bool:\r
        with self.conn:\r
            cursor = self.conn.execute(\r
                "UPDATE student_registry SET gpa = ? WHERE sid = ?;",\r
                (new_gpa, sid)\r
            )\r
            return cursor.rowcount > 0\r
\r
def test_repository_pattern():\r
    print("   [...] Testing Repository Pattern CRUD Abstraction...")\r
    conn = sqlite3.connect(":memory:")\r
    repo = SQLiteStudentRepository(conn)\r
\r
    # 1. Add students across Barrackpore and Kolkata\r
    repo.add(StudentRecord("STU_BP_01", "Mamata", "Barrackpore", 94.5))\r
    repo.add(StudentRecord("STU_BP_02", "Abhronila", "Barrackpore", 92.0))\r
    repo.add(StudentRecord("STU_CC_01", "Mahima", "Kolkata", 88.0))\r
    print("   [PASS] 1. Students created in repository")\r
\r
    # 2. Query by ID\r
    s = repo.get("STU_BP_01")\r
    assert s is not None and s.name == "Mamata"\r
    print(f"   [PASS] 2. Fetched by ID: {s.name} (GPA: {s.gpa})")\r
\r
    # 3. Filter by Campus\r
    bp_students = repo.list_by_campus("Barrackpore")\r
    assert len(bp_students) == 2\r
    print(f"   [PASS] 3. Filtered Barrackpore students count: {len(bp_students)} (Mamata, Abhronila)")\r
\r
    # 4. Update GPA\r
    updated = repo.update_gpa("STU_BP_01", 96.0)\r
    assert updated is True\r
    assert repo.get("STU_BP_01").gpa == 96.0\r
    print("   [PASS] 4. GPA updated to 96.0 successfully")\r
\r
def main():\r
    print("=" * 75)\r
    print("[REPOSITORY PATTERN] Clean CRUD Decoupling from SQL")\r
    print("=" * 75)\r
\r
    test_repository_pattern()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] The repository pattern allows business services to query")\r
    print("           data without writing a single line of SQL in business logic.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,R=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 1: Integrating SQLite / JSON persistence, OOP models, and business logic\r
# File: institutional_ledger_persistence_engine.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: End-to-end multi-campus fee ledger, student persistence,\r
#              and atomic settlement engine for Barrackpore, Kolkata, and Ichapur.\r
"""\r
\r
from dataclasses import dataclass\r
from typing import Optional\r
import sqlite3\r
\r
# ------------------------------------------------------------------------------\r
# 1. DOMAIN MODELS\r
# ------------------------------------------------------------------------------\r
@dataclass\r
class Campus:\r
    campus_id: str\r
    name: str\r
    city: str\r
\r
@dataclass\r
class StudentProfile:\r
    sid: str\r
    name: str\r
    campus_id: str\r
    total_fee: float\r
\r
@dataclass\r
class LedgerSummary:\r
    sid: str\r
    name: str\r
    campus_name: str\r
    total_charges: float\r
    total_payments: float\r
    outstanding_balance: float\r
\r
# ------------------------------------------------------------------------------\r
# 2. PERSISTENCE LAYER\r
# ------------------------------------------------------------------------------\r
class InstitutionalLedgerRepository:\r
    def __init__(self, conn: sqlite3.Connection):\r
        self.conn = conn\r
        self.conn.execute("PRAGMA foreign_keys = ON;")\r
        self._init_tables()\r
\r
    def _init_tables(self):\r
        with self.conn:\r
            self.conn.execute("""\r
                CREATE TABLE IF NOT EXISTS campuses (\r
                    campus_id TEXT PRIMARY KEY,\r
                    name TEXT NOT NULL,\r
                    city TEXT NOT NULL\r
                );\r
            """)\r
            self.conn.execute("""\r
                CREATE TABLE IF NOT EXISTS students (\r
                    sid TEXT PRIMARY KEY,\r
                    name TEXT NOT NULL,\r
                    campus_id TEXT NOT NULL,\r
                    total_fee REAL NOT NULL,\r
                    FOREIGN KEY (campus_id) REFERENCES campuses(campus_id)\r
                );\r
            """)\r
            self.conn.execute("""\r
                CREATE TABLE IF NOT EXISTS ledger (\r
                    id INTEGER PRIMARY KEY AUTOINCREMENT,\r
                    sid TEXT NOT NULL,\r
                    entry_type TEXT NOT NULL CHECK(entry_type IN ('CHARGE', 'PAYMENT')),\r
                    amount REAL NOT NULL CHECK(amount > 0),\r
                    description TEXT NOT NULL,\r
                    FOREIGN KEY (sid) REFERENCES students(sid)\r
                );\r
            """)\r
\r
    def add_campus(self, campus: Campus):\r
        with self.conn:\r
            self.conn.execute("INSERT OR REPLACE INTO campuses VALUES (?, ?, ?);",\r
                             (campus.campus_id, campus.name, campus.city))\r
\r
    def enroll_student(self, student: StudentProfile):\r
        with self.conn:\r
            self.conn.execute("INSERT INTO students VALUES (?, ?, ?, ?);",\r
                             (student.sid, student.name, student.campus_id, student.total_fee))\r
            # Initial tuition charge\r
            self.conn.execute("INSERT INTO ledger (sid, entry_type, amount, description) VALUES (?, 'CHARGE', ?, 'Initial Course Tuition');",\r
                             (student.sid, student.total_fee))\r
\r
    def record_payment(self, sid: str, amount: float, description: str):\r
        with self.conn:\r
            self.conn.execute("INSERT INTO ledger (sid, entry_type, amount, description) VALUES (?, 'PAYMENT', ?, ?);",\r
                             (sid, amount, description))\r
\r
    def get_ledger_summary(self, sid: str) -> Optional[LedgerSummary]:\r
        cursor = self.conn.cursor()\r
        cursor.execute("""\r
            SELECT s.sid, s.name, c.name,\r
                   COALESCE(SUM(CASE WHEN l.entry_type = 'CHARGE' THEN l.amount ELSE 0 END), 0) AS charges,\r
                   COALESCE(SUM(CASE WHEN l.entry_type = 'PAYMENT' THEN l.amount ELSE 0 END), 0) AS payments\r
            FROM students s\r
            JOIN campuses c ON s.campus_id = c.campus_id\r
            LEFT JOIN ledger l ON s.sid = l.sid\r
            WHERE s.sid = ?\r
            GROUP BY s.sid;\r
        """, (sid,))\r
        row = cursor.fetchone()\r
        if not row:\r
            return None\r
        sid, name, campus_name, charges, payments = row\r
        return LedgerSummary(\r
            sid=sid,\r
            name=name,\r
            campus_name=campus_name,\r
            total_charges=charges,\r
            total_payments=payments,\r
            outstanding_balance=charges - payments\r
        )\r
\r
# ------------------------------------------------------------------------------\r
# VERIFICATION SUITE\r
# ------------------------------------------------------------------------------\r
def test_institutional_ledger_engine():\r
    print("   [...] Running Institutional Ledger Persistence Suite...")\r
    conn = sqlite3.connect(":memory:")\r
    repo = InstitutionalLedgerRepository(conn)\r
\r
    # 1. Seed Campuses\r
    repo.add_campus(Campus("BP", "Barrackpore Campus", "Barrackpore"))\r
    repo.add_campus(Campus("CC", "Kolkata Hub", "Kolkata"))\r
    print("   [PASS] 1. Campuses seeded (Barrackpore, Kolkata)")\r
\r
    # 2. Enroll Mamata at Barrackpore\r
    repo.enroll_student(StudentProfile("STU_BP_01", "Mamata", "BP", 25000.0))\r
    s_initial = repo.get_ledger_summary("STU_BP_01")\r
    assert s_initial.outstanding_balance == 25000.0\r
    print("   [PASS] 2. Mamata enrolled: Initial Balance = Rs. 25,000")\r
\r
    # 3. Record Installment Payment 1: Rs. 15,000\r
    repo.record_payment("STU_BP_01", 15000.0, "Installment 1 - UPI")\r
    s_p1 = repo.get_ledger_summary("STU_BP_01")\r
    assert s_p1.outstanding_balance == 10000.0\r
    assert s_p1.total_payments == 15000.0\r
    print("   [PASS] 3. Payment 1 recorded: Outstanding Balance = Rs. 10,000")\r
\r
    # 4. Record Installment Payment 2: Rs. 10,000 (Full Settlement)\r
    repo.record_payment("STU_BP_01", 10000.0, "Installment 2 - NetBanking")\r
    s_final = repo.get_ledger_summary("STU_BP_01")\r
    assert s_final.outstanding_balance == 0.0\r
    assert s_final.total_payments == 25000.0\r
    print("   [PASS] 4. Payment 2 recorded: Full Account Settlement (Balance: Rs. 0.00)")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Complete Institutional Multi-Campus Ledger Engine")\r
    print("=" * 80)\r
\r
    test_institutional_ledger_engine()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Combining SQLite referential constraints, atomic transactions,")\r
    print("           and repository abstractions ensures 100% data integrity in production.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,k=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_004: CAPSTONE PROJECTS\r
           TOPIC 1: INTEGRATING SQLITE / JSON PERSISTENCE & BUSINESS LOGIC\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. SQLITE INTEGRATION BEST PRACTICES\r
--------------------------------------------------------------------------------\r
  1. Always enable Foreign Keys:\r
     conn.execute("PRAGMA foreign_keys = ON;")\r
\r
  2. Always use parameterized queries (?) to prevent SQL Injection:\r
     cursor.execute("SELECT * FROM students WHERE campus = ?;", (campus_name,))\r
\r
  3. Use connection context managers for automated commit/rollback:\r
     with conn:\r
         conn.execute("UPDATE accounts SET balance = balance - ? WHERE id = ?", (amt, id1))\r
         conn.execute("UPDATE accounts SET balance = balance + ? WHERE id = ?", (amt, id2))\r
\r
--------------------------------------------------------------------------------\r
2. CRASH-PROOF ATOMIC JSON FILE WRITING\r
--------------------------------------------------------------------------------\r
  # Prevents 0-byte corrupted files if process crashes midway:\r
  def atomic_save_json(filepath: Path, data: dict):\r
      temp_file = filepath.with_suffix(".tmp")\r
      with open(temp_file, "w", encoding="utf-8") as f:\r
          json.dump(data, f, indent=2)\r
      os.replace(temp_file, filepath)  # Atomic OS rename operation\r
\r
--------------------------------------------------------------------------------\r
3. THE REPOSITORY PATTERN\r
--------------------------------------------------------------------------------\r
  Domain Model (Student) <-> StudentRepository (SQL/JSON) <-> AdmissionService\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 1: SQLITE / JSON PERSISTENCE\r
================================================================================\r
`,L=[{question:"Why must you execute 'PRAGMA foreign_keys = ON;' on every new SQLite connection in Python?",shortAnswer:"For historical backwards compatibility, SQLite disables foreign key constraint enforcement by default; executing 'PRAGMA foreign_keys = ON;' ensures referential integrity (e.g. preventing orphan student ledger entries) is strictly enforced.",explanation:"SQLite foreign key default behavior and referential integrity.",hint:"SQLite disables foreign keys by default for backwards compatibility; you must turn it on.",level:"basic",codeExample:`conn = sqlite3.connect('campus.db')
conn.execute('PRAGMA foreign_keys = ON;')`},{question:"What is SQL Injection and how do parameterized queries ('?') eliminate this vulnerability?",shortAnswer:"SQL Injection occurs when user input strings are formatted directly into SQL queries (e.g. f-strings), allowing attackers to execute malicious commands; parameterized queries pass data separately as bound parameters, ensuring input is treated purely as literal values.",explanation:"SQL Injection mechanism and parameterized query defense.",hint:"Never use f-strings in SQL; use '?' placeholders with tuples of parameters.",level:"basic",codeExample:`# VULNERABLE: f'SELECT * FROM users WHERE name = {user}'
# SECURE: cursor.execute('SELECT * FROM users WHERE name = ?', (user,))`},{question:"How does Python's 'with conn:' context manager handle SQLite transactions automatically?",shortAnswer:"When wrapping database operations in 'with conn:', Python opens an atomic transaction; if the block executes without error, it automatically calls 'conn.commit()'; if an exception is raised, it automatically triggers 'conn.rollback()'.",explanation:"Automated transaction commit and rollback via connection context managers.",hint:"Commits automatically on success; rolls back automatically on unhandled exception.",level:"basic",codeExample:`with conn:
    conn.execute('UPDATE accounts SET bal = bal - 100 WHERE id = 1')
    conn.execute('UPDATE accounts SET bal = bal + 100 WHERE id = 2')`},{question:"What is 'Atomic File Writing' in JSON persistence and why is it crucial?",shortAnswer:"Writing data to a temporary file (e.g. 'data.json.tmp') first and then atomically swapping it with 'os.replace()' ensures that if the computer crashes or loses power during the write, the original 'data.json' remains uncorrupted.",explanation:"Preventing zero-byte file corruption during sudden system crashes.",hint:"Write to a temporary file first, then use os.replace() to prevent file corruption during crashes.",level:"moderate",codeExample:`# Atomic JSON write pattern:
with open('data.tmp', 'w') as f: json.dump(data, f)
os.replace('data.tmp', 'data.json')`},{question:"What is the 'Repository Pattern' and what architectural problem does it solve?",shortAnswer:"The Repository Pattern acts as an abstraction layer between business services and the data persistence tier, mediating between domain objects and SQL/JSON storage so business logic remains 100% agnostic to storage implementation details.",explanation:"Repository Pattern decoupling domain models from storage mechanisms.",hint:"Mediates between domain entities and SQL/JSON queries, keeping business logic clean.",level:"moderate",codeExample:`class StudentRepository:
    def get_by_id(self, sid: str) → Student:
        # Encapsulates SQL queries`},{question:"How can you serialize custom dataclasses and datetime objects to JSON in Python?",shortAnswer:"By defining a custom subclass of 'json.JSONEncoder' overriding 'default()' (or using dataclasses.asdict() and datetime.isoformat()), or using Pydantic's 'model_dump_json()'.",explanation:"Custom JSON serialization for complex Python objects.",hint:"Subclass json.JSONEncoder or use dataclasses.asdict() / model.isoformat().",level:"basic",codeExample:`class CustomEncoder(json.JSONEncoder):
    def default(self, o):
        if isinstance(o, datetime): return o.isoformat()
        return super().default(o)`},{question:"What is the difference between 'cursor.fetchone()' and 'cursor.fetchall()'?",shortAnswer:"'cursor.fetchone()' retrieves the next single row from the result set (returning None when no rows remain), minimizing memory usage; 'cursor.fetchall()' loads all remaining rows into memory at once as a list.",explanation:"Result set memory streaming vs batch fetching in sqlite3.",hint:"fetchone() loads one row at a time; fetchall() loads all rows into a list.",level:"basic",codeExample:"row = cursor.fetchone() # Efficient for single lookups"},{question:"Why should database column names be mapped to domain model attributes rather than passing raw tuples through services?",shortAnswer:"Passing raw tuples (e.g. 'row[0]', 'row[3]') creates fragile, unreadable code that breaks whenever SQL column ordering changes; mapping tuples to strongly-typed dataclasses provides type safety, autocompletion, and domain encapsulation.",explanation:"Domain Model Entity mapping vs raw tuple anti-pattern.",hint:"Raw tuples break easily if column order changes; dataclasses provide clear named fields.",level:"basic",codeExample:"# Convert tuple to Dataclass: Student(*row) or Student(sid=row[0], name=row[1])"},{question:"What is an SQLite 'INDEX' and when should you create one?",shortAnswer:"An index is a B-tree data structure that accelerates lookups and queries on specific columns (e.g. 'CREATE INDEX idx_student_campus ON students(campus);'); they should be created on frequently searched, filtered, or joined columns.",explanation:"Query optimization and index design in SQLite.",hint:"Speeds up search queries on frequently filtered columns like campus or email.",level:"moderate",codeExample:"CREATE INDEX IF NOT EXISTS idx_campus ON students(campus);"},{question:"How do you configure sqlite3 to return dictionary-like row objects instead of raw tuples?",shortAnswer:`Set 'conn.row_factory = sqlite3.Row', which allows accessing columns by name (e.g. 'row["name"]') as well as by positional index.`,explanation:"sqlite3.Row dictionary-like column access.",hint:"Set conn.row_factory = sqlite3.Row to access columns by name like a dict.",level:"basic",codeExample:`conn.row_factory = sqlite3.Row
row = cursor.fetchone()
print(row['name'])`},{question:"What are ACID properties in database management systems?",shortAnswer:"Atomicity (all operations succeed or all roll back), Consistency (data satisfies all schema rules and constraints), Isolation (concurrent transactions do not interfere), and Durability (committed transactions survive system crashes).",explanation:"The foundational ACID relational database principles.",hint:"Atomicity, Consistency, Isolation, and Durability.",level:"moderate",codeExample:"# ACID ensures financial transactions remain correct under all conditions"},{question:"When is JSON document storage preferred over an SQLite database?",shortAnswer:"JSON is ideal for hierarchical configuration files, small semi-structured document payloads, or user preferences; SQLite is vastly superior for relational data, large datasets, indexing, concurrent access, and ACID transactions.",explanation:"Trade-offs between flat JSON documents and relational SQLite databases.",hint:"JSON is great for simple configs; SQLite is best for relational data and indexing.",level:"moderate",codeExample:"# JSON for config.json | SQLite for institutional_ledger.db"},{question:"How do you safely handle database migrations and schema upgrades in Python?",shortAnswer:"By maintaining a 'schema_version' metadata table, tracking applied migration scripts sequentially, and running migration DDL commands inside atomic transactions.",explanation:"Schema versioning and migration lifecycle management.",hint:"Use a schema_version table to track applied migration scripts sequentially.",level:"complex",codeExample:"CREATE TABLE IF NOT EXISTS schema_version (version INT PRIMARY KEY);"},{question:"What happens if an unhandled Python exception occurs inside a 'with conn:' block?",shortAnswer:"The connection context manager catches the exception, immediately executes 'ROLLBACK' on the active transaction to restore previous state, and re-raises the exception to the caller.",explanation:"Automated error recovery and rollback mechanics.",hint:"The transaction is rolled back automatically to prevent corrupted partial state.",level:"basic",codeExample:"# Unhandled error → ROLLBACK → database remains in consistent valid state"},{question:"Why should you never store database connection objects as global module-level singletons in multi-threaded applications?",shortAnswer:"By default, standard SQLite connection objects cannot be shared across different operating system threads without risk of race conditions and threading crashes ('SQLite objects created in a thread can only be used in that same thread').",explanation:"Thread safety and SQLite connection scoping.",hint:"SQLite connections are not thread-safe by default; create scoped connections or use pooling.",level:"complex",codeExample:"# Create connection per request/thread or use connection pooling"},{question:"How do you implement an In-Memory SQLite database for fast unit testing?",shortAnswer:`Pass ':memory:' as the database path to 'sqlite3.connect(":memory:")', creating an ultra-fast database that lives exclusively in RAM and is destroyed upon connection close.`,explanation:"Ephemeral in-memory SQLite testing databases.",hint:"Use sqlite3.connect(':memory:') for isolated, ultra-fast unit testing.",level:"basic",codeExample:"test_conn = sqlite3.connect(':memory:')"},{question:"What is the purpose of 'ON DELETE CASCADE' in foreign key definitions?",shortAnswer:"It automatically deletes associated child records when a parent record is deleted (e.g. deleting a student automatically removes all their ledger and grade entries), preventing orphan rows.",explanation:"Cascade deletion and referential integrity automation.",hint:"Automatically deletes child records when the parent record is deleted.",level:"moderate",codeExample:"FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE"},{question:"How can you prevent race conditions when updating ledger balances in SQLite?",shortAnswer:"Perform updates using atomic SQL arithmetic (e.g. 'UPDATE accounts SET balance = balance - ? WHERE id = ? AND balance >= ?') inside an immediate transaction, checking that rowcount == 1.",explanation:"Atomic update arithmetic preventing balance race conditions.",hint:"Use atomic SQL math like 'balance = balance - ?' inside an atomic transaction.",level:"moderate",codeExample:"UPDATE ledgers SET balance = balance - 500 WHERE id = 1 AND balance >= 500;"},{question:"What is the difference between 'json.dump()' and 'json.dumps()'?",shortAnswer:"'json.dump()' serializes Python objects directly into a writable file stream; 'json.dumps()' serializes Python objects into an in-memory string.",explanation:"File streaming serialization vs in-memory string formatting in json module.",hint:"dump() writes to a file; dumps() returns a string ('dump string').",level:"basic",codeExample:"json.dump(data, file_handle) vs string_data = json.dumps(data)"},{question:"What is the ultimate golden rule of database persistence in professional Python software?",shortAnswer:"Always enforce foreign keys ('PRAGMA foreign_keys = ON'), use parameterized queries ('?') without exception, encapsulate SQL in dedicated Repository classes, and wrap multi-statement mutations in atomic transactions.",explanation:"The complete enterprise Python database persistence standard.",hint:"Foreign keys ON + parameterized queries + Repository pattern + atomic transactions.",level:"basic",codeExample:"# Enterprise Python Database Persistence Standard"}];function O(){const x=c.useRef([]),[i,u]=c.useState("sqliteSchema"),[a,g]=c.useState("ENROLL");let m="Mamata enrolled at Barrackpore (Total Tuition: Rs. 25,000)",f=25e3,l="COMMITTED ✅ (1 Charge Entry Created)";a==="ENROLL"?(m="Mamata enrolled at Barrackpore (Total Tuition: Rs. 25,000)",f=25e3,l="COMMITTED ✅ (1 Charge Entry Created)"):a==="PAY_PARTIAL"?(m="Installment 1 Payment of Rs. 15,000 via NetBanking",f=1e4,l="COMMITTED ✅ (1 Payment Entry Created, Balance: Rs. 10,000)"):a==="PAY_FULL"?(m="Installment 2 Payment of Rs. 10,000 (Full Settlement)",f=0,l="COMMITTED ✅ (Account Fully Settled, Balance: Rs. 0.00)"):a==="CRASH_ROLLBACK"&&(m="Invalid Payment (> Balance or Network Exception midway)",f=1e4,l="ROLLED BACK 🔄 (Zero State Corrupted, ACID Protected)");const o=`# SQLite Atomic Transaction & Repository Execution
# Action: ${a} | Student: Mamata (STU_BP_01)

${a==="ENROLL"?`# 1. Enrolling new student inside atomic transaction
with conn:
    # Foreign key constraint verified: 'BP' exists in campuses table
    conn.execute(
        "INSERT INTO students (sid, name, campus_id, total_fee) VALUES (?, ?, ?, ?);",
        ("STU_BP_01", "Mamata", "BP", 25000.0)
    )
    conn.execute(
        "INSERT INTO ledger (sid, entry_type, amount, description) VALUES (?, 'CHARGE', ?, ?);",
        ("STU_BP_01", 25000.0, "Initial Tuition Fee")
    )
# Result: Transaction committed automatically!`:a==="PAY_PARTIAL"?`# 2. Recording partial payment installment
with conn:
    conn.execute(
        "INSERT INTO ledger (sid, entry_type, amount, description) VALUES (?, 'PAYMENT', ?, ?);",
        ("STU_BP_01", 15000.0, "Installment 1 - NetBanking")
    )

# Outstanding Balance: Rs. 10,000.00`:a==="PAY_FULL"?`# 3. Final settlement installment
with conn:
    conn.execute(
        "INSERT INTO ledger (sid, entry_type, amount, description) VALUES (?, 'PAYMENT', ?, ?);",
        ("STU_BP_01", 10000.0, "Installment 2 - UPI Settlement")
    )

# Outstanding Balance: Rs. 0.00 (Fully Settled)`:`# 4. Exception Handling & Automated Rollback Demo
try:
    with conn:
        conn.execute(
            "INSERT INTO ledger (sid, entry_type, amount, description) VALUES (?, 'PAYMENT', ?, ?);",
            ("STU_BP_01", 50000.0, "Overpayment")
        )
        raise ValueError("Payment amount exceeds outstanding debt!")
except ValueError as e:
    # 'with conn' automatically executes ROLLBACK on active transaction!
    print(f"Transaction aborted safely: {e}")`}`;c.useEffect(()=>{const r=new IntersectionObserver(t=>{t.forEach(s=>{s.isIntersecting&&s.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return x.current.forEach(t=>{t&&r.observe(t)}),()=>r.disconnect()},[]);const n=r=>{r&&!x.current.includes(r)&&x.current.push(r)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:n,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_004"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 1"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Capstone Projects, Portfolio & Interview Mastery"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Integrating SQLite & JSON: ",e.jsx("span",{className:"text-teal-400",children:"Persistence & Business Logic"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master industrial data persistence in Python: enforcing relational integrity with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"PRAGMA foreign_keys = ON"}),", preventing SQL Injection with parameterized queries (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"?"}),"), managing atomic ACID transactions with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"with conn:"}),", crash-proof atomic JSON file writing via temporary files and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"os.replace()"}),", and abstracting data storage behind the Repository Pattern."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🗄️ SQLite Relational Architecture"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🛡️ Parameterized SQL (?) & Injection Defense"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🔄 Atomic JSON File Swapping"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🏛️ Repository Pattern CRUD Abstraction"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Data Persistence Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"Professional Python applications combine relational databases for structured, high-integrity transactional data with JSON document stores for configuration and export artifacts:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Referential Integrity"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"PRAGMA foreign_keys=ON"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Strictly validates relationships between parents (campuses) and children (students, ledgers) to eliminate orphan rows."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Parameterized SQL"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:'execute("... WHERE id=?", (id,))'}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Separates query structure from user data, permanently neutralizing SQL Injection vulnerabilities."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Atomic File Writing"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"tempfile + os.replace()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Writes JSON to temporary files first and swaps atomically, preventing zero-byte file corruption during crashes."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Repository Pattern"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"IStudentRepository"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Mediates between domain entities and database tables, keeping business calculation rules 100% free of raw SQL."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The SQLite Context Manager Superpower: Automated Commit & Rollback"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Wrapping database operations in ",e.jsx("code",{className:"text-teal-300 font-mono",children:"with conn:"})," opens an ACID transaction. If all statements complete successfully, ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"conn.commit()"})," is called automatically. If any statement raises an error, ",e.jsx("code",{className:"text-rose-400 font-mono",children:"conn.rollback()"})," is triggered instantly, preventing partially mutated ledger balances!"]})]})]})]}),e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Relational Integrity, Atomic JSON & Repository Layers"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("sqliteSchema"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="sqliteSchema"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Relational Foreign Keys"}),e.jsx("button",{onClick:()=>u("atomicJson"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="atomicJson"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Crash-Proof Atomic JSON"}),e.jsx("button",{onClick:()=>u("repoPattern"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="repoPattern"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Repository Pattern Decoupling"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining SQLite table schemas, temporary file swapping mechanisms, and repository abstraction boundaries:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:i==="sqliteSchema"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"RELATIONAL SCHEMA INTEGRITY: CAMPUSES ➔ STUDENTS ➔ LEDGER ENTRIES"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"220",height:"235",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("rect",{x:"0",y:"0",width:"220",height:"30",rx:"6",fill:"#0d9488"}),e.jsx("text",{x:"15",y:"20",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"TABLE: campuses"}),e.jsx("text",{x:"15",y:"55",fill:"#facc15",fontSize:"9",fontFamily:"monospace",children:"🔑 campus_id TEXT PK"}),e.jsx("text",{x:"15",y:"75",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"name TEXT NOT NULL"}),e.jsx("text",{x:"15",y:"95",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"city TEXT NOT NULL"}),e.jsx("text",{x:"15",y:"115",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"regional_grant_pct REAL"}),e.jsx("rect",{x:"10",y:"145",width:"200",height:"75",rx:"4",fill:"#022c22"}),e.jsx("text",{x:"15",y:"165",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Seed Data:"}),e.jsx("text",{x:"15",y:"180",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:"BP: Barrackpore (15%)"}),e.jsx("text",{x:"15",y:"195",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:"CC: Kolkata (5%)"}),e.jsx("text",{x:"15",y:"210",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:"IC: Ichapur (10%)"})]}),e.jsxs("g",{transform:"translate(290, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"250",height:"235",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("rect",{x:"0",y:"0",width:"250",height:"30",rx:"6",fill:"#0284c7"}),e.jsx("text",{x:"15",y:"20",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"TABLE: students"}),e.jsx("text",{x:"15",y:"55",fill:"#facc15",fontSize:"9",fontFamily:"monospace",children:"🔑 sid TEXT PK"}),e.jsx("text",{x:"15",y:"75",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"name TEXT NOT NULL"}),e.jsx("text",{x:"15",y:"95",fill:"#38bdf8",fontSize:"9",fontFamily:"monospace",children:"🔗 campus_id FK ➔ campuses"}),e.jsx("text",{x:"15",y:"115",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"base_fee REAL NOT NULL"}),e.jsx("text",{x:"15",y:"135",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"created_at TIMESTAMP"}),e.jsx("rect",{x:"10",y:"155",width:"230",height:"65",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"15",y:"175",fill:"#38bdf8",fontSize:"8",fontWeight:"bold",children:"Foreign Key Rule:"}),e.jsx("text",{x:"15",y:"192",fill:"#e0f2fe",fontSize:"8",children:"ON DELETE RESTRICT"}),e.jsx("text",{x:"15",y:"208",fill:"#e0f2fe",fontSize:"8",children:"INDEX: idx_student_campus"})]}),e.jsxs("g",{transform:"translate(580, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"250",height:"235",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("rect",{x:"0",y:"0",width:"250",height:"30",rx:"6",fill:"#4f46e5"}),e.jsx("text",{x:"15",y:"20",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"TABLE: ledger_entries"}),e.jsx("text",{x:"15",y:"55",fill:"#facc15",fontSize:"9",fontFamily:"monospace",children:"🔑 entry_id INTEGER PK AUTO"}),e.jsx("text",{x:"15",y:"75",fill:"#818cf8",fontSize:"9",fontFamily:"monospace",children:"🔗 sid FK ➔ students"}),e.jsx("text",{x:"15",y:"95",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"entry_type TEXT CHECK"}),e.jsx("text",{x:"15",y:"115",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"amount REAL CHECK(>0)"}),e.jsx("text",{x:"15",y:"135",fill:"#c7d2fe",fontSize:"9",fontFamily:"monospace",children:"description TEXT"}),e.jsx("rect",{x:"10",y:"155",width:"230",height:"65",rx:"4",fill:"#0f172a"}),e.jsx("text",{x:"15",y:"175",fill:"#818cf8",fontSize:"8",fontWeight:"bold",children:"Audit & Balance:"}),e.jsx("text",{x:"15",y:"192",fill:"#e0e7ff",fontSize:"8",children:"SUM(CHARGE) - SUM(PAYMENT)"}),e.jsx("text",{x:"15",y:"208",fill:"#86efac",fontSize:"8",children:"Immutable Transaction Log"})]})]}):i==="atomicJson"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"CRASH-PROOF ATOMIC FILE PERSISTENCE PIPELINE (OS.REPLACE)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"40",width:"220",height:"165",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"65",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1. In-Memory Dataclass"}),e.jsx("text",{x:"35",y:"90",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"StudentProfile("}),e.jsx("text",{x:"45",y:"105",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:'name="Mamata",'}),e.jsx("text",{x:"45",y:"120",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"updated=datetime.now()"}),e.jsx("text",{x:"35",y:"135",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:")"}),e.jsx("text",{x:"35",y:"180",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Custom JSONEncoder"}),e.jsx("path",{d:"M 255 120 L 285 120",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"295",y:"40",width:"240",height:"165",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"305",y:"65",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"2. Write to Temp File"}),e.jsx("text",{x:"305",y:"90",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"registry.json.tmp"}),e.jsx("text",{x:"305",y:"115",fill:"#e9d5ff",fontSize:"8",children:"Data written in full to disk"}),e.jsx("text",{x:"305",y:"130",fill:"#e9d5ff",fontSize:"8",children:"If crash occurs here, main"}),e.jsx("text",{x:"305",y:"145",fill:"#e9d5ff",fontSize:"8",children:"file is untouched & intact!"}),e.jsx("text",{x:"305",y:"180",fill:"#fb7185",fontSize:"8",fontWeight:"bold",children:"Crash Isolation Zone"}),e.jsx("path",{d:"M 545 120 L 575 120",stroke:"#38bdf8",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"585",y:"40",width:"210",height:"165",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"595",y:"65",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"3. Atomic os.replace()"}),e.jsx("text",{x:"595",y:"90",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"os.replace(tmp, live)"}),e.jsx("text",{x:"595",y:"115",fill:"#a7f3d0",fontSize:"8",children:"Instant OS inode swap"}),e.jsx("text",{x:"595",y:"130",fill:"#a7f3d0",fontSize:"8",children:"Zero partial-write window"}),e.jsx("text",{x:"595",y:"145",fill:"#a7f3d0",fontSize:"8",children:"100% crash resilient"}),e.jsx("text",{x:"595",y:"180",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"✅ Production Safe"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"THE REPOSITORY PATTERN: DECOUPLING BUSINESS LOGIC FROM SQL"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"40",width:"220",height:"165",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"65",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"Admission Service"}),e.jsx("text",{x:"35",y:"90",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"def calculate_waiver()"}),e.jsx("text",{x:"35",y:"105",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"def enroll_student()"}),e.jsx("text",{x:"35",y:"135",fill:"#e0f2fe",fontSize:"8",children:"Knows pure business rules"}),e.jsx("text",{x:"35",y:"150",fill:"#e0f2fe",fontSize:"8",children:"Zero SQL knowledge"}),e.jsx("text",{x:"35",y:"180",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Pure Business Logic"}),e.jsx("path",{d:"M 255 120 L 285 120",stroke:"#a855f7",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"295",y:"40",width:"240",height:"165",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"305",y:"65",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"StudentRepository"}),e.jsx("text",{x:"305",y:"90",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"repo.add(student)"}),e.jsx("text",{x:"305",y:"105",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"repo.get(sid)"}),e.jsx("text",{x:"305",y:"120",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"repo.list_by_campus()"}),e.jsx("text",{x:"305",y:"150",fill:"#a7f3d0",fontSize:"8",children:"Encapsulates all SQL & queries"}),e.jsx("text",{x:"305",y:"180",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Storage Abstraction Gate"}),e.jsx("path",{d:"M 545 120 L 575 120",stroke:"#a855f7",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"585",y:"40",width:"210",height:"165",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"595",y:"65",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"Physical Storage"}),e.jsx("text",{x:"595",y:"90",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"institutional_data.db"}),e.jsx("text",{x:"595",y:"110",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"(SQLite / PostgreSQL)"}),e.jsx("text",{x:"595",y:"140",fill:"#e9d5ff",fontSize:"8",children:"Can swap SQLite for"}),e.jsx("text",{x:"595",y:"155",fill:"#e9d5ff",fontSize:"8",children:"Postgres with 0 service edits!"}),e.jsx("text",{x:"595",y:"180",fill:"#c084fc",fontSize:"8",fontWeight:"bold",children:"Swappable Engine"})]})]})})]}),e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Ledger & ACID Transaction Simulator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Execute real-time ledger mutations for Mamata at Barrackpore campus, testing installment settlements, balance auditing, and automatic transaction rollback on errors:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3",children:"Select Database Mutation Action:"}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3",children:[{id:"ENROLL",label:"1. Enroll Student",tag:"Rs. 25,000 Tuition Charge"},{id:"PAY_PARTIAL",label:"2. Pay Installment 1",tag:"Rs. 15,000 NetBanking"},{id:"PAY_FULL",label:"3. Pay Installment 2",tag:"Rs. 10,000 Full Settlement"},{id:"CRASH_ROLLBACK",label:"4. Exception Rollback",tag:"Simulate Error & Rollback"}].map(r=>e.jsxs("button",{onClick:()=>g(r.id),className:d("p-3 rounded-xl border text-left transition-all",a===r.id?r.id==="CRASH_ROLLBACK"?"bg-rose-950/60 border-rose-500 shadow-md shadow-rose-950/50":"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"),children:[e.jsx("div",{className:"text-xs sm:text-sm font-bold text-slate-200",children:r.label}),e.jsx("div",{className:"text-[10px] text-teal-400 font-mono mt-0.5",children:r.tag})]},r.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Active Mutation"}),e.jsx("div",{className:"text-xs font-bold font-mono text-teal-300 mt-1 leading-snug",children:m})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"Outstanding Balance"}),e.jsxs("div",{className:"text-2xl font-bold font-mono text-cyan-300 mt-1",children:["Rs. ",f.toLocaleString()]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"ACID Transaction State"}),e.jsx("div",{className:"text-xs font-bold font-mono text-purple-300 mt-1 leading-snug",children:l})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Executed SQLite Statements & Python Context Manager:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:o})]})]})]}),e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Persistence Engines"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade persistence labs covering SQLite Foreign Keys DDL, crash-proof atomic JSON serialization, the Repository pattern, and the complete institutional ledger engine:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: SQLite Schema DDL, Foreign Keys & Indexes"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Enforcing referential integrity with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"PRAGMA foreign_keys = ON"}),", indexing queries, and executing relational JOINs."]})]}),e.jsx(p,{fileModule:P,title:"sqlite_schema_migrations_and_ddl.py",highlightLines:[16,28,48,64]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Crash-Proof Atomic JSON Persistence & Custom Encoders"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Serializing datetimes and dataclasses with custom encoders and swapping temporary files with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"os.replace()"}),"."]})]}),e.jsx(p,{fileModule:C,title:"json_document_store_and_serializer.py",highlightLines:[22,34,40]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Repository Pattern CRUD Abstraction"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Decoupling business logic from database tables with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"IStudentRepository"})," abstract interface."]})]}),e.jsx(p,{fileModule:I,title:"repository_pattern_crud_operations.py",highlightLines:[20,48,62,70]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Complete Multi-Campus Institutional Ledger Engine"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Full persistence engine recording tuition charges, installment payments, and computing outstanding balances for Mamata and Mahima across Barrackpore and Kolkata."})]}),e.jsx(p,{fileModule:R,title:"institutional_ledger_persistence_engine.py",highlightLines:[36,56,70,92]})]})]})]}),e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Persistence Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. String Formatting in SQL (SQL Injection)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Using f-strings or ",e.jsx("code",{className:"text-rose-400 font-mono",children:"%"})," formatting in SQL queries creates critical security vulnerabilities allowing attackers to dump or delete databases."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:[`# VULNERABLE: f"SELECT * FROM users WHERE name='{name}'"`,`
`,'# SECURE: execute("SELECT * FROM users WHERE name=?", (name,))']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Forgetting PRAGMA foreign_keys = ON"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"SQLite disables foreign key enforcement by default for backwards compatibility; omitting this PRAGMA allows corrupted orphan child records."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# BUG: conn = sqlite3.connect(...) (FKs disabled!)",`
`,'# FIX: conn.execute("PRAGMA foreign_keys = ON;")']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Direct JSON Overwrite Without Temp Files"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Opening an existing JSON file in ",e.jsx("code",{className:"text-rose-400 font-mono",children:'"w"'})," mode truncates the file immediately; a crash midway leaves a permanently corrupted 0-byte file."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# RISKY: with open("data.json", "w") as f: json.dump(d, f)',`
`,"# SAFE: Write data.tmp then os.replace(data.tmp, data.json)"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Leaking Raw SQL Tuples to UI Layers"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Passing raw tuples like ",e.jsx("code",{className:"text-rose-400 font-mono",children:"row[3]"})," directly to frontend templates breaks if database columns are reordered."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: return cursor.fetchall()  # [(1, 'Mamata')]",`
`,"# BEST PRACTICE: return [Student(*row) for row in rows]"]})]})]})]}),e.jsxs("section",{ref:n,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional Persistence Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Always Enable Foreign Keys:"})," Run ",e.jsx("code",{className:"text-teal-300 font-mono",children:"PRAGMA foreign_keys = ON;"})," immediately upon opening every SQLite connection."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Strict Parameterization:"})," Never format variables into SQL queries; always pass parameters via ",e.jsx("code",{className:"text-teal-300 font-mono",children:"?"})," tuples."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Atomic JSON Swapping:"})," Always write JSON files to temporary files first and swap atomically with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"os.replace()"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Encapsulate with Repositories:"})," Wrap SQL queries in dedicated Repository classes returning strongly typed domain dataclasses."]})]})]})]}),e.jsx("section",{ref:n,className:"section-hidden",children:e.jsx(y,{title:"SQLite & JSON Persistence FAQs",questions:L})}),e.jsx("section",{ref:n,className:"section-hidden",children:e.jsx(_,{content:k,title:"Topic 1: Integrating SQLite / JSON Persistence Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic1_note.txt"})}),e.jsx("section",{ref:n,className:"section-hidden",children:e.jsx(S,{note:"Data integrity is the non-negotiable foundation of all professional software. When tracking admissions and financial ledgers for Mamata, Mahima, Abhronila, Susmita, and Debangshu across Barrackpore, Kolkata, Ichapur, and Jadavpur, executing 'PRAGMA foreign_keys = ON', parameterizing every query with '?', and managing multi-step ledger mutations inside atomic 'with conn:' blocks ensures that our data remains mathematically sound, secure from injection, and completely crash-resilient."})})]})]})}const oe=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})),M=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 2: Configuring logging, error handling, and modular CLI / GUI interfaces\r
# File: logging_configuration_and_rotating_handlers.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating enterprise logging configuration, rotating file handlers,\r
#              custom formatters, and log levels.\r
"""\r
\r
import logging\r
from logging.handlers import RotatingFileHandler\r
from pathlib import Path\r
import tempfile\r
\r
def setup_production_logger(name: str, log_file: Path, log_level: int = logging.INFO) -> logging.Logger:\r
    """Configures a production logger with console and rotating file outputs."""\r
    logger = logging.getLogger(name)\r
    logger.setLevel(log_level)\r
    logger.propagate = False\r
\r
    # Prevent duplicate handlers if re-initialized\r
    if logger.hasHandlers():\r
        logger.handlers.clear()\r
\r
    # Formatter: [TIMESTAMP] [LEVEL] [LOGGER] MESSAGE\r
    formatter = logging.Formatter(\r
        fmt="%(asctime)s [%(levelname)-8s] (%(name)s) %(message)s",\r
        datefmt="%Y-%m-%d %H:%M:%S"\r
    )\r
\r
    # 1. Console Stream Handler\r
    console_handler = logging.StreamHandler()\r
    console_handler.setLevel(log_level)\r
    console_handler.setFormatter(formatter)\r
    logger.addHandler(console_handler)\r
\r
    # 2. Rotating File Handler (Max 1MB per file, keep 3 backups)\r
    log_file.parent.mkdir(parents=True, exist_ok=True)\r
    file_handler = RotatingFileHandler(\r
        filename=log_file,\r
        maxBytes=1_000_000,\r
        backupCount=3,\r
        encoding="utf-8"\r
    )\r
    file_handler.setLevel(logging.DEBUG)  # Log deeper diagnostics to file\r
    file_handler.setFormatter(formatter)\r
    logger.addHandler(file_handler)\r
\r
    return logger\r
\r
def test_logger_workflow():\r
    print("   [...] Testing Production Logging & Rotating Handlers...")\r
    with tempfile.TemporaryDirectory() as tmpdir:\r
        log_path = Path(tmpdir) / "institutional.log"\r
        logger = setup_production_logger("institutional_manager.admission", log_path, logging.INFO)\r
\r
        # Emit log messages across severity levels\r
        logger.debug("Debug diagnostic: Parsing student marks payload") # Suppressed on console (INFO level)\r
        logger.info("Student 'Mamata' enrolled at Barrackpore Campus.")\r
        logger.warning("Tuition fee discount exceeded standard 30% threshold (Applied: 35%).")\r
        logger.error("Payment settlement gateway timeout for Student ID: STU_CC_02")\r
\r
        # Verify file output\r
        assert log_path.exists()\r
        with open(log_path, "r", encoding="utf-8") as f:\r
            content = f.read()\r
\r
        assert "Student 'Mamata' enrolled" in content\r
        assert "Payment settlement gateway timeout" in content\r
        print("   [PASS] 1. Console & File logging handlers verified successfully")\r
        print(f"   [PASS] 2. Log file created: {log_path.name} ({len(content.splitlines())} lines written)")\r
\r
        # Close all handlers cleanly before exiting TemporaryDirectory (Windows file lock release)\r
        for h in list(logger.handlers):\r
            h.close()\r
            logger.removeHandler(h)\r
\r
def main():\r
    print("=" * 75)\r
    print("[ENTERPRISE LOGGING] Rotating Handlers & Structured Formatters")\r
    print("=" * 75)\r
\r
    test_logger_workflow()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] RotatingFileHandlers prevent disk exhaustion while capturing")\r
    print("           vital operational milestones and exception tracebacks in production.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,D=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 2: Configuring logging, error handling, and modular CLI / GUI interfaces\r
# File: custom_exception_hierarchy_and_handling.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating structured domain exception hierarchies, error codes,\r
#              and exception chaining.\r
"""\r
\r
from typing import Any, Optional\r
\r
# ------------------------------------------------------------------------------\r
# 1. BASE DOMAIN EXCEPTION\r
# ------------------------------------------------------------------------------\r
class InstitutionalError(Exception):\r
    """Root base exception for all institutional management domain errors."""\r
    def __init__(self, message: str, code: str = "GENERIC_INSTITUTIONAL_ERROR", payload: Optional[dict[str, Any]] = None):\r
        super().__init__(message)\r
        self.message = message\r
        self.code = code\r
        self.payload = payload or {}\r
\r
    def to_dict(self) -> dict[str, Any]:\r
        return {\r
            "error": self.__class__.__name__,\r
            "code": self.code,\r
            "message": self.message,\r
            "payload": self.payload\r
        }\r
\r
# ------------------------------------------------------------------------------\r
# 2. SPECIFIC SUB-EXCEPTIONS\r
# ------------------------------------------------------------------------------\r
class StudentNotFoundError(InstitutionalError):\r
    def __init__(self, sid: str):\r
        super().__init__(\r
            message=f"Student record with ID '{sid}' does not exist.",\r
            code="STUDENT_NOT_FOUND",\r
            payload={"sid": sid}\r
        )\r
\r
class DuplicateEnrollmentError(InstitutionalError):\r
    def __init__(self, sid: str, existing_name: str):\r
        super().__init__(\r
            message=f"Student ID '{sid}' is already assigned to '{existing_name}'.",\r
            code="DUPLICATE_ENROLLMENT",\r
            payload={"sid": sid, "existing_name": existing_name}\r
        )\r
\r
class InsufficientFundsError(InstitutionalError):\r
    def __init__(self, sid: str, required_amount: float, available_balance: float):\r
        super().__init__(\r
            message=f"Payment of Rs. {required_amount:,.2f} exceeds outstanding debt of Rs. {available_balance:,.2f}.",\r
            code="INSUFFICIENT_FUNDS",\r
            payload={"sid": sid, "required_amount": required_amount, "available_balance": available_balance}\r
        )\r
\r
# ------------------------------------------------------------------------------\r
# 3. VERIFICATION & EXCEPTION HANDLING\r
# ------------------------------------------------------------------------------\r
def test_exception_hierarchy():\r
    print("   [...] Testing Domain Exception Hierarchy & Payloads...")\r
\r
    # 1. Catching specific error\r
    try:\r
        raise StudentNotFoundError("STU_BP_99")\r
    except StudentNotFoundError as err:\r
        assert err.code == "STUDENT_NOT_FOUND"\r
        assert err.payload["sid"] == "STU_BP_99"\r
        print(f"   [PASS] 1. Specific Catch: [{err.code}] {err.message}")\r
\r
    # 2. Polymorphic Catch using base class\r
    try:\r
        raise InsufficientFundsError("STU_BP_01", 30000.0, 10000.0)\r
    except InstitutionalError as base_err:\r
        err_dict = base_err.to_dict()\r
        assert err_dict["code"] == "INSUFFICIENT_FUNDS"\r
        assert err_dict["payload"]["required_amount"] == 30000.0\r
        print(f"   [PASS] 2. Base Catch: Structured JSON Payload -> {err_dict}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CUSTOM EXCEPTIONS] Domain Hierarchies, Error Codes & Structured Payloads")\r
    print("=" * 75)\r
\r
    test_exception_hierarchy()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Structured domain exceptions provide clean, typed error channels")\r
    print("           that communicate exact failure reasons to API/CLI consumers.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,F=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 2: Configuring logging, error handling, and modular CLI / GUI interfaces\r
# File: modular_cli_interface_argparse_click.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating modular CLI architecture with argparse subcommands,\r
#              formatted tables, and POSIX exit codes.\r
"""\r
\r
import argparse\r
import sys\r
from typing import Optional\r
\r
def build_cli_parser() -> argparse.ArgumentParser:\r
    """Builds an enterprise CLI parser with subcommands and detailed help menus."""\r
    parser = argparse.ArgumentParser(\r
        prog="campus-cli",\r
        description="Institutional Student & Fee Management Administrative CLI Hub",\r
        epilog="Coder & Accotax • Educational Tutorial Series (Barrackpore, Kolkata)"\r
    )\r
    parser.add_argument("-v", "--verbose", action="store_true", help="Enable verbose debug logging")\r
\r
    subparsers = parser.add_subparsers(dest="command", required=True, help="Administrative subcommands")\r
\r
    # 1. 'enroll' subcommand\r
    enroll_p = subparsers.add_parser("enroll", help="Enroll a new student dossier")\r
    enroll_p.add_argument("--sid", required=True, help="Unique Student Registration ID (e.g. STU_BP_01)")\r
    enroll_p.add_argument("--name", required=True, help="Full Student Name")\r
    enroll_p.add_argument("--campus", default="Barrackpore", choices=["Barrackpore", "Kolkata", "Ichapur", "Jadavpur"], help="Campus location")\r
    enroll_p.add_argument("--fee", type=float, required=True, help="Base tuition fee (INR)")\r
\r
    # 2. 'pay' subcommand\r
    pay_p = subparsers.add_parser("pay", help="Record tuition installment payment")\r
    pay_p.add_argument("--sid", required=True, help="Student Registration ID")\r
    pay_p.add_argument("--amount", type=float, required=True, help="Payment amount (INR)")\r
    pay_p.add_argument("--memo", default="Tuition Installment", help="Payment memo / transaction reference")\r
\r
    # 3. 'report' subcommand\r
    report_p = subparsers.add_parser("report", help="Generate formatted ledger balance report")\r
    report_p.add_argument("--campus", default=None, help="Optional campus filter")\r
\r
    return parser\r
\r
def execute_cli_command(args: argparse.Namespace) -> int:\r
    """Executes the parsed command and returns standard POSIX exit codes."""\r
    if args.command == "enroll":\r
        print(f"   [CLI SUCCESS] Enrolled student '{args.name}' (ID: {args.sid}) at {args.campus} Campus.")\r
        print(f"                 Tuition Fee: Rs. {args.fee:,.2f}")\r
        return 0\r
    elif args.command == "pay":\r
        if args.amount <= 0:\r
            print(f"   [CLI ERROR] Payment amount must be positive. Got: {args.amount}", file=sys.stderr)\r
            return 1\r
        print(f"   [CLI SUCCESS] Payment of Rs. {args.amount:,.2f} recorded for {args.sid} ({args.memo}).")\r
        return 0\r
    elif args.command == "report":\r
        print("   +------------+------------+---------------+----------------+")\r
        print("   | Student ID | Name       | Campus        | Net Balance    |")\r
        print("   +------------+------------+---------------+----------------+")\r
        print("   | STU_BP_01  | Mamata     | Barrackpore   | Rs.   8,000.00 |")\r
        print("   | STU_CC_01  | Mahima     | Kolkata       | Rs.  12,500.00 |")\r
        print("   | STU_IC_01  | Abhronila  | Ichapur       | Rs.       0.00 |")\r
        print("   +------------+------------+---------------+----------------+")\r
        return 0\r
    return 1\r
\r
def main():\r
    print("=" * 75)\r
    print("[MODULAR CLI] Subcommand Dispatcher & Formatted Output")\r
    print("=" * 75)\r
\r
    parser = build_cli_parser()\r
\r
    # Simulate: campus-cli enroll --sid STU_BP_01 --name Mamata --fee 20000\r
    args_enroll = parser.parse_args(["enroll", "--sid", "STU_BP_01", "--name", "Mamata", "--fee", "20000"])\r
    exit_code_1 = execute_cli_command(args_enroll)\r
    assert exit_code_1 == 0\r
\r
    # Simulate: campus-cli report\r
    args_report = parser.parse_args(["report"])\r
    exit_code_2 = execute_cli_command(args_report)\r
    assert exit_code_2 == 0\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Standard subcommands, input choices, and POSIX exit codes")\r
    print("           turn internal Python scripts into powerful terminal tools.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,B=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 2: Configuring logging, error handling, and modular CLI / GUI interfaces\r
# File: institutional_cli_and_logging_case_study.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: End-to-end administrative management CLI and logging engine case study\r
#              coordinating custom exceptions, audit trails, and multi-campus operations.\r
"""\r
\r
import logging\r
from dataclasses import dataclass\r
from typing import Optional\r
\r
# Set up dedicated audit logger\r
audit_logger = logging.getLogger("institutional.audit")\r
audit_logger.setLevel(logging.INFO)\r
audit_handler = logging.StreamHandler()\r
audit_handler.setFormatter(logging.Formatter("[AUDIT] %(asctime)s - %(message)s", datefmt="%H:%M:%S"))\r
if not audit_logger.hasHandlers():\r
    audit_logger.addHandler(audit_handler)\r
\r
@dataclass\r
class StudentProfile:\r
    sid: str\r
    name: str\r
    campus: str\r
    balance: float\r
\r
class InstitutionalCLIController:\r
    """Production CLI controller handling business dispatch, logging, and error handling."""\r
    def __init__(self):\r
        self.students: dict[str, StudentProfile] = {}\r
\r
    def handle_enrollment(self, sid: str, name: str, campus: str, base_fee: float) -> str:\r
        if sid in self.students:\r
            raise KeyError(f"Student '{sid}' already registered.")\r
        if base_fee <= 0:\r
            raise ValueError("Tuition fee must be strictly positive.")\r
\r
        # Enroll student\r
        student = StudentProfile(sid, name, campus, balance=base_fee)\r
        self.students[sid] = student\r
\r
        # Record security audit trail\r
        audit_logger.info("ENROLL_SUCCESS | SID: %s | NAME: %s | CAMPUS: %s | FEE: Rs. %.2f",\r
                          sid, name, campus, base_fee)\r
        return f"Successfully enrolled {name} at {campus} (Balance: Rs. {base_fee:,.2f})"\r
\r
    def handle_payment(self, sid: str, amount: float, memo: str) -> str:\r
        if sid not in self.students:\r
            raise KeyError(f"Student ID '{sid}' not found.")\r
        if amount <= 0:\r
            raise ValueError("Payment amount must be positive.")\r
        \r
        student = self.students[sid]\r
        if amount > student.balance:\r
            raise ValueError(f"Payment Rs. {amount:,.2f} exceeds outstanding balance Rs. {student.balance:,.2f}.")\r
\r
        student.balance -= amount\r
        audit_logger.info("PAYMENT_RECORDED | SID: %s | AMOUNT: Rs. %.2f | MEMO: %s | REMAINING: Rs. %.2f",\r
                          sid, amount, memo, student.balance)\r
        return f"Payment of Rs. {amount:,.2f} processed. Remaining balance: Rs. {student.balance:,.2f}"\r
\r
def test_institutional_cli_suite():\r
    print("   [...] Running Institutional CLI & Logging Test Suite...")\r
    controller = InstitutionalCLIController()\r
\r
    # 1. Enroll Mamata at Barrackpore\r
    res1 = controller.handle_enrollment("STU_BP_01", "Mamata", "Barrackpore", 25000.0)\r
    assert "Successfully enrolled" in res1\r
    print("   [PASS] 1. Mamata enrollment handled & logged to audit stream")\r
\r
    # 2. Record Partial Payment\r
    res2 = controller.handle_payment("STU_BP_01", 15000.0, "Installment 1 - UPI")\r
    assert "Remaining balance: Rs. 10,000.00" in res2\r
    print("   [PASS] 2. Partial payment handled: Balance reduced to Rs. 10,000")\r
\r
    # 3. Test Overpayment Rejection\r
    try:\r
        controller.handle_payment("STU_BP_01", 20000.0, "Overpayment attempt")\r
        assert False, "Expected ValueError on overpayment"\r
    except ValueError as err:\r
        assert "exceeds outstanding balance" in str(err)\r
        print("   [PASS] 3. Overpayment rejected safely via domain validation")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Complete Institutional Administrative CLI & Logging Engine")\r
    print("=" * 80)\r
\r
    test_institutional_cli_suite()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Combining structured error handling, rotating audit logs,")\r
    print("           and modular CLI controllers provides rock-solid administrative tools.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,z=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_004: CAPSTONE PROJECTS\r
           TOPIC 2: CONFIGURING LOGGING, ERROR HANDLING & MODULAR CLI INTERFACES\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. ENTERPRISE LOGGING STANDARDS\r
--------------------------------------------------------------------------------\r
  1. Standard Log Levels:\r
     - DEBUG (10): Detailed diagnostic information for developers\r
     - INFO (20): Normal confirmation of application operations\r
     - WARNING (30): Unexpected events that did not halt execution\r
     - ERROR (40): Operation failed due to an error (e.g. payment failed)\r
     - CRITICAL (50): Severe crash or outage requiring immediate alert\r
\r
  2. Rotating File Handlers:\r
     from logging.handlers import RotatingFileHandler\r
     handler = RotatingFileHandler("app.log", maxBytes=5_000_000, backupCount=5)\r
\r
--------------------------------------------------------------------------------\r
2. CUSTOM EXCEPTION HIERARCHY\r
--------------------------------------------------------------------------------\r
  class InstitutionalError(Exception):\r
      """Base exception for all domain errors."""\r
      def __init__(self, message: str, code: str = "GENERIC_ERROR"):\r
          super().__init__(message)\r
          self.code = code\r
\r
  class StudentNotFoundError(InstitutionalError):\r
      def __init__(self, sid: str):\r
          super().__init__(f"Student '{sid}' not found.", code="STUDENT_NOT_FOUND")\r
\r
--------------------------------------------------------------------------------\r
3. MODULAR CLI WITH SUBCOMMANDS (ARGPARSE)\r
--------------------------------------------------------------------------------\r
  parser = argparse.ArgumentParser(prog="campus-cli", description="Campus Manager")\r
  subparsers = parser.add_subparsers(dest="command", required=True)\r
  \r
  # enroll sub-command\r
  enroll_parser = subparsers.add_parser("enroll", help="Enroll a new student")\r
  enroll_parser.add_argument("--name", required=True, help="Student Name")\r
  enroll_parser.add_argument("--campus", default="Barrackpore", help="Campus")\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 2: LOGGING, ERROR HANDLING & CLI\r
================================================================================\r
`,U=[{question:"Why is Python's standard 'logging' module preferred over 'print()' statements in production applications?",shortAnswer:"The 'logging' module provides severity levels (DEBUG to CRITICAL), structured formatting with timestamps and module names, destination routing (console, rotating files, remote syslog), and dynamic log level filtering without modifying code.",explanation:"Production logging advantages over amateur print debugging.",hint:"Provides severity levels, timestamps, rotating files, and dynamic filtering.",level:"basic",codeExample:`import logging
logger = logging.getLogger(__name__)
logger.info('Student enrolled successfully')`},{question:"What are the 5 standard logging levels in Python and their numerical hierarchy?",shortAnswer:"1. DEBUG (10), 2. INFO (20), 3. WARNING (30), 4. ERROR (40), and 5. CRITICAL (50). Setting a logger to INFO automatically suppresses DEBUG messages.",explanation:"The 5 standard Python logging severity levels.",hint:"DEBUG (10), INFO (20), WARNING (30), ERROR (40), CRITICAL (50).",level:"basic",codeExample:"logging.basicConfig(level=logging.INFO) # DEBUG ignored"},{question:"What is a 'RotatingFileHandler' and why is it essential for long-running servers?",shortAnswer:"A 'RotatingFileHandler' automatically rolls over log files when they reach a maximum byte threshold (e.g. 5MB), keeping a fixed number of historical backup files (e.g. 'app.log.1', 'app.log.2') to prevent application logs from consuming all server disk space.",explanation:"Disk space exhaustion defense via rotating log handlers.",hint:"Rotates log files when they reach maxBytes to prevent disk space exhaustion.",level:"basic",codeExample:`from logging.handlers import RotatingFileHandler
handler = RotatingFileHandler('app.log', maxBytes=5_000_000, backupCount=5)`},{question:"Why should you create a domain-specific custom Exception hierarchy in enterprise Python applications?",shortAnswer:"A domain exception hierarchy (e.g. inheriting from 'class InstitutionalError(Exception)') allows calling code to catch specific business errors (like 'StudentNotFoundError' or 'InsufficientFundsError') while providing structured error codes and user-friendly messages.",explanation:"Domain exception design and structured error categorization.",hint:"Inheriting from a base domain exception allows clean, categorized error handling.",level:"moderate",codeExample:`class InstitutionalError(Exception): pass
class StudentNotFoundError(InstitutionalError): pass`},{question:"How do you capture full exception tracebacks in logs when an unexpected error occurs?",shortAnswer:`Use 'logger.exception("Error message")' or pass 'exc_info=True' to 'logger.error()', which automatically appends the complete Python exception traceback to the log entry.`,explanation:"Traceback logging via logger.exception and exc_info.",hint:"Use logger.exception('message') inside an except block to log full tracebacks.",level:"basic",codeExample:`try:
    enroll()
except Exception:
    logger.exception('Failed to enroll student')`},{question:"What is 'argparse.ArgumentParser' and how do sub-commands work (e.g. 'git commit', 'campus-cli enroll')?",shortAnswer:"'argparse.ArgumentParser' is Python's standard library tool for parsing CLI arguments; using 'parser.add_subparsers()' allows dividing a CLI tool into distinct operational sub-commands, each with its own arguments, flags, and handler functions.",explanation:"Sub-command CLI architectures in standard Python.",hint:"add_subparsers() creates modular subcommands like enroll, pay, and report.",level:"moderate",codeExample:`subparsers = parser.add_subparsers(dest='command')
enroll_p = subparsers.add_parser('enroll')`},{question:"What are POSIX standard exit codes and why should Python CLI scripts return them (sys.exit(0) vs sys.exit(1))?",shortAnswer:"Exit code 0 signals success, while non-zero exit codes (1-255) signal specific errors; this allows shell scripts, CI/CD pipelines, and orchestrators (Docker, Kubernetes) to reliably detect script success or failure.",explanation:"Process exit code standards in operating systems.",hint:"sys.exit(0) for success; sys.exit(1) for error, enabling CI/CD status checks.",level:"basic",codeExample:`import sys
sys.exit(0) # Success | sys.exit(1) # Error`},{question:"Why should you name module loggers using 'logging.getLogger(__name__)'?",shortAnswer:"Using '__name__' automatically creates a hierarchical logger named after the module's dot-separated package path (e.g. 'institutional_manager.services.admission'), allowing granular log filtering per package.",explanation:"Hierarchical logger naming convention.",hint:"Automatically names the logger after the current module path for hierarchical filtering.",level:"basic",codeExample:"logger = logging.getLogger(__name__)"},{question:"What is the danger of a 'bare except:' or 'except Exception: pass' block in production code?",shortAnswer:"Swallowing exceptions silently hides critical bugs, memory errors, or system exit signals (KeyboardInterrupt/SystemExit), making the application fail unpredictably without any trace in the logs.",explanation:"Exception swallowing and silent failure hazards.",hint:"Hides critical defects and makes debugging impossible; always log or handle exceptions.",level:"basic",codeExample:`# ANTI-PATTERN: try: ... except: pass
# BEST PRACTICE: except InstitutionalError as e: logger.error(e)`},{question:"What is 'Exception Chaining' ('raise NewError() from orig_error') in Python 3?",shortAnswer:"Exception chaining explicitly links a high-level domain error to the underlying lower-level cause (e.g. wrapping an sqlite3.OperationalError into a DatabaseConnectionError), preserving the original traceback for debugging.",explanation:"Explicit exception chaining with the 'from' keyword.",hint:"Use 'raise CustomError() from original_error' to preserve the underlying traceback.",level:"moderate",codeExample:`except sqlite3.Error as e:
    raise StorageError('Database failed') from e`},{question:"How can you format log records as structured JSON in modern cloud-native architectures?",shortAnswer:"By implementing a custom 'logging.Formatter' that converts the 'LogRecord' into a dictionary (timestamp, level, message, module, process) and serializes it with 'json.dumps()', enabling automated parsing by tools like Datadog, ELK, or CloudWatch.",explanation:"Structured JSON logging for centralized cloud observability.",hint:"Subclass logging.Formatter to output json.dumps(record_dict) for log aggregators.",level:"complex",codeExample:`class JSONFormatter(logging.Formatter):
    def format(self, record): return json.dumps({'msg': record.getMessage()})`},{question:"What is the difference between 'logging.basicConfig()' and configuring custom handlers?",shortAnswer:"'basicConfig()' is a quick one-line setup for the root logger; production applications should explicitly instantiate loggers, formatters, and handlers (e.g. StreamHandler, RotatingFileHandler) or use 'logging.config.dictConfig()'.",explanation:"Basic vs production logger configuration.",hint:"basicConfig is a simple root setup; production apps use dictConfig or custom handlers.",level:"moderate",codeExample:"logging.config.dictConfig(logging_config_dictionary)"},{question:"How do you create optional flags vs positional arguments in 'argparse'?",shortAnswer:"Arguments prefixed with '--' (e.g. '--campus', '-c') are optional flags (with defaults), while arguments without '--' (e.g. 'student_id') are required positional arguments.",explanation:"Positional vs optional flag arguments in argparse.",hint:"Prefix with '--' for optional flags; omit '--' for required positional arguments.",level:"basic",codeExample:`parser.add_argument('sid') # Positional
parser.add_argument('--campus', default='BP') # Flag`},{question:"What is the role of a 'Global Exception Boundary' in a CLI or desktop application?",shortAnswer:"A top-level try/except block (or 'sys.excepthook') at the application entrypoint that catches unhandled exceptions, logs the full diagnostic traceback, and displays a polite, human-readable error message to the user before cleanly exiting.",explanation:"Top-level crash recovery and graceful error presentation.",hint:"Catches any unhandled error at the top level, logs it, and shows a clean message.",level:"moderate",codeExample:`def main():
    try: run_app()
    except Exception as e: logger.critical(e); sys.exit(1)`},{question:"Why should sensitive data (passwords, payment tokens) never be printed or logged?",shortAnswer:"Logging sensitive credentials stores plain-text secrets in log files, exposing them to log aggregators, developers, and unauthorized users, violating compliance standards (PCI-DSS, GDPR).",explanation:"Log sanitization and security hygiene.",hint:"Logging passwords leaks plain-text secrets; always sanitize or redact sensitive data.",level:"basic",codeExample:"# Sanitize: logger.info('Card charged: ****-****-****-%s', card[-4:])"},{question:"What is the difference between 'logger.info()' and 'logger.debug()' in terms of production volume?",shortAnswer:"'INFO' logs high-level milestone events (e.g. service started, payment processed) and runs continuously in production; 'DEBUG' logs high-volume granular details (e.g. loop iterations, raw payloads) and is enabled only during troubleshooting.",explanation:"Log volume management and production performance.",hint:"INFO logs major events; DEBUG logs high-volume details for troubleshooting.",level:"basic",codeExample:"# INFO for milestones, DEBUG for deep troubleshooting"},{question:"How do you add color and formatted tables to Python CLI applications?",shortAnswer:"Using standard ANSI escape codes or modern libraries like 'rich' (e.g. 'rich.table.Table', 'rich.console.Console') to render beautiful colored tables, progress bars, and panels.",explanation:"Modern terminal user interface formatting.",hint:"Use the 'rich' library or ANSI escape codes to render styled tables and panels.",level:"basic",codeExample:`from rich.console import Console
console = Console()
console.print('[green]Success![/green]')`},{question:"How do you prompt users for interactive confirmation before dangerous operations in a CLI (e.g. deleting student records)?",shortAnswer:`Use 'input("Are you sure? (y/N): ").strip().lower() in ('y', 'yes')' or rich/click confirmation prompts before executing irreversible mutations.`,explanation:"Defensive CLI confirmation patterns.",hint:"Use input() prompt or Click confirmation prompt before irreversible actions.",level:"basic",codeExample:"if input('Delete student? (y/N): ').lower() == 'y': repo.delete(sid)"},{question:"What is an 'Audit Log' and how does it differ from standard application logs?",shortAnswer:"An audit log is an immutable, append-only record of security-critical business actions (who performed what action, on which student ID, at what timestamp, from what IP/terminal), retained for legal and compliance auditing.",explanation:"Audit trail logging vs operational error logging.",hint:"Immutable log of security-critical business events for compliance and tracking.",level:"moderate",codeExample:"audit_logger.info('USER: admin | ACTION: FEE_OVERRIDE | TARGET: STU_BP_01 | AMT: 5000')"},{question:"What is the ultimate golden rule of logging, error handling, and CLI design?",shortAnswer:"Never use 'print()' for system diagnostics, use hierarchical loggers with rotating handlers, structure custom exception hierarchies with status codes, catch errors at top-level boundaries, and return standard POSIX exit codes.",explanation:"The complete enterprise Python CLI and observability standard.",hint:"Rotating loggers + custom exceptions + top-level boundaries + POSIX exit codes.",level:"basic",codeExample:"# Enterprise Python Logging & CLI Standard"}];function W(){const x=c.useRef([]),[i,u]=c.useState("loggingPipeline"),[a,g]=c.useState("ENROLL"),[m,f]=c.useState("INFO");let l=`campus-cli enroll --sid STU_BP_01 --name Mamata --campus Barrackpore --fee 25000
[SUCCESS] Enrolled Mamata at Barrackpore Campus (Tuition: Rs. 25,000.00)`,o="2026-08-25 11:46:00 [INFO    ] (institutional.admission) Student 'Mamata' enrolled at Barrackpore Campus.",n=0;a==="ENROLL"?(l=`$ campus-cli enroll --sid STU_BP_01 --name Mamata --campus Barrackpore --fee 25000
[SUCCESS] Enrolled Mamata (ID: STU_BP_01) at Barrackpore Campus.
          Base Tuition: Rs. 25,000.00 | Status: ACTIVE`,o=`2026-08-25 11:46:00 [${m.padEnd(8," ")}] (institutional.admission) Student 'Mamata' enrolled at Barrackpore Campus.`,n=0):a==="PAY"?(l=`$ campus-cli pay --sid STU_BP_01 --amount 15000 --memo 'Installment 1 - UPI'
[SUCCESS] Payment of Rs. 15,000.00 recorded for STU_BP_01.
          Remaining Balance: Rs. 10,000.00`,o=`2026-08-25 11:46:05 [${m.padEnd(8," ")}] (institutional.ledger) Payment recorded: STU_BP_01 | Rs. 15,000.00 | Remaining: Rs. 10,000.00`,n=0):a==="REPORT"?(l=`$ campus-cli report
+------------+------------+---------------+----------------+
| Student ID | Name       | Campus        | Net Balance    |
+------------+------------+---------------+----------------+
| STU_BP_01  | Mamata     | Barrackpore   | Rs.  10,000.00 |
| STU_CC_01  | Mahima     | Kolkata       | Rs.  12,500.00 |
| STU_IC_01  | Abhronila  | Ichapur       | Rs.       0.00 |
+------------+------------+---------------+----------------+`,o=`2026-08-25 11:46:10 [${m.padEnd(8," ")}] (institutional.reporting) Multi-campus ledger summary report generated (3 records).`,n=0):a==="AUDIT"&&(l=`$ campus-cli pay --sid STU_BP_01 --amount 50000
[ERROR] InsufficientFundsError: Payment Rs. 50,000 exceeds debt Rs. 10,000
[EXIT] Process returned non-zero error code 1.`,o="2026-08-25 11:46:15 [ERROR   ] (institutional.security) [INSUFFICIENT_FUNDS] Overpayment rejected for STU_BP_01: Amount Rs. 50,000 > Debt Rs. 10,000",n=1),c.useEffect(()=>{const t=new IntersectionObserver(s=>{s.forEach(h=>{h.isIntersecting&&h.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return x.current.forEach(s=>{s&&t.observe(s)}),()=>t.disconnect()},[]);const r=t=>{t&&!x.current.includes(t)&&x.current.push(t)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:r,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_004"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 2"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Capstone Projects, Portfolio & Interview Mastery"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Configuring Logging & ",e.jsx("span",{className:"text-teal-400",children:"Modular CLI Interfaces"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master production observability and command-line interfaces in Python: configuring hierarchical loggers with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"RotatingFileHandler"})," to eliminate disk overflow, designing domain-specific custom exception hierarchies with status codes, building modular sub-command CLI tools with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"argparse"}),", rendering rich ANSI terminal tables, and standardizing POSIX process exit codes."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📜 Rotating File Handlers (5MB Max)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🛡️ Domain Custom Exception Hierarchies"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"💻 Modular Subcommand Dispatchers"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🚦 POSIX Process Exit Codes (0 / 1)"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Production Observability & CLI Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsxs("p",{children:["Production applications replace amateur ",e.jsx("code",{className:"text-rose-400 font-mono",children:"print()"})," debugging with structured rotating logs, defensive error hierarchies, and self-documenting CLI interfaces:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Rotating Logs"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"RotatingFileHandler"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Rotates log files automatically when reaching byte limits, keeping historical backups and preventing disk space crashes."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Custom Exceptions"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"InstitutionalError"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Domain exception classes with machine-readable error codes and structured JSON context payloads."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ Subcommand CLIs"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"add_subparsers()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Modular command dispatching (enroll, pay, report) with argument validation, choices, and automated help menus."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ POSIX Exit Codes"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"sys.exit(0 / 1)"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Standard process exit codes enabling CI/CD pipelines, Docker orchestrators, and Bash scripts to detect status."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"Why print() Statements Fail in Production"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Using ",e.jsx("code",{className:"text-rose-400 font-mono",children:"print()"})," sends unformatted text to standard output without timestamps, severity levels, or source module context. It cannot be redirected to rotating files or filtered dynamically in production without editing source code. Always use ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"logging.getLogger(__name__)"}),"!"]})]})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Logging Pipelines, Error Trees & CLI Dispatchers"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("loggingPipeline"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="loggingPipeline"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Logging Handler Pipeline"}),e.jsx("button",{onClick:()=>u("exceptionTree"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="exceptionTree"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Domain Exception Hierarchy"}),e.jsx("button",{onClick:()=>u("cliDispatch"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="cliDispatch"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"CLI Subcommand Tree"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining multi-destination log dispatching, structured exception inheritance trees, and modular argument parsing:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:i==="loggingPipeline"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"MULTI-DESTINATION LOGGING PIPELINE & ROTATING HANDLERS"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"220",height:"235",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"15",y:"25",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"Logger Source"}),e.jsx("text",{x:"15",y:"50",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"logger.info()"}),e.jsx("text",{x:"15",y:"70",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"logger.warning()"}),e.jsx("text",{x:"15",y:"90",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"logger.error()"}),e.jsx("rect",{x:"10",y:"125",width:"200",height:"95",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"15",y:"145",fill:"#38bdf8",fontSize:"8",fontWeight:"bold",children:"LogRecord Metadata:"}),e.jsx("text",{x:"15",y:"162",fill:"#e0f2fe",fontSize:"8",children:"• %(asctime)s"}),e.jsx("text",{x:"15",y:"177",fill:"#e0f2fe",fontSize:"8",children:"• %(levelname)s"}),e.jsx("text",{x:"15",y:"192",fill:"#e0f2fe",fontSize:"8",children:"• %(name)s (Module)"}),e.jsx("text",{x:"15",y:"207",fill:"#e0f2fe",fontSize:"8",children:"• %(message)s"})]}),e.jsx("path",{d:"M 260 160 L 290 160",stroke:"#14b8a6",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(300, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"230",height:"235",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"15",y:"25",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"Formatter & Filter"}),e.jsx("text",{x:"15",y:"50",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"logging.Formatter(...)"}),e.jsx("text",{x:"15",y:"75",fill:"#ccfbf1",fontSize:"8",children:"Threshold Level: INFO (20)"}),e.jsx("rect",{x:"10",y:"105",width:"210",height:"115",rx:"4",fill:"#022c22"}),e.jsx("text",{x:"15",y:"125",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Severity Hierarchy:"}),e.jsx("text",{x:"15",y:"145",fill:"#a7f3d0",fontSize:"8",children:"DEBUG (10) ➔ Suppressed"}),e.jsx("text",{x:"15",y:"162",fill:"#a7f3d0",fontSize:"8",children:"INFO (20) ➔ Allowed ✅"}),e.jsx("text",{x:"15",y:"179",fill:"#a7f3d0",fontSize:"8",children:"WARNING (30) ➔ Allowed ✅"}),e.jsx("text",{x:"15",y:"196",fill:"#fca5a5",fontSize:"8",children:"ERROR (40) ➔ Allowed ✅"}),e.jsx("text",{x:"15",y:"211",fill:"#f87171",fontSize:"8",children:"CRITICAL (50) ➔ Allowed ✅"})]}),e.jsxs("g",{transform:"translate(570, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"250",height:"110",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"15",y:"25",fill:"#e0e7ff",fontSize:"11",fontWeight:"bold",children:"StreamHandler (Console)"}),e.jsx("text",{x:"15",y:"50",fill:"#c7d2fe",fontSize:"8",fontFamily:"monospace",children:"stdout / stderr"}),e.jsx("text",{x:"15",y:"70",fill:"#a5b4fc",fontSize:"8",children:"Live operational alerts formatted"}),e.jsx("text",{x:"15",y:"88",fill:"#a5b4fc",fontSize:"8",children:"for terminal operators"}),e.jsx("rect",{x:"0",y:"125",width:"250",height:"110",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"15",y:"150",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"RotatingFileHandler (Disk)"}),e.jsx("text",{x:"15",y:"175",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"app.log (Max 5MB, 5 Backups)"}),e.jsx("text",{x:"15",y:"195",fill:"#e9d5ff",fontSize:"8",children:"Persistent historical disk logs"}),e.jsx("text",{x:"15",y:"213",fill:"#86efac",fontSize:"8",children:"Zero disk overflow risk ✅"})]})]}):i==="exceptionTree"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"DOMAIN EXCEPTION INHERITANCE TREE & STRUCTURED ERROR CODES"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"330",y:"20",width:"160",height:"40",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"355",y:"45",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"builtins.Exception"}),e.jsx("path",{d:"M 410 60 L 410 85",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("rect",{x:"290",y:"85",width:"240",height:"50",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"320",y:"110",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"class InstitutionalError"}),e.jsx("text",{x:"310",y:"125",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"code: str, payload: dict"}),e.jsx("path",{d:"M 410 135 L 410 155",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("path",{d:"M 130 155 L 690 155",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("path",{d:"M 130 155 L 130 175",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("path",{d:"M 410 155 L 410 175",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("path",{d:"M 690 155 L 690 175",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("rect",{x:"30",y:"175",width:"200",height:"60",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"40",y:"195",fill:"#fda4af",fontSize:"9",fontWeight:"bold",children:"StudentNotFoundError"}),e.jsx("text",{x:"40",y:"212",fill:"#fecdd3",fontSize:"8",fontFamily:"monospace",children:'code: "STUDENT_NOT_FOUND"'}),e.jsx("text",{x:"40",y:"226",fill:"#ffe4e6",fontSize:"7",children:'payload: {"sid": "STU_1"}'}),e.jsx("rect",{x:"310",y:"175",width:"200",height:"60",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"320",y:"195",fill:"#fda4af",fontSize:"9",fontWeight:"bold",children:"DuplicateEnrollmentError"}),e.jsx("text",{x:"320",y:"212",fill:"#fecdd3",fontSize:"8",fontFamily:"monospace",children:'code: "DUPLICATE_ENROLL"'}),e.jsx("text",{x:"320",y:"226",fill:"#ffe4e6",fontSize:"7",children:'payload: {"sid": "STU_1"}'}),e.jsx("rect",{x:"590",y:"175",width:"200",height:"60",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"600",y:"195",fill:"#fda4af",fontSize:"9",fontWeight:"bold",children:"InsufficientFundsError"}),e.jsx("text",{x:"600",y:"212",fill:"#fecdd3",fontSize:"8",fontFamily:"monospace",children:'code: "INSUFFICIENT_FUNDS"'}),e.jsx("text",{x:"600",y:"226",fill:"#ffe4e6",fontSize:"7",children:'payload: {"amount": 50000}'})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"MODULAR CLI SUBCOMMAND DISPATCH TREE (ARGPARSE)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"310",y:"20",width:"200",height:"40",rx:"6",fill:"#4f46e5",stroke:"#818cf8"}),e.jsx("text",{x:"330",y:"45",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"prog: campus-cli [-v]"}),e.jsx("path",{d:"M 410 60 L 410 85",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("path",{d:"M 130 85 L 690 85",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("path",{d:"M 130 85 L 130 105",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("path",{d:"M 410 85 L 410 105",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("path",{d:"M 690 85 L 690 105",stroke:"#a855f7",strokeWidth:"2"}),e.jsx("rect",{x:"25",y:"105",width:"210",height:"120",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"35",y:"130",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"subparser: enroll"}),e.jsx("text",{x:"35",y:"150",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"--sid STU_BP_01 (Req)"}),e.jsx("text",{x:"35",y:"167",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:'--name "Mamata" (Req)'}),e.jsx("text",{x:"35",y:"184",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"--campus [BP/CC/IC]"}),e.jsx("text",{x:"35",y:"201",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"--fee 25000 (Float)"}),e.jsx("rect",{x:"305",y:"105",width:"210",height:"120",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"315",y:"130",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"subparser: pay"}),e.jsx("text",{x:"315",y:"150",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"--sid STU_BP_01 (Req)"}),e.jsx("text",{x:"315",y:"167",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"--amount 15000 (Req)"}),e.jsx("text",{x:"315",y:"184",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:'--memo "UPI Payment"'}),e.jsx("text",{x:"315",y:"210",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Exit Code: 0 (Success)"}),e.jsx("rect",{x:"585",y:"105",width:"210",height:"120",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"595",y:"130",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"subparser: report"}),e.jsx("text",{x:"595",y:"150",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"--campus (Optional)"}),e.jsx("text",{x:"595",y:"170",fill:"#e9d5ff",fontSize:"8",children:"Renders ASCII table of"}),e.jsx("text",{x:"595",y:"187",fill:"#e9d5ff",fontSize:"8",children:"multi-campus balances"}),e.jsx("text",{x:"595",y:"210",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Table Formatter"})]})]})})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive CLI Terminal & Logging Inspector"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Execute sub-commands in the simulated administrative CLI terminal, adjust active log levels, and observe structured logging output and POSIX exit codes:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Select CLI Subcommand:"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{id:"ENROLL",label:"campus-cli enroll",desc:"Enroll Mamata"},{id:"PAY",label:"campus-cli pay",desc:"Pay Rs. 15,000"},{id:"REPORT",label:"campus-cli report",desc:"Balance Report"},{id:"AUDIT",label:"campus-cli pay (Error)",desc:"Trigger 50k Error"}].map(t=>e.jsxs("button",{onClick:()=>g(t.id),className:d("p-2.5 rounded-xl border text-left transition-all",a===t.id?t.id==="AUDIT"?"bg-rose-950/60 border-rose-500 shadow-md shadow-rose-950/50":"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-slate-200",children:t.label}),e.jsx("div",{className:"text-[10px] text-cyan-400 font-mono",children:t.desc})]},t.id))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Active Log Severity Threshold:"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:["DEBUG","INFO","WARNING"].map(t=>e.jsx("button",{onClick:()=>f(t),className:d("p-2.5 rounded-xl border text-center font-mono font-bold transition-all",m===t?"bg-purple-950/60 border-purple-500 text-purple-300 shadow-md":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:t},t))}),e.jsxs("div",{className:"text-[11px] text-slate-400 mt-2",children:["Setting ",m," controls console stream filter threshold"]})]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:[e.jsx("span",{children:"Simulated Terminal Output:"}),e.jsxs("span",{className:d("font-mono px-2 py-0.5 rounded text-[11px] font-bold",n===0?"bg-emerald-950 text-emerald-300 border border-emerald-800":"bg-rose-950 text-rose-300 border border-rose-800"),children:["Exit Code: ",n," ",n===0?"(SUCCESS)":"(ERROR)"]})]}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-emerald-300 overflow-x-auto leading-relaxed",children:l})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Emitted Rotating Log Record (app.log):"}),e.jsx("pre",{className:"p-3 bg-slate-900/90 border border-purple-900/50 rounded-xl text-xs sm:text-sm font-mono text-purple-300 overflow-x-auto",children:o})]})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & CLI Engines"})]}),e.jsxs("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:["Inspect, run, and master all four production-grade observability and CLI labs covering rotating log handlers, custom exception hierarchies, modular ",e.jsx("code",{className:"text-teal-300 font-mono",children:"argparse"})," subcommands, and the complete institutional management case study:"]}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Enterprise Logging & Rotating File Handlers"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Configuring console stream handlers alongside rotating disk log files (1MB max, 3 backups) with structured timestamp formatting."})]}),e.jsx(p,{fileModule:M,title:"logging_configuration_and_rotating_handlers.py",highlightLines:[18,32,42,58]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Domain Custom Exception Hierarchy & JSON Payloads"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Designing structured domain errors (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"StudentNotFoundError"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"InsufficientFundsError"}),") with machine-readable error codes."]})]}),e.jsx(p,{fileModule:D,title:"custom_exception_hierarchy_and_handling.py",highlightLines:[16,30,48,64]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Modular CLI Interface with Subcommands & Tables"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Building modular command-line subcommands (",e.jsx("code",{className:"text-purple-300 font-mono",children:"enroll"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"pay"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"report"}),") with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"argparse"})," and POSIX exit codes."]})]}),e.jsx(p,{fileModule:F,title:"modular_cli_interface_argparse_click.py",highlightLines:[16,26,40,52]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Complete Institutional Management Administrative CLI Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Complete administrative CLI controller coordinating domain exceptions, audit trails, and multi-campus operations for Mamata and Mahima across Barrackpore and Kolkata."})]}),e.jsx(p,{fileModule:B,title:"institutional_cli_and_logging_case_study.py",highlightLines:[14,30,48,64]})]})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Logging & CLI Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Silent Exception Swallowing"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Using bare ",e.jsx("code",{className:"text-rose-400 font-mono",children:"except: pass"})," blocks hides critical crashes, memory errors, and syntax defects from logs completely."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: try: enroll() except: pass",`
`,'# BEST PRACTICE: except Exception: logger.exception("Failed")']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Logging Without File Rotation"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Using a plain ",e.jsx("code",{className:"text-rose-400 font-mono",children:"FileHandler"})," without rotation creates unbounded 50GB log files that eventually exhaust server disk space."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# RISKY: FileHandler("app.log") (Unbounded!)',`
`,'# SAFE: RotatingFileHandler("app.log", maxBytes=5_000_000)']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Logging Plain-Text Sensitive Secrets"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Printing raw passwords, payment card numbers, or API keys directly into logs creates critical security and compliance breaches."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# VULNERABLE: logger.info(f"Card: {card_number}")',`
`,'# SECURE: logger.info("Card: ****-****-****-%s", card[-4:])']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Always Exiting with Code 0 on Error"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Printing an error message to stdout and exiting without ",e.jsx("code",{className:"text-rose-400 font-mono",children:"sys.exit(1)"})," fools CI/CD pipelines into thinking the job passed!"]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# BUG: print("Error!") (Returns 0 to Bash!)',`
`,"# FIX: sys.exit(1) on unrecoverable errors"]})]})]})]}),e.jsxs("section",{ref:r,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional Observability & CLI Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Use Rotating File Handlers:"})," Always configure ",e.jsx("code",{className:"text-teal-300 font-mono",children:"RotatingFileHandler"})," with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"maxBytes"})," and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"backupCount"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Structure Domain Exceptions:"})," Inherit from a root base domain exception with distinct error codes and context payloads."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Modular Subcommands:"})," Use ",e.jsx("code",{className:"text-teal-300 font-mono",children:"argparse.add_subparsers()"})," for clean, separated CLI commands."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Return Standard Exit Codes:"})," Explicitly call ",e.jsx("code",{className:"text-teal-300 font-mono",children:"sys.exit(0)"})," on success and ",e.jsx("code",{className:"text-teal-300 font-mono",children:"sys.exit(1)"})," on failure."]})]})]})]}),e.jsx("section",{ref:r,className:"section-hidden",children:e.jsx(y,{title:"Logging, Error Handling & CLI FAQs",questions:U})}),e.jsx("section",{ref:r,className:"section-hidden",children:e.jsx(_,{content:z,title:"Topic 2: Logging, Error Handling & Modular CLI Interfaces Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic2_note.txt"})}),e.jsx("section",{ref:r,className:"section-hidden",children:e.jsx(S,{note:"A software system is only as reliable as its observability and error transparency. When administrators operate our institutional management system across Barrackpore, Kolkata, Ichapur, and Jadavpur, rotating log files capture every admission and financial transaction with full audit trails, while custom domain exceptions and modular CLI subcommands give Mamata, Mahima, and Susmita clear, graceful feedback instead of crashing terminal screens."})})]})]})}const le=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})),G=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 3: Writing complete documentation (README.md, docstrings, typing hints)\r
# File: pep257_docstrings_and_sphinx_formatting.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating PEP 257 Google-Style docstrings and executable doctests.\r
"""\r
\r
import doctest\r
\r
def calculate_merit_scholarship(base_fee: float, academic_score: float, is_ews: bool = False) -> float:\r
    """Calculates final discounted tuition fee after applying institutional scholarship rules.\r
\r
    Applies a 20% merit discount for scores >= 90.0% and an additional 10%\r
    Economically Weaker Section (EWS) grant, capped at a maximum 30% reduction.\r
\r
    Args:\r
        base_fee (float): The total unadjusted course tuition in INR (must be > 0).\r
        academic_score (float): Academic admission test score between 0.0 and 100.0.\r
        is_ews (bool, optional): Whether the candidate qualifies for EWS aid. Defaults to False.\r
\r
    Returns:\r
        float: Net tuition amount payable after applying verified deductions.\r
\r
    Raises:\r
        ValueError: If base_fee is non-positive or academic_score is outside [0.0, 100.0].\r
\r
    Examples:\r
        >>> calculate_merit_scholarship(20000.0, 95.0, is_ews=False)\r
        16000.0\r
        >>> calculate_merit_scholarship(20000.0, 92.0, is_ews=True)\r
        14000.0\r
        >>> calculate_merit_scholarship(10000.0, 75.0, is_ews=False)\r
        10000.0\r
    """\r
    if base_fee <= 0:\r
        raise ValueError("Base tuition fee must be strictly positive.")\r
    if not (0.0 <= academic_score <= 100.0):\r
        raise ValueError(f"Score {academic_score} is outside the valid range [0.0, 100.0].")\r
\r
    merit_rate = 0.20 if academic_score >= 90.0 else (0.10 if academic_score >= 80.0 else 0.0)\r
    ews_rate = 0.10 if is_ews else 0.0\r
    \r
    total_rate = min(0.30, merit_rate + ews_rate)\r
    return round(base_fee * (1.0 - total_rate), 2)\r
\r
def run_doctest_verification():\r
    print("   [...] Executing Embedded Docstring Doctests...")\r
    results = doctest.testmod(verbose=False)\r
    assert results.failed == 0, f"Doctests failed: {results.failed} errors"\r
    print(f"   [PASS] 1. All {results.attempted} embedded docstring doctests executed & passed!")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PEP 257 DOCSTRINGS] Google-Style Formatting & Executable Doctests")\r
    print("=" * 75)\r
\r
    run_doctest_verification()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Writing executable doctests in PEP 257 docstrings guarantees")\r
    print("           that documentation examples never go out of sync with code behavior.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,q=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 3: Writing complete documentation (README.md, docstrings, typing hints)\r
# File: pep484_static_typing_and_mypy_annotations.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating PEP 484 / PEP 585 static typing, Generics, Protocols,\r
#              Literal, TypedDict, and Self.\r
"""\r
\r
from typing import Protocol, TypeVar, Literal, TypedDict, Self\r
from dataclasses import dataclass\r
\r
# 1. LITERAL TYPES & TYPED DICTS\r
CampusCode = Literal["BP", "CC", "IC", "JU"]\r
\r
class StudentJSONPayload(TypedDict):\r
    sid: str\r
    name: str\r
    campus: CampusCode\r
    balance: float\r
\r
# 2. PROTOCOL (Static Duck Typing / Structural Subtyping)\r
class Serializable(Protocol):\r
    def to_json(self) -> str:\r
        ...\r
\r
# 3. GENERICS WITH TYPEVAR\r
T = TypeVar("T")\r
\r
class RepositoryContainer(list[T]):\r
    """Generic in-memory repository container."""\r
    def find_first(self) -> T | None:\r
        return self[0] if self else None\r
\r
# 4. FLUENT BUILDER USING 'Self' (Python 3.11+)\r
@dataclass\r
class StudentProfile:\r
    sid: str\r
    name: str\r
    campus: CampusCode\r
    balance: float = 0.0\r
\r
    def with_name(self, new_name: str) -> Self:\r
        self.name = new_name\r
        return self\r
\r
    def with_balance(self, new_balance: float) -> Self:\r
        self.balance = new_balance\r
        return self\r
\r
    def to_dict(self) -> StudentJSONPayload:\r
        return {\r
            "sid": self.sid,\r
            "name": self.name,\r
            "campus": self.campus,\r
            "balance": self.balance\r
        }\r
\r
def test_static_typing():\r
    print("   [...] Testing Static Typing Contracts & Generics...")\r
\r
    # 1. Fluent builder typing\r
    student = StudentProfile("STU_BP_01", "Mamata", "BP")\r
    student.with_name("Mamata Banerjee").with_balance(15000.0)\r
    assert student.name == "Mamata Banerjee"\r
    assert student.balance == 15000.0\r
    print("   [PASS] 1. Fluent builder with Self type annotations validated")\r
\r
    # 2. Generic Container\r
    repo: RepositoryContainer[StudentProfile] = RepositoryContainer()\r
    repo.append(student)\r
    first_item = repo.find_first()\r
    assert first_item is not None and first_item.sid == "STU_BP_01"\r
    print(f"   [PASS] 2. Generic RepositoryContainer[T] fetched: {first_item.name} ({first_item.campus})")\r
\r
    # 3. TypedDict Payload\r
    payload: StudentJSONPayload = student.to_dict()\r
    assert payload["campus"] == "BP"\r
    print(f"   [PASS] 3. Strongly-typed TypedDict generated: {payload}")\r
\r
def main():\r
    print("=" * 75)\r
    print("[PEP 484 STATIC TYPING] Protocols, Generics, Literal & TypedDict")\r
    print("=" * 75)\r
\r
    test_static_typing()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Comprehensive static typing annotations turn Python into a")\r
    print("           robust, self-verifying language with zero runtime performance cost.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,H=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 3: Writing complete documentation (README.md, docstrings, typing hints)\r
# File: readme_generation_and_badges.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating automated generation of a professional open-source README.md.\r
"""\r
\r
def generate_production_readme(project_name: str, author: str) -> str:\r
    """Generates an enterprise-ready Markdown README with badges, quickstarts, and architecture."""\r
    readme_content = f"""# {project_name}\r
\r
[![CI Build](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/coder-accotax)\r
[![Code Coverage](https://img.shields.io/badge/coverage-96%25-brightgreen.svg)](https://github.com/coder-accotax)\r
[![Python Version](https://img.shields.io/badge/python-3.10%20%7C%203.11%20%7C%203.12-blue.svg)](https://www.python.org/)\r
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)\r
\r
> **Enterprise multi-campus student admission, ledger tracking, and fee settlement engine.**\r
\r
---\r
\r
## Key Features\r
\r
- **Relational Integrity**: SQLite backend with strict PRAGMA foreign_keys = ON and indexes.\r
- **Layered Architecture**: Decoupled domain models, SQLite repositories, and business services.\r
- **Defensive Observability**: Multi-destination logging with RotatingFileHandler and custom domain exceptions.\r
- **Modular CLI Hub**: Subcommand-driven administrative terminal powered by argparse.\r
\r
---\r
\r
## Quickstart & Installation\r
\r
\`\`\`bash\r
# 1. Clone the repository\r
git clone https://github.com/coder-accotax/institutional-manager.git\r
cd institutional-manager\r
\r
# 2. Create and activate virtual environment\r
python -m venv .venv\r
source .venv/bin/activate  # On Windows: .venv\\\\Scripts\\\\activate\r
\r
# 3. Install in editable development mode with dev dependencies\r
pip install -e ".[dev]"\r
\`\`\`\r
\r
---\r
\r
## CLI Usage Examples\r
\r
\`\`\`bash\r
# Enroll a student\r
campus-cli enroll --sid STU_BP_01 --name "Mamata" --campus "Barrackpore" --fee 25000\r
\r
# Record an installment payment\r
campus-cli pay --sid STU_BP_01 --amount 15000 --memo "Installment 1 - NetBanking"\r
\r
# Generate multi-campus ledger summary report\r
campus-cli report\r
\`\`\`\r
\r
---\r
\r
## Running Automated Tests & Coverage\r
\r
\`\`\`bash\r
# Run pytest with branch coverage quality gates\r
pytest --cov=src --cov-branch --cov-report=term-missing --cov-fail-under=85\r
\`\`\`\r
\r
---\r
\r
## Author & License\r
\r
Maintained by **{author}** ([Coder & Accotax](https://www.codernaccotax.co.in)).  \r
Released under the [MIT License](LICENSE).\r
"""\r
    return readme_content\r
\r
def test_readme_generator():\r
    print("   [...] Generating Professional README Manifest...")\r
    doc = generate_production_readme("Institutional Student Manager", "Sukanta Hui")\r
    assert "Key Features" in doc\r
    assert "Quickstart & Installation" in doc\r
    assert "Running Automated Tests" in doc\r
    print("   [PASS] 1. Production README.md generated with Shields.io badges & quickstarts")\r
\r
def main():\r
    print("=" * 75)\r
    print("[README GENERATION] Standout Open-Source Documentation Standards")\r
    print("=" * 75)\r
\r
    test_readme_generator()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] A clean, badge-decorated README with quickstart copy-paste")\r
    print("           commands establishes immediate project credibility for recruiters.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,K=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 3: Writing complete documentation (README.md, docstrings, typing hints)\r
# File: institutional_documentation_audit_suite.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Full documentation, type annotation, and doctest verification suite\r
#              for the institutional management engine.\r
"""\r
\r
from typing import Literal, Optional\r
from dataclasses import dataclass\r
import doctest\r
\r
CampusTier = Literal["Tier1_Metropolitan", "Tier2_Regional"]\r
\r
@dataclass\r
class VerifiedStudent:\r
    """Represents a verified institutional student record.\r
\r
    Attributes:\r
        sid (str): Standardized registration token (e.g. 'BP-2026-0042').\r
        name (str): Full registered student name.\r
        campus (str): Campus location (Barrackpore, Kolkata, Ichapur).\r
        base_fee (float): Initial tuition fee.\r
        paid_amount (float): Total payments completed.\r
    """\r
    sid: str\r
    name: str\r
    campus: str\r
    base_fee: float\r
    paid_amount: float = 0.0\r
\r
    @property\r
    def outstanding_balance(self) -> float:\r
        """Calculates remaining tuition balance.\r
\r
        Returns:\r
            float: Outstanding debt amount.\r
\r
        Examples:\r
            >>> s = VerifiedStudent('BP-2026-0001', 'Mamata', 'Barrackpore', 20000.0, 12000.0)\r
            >>> s.outstanding_balance\r
            8000.0\r
        """\r
        return max(0.0, self.base_fee - self.paid_amount)\r
\r
class InstitutionalDocumentationEngine:\r
    """Administrative documentation and certification engine."""\r
\r
    @classmethod\r
    def format_completion_certificate(cls, student: VerifiedStudent, gpa: float) -> str:\r
        """Generates formal graduation certification string.\r
\r
        Args:\r
            student (VerifiedStudent): Validated student domain entity.\r
            gpa (float): Cumulative grade point average (0.0 to 100.0).\r
\r
        Returns:\r
            str: Standardized certificate transcript string.\r
\r
        Raises:\r
            ValueError: If GPA is not in range [0.0, 100.0] or student has unpaid debt.\r
\r
        Examples:\r
            >>> s = VerifiedStudent('BP-01', 'Mamata', 'Barrackpore', 20000.0, 20000.0)\r
            >>> InstitutionalDocumentationEngine.format_completion_certificate(s, 95.0)\r
            'CERTIFICATE: Mamata has graduated from Barrackpore Campus with 95.0 GPA.'\r
        """\r
        if not (0.0 <= gpa <= 100.0):\r
            raise ValueError(f"Invalid GPA {gpa}: must be between 0.0 and 100.0.")\r
        if student.outstanding_balance > 0:\r
            raise ValueError(f"Cannot certify student with unpaid balance of Rs. {student.outstanding_balance:,.2f}.")\r
\r
        return f"CERTIFICATE: {student.name} has graduated from {student.campus} Campus with {gpa:.1f} GPA."\r
\r
def run_documentation_audit():\r
    print("   [...] Running Institutional Documentation & Doctest Audit...")\r
    results = doctest.testmod(verbose=False)\r
    assert results.failed == 0, f"Doctests failed: {results.failed} errors"\r
    print(f"   [PASS] 1. All {results.attempted} embedded docstring examples passed verification")\r
\r
    # 2. Test certificate generation for Mamata\r
    mamata = VerifiedStudent("BP-2026-0001", "Mamata", "Barrackpore", 25000.0, 25000.0)\r
    cert = InstitutionalDocumentationEngine.format_completion_certificate(mamata, 96.5)\r
    assert "Mamata" in cert and "96.5 GPA" in cert\r
    print(f"   [PASS] 2. Verified Student Certificate generated: {cert}")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Complete Institutional Documentation & Type Audit")\r
    print("=" * 80)\r
\r
    run_documentation_audit()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Pair rigorous PEP 257 Google-style docstrings with executable doctests")\r
    print("           and static typing for bulletproof enterprise codebases.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,V=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_004: CAPSTONE PROJECTS\r
           TOPIC 3: WRITING COMPLETE DOCUMENTATION (README, DOCSTRINGS, TYPES)\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. GOOGLE-STYLE DOCSTRING FORMAT\r
--------------------------------------------------------------------------------\r
  def calculate_waiver(base_fee: float, score: float) → float:\r
      """Calculates net tuition fee after applying institutional merit rules.\r
\r
      Args:\r
          base_fee (float): The initial tuition charge in INR (must be > 0).\r
          score (float): Academic admission merit percentile (0 to 100).\r
\r
      Returns:\r
          float: Final discounted tuition amount.\r
\r
      Raises:\r
          ValueError: If base_fee is non-positive or score is outside [0, 100].\r
\r
      Examples:\r
          >>> calculate_waiver(20000.0, 95.0)\r
          16000.0\r
      """\r
\r
--------------------------------------------------------------------------------\r
2. MODERN STATIC TYPE ANNOTATIONS (PEP 585 / 604)\r
--------------------------------------------------------------------------------\r
  from typing import Protocol, TypeVar, Literal\r
\r
  CampusName = Literal["Barrackpore", "Kolkata", "Ichapur", "Jadavpur"]\r
\r
  def get_campus_grant(campus: CampusName) → float:\r
      return 0.15 if campus == "Barrackpore" else 0.05\r
\r
--------------------------------------------------------------------------------\r
3. ANATOMY OF A STANDOUT README.MD\r
--------------------------------------------------------------------------------\r
  1. Project Title + Badges (CI status, Coverage, License, Python version)\r
  2. Short Value Proposition / 2-sentence Overview\r
  3. Key Features & Architecture Diagram\r
  4. Quickstart / Installation (pip install -e .)\r
  5. Usage CLI & Python API Examples\r
  6. Running Automated Tests (pytest --cov)\r
  7. License & Author Attribution\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 3: DOCUMENTATION & TYPE HINTS\r
================================================================================\r
`,Y=[{question:"What are the primary sections of a standard Google-Style Python docstring (PEP 257)?",shortAnswer:"1. One-line summary, 2. Extended description, 3. 'Args:' (parameter names, types, descriptions), 4. 'Returns:' (return type and description), 5. 'Raises:' (exceptions and trigger conditions), and 6. 'Examples:' (interactive doctests).",explanation:"Standard Google Python docstring sections.",hint:"Summary, Args, Returns, Raises, and Examples.",level:"basic",codeExample:`"""One-line summary.

Args:
    sid: Student ID.

Returns:
    StudentProfile.
"""`},{question:"What is a 'doctest' in Python and how do you execute it?",shortAnswer:"Doctests are interactive Python REPL sessions embedded directly within function docstrings (using '>>>'); running 'python -m doctest module.py' or 'pytest --doctest-modules' verifies that the code examples in documentation execute correctly without errors.",explanation:"Self-testing documentation using Python's doctest module.",hint:"Embeds '>>>' sessions in docstrings and tests them with python -m doctest.",level:"basic",codeExample:`"""
Examples:
    >>> add(2, 3)
    5
"""`},{question:"What are the advantages of adding PEP 484 static type hints to Python codebases?",shortAnswer:"Type hints provide instant IDE autocompletion, enable automated static error detection with Mypy before runtime, serve as self-enforcing documentation, and dramatically improve code maintainability during large refactorings.",explanation:"Static typing benefits in dynamic Python.",hint:"Enables IDE autocomplete, Mypy bug catching before runtime, and self-documenting code.",level:"basic",codeExample:"def calculate_fee(base: float, discount: float = 0.0) → float:"},{question:"What is 'typing.Protocol' (Structural Subtyping / Static Duck Typing) introduced in PEP 544?",shortAnswer:"'Protocol' allows defining an interface based on expected methods and attributes; any class that implements those methods is automatically considered a valid subtype by Mypy without requiring explicit inheritance.",explanation:"Structural subtyping via Protocol vs nominal subclassing.",hint:"Allows static duck typing: if it has the required methods, it satisfies the Protocol without subclassing.",level:"complex",codeExample:`class Renderable(Protocol):
    def render(self) → str: ...`},{question:"What are the essential sections every professional GitHub 'README.md' must contain?",shortAnswer:"1. Project Title & Status Badges, 2. Value Proposition (What it does & why it matters), 3. Key Features list, 4. Installation Quickstart ('pip install -e .'), 5. Usage Code Examples, 6. Running Tests ('pytest --cov'), 7. Architecture Overview, and 8. License.",explanation:"Standard structure of a professional open-source README.",hint:"Title/badges, description, installation, usage examples, testing guide, and license.",level:"basic",codeExample:"# Institutional Manager\n[![CI](...)]\n\n## Quickstart\n```bash\npip install -e .\n```"},{question:"What is the modern Python 3.10+ union syntax compared to legacy 'typing.Union'?",shortAnswer:"Python 3.10+ uses the pipe operator '|' (e.g. 'str | None', 'int | float') instead of 'Union[str, None]' and 'Optional[str]'.",explanation:"PEP 604 union syntax via the pipe operator.",hint:"Use 'str | None' instead of 'Optional[str]' or 'Union[str, None]'.",level:"basic",codeExample:"def find_student(sid: str) → Student | None:"},{question:"What does 'typing.Literal' represent and when should it be used?",shortAnswer:`'Literal' restricts a type to an exact set of predefined literal values (e.g. 'Literal["Barrackpore", "Kolkata", "Ichapur"]'), providing compile-time validation for fixed strings or constants.`,explanation:"Literal type constraints in static typing.",hint:`Restricts arguments to exact specific literal values like 'Literal["GET", "POST"]'.`,level:"moderate",codeExample:"CampusType = Literal['Barrackpore', 'Kolkata', 'Ichapur']"},{question:"What is the difference between 'typing.TypeVar' and concrete types in generic programming?",shortAnswer:"'TypeVar' is a type variable used in generic functions or classes to declare that an input type and output type are linked (e.g. 'def first(items: list[T]) → T:'), preserving exact type information across transformations.",explanation:"Generic type parameters via TypeVar.",hint:"T = TypeVar('T') preserves the exact type across function inputs and outputs.",level:"moderate",codeExample:`T = TypeVar('T')
def get_first(items: list[T]) → T: return items[0]`},{question:"What is the Diátaxis documentation framework and what are its 4 distinct quadrants?",shortAnswer:"1. Tutorials (learning-oriented for beginners), 2. How-To Guides (problem-oriented step-by-step solutions), 3. Reference (information-oriented technical specs and API docs), and 4. Explanation (understanding-oriented architectural concepts).",explanation:"The Diátaxis documentation architecture.",hint:"Tutorials, How-To Guides, Technical Reference, and Conceptual Explanation.",level:"moderate",codeExample:"# Diátaxis Framework organizes documentation into 4 distinct quadrants"},{question:"What does 'mypy --strict' check during automated continuous integration?",shortAnswer:"'mypy --strict' enforces maximum type safety by disallowing untyped function definitions, forbidding implicit 'Any', checking optional access (None checks), and enforcing strict generic variance.",explanation:"Strict static type verification with Mypy.",hint:"Forces all functions to have type hints, forbids untyped Any, and enforces strict None checks.",level:"moderate",codeExample:"mypy --strict src/"},{question:"What is 'typing.TypedDict' and how does it differ from a standard Python 'dict'?",shortAnswer:"'TypedDict' allows type checkers to validate that a dictionary possesses specific string keys with specific value types at compile time, while remaining a regular runtime dictionary with zero performance overhead.",explanation:"Type-checked dictionary schemas via TypedDict.",hint:"Provides compile-time type checking for dictionary keys and value types.",level:"moderate",codeExample:`class StudentPayload(TypedDict):
    sid: str
    gpa: float`},{question:"How do you generate automated HTML API documentation from Python docstrings?",shortAnswer:"Using documentation generators like Sphinx (with 'sphinx-autodoc') or MkDocs (with 'mkdocstrings'), which parse Python docstrings and build static searchable HTML websites.",explanation:"Automated API documentation pipelines.",hint:"Use Sphinx or MkDocs with mkdocstrings to build static searchable HTML sites.",level:"basic",codeExample:"# mkdocs.yml with mkdocstrings plugin"},{question:"What is 'typing.Callable' used for in type annotations?",shortAnswer:"'Callable[[ArgType1, ArgType2], ReturnType]' annotates higher-order functions that accept or return functions, callbacks, or decorators.",explanation:"Function signature typing with Callable.",hint:"Annotates callback functions and function parameters: Callable[[int, int], str].",level:"moderate",codeExample:"def apply_discount(fee: float, strategy: Callable[[float], float]) → float:"},{question:"What is the purpose of 'typing.overload'?",shortAnswer:"'@overload' decorators allow developers to declare multiple type signatures for a single function whose return type depends on the specific types of its arguments, followed by one single runtime implementation.",explanation:"Function signature overloading in Python static typing.",hint:"Declares different return types depending on input types for IDEs and type checkers.",level:"complex",codeExample:`@overload
def get_val(key: str) → str: ...
@overload
def get_val(key: int) → int: ...`},{question:"What is 'typing.Final' and '@final' in Python?",shortAnswer:"'Final' prevents a variable or attribute from being reassigned, and '@final' prevents a class from being subclassed or a method from being overridden.",explanation:"Immutability and inheritance prevention via Final.",hint:"Prevents variables from being reassigned and classes from being inherited.",level:"basic",codeExample:"MAX_FEE: Final[float] = 50000.0"},{question:"Why should you include Shields.io status badges in your project's README.md?",shortAnswer:"Badges provide immediate visual proof of repository health (CI build passing, code coverage %, latest release version, supported Python versions, license type), establishing immediate credibility.",explanation:"Repository credibility and visual status indicators.",hint:"Visually displays CI status, test coverage %, and supported Python versions at a glance.",level:"basic",codeExample:"[![Build Status](https://img.shields.io/github/actions/workflow/status/org/repo/ci.yml)]"},{question:"What is 'typing.Self' introduced in Python 3.11 (PEP 673)?",shortAnswer:"'Self' represents the current class instance type within method signatures, making fluent method chaining and classmethod factory constructors cleanly typed without manual TypeVar boilerplate.",explanation:"Fluent builder typing with Self.",hint:"Represents the returning class instance type for method chaining.",level:"moderate",codeExample:`def set_name(self, name: str) → Self:
    self.name = name
    return self`},{question:"How do you document exceptions that a function is expected to raise?",shortAnswer:"Under the 'Raises:' section of the docstring, listing the exact Exception class and the business condition that triggers it.",explanation:"Documenting failure modes and exceptions.",hint:"Use the 'Raises:' block in docstrings with the exception name and trigger condition.",level:"basic",codeExample:`Raises:
    ValueError: If base_fee is negative.
    StudentNotFoundError: If sid does not exist.`},{question:"What is the difference between a docstring and a comment in Python?",shortAnswer:`Comments ('#') are ignored by the Python interpreter and intended for internal code notes; docstrings ('"""..."""') are retained in memory at runtime as '__doc__' attributes, accessible via 'help()' and documentation generators.`,explanation:"Runtime introspection of docstrings vs stripped comments.",hint:"Docstrings are retained in '__doc__' for help() and tools; comments are ignored.",level:"basic",codeExample:"print(calculate_fee.__doc__) # Inspect docstring at runtime"},{question:"What is the ultimate golden rule of professional Python documentation and typing?",shortAnswer:"Every public function, class, and module must have a PEP 257 Google-style docstring with executable doctests, full PEP 484 static type annotations passing 'mypy --strict', and a clear, badge-decorated GitHub README.",explanation:"The complete enterprise Python documentation standard.",hint:"Google docstrings + doctests + PEP 484 static typing + mypy strict + clean README.",level:"basic",codeExample:"# Enterprise Python Documentation Standard"}];function Q(){const x=c.useRef([]),[i,u]=c.useState("docstringAnatomy"),[a,g]=c.useState("GOOGLE"),[m,f]=c.useState(!0);let l="";a==="GOOGLE"?l=`def calculate_waiver(base_fee: float, score: float) → float:
    """Calculates final net tuition after applying institutional merit rules.

    Args:
        base_fee (float): Initial tuition fee in INR (must be > 0).
        score (float): Academic admission test score between 0.0 and 100.0.

    Returns:
        float: Net discounted tuition fee payable.

    Raises:
        ValueError: If base_fee <= 0 or score is outside [0.0, 100.0].

    Examples:
        >>> calculate_waiver(20000.0, 95.0)
        16000.0
    """`:a==="NUMPY"?l=`def calculate_waiver(base_fee: float, score: float) → float:
    """
    Calculates final net tuition after applying institutional merit rules.

    Parameters
    ----------
    base_fee : float
        Initial tuition fee in INR (must be > 0).
    score : float
        Academic admission test score between 0.0 and 100.0.

    Returns
    -------
    float
        Net discounted tuition fee payable.

    Raises
    ------
    ValueError
        If base_fee <= 0 or score is outside [0.0, 100.0].
    """`:l=`def calculate_waiver(base_fee: float, score: float) → float:
    """Calculates final net tuition after applying institutional merit rules.

    :param base_fee: Initial tuition fee in INR (must be > 0).
    :type base_fee: float
    :param score: Academic admission test score between 0.0 and 100.0.
    :type score: float
    :returns: Net discounted tuition fee payable.
    :rtype: float
    :raises ValueError: If base_fee <= 0 or score is outside [0.0, 100.0].
    """`,c.useEffect(()=>{const n=new IntersectionObserver(r=>{r.forEach(t=>{t.isIntersecting&&t.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return x.current.forEach(r=>{r&&n.observe(r)}),()=>n.disconnect()},[]);const o=n=>{n&&!x.current.includes(n)&&x.current.push(n)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:o,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_004"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 3"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Capstone Projects, Portfolio & Interview Mastery"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Writing Complete Documentation: ",e.jsx("span",{className:"text-teal-400",children:"README, Docstrings & Types"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master the art of self-documenting codebases and open-source documentation: writing PEP 257 Google-style docstrings, embedding executable doctests with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"doctest.testmod()"}),", annotating full PEP 484 / PEP 585 static types (",e.jsx("code",{className:"text-cyan-300 font-mono",children:"Protocol"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"TypeVar"}),", ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"TypedDict"}),"), passing ",e.jsx("code",{className:"text-purple-300 font-mono",children:"mypy --strict"}),", and crafting standout GitHub ",e.jsx("code",{className:"text-amber-300 font-mono",children:"README.md"})," files."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📖 PEP 257 Google-Style Docstrings"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🧪 Executable Doctests (doctest.testmod)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🛡️ PEP 484 / 585 Static Typing (Mypy)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🌟 Shields.io Decorated README"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:o,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Professional Documentation & Static Typing Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"High-caliber software engineers treat documentation and static typing contracts as first-class architectural assets alongside production algorithms:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ PEP 257 Docstrings"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"Google / Sphinx Style"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Standardized sections (Args, Returns, Raises) parsed by IDE tooltips and automated HTML generators (Sphinx/MkDocs)."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Executable Doctests"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:">>> calculate()"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Interactive REPL examples embedded in docstrings that test themselves automatically during CI execution."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ PEP 484 / 585 Types"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"mypy --strict"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Full static typing (Protocol, TypeVar, TypedDict, Self) catching type mismatches and None-access errors before runtime."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Standout README"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"Shields.io + Quickstart"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Visual badges, copy-paste quickstart commands, and architectural mermaid diagrams establishing immediate repo credibility."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"The Diátaxis Documentation Framework"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Organize documentation into 4 distinct quadrants: ",e.jsx("span",{className:"text-teal-300 font-bold",children:"Tutorials"})," (learning-oriented), ",e.jsx("span",{className:"text-cyan-300 font-bold",children:"How-To Guides"})," (problem-oriented recipes), ",e.jsx("span",{className:"text-purple-300 font-bold",children:"Reference"})," (technical API specifications), and ",e.jsx("span",{className:"text-amber-300 font-bold",children:"Explanation"})," (conceptual architecture)."]})]})]})]}),e.jsxs("section",{ref:o,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing Docstring Anatomy, Static Typing & Diátaxis Matrix"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("docstringAnatomy"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="docstringAnatomy"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Google Docstring Anatomy"}),e.jsx("button",{onClick:()=>u("staticTypes"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="staticTypes"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"PEP 484 Type System"}),e.jsx("button",{onClick:()=>u("diataxisMatrix"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="diataxisMatrix"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Diátaxis 4-Quadrant Matrix"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining docstring specification blocks, structural typing contracts, and documentation information architecture:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:i==="docstringAnatomy"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"PEP 257 GOOGLE-STYLE DOCSTRING STRUCTURE & DOCTEST BLOCKS"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#0f172a",stroke:"#14b8a6"}),e.jsx("rect",{x:"25",y:"30",width:"770",height:"25",rx:"4",fill:"#042f2e",stroke:"#0d9488"}),e.jsx("text",{x:"35",y:"47",fill:"#5eead4",fontSize:"10",fontFamily:"monospace",children:"def calculate_merit_scholarship(base_fee: float, academic_score: float) -> float:"}),e.jsx("rect",{x:"35",y:"65",width:"750",height:"30",rx:"3",fill:"#0c4a6e"}),e.jsx("text",{x:"45",y:"84",fill:"#e0f2fe",fontSize:"9",fontFamily:"monospace",children:'"""1. One-Line Summary: Calculates discounted tuition fee based on merit scores.'}),e.jsx("rect",{x:"35",y:"100",width:"750",height:"38",rx:"3",fill:"#134e4a"}),e.jsx("text",{x:"45",y:"115",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Args:"}),e.jsx("text",{x:"65",y:"130",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"base_fee (float): Tuition in INR (> 0). | academic_score (float): Score in [0, 100]."}),e.jsx("rect",{x:"35",y:"143",width:"750",height:"38",rx:"3",fill:"#1e1b4b"}),e.jsx("text",{x:"45",y:"158",fill:"#e0e7ff",fontSize:"9",fontFamily:"monospace",children:"Returns: float (Final net fee) | Raises: ValueError (Invalid score or fee)"}),e.jsx("rect",{x:"35",y:"186",width:"750",height:"38",rx:"3",fill:"#3b0764"}),e.jsx("text",{x:"45",y:"200",fill:"#f3e8ff",fontSize:"9",fontFamily:"monospace",children:'Examples: >>> calculate_merit_scholarship(20000.0, 95.0)  ➔  16000.0 """'})]})]}):i==="staticTypes"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"PEP 484 / PEP 585 STATIC TYPE SYSTEM IN MODERN PYTHON"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"35",width:"180",height:"180",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"60",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1. Generics (TypeVar)"}),e.jsx("text",{x:"35",y:"85",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:'T = TypeVar("T")'}),e.jsx("text",{x:"35",y:"105",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"class Repo(Generic[T]):"}),e.jsx("text",{x:"45",y:"125",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"def get(self) -> T:"}),e.jsx("text",{x:"35",y:"195",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Preserves Type Links"}),e.jsx("rect",{x:"220",y:"35",width:"180",height:"180",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"230",y:"60",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"2. Protocol (Duck Type)"}),e.jsx("text",{x:"230",y:"85",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"class Renderable(Protocol):"}),e.jsx("text",{x:"240",y:"105",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"def render(self) -> str:"}),e.jsx("text",{x:"250",y:"125",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"..."}),e.jsx("text",{x:"230",y:"195",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Structural Subtyping"}),e.jsx("rect",{x:"415",y:"35",width:"185",height:"180",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"425",y:"60",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"3. TypedDict"}),e.jsx("text",{x:"425",y:"85",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"class StudentDict(TypedDict):"}),e.jsx("text",{x:"435",y:"105",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"sid: str"}),e.jsx("text",{x:"435",y:"125",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:"balance: float"}),e.jsx("text",{x:"425",y:"195",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Compile-Time Dict Keys"}),e.jsx("rect",{x:"615",y:"35",width:"180",height:"180",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"625",y:"60",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"4. Literal & Self"}),e.jsx("text",{x:"625",y:"85",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:'Campus = Literal["BP", "CC"]'}),e.jsx("text",{x:"625",y:"110",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"def build(self) -> Self:"}),e.jsx("text",{x:"635",y:"130",fill:"#ccfbf1",fontSize:"8",fontFamily:"monospace",children:"return self"}),e.jsx("text",{x:"625",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Fluent Builder Types"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"THE DIÁTAXIS DOCUMENTATION ARCHITECTURE (4 QUADRANTS)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"35",width:"375",height:"95",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"35",y:"60",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"1. Tutorials (Learning-Oriented)"}),e.jsx("text",{x:"35",y:"80",fill:"#ccfbf1",fontSize:"8",children:"Guides the novice student from zero to first working script."}),e.jsx("text",{x:"35",y:"98",fill:"#a7f3d0",fontSize:"8",fontFamily:"monospace",children:'Example: "Your First Student Admission in 5 Minutes"'}),e.jsx("rect",{x:"420",y:"35",width:"375",height:"95",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"430",y:"60",fill:"#e0f2fe",fontSize:"11",fontWeight:"bold",children:"2. How-To Guides (Problem-Oriented)"}),e.jsx("text",{x:"430",y:"80",fill:"#bae6fd",fontSize:"8",children:"Step-by-step recipes for solving real-world specific tasks."}),e.jsx("text",{x:"430",y:"98",fill:"#e0f2fe",fontSize:"8",fontFamily:"monospace",children:'Example: "How to Configure SQLite Foreign Keys"'}),e.jsx("rect",{x:"25",y:"140",width:"375",height:"90",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"35",y:"165",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"3. Reference (Information-Oriented)"}),e.jsx("text",{x:"35",y:"185",fill:"#d8b4fe",fontSize:"8",children:"Technical API specifications, signatures, docstrings, and tables."}),e.jsx("text",{x:"35",y:"203",fill:"#f3e8ff",fontSize:"8",fontFamily:"monospace",children:'Example: "AdmissionService API & Docstrings"'}),e.jsx("rect",{x:"420",y:"140",width:"375",height:"90",rx:"6",fill:"#78350f",stroke:"#f59e0b"}),e.jsx("text",{x:"430",y:"165",fill:"#fef3c7",fontSize:"11",fontWeight:"bold",children:"4. Explanation (Understanding-Oriented)"}),e.jsx("text",{x:"430",y:"185",fill:"#fde68a",fontSize:"8",children:"Discussions on architecture, design trade-offs, and why."}),e.jsx("text",{x:"430",y:"203",fill:"#fef3c7",fontSize:"8",fontFamily:"monospace",children:'Example: "Why the src/ Layout Prevents Import Parity Bugs"'})]})]})})]}),e.jsxs("section",{ref:o,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Docstring & Static Type Inspector"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Switch between standard Python docstring styles (Google, NumPy, Sphinx) and toggle static Mypy strict mode analysis:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Docstring Specification Format:"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:[{id:"GOOGLE",label:"Google Style"},{id:"NUMPY",label:"NumPy Style"},{id:"SPHINX",label:"Sphinx Style"}].map(n=>e.jsx("button",{onClick:()=>g(n.id),className:d("p-2.5 rounded-xl border text-center font-mono font-bold transition-all",a===n.id?"bg-teal-950/60 border-teal-500 text-teal-300 shadow-md":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:n.label},n.id))})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Mypy Static Analysis Strictness:"}),e.jsx("button",{onClick:()=>f(!m),className:d("w-full p-2.5 rounded-xl border font-mono text-xs font-bold transition-all",m?"bg-emerald-950/70 border-emerald-500 text-emerald-300 shadow-md":"bg-slate-900 border-slate-800 text-slate-400"),children:m?"MYPY STRICT MODE: ACTIVE (--strict)":"LENIENT TYPE CHECKING"})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Generated Annotated Function with PEP 257 Docstring:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:l})]})]})]}),e.jsxs("section",{ref:o,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Documentation Suites"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade documentation and typing labs covering PEP 257 Google docstrings, PEP 484 static typing, automated README generators, and institutional verification suites:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: PEP 257 Google Docstrings & Executable Doctests"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Documenting Args, Returns, Raises, and running embedded doctests automatically with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"doctest.testmod()"}),"."]})]}),e.jsx(p,{fileModule:G,title:"pep257_docstrings_and_sphinx_formatting.py",highlightLines:[18,30,42,54]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: PEP 484 Static Typing, Protocols & Generics"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Annotating structural subtyping with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"Protocol"}),", generic repositories with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"TypeVar"}),", and typed dictionary payloads with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"TypedDict"}),"."]})]}),e.jsx(p,{fileModule:q,title:"pep484_static_typing_and_mypy_annotations.py",highlightLines:[14,25,38,54]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: Standout Open-Source README Generator with Shields.io Badges"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Automating GitHub README generation complete with quickstart installation guides, CLI examples, and CI status badges."})]}),e.jsx(p,{fileModule:H,title:"readme_generation_and_badges.py",highlightLines:[12,28,44,60]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Institutional Documentation & Certification Engine Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Full self-documenting graduation certification engine generating verified graduation transcripts for Mamata across Barrackpore and Kolkata."})]}),e.jsx(p,{fileModule:K,title:"institutional_documentation_audit_suite.py",highlightLines:[16,32,48,68]})]})]})]}),e.jsxs("section",{ref:o,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Documentation & Typing Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Outdated Docstrings with Mismatched Args"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Refactoring function parameters without updating the docstring confuses callers and breaks automated API documentation builds."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# ANTI-PATTERN: def f(a, b): """Args: x, y""" (Stale!)',`
`,"# BEST PRACTICE: Run automated doctests in CI"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Overuse of Any (Type Erasure)"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Annotating everything with ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Any"})," disables Mypy type-checking completely, defeating the purpose of static typing."]}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: def process(data: Any) -> Any",`
`,"# BEST PRACTICE: Use TypeVar, Protocol, or TypedDict"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Untested Code Examples"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Writing code snippets in docstrings that contain syntax errors or outdated APIs misleads developers and recruiters."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Add '>>>' doctests and verify with doctest.testmod()"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Sparse 1-Line README Files"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Publishing repositories with empty or single-sentence READMEs repels open-source users and signals low code quality to hiring managers."}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Include Badges, Quickstart, Usage, and Tests sections"})]})]})]}),e.jsxs("section",{ref:o,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional Documentation & Typing Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"PEP 257 Google Format:"})," Document every public function with summary, Args, Returns, and Raises blocks."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Embed Executable Doctests:"})," Add interactive ",e.jsx("code",{className:"text-teal-300 font-mono",children:">>>"})," code examples verified by ",e.jsx("code",{className:"text-teal-300 font-mono",children:"doctest.testmod()"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Pass Mypy Strict Mode:"})," Eliminate implicit ",e.jsx("code",{className:"text-teal-300 font-mono",children:"Any"})," and unannotated function signatures."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Decorate README with Badges:"})," Include Shields.io CI build, coverage %, and license badges at the top of the README."]})]})]})]}),e.jsx("section",{ref:o,className:"section-hidden",children:e.jsx(y,{title:"Documentation, Docstrings & Typing FAQs",questions:Y})}),e.jsx("section",{ref:o,className:"section-hidden",children:e.jsx(_,{content:V,title:"Topic 3: Writing Complete Documentation Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic3_note.txt"})}),e.jsx("section",{ref:o,className:"section-hidden",children:e.jsx(S,{note:"Code is written once, but read hundreds of times by your team, maintainers, and future employers. In our institutional student management systems across Barrackpore, Kolkata, Ichapur, and Jadavpur, pairing PEP 257 Google docstrings with executable doctests and strict PEP 484 static typing guarantees that every fee formula, admission waiver, and graduation certificate for Mamata, Mahima, and Susmita is self-documenting, autocompleting, and verifiably bug-free."})})]})]})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})),J=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 4: Publishing projects to GitHub with Git commits, issues, and releases\r
# File: conventional_commits_and_git_workflow.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating Conventional Commit validation, SemVer bumping, and Git workflows.\r
"""\r
\r
import re\r
from dataclasses import dataclass\r
\r
@dataclass\r
class ConventionalCommit:\r
    commit_type: str\r
    scope: str | None\r
    description: str\r
    is_breaking: bool = False\r
\r
    @classmethod\r
    def parse(cls, message: str) -> "ConventionalCommit":\r
        pattern = r"^(?P<type>feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(?:\\((?P<scope>[a-zA-Z0-9_-]+)\\))?(?P<breaking>!)?: (?P<desc>.+)$"\r
        match = re.match(pattern, message.strip())\r
        if not match:\r
            raise ValueError(f"Invalid Conventional Commit message: '{message}'")\r
        \r
        return cls(\r
            commit_type=match.group("type"),\r
            scope=match.group("scope"),\r
            description=match.group("desc"),\r
            is_breaking=bool(match.group("breaking"))\r
        )\r
\r
def bump_semver(current_version: str, commits: list[ConventionalCommit]) -> str:\r
    """Calculates next semantic version (MAJOR.MINOR.PATCH) based on commit history."""\r
    major, minor, patch = map(int, current_version.lstrip("v").split("."))\r
\r
    has_breaking = any(c.is_breaking for c in commits)\r
    has_feat = any(c.commit_type == "feat" for c in commits)\r
    has_fix = any(c.commit_type == "fix" for c in commits)\r
\r
    if has_breaking:\r
        return f"v{major + 1}.0.0"\r
    elif has_feat:\r
        return f"v{major}.{minor + 1}.0"\r
    elif has_fix:\r
        return f"v{major}.{minor}.{patch + 1}"\r
    return f"v{major}.{minor}.{patch}"\r
\r
def test_conventional_commits():\r
    print("   [...] Testing Conventional Commit Parsing & SemVer Engine...")\r
\r
    # 1. Parse valid commits\r
    c1 = ConventionalCommit.parse("feat(admission): add Barrackpore regional merit grant")\r
    assert c1.commit_type == "feat" and c1.scope == "admission"\r
    print("   [PASS] 1. Feature commit parsed cleanly")\r
\r
    c2 = ConventionalCommit.parse("fix(ledger): correct tuition tax rounding bug")\r
    assert c2.commit_type == "fix" and c2.scope == "ledger"\r
    print("   [PASS] 2. Bug fix commit parsed cleanly")\r
\r
    # 2. Test Invalid Commit Rejection\r
    try:\r
        ConventionalCommit.parse("updated some files and fixed stuff")\r
        assert False, "Expected ValueError on non-conventional commit"\r
    except ValueError as e:\r
        print("   [PASS] 3. Non-conventional commit message rejected safely")\r
\r
    # 3. SemVer Bump: v1.0.0 -> v1.1.0 (Feature added)\r
    next_ver = bump_semver("v1.0.0", [c1, c2])\r
    assert next_ver == "v1.1.0"\r
    print(f"   [PASS] 4. SemVer bumped: v1.0.0 -> {next_ver} (Minor version bump on 'feat')")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CONVENTIONAL COMMITS] Standardized Commit Parsing & SemVer Engine")\r
    print("=" * 75)\r
\r
    test_conventional_commits()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Adhering to Conventional Commits enables automated release tools")\r
    print("           to bump semantic versions and generate changelogs with zero manual effort.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,X=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 4: Publishing projects to GitHub with Git commits, issues, and releases\r
# File: github_actions_ci_cd_workflow_generator.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating automated generation of multi-platform GitHub Actions CI workflows.\r
"""\r
\r
def generate_github_actions_ci_workflow() -> str:\r
    """Generates an enterprise-grade GitHub Actions CI workflow YAML manifest."""\r
    workflow_yaml = """name: CI Test Suite & Quality Gates\r
\r
on:\r
  push:\r
    branches: [main, develop]\r
  pull_request:\r
    branches: [main]\r
\r
concurrency:\r
  group: \${{ github.workflow }}-\${{ github.ref }}\r
  cancel-in-progress: true\r
\r
jobs:\r
  lint-and-typecheck:\r
    name: Lint & Static Type Check\r
    runs-on: ubuntu-latest\r
    steps:\r
      - name: Checkout Code Repository\r
        uses: actions/checkout@v4\r
\r
      - name: Set up Python 3.12\r
        uses: actions/setup-python@v5\r
        with:\r
          python-version: "3.12"\r
          cache: "pip"\r
\r
      - name: Install Development Dependencies\r
        run: pip install -e ".[dev]"\r
\r
      - name: Run Ruff Linter & Formatter Check\r
        run: ruff check .\r
\r
      - name: Run Mypy Static Type Verification\r
        run: mypy src/\r
\r
  matrix-testing:\r
    name: PyTest Matrix (\${{ matrix.os }} - Py\${{ matrix.python-version }})\r
    needs: lint-and-typecheck\r
    runs-on: \${{ matrix.os }}\r
    strategy:\r
      fail-fast: false\r
      matrix:\r
        os: [ubuntu-latest, windows-latest, macos-latest]\r
        python-version: ["3.10", "3.11", "3.12"]\r
\r
    steps:\r
      - name: Checkout Code\r
        uses: actions/checkout@v4\r
\r
      - name: Set up Python \${{ matrix.python-version }}\r
        uses: actions/setup-python@v5\r
        with:\r
          python-version: \${{ matrix.python-version }}\r
\r
      - name: Install Project & Test Harness\r
        run: pip install -e ".[dev]"\r
\r
      - name: Run Automated PyTest with Branch Coverage\r
        run: pytest --cov=src --cov-branch --cov-report=term-missing --cov-fail-under=85\r
"""\r
    return workflow_yaml\r
\r
def test_workflow_generator():\r
    print("   [...] Generating GitHub Actions CI/CD Pipeline Manifest...")\r
    yaml_content = generate_github_actions_ci_workflow()\r
    assert "concurrency:" in yaml_content\r
    assert "matrix:" in yaml_content\r
    assert "--cov-fail-under=85" in yaml_content\r
    print("   [PASS] 1. GitHub Actions multi-OS and multi-Python matrix workflow generated")\r
\r
def main():\r
    print("=" * 75)\r
    print("[CI/CD WORKFLOWS] Enterprise Multi-Platform Matrix Testing (.github)")\r
    print("=" * 75)\r
\r
    test_workflow_generator()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Multi-platform matrix CI pipelines catch OS-specific path and")\r
    print("           encoding bugs automatically before code is merged into production.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,$=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 4: Publishing projects to GitHub with Git commits, issues, and releases\r
# File: issue_and_pr_templates_scaffolding.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: Demonstrating GitHub Issue Templates and PR review checklists.\r
"""\r
\r
def generate_pull_request_template() -> str:\r
    """Generates standardized Pull Request review checklist manifest."""\r
    return """## 📌 Description of Changes\r
\r
Please provide a brief summary of the changes made and the business requirement satisfied.\r
\r
Fixes #(issue_number)\r
\r
---\r
\r
## 🛠️ Type of Change\r
\r
- [ ] 🐛 Bug fix (non-breaking change fixing an existing defect)\r
- [ ] ✨ New feature (non-breaking addition to functionality)\r
- [ ] 💥 Breaking change (fix or feature modifying existing API contract)\r
- [ ] 📝 Documentation update only\r
- [ ] 🧪 Test suite enhancement / coverage improvement\r
\r
---\r
\r
## ✅ Quality Assurance Checklist\r
\r
- [ ] My code follows the repository's PEP 8 and clean architecture style guidelines.\r
- [ ] I have added docstrings (Google format) and PEP 484 type annotations to new public functions.\r
- [ ] I have written automated unit/integration tests with 100% pass rate.\r
- [ ] Branch coverage meets or exceeds the required threshold (--cov-fail-under=85).\r
- [ ] Mypy static type verification passes with zero errors (\`mypy --strict\`).\r
- [ ] All new and existing automated tests pass locally.\r
"""\r
\r
def generate_bug_report_template() -> str:\r
    """Generates standardized Bug Report markdown template."""\r
    return """---\r
name: 🐛 Bug Report\r
about: Create a report to help us improve and fix defects\r
title: "[BUG]: "\r
labels: ["bug", "triage"]\r
assignees: ""\r
---\r
\r
### 📝 Problem Description\r
A clear and concise description of what the bug is.\r
\r
### 🔄 Steps to Reproduce\r
1. Run command '...'\r
2. Pass argument '...'\r
3. See error traceback: '...'\r
\r
### 🎯 Expected Behavior\r
A clear description of what should have occurred.\r
\r
### 💻 Environment Details\r
- **OS**: [e.g. Windows 11, Ubuntu 24.04]\r
- **Python Version**: [e.g. 3.12.2]\r
- **Package Version**: [e.g. v1.0.0]\r
"""\r
\r
def test_templates():\r
    print("   [...] Generating GitHub Issue & PR Templates...")\r
    pr_template = generate_pull_request_template()\r
    bug_template = generate_bug_report_template()\r
    assert "Quality Assurance Checklist" in pr_template\r
    assert "Steps to Reproduce" in bug_template\r
    print("   [PASS] 1. PR Checklist & Bug Report templates generated cleanly")\r
\r
def main():\r
    print("=" * 75)\r
    print("[COMMUNITY TEMPLATES] Structured GitHub PR & Issue Scaffolding")\r
    print("=" * 75)\r
\r
    test_templates()\r
\r
    print("=" * 75)\r
    print("[TAKEAWAY] Structured PR checklists and issue templates prevent vague bug")\r
    print("           reports and maintain high code quality across team contributions.")\r
    print("=" * 75)\r
\r
if __name__ == "__main__":\r
    main()\r
`,Z=`"""\r
# Module: 004_004_capstone-projects\r
# Topic 4: Publishing projects to GitHub with Git commits, issues, and releases\r
# File: institutional_github_release_orchestrator.py\r
#\r
# Teacher & Mentor: Sukanta Hui\r
# Institution: Coder & Accotax (Barrackpore, Kolkata, West Bengal)\r
# Description: End-to-end automated release pipeline orchestrator simulating changelog\r
#              generation, SemVer tag creation, and wheel artifact distribution.\r
"""\r
\r
from dataclasses import dataclass\r
from datetime import date\r
\r
@dataclass\r
class ReleaseCommit:\r
    commit_hash: str\r
    category: str\r
    author: str\r
    description: str\r
\r
class InstitutionalReleaseOrchestrator:\r
    """Orchestrates production GitHub releases and changelog generation."""\r
    def __init__(self, project_name: str, version: str):\r
        self.project_name = project_name\r
        self.version = version\r
        self.commits: list[ReleaseCommit] = []\r
\r
    def add_commit(self, commit_hash: str, category: str, author: str, description: str):\r
        self.commits.append(ReleaseCommit(commit_hash, category, author, description))\r
\r
    def generate_release_notes(self) -> str:\r
        features = [c for c in self.commits if c.category == "feat"]\r
        fixes = [c for c in self.commits if c.category == "fix"]\r
        docs = [c for c in self.commits if c.category == "docs"]\r
\r
        today_str = date.today().isoformat()\r
        md = f"# 🚀 Release {self.version} ({today_str})\\n\\n"\r
        md += f"Production release of **{self.project_name}** deployed across Barrackpore, Kolkata, and Ichapur campuses.\\n\\n"\r
\r
        if features:\r
            md += "### ✨ New Features\\n"\r
            for f in features:\r
                md += f"- **{f.description}** by @{f.author} ({f.commit_hash[:7]})\\n"\r
            md += "\\n"\r
\r
        if fixes:\r
            md += "### 🐛 Bug Fixes\\n"\r
            for fx in fixes:\r
                md += f"- {fx.description} by @{fx.author} ({fx.commit_hash[:7]})\\n"\r
            md += "\\n"\r
\r
        if docs:\r
            md += "### 📝 Documentation\\n"\r
            for d in docs:\r
                md += f"- {d.description} by @{d.author} ({d.commit_hash[:7]})\\n"\r
            md += "\\n"\r
\r
        md += "### 📦 Distribution Assets\\n"\r
        md += f"- \`institutional_manager-{self.version.lstrip('v')}-py3-none-any.whl\` (Binary Wheel)\\n"\r
        md += f"- \`institutional_manager-{self.version.lstrip('v')}.tar.gz\` (Source Tarball)\\n"\r
\r
        return md\r
\r
def test_release_orchestration():\r
    print("   [...] Testing Release Notes & Artifact Orchestrator...")\r
    orchestrator = InstitutionalReleaseOrchestrator("Institutional Student Manager", "v1.0.0")\r
\r
    # Add milestone commits for student management\r
    orchestrator.add_commit("a1b2c3d4", "feat", "sukantahui", "Add multi-campus SQLite persistence and foreign keys")\r
    orchestrator.add_commit("e5f6a7b8", "feat", "sukantahui", "Implement student fee waiver and ledger calculation engine")\r
    orchestrator.add_commit("c9d0e1f2", "fix", "sukantahui", "Prevent duplicate enrollment collisions via KeyError")\r
    orchestrator.add_commit("b3c4d5e6", "docs", "sukantahui", "Complete Google-style docstrings, README badges, and doctests")\r
\r
    release_notes = orchestrator.generate_release_notes()\r
    assert "Release v1.0.0" in release_notes\r
    assert "New Features" in release_notes\r
    assert "Bug Fixes" in release_notes\r
    assert "Binary Wheel" in release_notes\r
    print("   [PASS] 1. Release v1.0.0 changelog & distribution assets generated successfully")\r
\r
def main():\r
    print("=" * 80)\r
    print("[CASE STUDY] Complete GitHub Release Orchestration Pipeline")\r
    print("=" * 80)\r
\r
    test_release_orchestration()\r
\r
    print("=" * 80)\r
    print("[TAKEAWAY] Automating release note generation from Git history guarantees")\r
    print("           transparent changelogs and reproducible wheel deployments.")\r
    print("=" * 80)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ee=`================================================================================\r
                    CODER & ACCOTAX • EDUCATIONAL TUTORIAL SERIES\r
       PYTHON PROGRAMMING • SEGMENT 4: PRO LEVEL • MODULE 004_004: CAPSTONE PROJECTS\r
           TOPIC 4: PUBLISHING TO GITHUB (COMMITS, ISSUES, RELEASES & CI/CD)\r
================================================================================\r
Teacher & Mentor: Sukanta Hui\r
Location: Barrackpore, West Bengal, India\r
Website: https://www.codernaccotax.co.in\r
\r
--------------------------------------------------------------------------------\r
1. CONVENTIONAL COMMITS SPECIFICATION\r
--------------------------------------------------------------------------------\r
  Format: <type>(<scope>): <short description>\r
\r
  Types:\r
  - feat: A new feature (bumps MINOR version in SemVer)\r
  - fix: A bug fix (bumps PATCH version in SemVer)\r
  - docs: Documentation changes only\r
  - refactor: Code change that neither fixes a bug nor adds a feature\r
  - test: Adding or correcting tests\r
  - chore: Build process, tooling, or dependency updates\r
\r
  Examples:\r
  - feat(admission): add regional scholarship grant for Barrackpore campus\r
  - fix(ledger): prevent overpayment balance corruption in atomic transactions\r
  - docs(readme): add shields.io coverage badge and quickstart guide\r
\r
--------------------------------------------------------------------------------\r
2. GITHUB ACTIONS CI WORKFLOW (.github/workflows/ci.yml)\r
--------------------------------------------------------------------------------\r
  name: CI Test & Quality Gates\r
  on: [push, pull_request]\r
\r
  jobs:\r
    test:\r
      runs-on: \${{ matrix.os }}\r
      strategy:\r
        matrix:\r
          os: [ubuntu-latest, windows-latest, macos-latest]\r
          python-version: ["3.10", "3.11", "3.12"]\r
      steps:\r
        - uses: actions/checkout@v4\r
        - uses: actions/setup-python@v5\r
          with:\r
            python-version: \${{ matrix.python-version }}\r
        - run: pip install -e ".[dev]"\r
        - run: ruff check .\r
        - run: mypy src/\r
        - run: pytest --cov=src --cov-fail-under=85\r
\r
================================================================================\r
       END OF STUDY NOTE • TOPIC 4: GITHUB RELEASES & CI/CD\r
================================================================================\r
`,te=[{question:"What is the 'Conventional Commits' specification and why is it important?",shortAnswer:"Conventional Commits is a lightweight convention on top of commit messages (e.g. 'feat:', 'fix:', 'docs:', 'refactor:', 'test:', 'chore:'), providing structured commit history that enables automated changelog generation and automatic semantic version bumping.",explanation:"Standardized commit syntax enabling automated release tooling.",hint:"Uses structured prefixes like feat: and fix: for readable history and automated changelogs.",level:"basic",codeExample:"git commit -m 'feat(admission): add Barrackpore scholarship rule'"},{question:"How does Semantic Versioning (SemVer: MAJOR.MINOR.PATCH) work in software releases?",shortAnswer:"MAJOR version increments on incompatible breaking API changes; MINOR version increments on backwards-compatible new features; PATCH version increments on backwards-compatible bug fixes.",explanation:"The SemVer versioning specification.",hint:"MAJOR = breaking changes, MINOR = new features, PATCH = bug fixes.",level:"basic",codeExample:"# 1.0.0 → 1.0.1 (Fix) → 1.1.0 (Feature) → 2.0.0 (Breaking change)"},{question:"What is the role of GitHub Actions in a modern Python CI/CD pipeline?",shortAnswer:"GitHub Actions automates continuous integration workflows on every Git push or pull request, executing test suites (pytest), linters (ruff), static type checkers (mypy), and coverage reports across multi-OS and multi-Python matrix environments.",explanation:"Automated continuous integration and testing with GitHub Actions.",hint:"Runs automated tests, linters, and type checks on every PR across Linux/Windows/macOS.",level:"basic",codeExample:"# .github/workflows/ci.yml runs on push & pull_request"},{question:"What is a 'Matrix Build' in GitHub Actions?",shortAnswer:"A strategy that automatically runs the same test job across multiple configurations simultaneously (e.g. 3 Python versions × 3 operating systems = 9 parallel test runs), ensuring cross-platform compatibility.",explanation:"Matrix job execution across OS and Python version combinations.",hint:"Runs tests concurrently across multiple Python versions and operating systems.",level:"moderate",codeExample:`strategy:
  matrix:
    os: [ubuntu-latest, windows-latest]
    python: ['3.10', '3.12']`},{question:"What are GitHub 'Branch Protection Rules' and why should they be enabled on 'main'?",shortAnswer:"Branch protection rules prevent direct pushes to the 'main' branch, enforcing code reviews (PR approval requirements), linear Git history, and mandatory passing CI/CD status checks before any code can be merged.",explanation:"Enforcing quality gates and branch governance.",hint:"Blocks direct pushes to main, requiring passing CI tests and pull request code reviews.",level:"basic",codeExample:"# Enforce: Require pull request reviews + Require status checks to pass"},{question:"Where should GitHub Issue and Pull Request templates be placed in a repository?",shortAnswer:"Inside the '.github/ISSUE_TEMPLATE/' directory (for 'bug_report.md' and 'feature_request.md') and '.github/pull_request_template.md', guiding contributors to submit complete diagnostic information.",explanation:"Standard repository community templates location.",hint:"Inside the .github/ folder (.github/ISSUE_TEMPLATE/ and .github/pull_request_template.md).",level:"basic",codeExample:`.github/ISSUE_TEMPLATE/bug_report.md
.github/pull_request_template.md`},{question:"What is the difference between Trunk-Based Development and Git Flow?",shortAnswer:"Trunk-Based Development merges small, frequent branches directly into the 'main' trunk using short-lived feature branches and continuous integration; Git Flow uses long-lived branches (main, develop, feature, release, hotfix) with scheduled release cycles.",explanation:"Branching strategies comparison in modern software engineering.",hint:"Trunk-Based uses short-lived branches merged quickly into main; Git Flow uses multiple long-lived branches.",level:"moderate",codeExample:"# Trunk-Based: feature-branch → PR → main (Fast CI/CD rhythm)"},{question:"How do you create and push an annotated Git release tag to GitHub?",shortAnswer:`Run 'git tag -a v1.0.0 -m "Release version 1.0.0"' and push it with 'git push origin v1.0.0' (or 'git push --tags').`,explanation:"Creating and publishing annotated Git release tags.",hint:"git tag -a v1.0.0 -m 'Release 1.0.0' && git push origin v1.0.0.",level:"basic",codeExample:`git tag -a v1.0.0 -m 'Version 1.0.0 Release'
git push origin v1.0.0`},{question:"What is a 'Wheel' distribution ('.whl') in Python packaging?",shortAnswer:"A Wheel is a built-package format (ZIP-based archive) that can be installed instantly by 'pip' without needing to run build steps or compile C extensions at install time, providing fast and reliable package installation.",explanation:"Python built distribution standard (PEP 427).",hint:"A pre-built package archive (.whl) that pip installs instantly without build overhead.",level:"moderate",codeExample:"python -m build # Generates dist/my_package-1.0.0-py3-none-any.whl"},{question:"What is the purpose of 'Trusted Publishing' (OIDC) when publishing Python packages to PyPI from GitHub Actions?",shortAnswer:"OpenID Connect (OIDC) allows GitHub Actions workflows to publish packages to PyPI directly using short-lived cryptographic tokens, eliminating the need to store long-lived permanent API tokens in GitHub repository secrets.",explanation:"Modern secure package publishing via OIDC Trusted Publishing.",hint:"Uses short-lived tokens to publish to PyPI without storing permanent secret keys.",level:"complex",codeExample:`permissions:
  id-token: write # Required for PyPI OIDC Trusted Publishing`},{question:"What is a 'Draft Release' on GitHub?",shortAnswer:"An unpublished release staging area that allows maintainers to prepare release notes, review changelogs, and attach compiled wheel binaries before making the release publicly visible to users.",explanation:"Release staging and drafting in GitHub.",hint:"A private staging area for release notes and wheel assets before public release.",level:"basic",codeExample:"# Draft releases allow review of release notes before publishing"},{question:`Why should you never use 'git commit -m "fixes"' or vague commit messages?`,shortAnswer:"Vague commit messages destroy project history, make debugging regressions via 'git bisect' nearly impossible, and prevent automated tools from generating clear release changelogs.",explanation:"Git history hygiene and bisect debugging.",hint:"Destroys project history and prevents automated changelogs; always write descriptive commit messages.",level:"basic",codeExample:`# ANTI-PATTERN: git commit -m 'update code'
# BEST PRACTICE: git commit -m 'fix(ledger): correct tuition tax rounding'`},{question:"What is 'git bisect' and how does clean Git history facilitate it?",shortAnswer:"'git bisect' uses binary search through commit history to automatically pinpoint the exact commit that introduced a bug; having small atomic commits that each pass tests makes bisecting fast and accurate.",explanation:"Binary search regression hunting via git bisect.",hint:"Uses binary search to find the exact commit that caused a regression.",level:"moderate",codeExample:`git bisect start
git bisect bad HEAD
git bisect good v1.0.0`},{question:"What does the 'actions/checkout@v4' action do in GitHub Actions?",shortAnswer:"It clones the Git repository into the CI runner's workspace so subsequent workflow steps can access source code, test files, and configuration manifests.",explanation:"Repository checkout step in GitHub Actions.",hint:"Clones your repository code into the GitHub Actions virtual runner.",level:"basic",codeExample:"- uses: actions/checkout@v4"},{question:"What is the purpose of an open-source 'LICENSE' file (e.g. MIT vs Apache 2.0)?",shortAnswer:"The LICENSE file legally grants others permission to use, copy, modify, and distribute your software under specified terms; without a license, the code is under exclusive copyright and legally cannot be used by anyone else.",explanation:"Open-source legal licensing fundamentals.",hint:"Legally grants permission to use and modify your software; without it, code cannot be legally used.",level:"basic",codeExample:"# MIT License: Permissive, simple, allows commercial & private use"},{question:"How do you automatically attach binary build artifacts (wheels, tarballs) to a GitHub Release?",shortAnswer:`Using the 'softprops/action-gh-release' action in a release workflow triggered on Git tag push ('tags: ["v*"]'), uploading all files matching 'dist/*'.`,explanation:"Automated release asset attachment.",hint:"Trigger on tag push and use action-gh-release to upload files in dist/*.",level:"moderate",codeExample:`- uses: softprops/action-gh-release@v2
  with:
    files: dist/*`},{question:"What is 'Squash and Merge' in GitHub Pull Requests?",shortAnswer:"Squash and Merge combines all intermediate commits from a feature branch into a single clean commit on the 'main' branch, keeping the main history tidy and linear.",explanation:"Linear git history through PR commit squashing.",hint:"Combines all branch commits into one single commit when merging to main.",level:"basic",codeExample:"# Consolidates 10 WIP commits into 1 clean Conventional Commit on main"},{question:"How do you specify Python version requirements in 'pyproject.toml'?",shortAnswer:`Under the '[project]' table using the 'requires-python' key (e.g. 'requires-python = ">=3.10"').`,explanation:"Specifying minimum supported Python runtime versions.",hint:`Use 'requires-python = ">=3.10"' inside pyproject.toml.`,level:"basic",codeExample:`[project]
requires-python = '>=3.10'`},{question:"What is an 'Atomic Commit' in Git?",shortAnswer:"An atomic commit makes a single, complete, cohesive change (and its corresponding test updates) that leaves the codebase in a working, passing state, never mixing unrelated bug fixes or refactoring.",explanation:"Atomic commit discipline in professional engineering.",hint:"A single cohesive change with its tests that leaves the test suite passing.",level:"basic",codeExample:"# Atomic commit: feature implementation + unit tests together"},{question:"What is the ultimate golden rule of publishing Python software to GitHub?",shortAnswer:"Follow Conventional Commits, protect the 'main' branch with mandatory multi-platform CI/CD quality gates, publish tagged releases with automated changelogs and wheel assets, and provide clear issue templates.",explanation:"The complete enterprise Python GitHub publishing standard.",hint:"Conventional commits + protected main + multi-OS CI/CD + tagged releases with wheels.",level:"basic",codeExample:"# Enterprise GitHub Publishing Standard"}];function ne(){const x=c.useRef([]),[i,u]=c.useState("ciMatrix"),[a,g]=c.useState("FEAT"),[m,f]=c.useState("v1.0.0");let l="v1.1.0",o="feat(admission): add Barrackpore regional merit grant",n="Minor version bump (+0.1.0) due to backwards-compatible new feature";a==="FEAT"?(l="v1.1.0",o="feat(admission): add Barrackpore regional merit grant",n="Minor bump (1.0.0 → 1.1.0) for new backwards-compatible functionality."):a==="FIX"?(l="v1.0.1",o="fix(ledger): prevent overpayment balance corruption in atomic transactions",n="Patch bump (1.0.0 → 1.0.1) for backwards-compatible bug fix."):a==="DOCS"?(l="v1.0.0",o="docs(readme): add shields.io coverage badge and quickstart guide",n="No version bump (1.0.0 → 1.0.0) for documentation-only changes."):a==="BREAKING"&&(l="v2.0.0",o="feat(api)!: migrate student ID schema to UUIDv4 format",n="Major bump (1.0.0 → 2.0.0) due to breaking change in API/database schema.");const r=`# .github/workflows/ci.yml - Production Multi-Platform CI Matrix
name: CI Test Suite & Quality Gates

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

concurrency:
  group: \${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true

jobs:
  matrix-testing:
    name: PyTest Matrix (\${{ matrix.os }} - Py\${{ matrix.python-version }})
    runs-on: \${{ matrix.os }}
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest, windows-latest, macos-latest]
        python-version: ["3.10", "3.11", "3.12"]

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: \${{ matrix.python-version }}
          cache: "pip"

      - name: Install Project in Editable Mode
        run: pip install -e ".[dev]"

      - name: Run Ruff Linter
        run: ruff check .

      - name: Run Mypy Static Type Verification
        run: mypy src/

      - name: Run PyTest with Quality Gates
        run: pytest --cov=src --cov-branch --cov-report=term-missing --cov-fail-under=85`;c.useEffect(()=>{const s=new IntersectionObserver(h=>{h.forEach(b=>{b.isIntersecting&&b.target.classList.add("section-visible")})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});return x.current.forEach(h=>{h&&s.observe(h)}),()=>s.disconnect()},[]);const t=s=>{s&&!x.current.includes(s)&&x.current.push(s)};return e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 antialiased font-sans p-4 sm:p-6 md:p-10 pb-28 selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("header",{ref:t,className:"section-hidden max-w-5xl mx-auto mb-12 pb-8 border-b border-slate-800/80",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-xs sm:text-sm font-mono font-semibold bg-teal-950/80 text-teal-300 px-3 py-1 rounded-full border border-teal-800/80 shadow-sm shadow-teal-950/50",children:"Segment 4 • Module 004_004"}),e.jsx("span",{className:"text-xs sm:text-sm font-mono bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/80 shadow-sm shadow-cyan-950/50",children:"Topic 4"}),e.jsx("span",{className:"text-xs sm:text-sm font-medium text-slate-400",children:"Capstone Projects, Portfolio & Interview Mastery"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Publishing to GitHub: ",e.jsx("span",{className:"text-teal-400",children:"Commits, Releases & CI/CD"})]}),e.jsxs("p",{className:"text-lg sm:text-xl text-slate-300 mt-3 max-w-3xl font-normal leading-relaxed",children:["Master open-source publishing, Git version control hygiene, and automated GitHub continuous integration in Python: writing structured Conventional Commits (",e.jsx("code",{className:"text-teal-300 font-mono",children:"feat:"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"fix:"}),"), managing Semantic Versioning (SemVer), configuring multi-OS and multi-Python GitHub Actions matrix pipelines (",e.jsx("code",{className:"text-cyan-300 font-mono",children:".github/workflows/ci.yml"}),"), establishing branch protection rules, generating automated changelogs, and attaching compiled Wheel binary distributions to GitHub Releases."]}),e.jsxs("div",{className:"flex flex-wrap gap-2 sm:gap-3 mt-5",children:[e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📝 Conventional Commits Specification"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"🏷️ Semantic Versioning (SemVer)"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"⚙️ Multi-OS GitHub Actions Matrix"}),e.jsx("span",{className:"text-xs sm:text-sm bg-slate-900/90 border border-slate-800 px-3.5 py-1.5 rounded-lg text-slate-300 font-medium",children:"📦 GitHub Releases & Binary Wheels"})]})]}),e.jsxs("div",{className:"max-w-5xl mx-auto space-y-16",children:[e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🏛️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"1. The Professional GitHub Publishing Architecture"})]}),e.jsxs("div",{className:"space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg",children:[e.jsx("p",{children:"Publishing production software requires disciplined Git hygiene, automated quality gates, and standardized release engineering:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 my-6 not-prose",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/40 border border-teal-800/60 shadow-lg",children:[e.jsx("div",{className:"text-teal-400 font-bold text-sm mb-1",children:"1️⃣ Conventional Commits"}),e.jsx("code",{className:"text-xs font-mono text-teal-300 block mb-1",children:"feat:, fix:, docs:"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Standardized prefixes enabling automated changelog generation and automatic SemVer version bumping."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 shadow-lg",children:[e.jsx("div",{className:"text-cyan-400 font-bold text-sm mb-1",children:"2️⃣ Semantic Versioning"}),e.jsx("code",{className:"text-xs font-mono text-cyan-300 block mb-1",children:"MAJOR.MINOR.PATCH"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Precise version signals: breaking API changes (Major), new features (Minor), and bug fixes (Patch)."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-purple-950/40 border border-purple-800/60 shadow-lg",children:[e.jsx("div",{className:"text-purple-400 font-bold text-sm mb-1",children:"3️⃣ GitHub Actions CI"}),e.jsx("code",{className:"text-xs font-mono text-purple-300 block mb-1",children:"matrix: [Ubuntu, Win, Mac]"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Executes linters, static type checks, and pytest coverage quality gates across multi-OS environments on every PR."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 shadow-lg",children:[e.jsx("div",{className:"text-amber-400 font-bold text-sm mb-1",children:"4️⃣ Binary Releases"}),e.jsx("code",{className:"text-xs font-mono text-amber-300 block mb-1",children:"dist/*.whl + Tarballs"}),e.jsx("p",{className:"text-[11px] text-slate-300",children:"Builds and attaches pre-compiled wheel binary distribution packages directly to tagged GitHub releases."})]})]}),e.jsxs("div",{className:"bg-slate-950/70 p-5 rounded-xl border-l-4 border-teal-500 border border-slate-800/80",children:[e.jsx("h3",{className:"text-white font-bold text-base mb-1",children:"Branch Protection: The Defense Line Against Broken Production"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed font-mono",children:["Never push directly to ",e.jsx("code",{className:"text-teal-300 font-mono",children:"main"}),"! Always configure GitHub Branch Protection Rules requiring: 1. Pull Request peer reviews, 2. Passing GitHub Actions CI status checks (Ruff, Mypy, PyTest), and 3. Linear Git history via Squash-and-Merge."]})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-3xl",children:"📐"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"2. Visualizing CI/CD Matrix, SemVer Flow & PR Review Gates"})]}),e.jsxs("div",{className:"flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold",children:[e.jsx("button",{onClick:()=>u("ciMatrix"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="ciMatrix"?"bg-teal-900/50 text-teal-300 border border-teal-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"GitHub Actions CI Matrix"}),e.jsx("button",{onClick:()=>u("semverFlow"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="semverFlow"?"bg-cyan-900/50 text-cyan-300 border border-cyan-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"Conventional Commits & SemVer"}),e.jsx("button",{onClick:()=>u("prReviewGate"),className:d("px-3 py-1.5 rounded-lg transition-all",i==="prReviewGate"?"bg-purple-900/50 text-purple-300 border border-purple-700/60 shadow-sm":"text-slate-400 hover:text-white"),children:"PR Quality Gate Lifecycle"})]})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base",children:"Examining multi-OS matrix testing, automated semantic versioning calculations, and protected PR merge flows:"}),e.jsx("div",{className:"bg-slate-950 rounded-xl p-4 sm:p-6 overflow-x-auto border border-slate-800/90 shadow-2xl",children:i==="ciMatrix"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#2dd4bf",fontSize:"14",fontWeight:"bold",children:"GITHUB ACTIONS MULTI-PLATFORM CI MATRIX (9 PARALLEL RUNNERS)"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"235",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"15",y:"25",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"Event Trigger"}),e.jsx("text",{x:"15",y:"55",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"on: [push, PR]"}),e.jsx("text",{x:"15",y:"75",fill:"#bae6fd",fontSize:"9",fontFamily:"monospace",children:"branches: [main]"}),e.jsx("rect",{x:"10",y:"115",width:"160",height:"105",rx:"4",fill:"#082f49"}),e.jsx("text",{x:"15",y:"135",fill:"#38bdf8",fontSize:"8",fontWeight:"bold",children:"Pre-Flight Job:"}),e.jsx("text",{x:"15",y:"152",fill:"#e0f2fe",fontSize:"8",children:"1. Ruff Linter"}),e.jsx("text",{x:"15",y:"169",fill:"#e0f2fe",fontSize:"8",children:"2. Mypy Type Check"}),e.jsx("text",{x:"15",y:"186",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Gate Passed ✅"})]}),e.jsx("path",{d:"M 220 160 L 250 160",stroke:"#14b8a6",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(260, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"340",height:"235",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"15",y:"25",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"Matrix Testing Grid (3x3 = 9 Runners)"}),e.jsx("rect",{x:"15",y:"45",width:"310",height:"50",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"25",y:"65",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Ubuntu 24.04: Py3.10 | Py3.11 | Py3.12"}),e.jsx("text",{x:"25",y:"82",fill:"#86efac",fontSize:"8",children:"3 Parallel Linux Runners ✅"}),e.jsx("rect",{x:"15",y:"105",width:"310",height:"50",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"25",y:"125",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"Windows Server: Py3.10 | Py3.11 | Py3.12"}),e.jsx("text",{x:"25",y:"142",fill:"#86efac",fontSize:"8",children:"3 Parallel Windows Runners (CP1252 Checked) ✅"}),e.jsx("rect",{x:"15",y:"165",width:"310",height:"50",rx:"4",fill:"#022c22",stroke:"#0d9488"}),e.jsx("text",{x:"25",y:"185",fill:"#a7f3d0",fontSize:"9",fontFamily:"monospace",children:"macOS 14: Py3.10 | Py3.11 | Py3.12"}),e.jsx("text",{x:"25",y:"202",fill:"#86efac",fontSize:"8",children:"3 Parallel macOS Runners ✅"})]}),e.jsx("path",{d:"M 610 160 L 640 160",stroke:"#14b8a6",strokeWidth:"3",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(650, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"170",height:"235",rx:"6",fill:"#1e1b4b",stroke:"#818cf8"}),e.jsx("text",{x:"15",y:"25",fill:"#e0e7ff",fontSize:"11",fontWeight:"bold",children:"Quality Gate"}),e.jsx("rect",{x:"10",y:"45",width:"150",height:"175",rx:"4",fill:"#0f172a",stroke:"#4f46e5"}),e.jsx("text",{x:"15",y:"70",fill:"#facc15",fontSize:"9",fontWeight:"bold",children:"Coverage Audit:"}),e.jsx("text",{x:"15",y:"90",fill:"#a5b4fc",fontSize:"8",children:"Total Coverage: 96%"}),e.jsx("text",{x:"15",y:"105",fill:"#a5b4fc",fontSize:"8",children:"Threshold: >= 85%"}),e.jsx("rect",{x:"15",y:"130",width:"140",height:"40",rx:"4",fill:"#064e3b"}),e.jsx("text",{x:"22",y:"153",fill:"#86efac",fontSize:"9",fontWeight:"bold",children:"BUILD: PASSED ✅"}),e.jsx("text",{x:"15",y:"195",fill:"#e0e7ff",fontSize:"7",children:"Ready for PR Merge"})]})]}):i==="semverFlow"?e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#38bdf8",fontSize:"14",fontWeight:"bold",children:"CONVENTIONAL COMMITS TO SEMANTIC VERSIONING (SEMVER) MAPPING"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#082f49",stroke:"#0ea5e9"}),e.jsx("rect",{x:"25",y:"35",width:"240",height:"180",rx:"6",fill:"#0369a1",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"60",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1. PATCH (1.0.0 ➔ 1.0.1)"}),e.jsx("text",{x:"35",y:"85",fill:"#e0f2fe",fontSize:"9",fontFamily:"monospace",children:"fix(ledger): fix tax math"}),e.jsx("text",{x:"35",y:"105",fill:"#e0f2fe",fontSize:"9",fontFamily:"monospace",children:"perf(db): optimize index"}),e.jsx("text",{x:"35",y:"135",fill:"#bae6fd",fontSize:"8",children:"Backwards-compatible bug fix."}),e.jsx("text",{x:"35",y:"150",fill:"#bae6fd",fontSize:"8",children:"Zero new features added."}),e.jsx("text",{x:"35",y:"195",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Trigger: 'fix:' / 'perf:'"}),e.jsx("rect",{x:"290",y:"35",width:"240",height:"180",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"300",y:"60",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"2. MINOR (1.0.0 ➔ 1.1.0)"}),e.jsx("text",{x:"300",y:"85",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"feat(admission): add waiver"}),e.jsx("text",{x:"300",y:"105",fill:"#ccfbf1",fontSize:"9",fontFamily:"monospace",children:"feat(cli): add export command"}),e.jsx("text",{x:"300",y:"135",fill:"#a7f3d0",fontSize:"8",children:"Backwards-compatible new feature."}),e.jsx("text",{x:"300",y:"150",fill:"#a7f3d0",fontSize:"8",children:"Existing APIs continue working."}),e.jsx("text",{x:"300",y:"195",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"Trigger: 'feat:'"}),e.jsx("rect",{x:"555",y:"35",width:"240",height:"180",rx:"6",fill:"#4c0519",stroke:"#f43f5e"}),e.jsx("text",{x:"565",y:"60",fill:"#fda4af",fontSize:"11",fontWeight:"bold",children:"3. MAJOR (1.0.0 ➔ 2.0.0)"}),e.jsx("text",{x:"565",y:"85",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:"feat(api)!: migrate to UUID"}),e.jsx("text",{x:"565",y:"105",fill:"#fecdd3",fontSize:"9",fontFamily:"monospace",children:"BREAKING CHANGE: new schema"}),e.jsx("text",{x:"565",y:"135",fill:"#ffe4e6",fontSize:"8",children:"Incompatible breaking change."}),e.jsx("text",{x:"565",y:"150",fill:"#ffe4e6",fontSize:"8",children:"Requires caller code migration."}),e.jsx("text",{x:"565",y:"195",fill:"#fb7185",fontSize:"8",fontWeight:"bold",children:"Trigger: 'feat!:' / 'BREAKING'"})]})]}):e.jsxs("svg",{viewBox:"0 0 880 340",className:"w-full h-auto min-w-[700px] font-sans",children:[e.jsx("text",{x:"30",y:"30",fill:"#c084fc",fontSize:"14",fontWeight:"bold",children:"PROTECTED MAIN BRANCH & PULL REQUEST QUALITY GATE LIFECYCLE"}),e.jsxs("g",{transform:"translate(30, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"820",height:"245",rx:"8",fill:"#1e1b4b",stroke:"#a855f7"}),e.jsx("rect",{x:"25",y:"40",width:"220",height:"165",rx:"6",fill:"#0c4a6e",stroke:"#38bdf8"}),e.jsx("text",{x:"35",y:"65",fill:"#ffffff",fontSize:"11",fontWeight:"bold",children:"1. Feature Branch"}),e.jsx("text",{x:"35",y:"90",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"git checkout -b feat/waiver"}),e.jsx("text",{x:"35",y:"110",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:'git commit -m "feat(...)"'}),e.jsx("text",{x:"35",y:"130",fill:"#bae6fd",fontSize:"8",fontFamily:"monospace",children:"git push origin feat/waiver"}),e.jsx("text",{x:"35",y:"180",fill:"#facc15",fontSize:"8",fontWeight:"bold",children:"Isolated Development"}),e.jsx("path",{d:"M 255 120 L 285 120",stroke:"#a855f7",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"295",y:"40",width:"240",height:"165",rx:"6",fill:"#042f2e",stroke:"#2dd4bf"}),e.jsx("text",{x:"305",y:"65",fill:"#5eead4",fontSize:"11",fontWeight:"bold",children:"2. PR Automated CI Gate"}),e.jsx("text",{x:"305",y:"90",fill:"#ccfbf1",fontSize:"8",children:"✓ 9/9 Matrix Tests Passing"}),e.jsx("text",{x:"305",y:"108",fill:"#ccfbf1",fontSize:"8",children:"✓ 96% Branch Coverage (>= 85%)"}),e.jsx("text",{x:"305",y:"126",fill:"#ccfbf1",fontSize:"8",children:"✓ Ruff & Mypy Strict Clean"}),e.jsx("text",{x:"305",y:"144",fill:"#ccfbf1",fontSize:"8",children:"✓ 1 Peer Review Approved"}),e.jsx("text",{x:"305",y:"180",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"All Status Checks Green"}),e.jsx("path",{d:"M 545 120 L 575 120",stroke:"#a855f7",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"585",y:"40",width:"210",height:"165",rx:"6",fill:"#3b0764",stroke:"#c084fc"}),e.jsx("text",{x:"595",y:"65",fill:"#f3e8ff",fontSize:"11",fontWeight:"bold",children:"3. Squash Merge ➔ Release"}),e.jsx("text",{x:"595",y:"90",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"Merge to main (Linear)"}),e.jsx("text",{x:"595",y:"110",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"SemVer Tag: v1.1.0"}),e.jsx("text",{x:"595",y:"130",fill:"#d8b4fe",fontSize:"8",fontFamily:"monospace",children:"Build Wheels: dist/*.whl"}),e.jsx("text",{x:"595",y:"150",fill:"#d8b4fe",fontSize:"8",children:"Changelog published!"}),e.jsx("text",{x:"595",y:"180",fill:"#86efac",fontSize:"8",fontWeight:"bold",children:"🚀 Live Production Release"})]})]})})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"🧪"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"3. Interactive Conventional Commit & SemVer Release Simulator"})]}),e.jsx("p",{className:"text-slate-300 mb-6 text-base leading-relaxed",children:"Select a Conventional Commit type to observe automatic Semantic Versioning calculations, changelog generation, and GitHub Actions CI workflow triggers:"}),e.jsxs("div",{className:"bg-slate-950 p-5 sm:p-6 rounded-xl border border-slate-800/90 space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Select Conventional Commit Category:"}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:[{id:"FEAT",label:"feat: (Feature)",bump:"MINOR (+0.1.0)"},{id:"FIX",label:"fix: (Bug Fix)",bump:"PATCH (+0.0.1)"},{id:"DOCS",label:"docs: (Docs Only)",bump:"NO BUMP"},{id:"BREAKING",label:"feat!: (Breaking)",bump:"MAJOR (+1.0.0)"}].map(s=>e.jsxs("button",{onClick:()=>g(s.id),className:d("p-2.5 rounded-xl border text-left transition-all",a===s.id?s.id==="BREAKING"?"bg-rose-950/60 border-rose-500 shadow-md shadow-rose-950/50":"bg-teal-950/60 border-teal-500 shadow-md shadow-teal-950/50":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"),children:[e.jsx("div",{className:"text-xs font-bold text-slate-200",children:s.label}),e.jsx("div",{className:"text-[10px] text-cyan-400 font-mono mt-0.5",children:s.bump})]},s.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-teal-900/50",children:[e.jsx("div",{className:"text-xs text-teal-400 font-medium mb-1",children:"Base SemVer Version"}),e.jsx("div",{className:"text-2xl font-bold font-mono text-teal-300",children:m})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-cyan-900/50",children:[e.jsx("div",{className:"text-xs text-cyan-400 font-medium mb-1",children:"Calculated Next Release"}),e.jsx("div",{className:"text-2xl font-bold font-mono text-cyan-300",children:l}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:n})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded-xl border border-purple-900/50",children:[e.jsx("div",{className:"text-xs text-purple-400 font-medium mb-1",children:"Conventional Git Message"}),e.jsx("div",{className:"text-xs font-mono text-purple-200 mt-1 leading-snug break-all",children:o})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2",children:"Generated .github/workflows/ci.yml CI/CD Manifest:"}),e.jsx("pre",{className:"p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm font-mono text-teal-200 overflow-x-auto leading-relaxed",children:r})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"💻"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"4. Production Code Labs & Release Automation"})]}),e.jsx("p",{className:"text-slate-300 mb-8 text-base leading-relaxed",children:"Inspect, run, and master all four production-grade release engineering labs covering Conventional Commit parsing, multi-platform GitHub Actions CI workflows, issue templates, and the complete institutional release orchestrator:"}),e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-teal-300",children:"Lab 1: Conventional Commit Parsing & SemVer Calculation Engine"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Parsing structured commit headers (",e.jsx("code",{className:"text-teal-300 font-mono",children:"feat(scope):"}),", ",e.jsx("code",{className:"text-teal-300 font-mono",children:"fix(scope):"}),") and calculating next SemVer tags."]})]}),e.jsx(p,{fileModule:J,title:"conventional_commits_and_git_workflow.py",highlightLines:[18,30,48,62]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-cyan-300",children:"Lab 2: Multi-Platform GitHub Actions CI/CD Workflow Generator"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Generating multi-OS matrix testing pipelines across Ubuntu, Windows, and macOS with coverage quality gates."})]}),e.jsx(p,{fileModule:X,title:"github_actions_ci_cd_workflow_generator.py",highlightLines:[14,32,52,68]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-purple-300",children:"Lab 3: GitHub Issue & Pull Request Templates Scaffolder"}),e.jsxs("p",{className:"text-sm text-slate-400",children:["Scaffolding structured Bug Report issue templates and Pull Request review checklists inside ",e.jsx("code",{className:"text-purple-300 font-mono",children:".github/"}),"."]})]}),e.jsx(p,{fileModule:$,title:"issue_and_pr_templates_scaffolding.py",highlightLines:[12,28,44]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3",children:[e.jsx("h3",{className:"text-lg font-bold text-amber-300",children:"Lab 4: Complete Institutional GitHub Release Orchestrator Case Study"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Full release orchestration pipeline generating automated changelogs, SemVer tag creation, and wheel distribution assets for v1.0.0."})]}),e.jsx(p,{fileModule:Z,title:"institutional_github_release_orchestrator.py",highlightLines:[20,36,52,68]})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"5. Publishing & CI/CD Pitfalls & Anti-Patterns"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"1. Pushing Directly to Main"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:"Pushing directly to the production branch bypasses CI test runs and peer review, causing broken deployments."}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:["# ANTI-PATTERN: git push origin main",`
`,"# BEST PRACTICE: Protect main; require PR + CI pass"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"2. Vague Commit Messages"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:'Writing commit messages like "fixes" or "updates" destroys project history and breaks automated changelogs.'}),e.jsxs("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:['# ANTI-PATTERN: git commit -m "fixed stuff"',`
`,'# BEST PRACTICE: git commit -m "fix(ledger): correct tax rounding"']})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"3. Single-OS CI Testing"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Running CI on Ubuntu only hides Windows filesystem backslash and encoding (",e.jsx("code",{className:"text-rose-400 font-mono",children:"CP1252"}),") crashes."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: matrix: os: [ubuntu-latest, windows-latest, macos-latest]"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/50",children:[e.jsx("h3",{className:"text-rose-300 font-bold text-base mb-1",children:"4. Releases Without Binary Wheels"}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed mb-2",children:["Publishing Git tags without building and attaching ",e.jsx("code",{className:"text-rose-400 font-mono",children:".whl"})," artifacts forces slow builds during installation."]}),e.jsx("pre",{className:"text-[11px] font-mono bg-slate-950/80 p-2 rounded text-rose-300",children:"# FIX: Build dist/*.whl and attach via action-gh-release"})]})]})]}),e.jsxs("section",{ref:t,className:"section-hidden bg-slate-900/80 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-950/40 border border-slate-800/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("span",{className:"text-3xl",children:"✅"}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-bold text-white",children:"6. Professional Publishing & CI/CD Checklist"})]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm sm:text-base",children:[e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Strict Conventional Commits:"})," Format all commits as ",e.jsx("code",{className:"text-teal-300 font-mono",children:"type(scope): description"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Multi-OS Matrix CI:"})," Run automated tests across Ubuntu, Windows, and macOS with Python 3.10/3.11/3.12."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Enforce Branch Protection:"})," Block direct pushes to ",e.jsx("code",{className:"text-teal-300 font-mono",children:"main"})," and require passing CI status checks."]})]}),e.jsxs("div",{className:"flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"✓"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-white",children:"Publish Tagged Releases:"})," Create annotated SemVer tags with automated changelogs and wheel assets."]})]})]})]}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(y,{title:"GitHub Publishing, Commits & CI/CD FAQs",questions:te})}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(_,{content:ee,title:"Topic 4: Publishing Projects to GitHub Study Note",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic4_note.txt"})}),e.jsx("section",{ref:t,className:"section-hidden",children:e.jsx(S,{note:"A professional developer is defined by their release engineering discipline. In our institutional student management deployment pipeline across Barrackpore, Kolkata, Ichapur, and Jadavpur, using Conventional Commits, multi-OS GitHub Actions matrix testing, and automated SemVer release tagging guarantees that every feature update for Mamata, Mahima, and Susmita is thoroughly verified across Linux and Windows before rolling into production."})})]})]})}const ce=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"}));export{ie as T,oe as a,le as b,de as c,ce as d};
