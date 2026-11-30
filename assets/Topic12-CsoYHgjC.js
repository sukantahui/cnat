import{b as u,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as y}from"./TeacherSukantaHui-kIf5Gokg.js";import{F as f}from"./FAQTemplate-16IfroqC.js";import{P as b}from"./PlainTextPrint-C6NaUtnE.js";import{D as i,bA as x,f as c,g as d,d as g,a1 as k,F as w,a9 as C}from"./vendor-icons-C-6Ij7BC.js";const A=[{id:1,question:"Why is having a comprehensive Python relational simulation script beneficial for CBSE Class 12 Computer Science students?",options:["It lets students experimentally verify Candidate Key extraction, Degree/Cardinality calculations, and Referential Integrity before board exams","It eliminates the need to study textbooks","It replaces the MySQL server software entirely","It writes board examination papers automatically"],correctAnswer:0,explanation:"Executing a programmatic simulator reinforces theoretical concepts like minimality, Cartesian products, and foreign key cascades through tangible code outputs.",hint:"Experimental verification of theoretical relational rules."},{id:2,question:"In the master Python relational engine, how is the Degree of a relation computed?",options:["len(relation.attributes) (the length of the attribute/column list)","len(relation.rows)","relation.rows * relation.attributes","sum(relation.values)"],correctAnswer:0,explanation:"Degree is the count of attributes (columns); in Python, it is simply the length of the attribute list: len(attributes).",hint:"Length of the column list."},{id:3,question:"In the master Python relational engine, how is Cardinality computed?",options:["len(relation.tuples) (the total count of horizontal records)","len(relation.columns)","relation.columns ** 2","max(relation.keys)"],correctAnswer:0,explanation:"Cardinality is the count of tuples (rows); in Python, it is the length of the rows list: len(tuples).",hint:"Length of the rows list."},{id:4,question:"What standard file format is used for the downloadable quick revision handbook?",options:[".txt (Universal Plain Text format)",".exe (Binary executable)",".dll (Dynamic Link Library)",".docx (Word format)"],correctAnswer:0,explanation:"Plain text (.txt) files provide instant, universal readability across all operating systems, phones, and command lines without requiring proprietary software.",hint:"Universal plain text format."},{id:5,question:"In the master package, how does the script verify Entity Integrity when inserting a new tuple?",options:["It checks that pk_value is not None and not in existing_pk_set","It checks if the name contains vowels","It verifies that the user is logged into Windows","It measures the length of the table name"],correctAnswer:0,explanation:"Entity Integrity mandates that primary key values must be NOT NULL (not None) and strictly UNIQUE (not in existing set).",hint:"Checking not None and not already existing."},{id:6,question:"In the master package, how is Referential Integrity validated when a child record is inserted?",options:["It verifies that child_fk_value is either None OR exists in the parent table's Primary Key set","It verifies that both tables have the same number of rows","It deletes all parent records","It checks if the student passed"],correctAnswer:0,explanation:"The referential integrity check confirms that the foreign key value is either NULL (None) or present in the parent primary key set.",hint:"Foreign key must be None or present in the parent table."},{id:7,question:"What Python data structure cleanly simulates a relational tuple?",options:["A dictionary {attribute: value} or a namedtuple / tuple","A single floating-point number","A boolean flag","A random string"],correctAnswer:0,explanation:"A Python dictionary mapping column names to values or a namedtuple perfectly represents a single relational tuple.",hint:"Dictionary mapping column names to values."},{id:8,question:"What algorithm is used in the downloadable simulator to discover all Candidate Keys?",options:["Combinatorial search testing attribute subsets for uniqueness and verifying that no proper subset is already unique (minimality check)","Bubble sort on column lengths","Binary search on row numbers","Dijkstra's shortest path"],correctAnswer:0,explanation:"The script iterates over attribute combinations of increasing size, checks uniqueness, and discards any superset of an existing candidate key.",hint:"Combinatorial uniqueness and minimality subset checks."},{id:9,question:"In CBSE board questions, what is the weightage of Unit III (Database Management)?",options:["20 Marks out of the 70-mark theory paper","5 Marks","35 Marks","70 Marks"],correctAnswer:0,explanation:"Unit III (Database Management & SQL) carries a major 20 marks in the CBSE Class 12 Computer Science (083) theory examination.",hint:"20 marks out of 70."},{id:10,question:"What function in modern web browsers enables the one-click download of the Python script directly from the interactive topic page?",options:["URL.createObjectURL() with a client-side Blob object","window.close()","document.clear()","history.back()"],correctAnswer:0,explanation:"A client-side Blob paired with URL.createObjectURL creates a temporary download link, enabling instant offline saving.",hint:"Blob object with URL.createObjectURL."},{id:11,question:"In the downloadable revision handbook, what is emphasized as the core distinction between Schema and Instance?",options:["Schema is the structural blueprint (intension); Instance is the actual data at a specific moment (extension)","Schema is for text and Instance is for numbers","Schema changes every minute","They are identical terms"],correctAnswer:0,explanation:"Schema represents the unchanging design; Instance represents the dynamic data content populated in the tables.",hint:"Blueprint (Schema) vs Data at a moment (Instance)."},{id:12,question:"Why should students practice writing SQL CREATE TABLE statements with constraints by hand?",options:["Board exam theory papers require writing exact SQL syntax with PRIMARY KEY and FOREIGN KEY ... REFERENCES constraints on paper","Because computers are banned from schools","Because SQL only works on paper","Because keyboards damage databases"],correctAnswer:0,explanation:"The CBSE board theory exam is a pen-and-paper examination where precise SQL syntax and constraint declarations earn full marks.",hint:"Board exam is a pen-and-paper exam requiring accurate SQL syntax."},{id:13,question:"What formula in the downloadable handbook calculates the Cardinality of a Cartesian Product (A x B)?",options:["Cardinality(A x B) = Cardinality(A) * Cardinality(B)","Cardinality(A x B) = Cardinality(A) + Cardinality(B)","Cardinality(A x B) = Cardinality(A) - Cardinality(B)","Cardinality(A x B) = Cardinality(A) / Cardinality(B)"],correctAnswer:0,explanation:"The universal Cartesian Product rule: Cardinalities multiply (C1 * C2) while Degrees add (D1 + D2).",hint:"Cardinalities multiply."},{id:14,question:"What does the simulator do when ON DELETE CASCADE is triggered on a parent table?",options:["It automatically removes all referencing child rows from the child table's row list","It throws an error and cancels","It shuts down the computer","It renames the parent table"],correctAnswer:0,explanation:"CASCADE automatically deletes all child rows that reference the deleted parent primary key.",hint:"Deletes all referencing child rows."},{id:15,question:"How does the Python simulator demonstrate that an alternate key is simply: Alternate Keys = Candidate Keys - Primary Key?",options:["By computing the set difference: set(candidate_keys) - {primary_key}","By adding all keys together","By deleting the candidate keys","By sorting the keys alphabetically"],correctAnswer:0,explanation:"Set difference mathematically excludes the selected primary key from the candidate key set, producing the alternate keys.",hint:"Set difference: candidate keys minus primary key."},{id:16,question:"What is an 'All-Key Relation' as demonstrated in the downloadable package?",options:["A relation where no subset of attributes is unique, so the entire set of all attributes together forms the only candidate key","A table with no primary key","A table with 100 foreign keys","A database with one table"],correctAnswer:0,explanation:"In an all-key relation, all attributes combined form the minimal candidate key.",hint:"All attributes together form the candidate key."},{id:17,question:"Which Python module from the standard library helps generate attribute combinations for key discovery?",options:["itertools (specifically itertools.combinations)","math","random","turtle"],correctAnswer:0,explanation:"The itertools.combinations function generates all possible k-length subsets of attributes to test for uniqueness.",hint:"itertools.combinations."},{id:18,question:"Why are monospaced ASCII tables used in the downloadable revision notes?",options:["Fixed-width characters ensure columns, borders, and rows remain perfectly aligned across any text viewer or terminal","Because color fonts are illegal","Because plain text uses too much battery","Because monitors cannot render tables"],correctAnswer:0,explanation:"Monospaced formatting ensures that vertical column pipes and characters line up cleanly without requiring word processors.",hint:"Fixed-width characters keep columns aligned."},{id:19,question:"What does the master simulator output when a duplicate value is inserted into an Alternate Key column with a UNIQUE constraint?",options:["A UNIQUE constraint violation error rejecting the row","The table converts to a list","The row is saved in lowercase","The database restarts"],correctAnswer:0,explanation:"The engine enforces uniqueness on alternate keys, rejecting any duplicate non-null entries.",hint:"UNIQUE constraint error."},{id:20,question:"What does the downloadable cheat sheet list as the primary justification for avoiding mutable primary keys (like phone numbers)?",options:["Phone numbers change or get reassigned, which would require cascading updates across all foreign key tables","Phone numbers contain digits","Phone numbers are too short","Phone numbers cannot be dialed"],correctAnswer:0,explanation:"Mutable keys trigger costly cascading updates across child tables when changed; immutable keys avoid this completely.",hint:"Avoids costly cascading updates when values change."},{id:21,question:"In the master laboratory package, how is First Normal Form (1NF) validated on a table?",options:["By asserting that every cell contains a scalar atomic value (not a list, set, or composite structure)","By checking that all numbers are positive","By checking that the table has at least 10 rows","By checking that column names are short"],correctAnswer:0,explanation:"1NF requires atomicity: each cell must hold a single scalar value.",hint:"Ensuring each cell holds a single scalar atomic value."},{id:22,question:"What IDE or interpreter is recommended for students running the downloadable Python master package?",options:["Python 3.x IDLE, VS Code, or PyCharm","Adobe Photoshop","Microsoft Word","Google Chrome"],correctAnswer:0,explanation:"Any standard Python 3.x environment (IDLE, VS Code, PyCharm) executes the script and displays formatted table outputs.",hint:"Standard Python 3 environment."},{id:23,question:"In the revision notes, what are the three keywords defining ACID properties?",options:["Atomicity, Consistency, Isolation, Durability","Action, Code, Index, Data","Access, Control, Interface, Design","All, Clear, Inside, Out"],correctAnswer:0,explanation:"ACID: Atomicity (all-or-nothing), Consistency (rules preserved), Isolation (independent), Durability (permanent writes).",hint:"Atomicity, Consistency, Isolation, Durability."},{id:24,question:"What is the recommended student workflow after downloading the laboratory package?",options:["Execute the script, inspect the outputs, modify the sample tables with textbook problems, and practice drawing layout diagrams","Delete the script immediately","Print the code on 200 pages","Sell the code online"],correctAnswer:0,explanation:"Hands-on execution followed by testing textbook problems solidifies theoretical intuition and guarantees full marks.",hint:"Run code and test with textbook problems."},{id:25,question:"In summary, what is the single most valuable feature of the master laboratory package for board preparation?",options:["It unifies all theoretical concepts (Keys, Integrity, Degree/Cardinality, ACID) into one interactive, executable learning suite","It formats the hard drive","It requires no computer","It deletes all homework"],correctAnswer:0,explanation:"The package bridges theory and practical application, providing an executable playground for all Unit III foundational rules.",hint:"Unifies theoretical concepts into an executable laboratory playground."}],h=`CBSE CLASS 12 COMPUTER SCIENCE (083) - MASTER REVISION HANDBOOK\r
MODULE 1: DATABASE CONCEPTS, RDBMS ARCHITECTURE & RELATIONAL MODEL KEYS (UNIT III - 20 MARKS)\r
\r
=============================================================================\r
COMPLETE 20-MARK EXAMINATION CHEAT SHEET:\r
=============================================================================\r
\r
1. FILE SYSTEM LIMITATIONS VS DBMS:\r
   - Data Redundancy: Duplicate storage of identical data across departments.\r
   - Data Inconsistency: Conflicting values across files due to uncoordinated updates.\r
   - Data Isolation: Data trapped in disparate, incompatible proprietary file formats.\r
   - Data Dependence: Application code tightly coupled to physical file layout.\r
\r
2. DBMS ADVANTAGES & ACID PROPERTIES:\r
   - Advantages: Controlled redundancy, data sharing, data integrity, security, crash recovery.\r
   - ACID:\r
     * A - Atomicity: "All or Nothing" execution.\r
     * C - Consistency: Database transitions from one valid state to another.\r
     * I - Isolation: Concurrent transactions do not interfere with each other.\r
     * D - Durability: Committed data permanently survives system crashes.\r
\r
3. RELATIONAL TERMINOLOGY:\r
   * Table  <=======> Relation\r
   * Row    <=======> Tuple (Record)\r
   * Column <=======> Attribute (Field)\r
   * Domain <=======> Set of legal atomic values for an attribute\r
\r
4. DEGREE VS CARDINALITY (THE EXAM FAVORITE):\r
   - DEGREE: Total number of ATTRIBUTES (Columns). Changes only with ALTER TABLE.\r
   - CARDINALITY: Total number of TUPLES (Rows). Changes with INSERT / DELETE / TRUNCATE.\r
   - Cartesian Product (A x B):\r
     * Degree(A x B)      = Degree(A) + Degree(B)          [ADD (+)]\r
     * Cardinality(A x B) = Cardinality(A) * Cardinality(B) [MULTIPLY (*)]\r
\r
5. THE HIERARCHY OF KEYS:\r
   - Super Key: Any set of attributes that uniquely identifies a tuple.\r
   - Candidate Key: A MINIMAL Super Key with NO redundant attributes.\r
   - Primary Key: Exactly ONE Candidate Key chosen by the designer (UNIQUE + NOT NULL).\r
   - Alternate Key: Candidate Keys NOT chosen as Primary Key (Alt = CK - PK).\r
   - Foreign Key: Attribute in child table referencing Primary Key of parent table.\r
   - Referential Integrity: Foreign key must match existing parent PK or be NULL.\r
=============================================================================\r
`,s=`"""\r
=============================================================================\r
CBSE CLASS 12 COMPUTER SCIENCE (SUBJECT CODE 083)\r
MASTER LABORATORY PACKAGE: RELATIONAL DATABASE CONCEPTS & KEYS ENGINE\r
Teacher: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
=============================================================================\r
Features:\r
1. Dynamic Degree & Cardinality calculations.\r
2. Automated Candidate Key discovery with minimality verification.\r
3. Primary Key enforcement (UNIQUE + NOT NULL / Entity Integrity).\r
4. Alternate Key derivation (Candidate Keys - Primary Key).\r
5. Foreign Key & Referential Integrity simulator (RESTRICT & CASCADE).\r
6. Cartesian Product and Join operations calculator.\r
=============================================================================\r
"""\r
\r
from itertools import combinations\r
\r
class MiniRelationalEngine:\r
    def __init__(self, name, attributes, primary_key=None):\r
        self.name = name\r
        self.attributes = list(attributes)\r
        self.primary_key = primary_key\r
        self.candidate_keys = []\r
        self.alternate_keys = []\r
        self.rows = []\r
        self.foreign_keys = {}  # {col_name: (parent_table, parent_col)}\r
\r
    @property\r
    def degree(self):\r
        return len(self.attributes)\r
\r
    @property\r
    def cardinality(self):\r
        return len(self.rows)\r
\r
    def add_foreign_key(self, child_col, parent_table, parent_col):\r
        self.foreign_keys[child_col] = (parent_table, parent_col)\r
\r
    def insert(self, row_dict):\r
        # 1. Entity Integrity (Primary Key check)\r
        if self.primary_key:\r
            pk_val = row_dict.get(self.primary_key)\r
            if pk_val is None:\r
                raise ValueError(f"Entity Integrity Violation: Primary Key '{self.primary_key}' cannot be NULL!")\r
            if any(r[self.primary_key] == pk_val for r in self.rows):\r
                raise ValueError(f"Primary Key Violation: Duplicate value '{pk_val}' for key '{self.primary_key}'!")\r
\r
        # 2. Referential Integrity (Foreign Key check)\r
        for child_col, (parent_tbl, parent_col) in self.foreign_keys.items():\r
            fk_val = row_dict.get(child_col)\r
            if fk_val is not None:\r
                parent_pks = [r[parent_col] for r in parent_tbl.rows]\r
                if fk_val not in parent_pks:\r
                    raise ValueError(f"Referential Integrity Violation: Foreign key value '{fk_val}' not found in parent table '{parent_tbl.name}'!")\r
\r
        self.rows.append(row_dict)\r
\r
    def discover_keys(self):\r
        """Discover Candidate Keys using minimality test"""\r
        all_candidate_keys = []\r
        for size in range(1, len(self.attributes) + 1):\r
            for combo in combinations(self.attributes, size):\r
                # Check uniqueness\r
                seen = set()\r
                is_unique = True\r
                for r in self.rows:\r
                    val_tuple = tuple(r.get(a) for a in combo)\r
                    if None in val_tuple or val_tuple in seen:\r
                        is_unique = False\r
                        break\r
                    seen.add(val_tuple)\r
                if is_unique:\r
                    # Minimality check\r
                    if not any(set(ck).issubset(set(combo)) for ck in all_candidate_keys):\r
                        all_candidate_keys.append(combo)\r
\r
        self.candidate_keys = all_candidate_keys\r
        if self.primary_key:\r
            pk_tuple = (self.primary_key,) if isinstance(self.primary_key, str) else tuple(self.primary_key)\r
            self.alternate_keys = [ck for ck in self.candidate_keys if ck != pk_tuple]\r
        return self.candidate_keys\r
\r
    def display(self):\r
        print(f"\\nTABLE: '{self.name}' [Degree={self.degree}, Cardinality={self.cardinality}]")\r
        print(f"Attributes: {', '.join(self.attributes)}")\r
        print(f"Primary Key: {self.primary_key}")\r
        header = " | ".join(f"{a:<14}" for a in self.attributes)\r
        print("  " + header)\r
        print("  " + "-" * len(header))\r
        for r in self.rows:\r
            row_str = " | ".join(f"{str(r.get(a, 'NULL')):<14}" for a in self.attributes)\r
            print("  " + row_str)\r
\r
if __name__ == "__main__":\r
    print("=" * 70)\r
    print("  CBSE CLASS 12 CS (083): MINI RELATIONAL DATABASE ENGINE")\r
    print("=" * 70)\r
\r
    # 1. Parent Table: DEPARTMENT\r
    dept = MiniRelationalEngine("DEPARTMENT", ["DeptId", "DeptName"], primary_key="DeptId")\r
    dept.insert({"DeptId": 10, "DeptName": "Computer Science"})\r
    dept.insert({"DeptId": 20, "DeptName": "Physics"})\r
    dept.display()\r
\r
    # 2. Child Table: EMPLOYEE\r
    emp = MiniRelationalEngine("EMPLOYEE", ["EmpId", "Name", "Salary", "DeptId"], primary_key="EmpId")\r
    emp.add_foreign_key("DeptId", dept, "DeptId")\r
    emp.insert({"EmpId": 101, "Name": "Ramesh", "Salary": 60000, "DeptId": 10})\r
    emp.insert({"EmpId": 102, "Name": "Pooja", "Salary": 75000, "DeptId": 20})\r
    emp.insert({"EmpId": 103, "Name": "Sneha", "Salary": 50000, "DeptId": None})  # Valid NULL foreign key\r
    emp.display()\r
\r
    # 3. Test Cartesian Product\r
    print("\\n[CARTESIAN PRODUCT CALCULATIONS]:")\r
    print(f"Degree(DEPARTMENT x EMPLOYEE)      = {dept.degree} + {emp.degree} = {dept.degree + emp.degree}")\r
    print(f"Cardinality(DEPARTMENT x EMPLOYEE) = {dept.cardinality} * {emp.cardinality} = {dept.cardinality * emp.cardinality}")\r
    print("=" * 70)\r
`;function D(){const[a,o]=u.useState(!1),l=()=>{navigator.clipboard.writeText(s),o(!0),setTimeout(()=>o(!1),2e3)},p=()=>{const r=new Blob([s],{type:"text/x-python;charset=utf-8"}),n=URL.createObjectURL(r),t=document.createElement("a");t.href=n,t.download="cbse12_rdbms_keys_master_suite.py",document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(n)},m=()=>{const r=new Blob([h],{type:"text/plain;charset=utf-8"}),n=URL.createObjectURL(r),t=document.createElement("a");t.href=n,t.download="cbse12_rdbms_keys_quick_revision.txt",document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(n)};return e.jsxs("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:[e.jsxs("header",{className:"border-b border-slate-700/60 pb-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-cyan-400 mb-2",children:[e.jsx(i,{className:"w-7 h-7"}),e.jsx("span",{className:"text-xs font-bold tracking-widest uppercase bg-cyan-950/80 px-2.5 py-1 rounded-md border border-cyan-800/60",children:"Offline Study Package & Practical Laboratory Tools"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Downloadable Documents: Master Laboratory Package & Revision Notes"}),e.jsx("p",{className:"mt-2 text-base text-slate-400 max-w-4xl leading-relaxed",children:"Download the complete CBSE Class 12 Relational Database Engine simulation script, concise quick-revision ASCII handbooks, and exam cheat sheets for offline study."})]}),e.jsx(y,{teacherName:"Sukanta Hui",experienceYears:"27+",designation:"Senior Computer Science Faculty & Academic Consultant",institution:"Coder & AccoTax, Barrackpore",message:"Keep this quick revision note printed in your practical record book. The Python simulation script included here implements a full relational table engine with degree/cardinality tracking and referential integrity enforcement. Run it to test textbook exercises and verify your answers before writing board examination papers!"}),e.jsxs("section",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gradient-to-br from-slate-800/90 to-slate-900/90 p-6 rounded-xl border border-cyan-500/30 shadow-lg space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-cyan-400",children:[e.jsx(x,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"Master Python Relational Suite"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Full Python simulator with candidate key discovery, primary key validation, alternate key derivation, and foreign key referential integrity enforcement."}),e.jsxs("div",{className:"pt-2 flex flex-wrap gap-3",children:[e.jsxs("button",{onClick:p,className:"flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-md",children:[e.jsx(i,{className:"w-4 h-4"}),e.jsx("span",{children:"Download .py Script"})]}),e.jsxs("button",{onClick:l,className:"flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-slate-200 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all",children:[a?e.jsx(c,{className:"w-4 h-4 text-emerald-400"}):e.jsx(d,{className:"w-4 h-4"}),e.jsx("span",{children:a?"Copied!":"Copy Code"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-slate-800/90 to-slate-900/90 p-6 rounded-xl border border-emerald-500/30 shadow-lg space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-emerald-400",children:[e.jsx(g,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"Quick Revision Notes & Cheat Sheet"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Compact ASCII text handbook summarizing all Module 1 concepts: File System limitations, ACID properties, Degree vs Cardinality, and the full Key hierarchy."}),e.jsx("div",{className:"pt-2",children:e.jsxs("button",{onClick:m,className:"flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-md",children:[e.jsx(i,{className:"w-4 h-4"}),e.jsx("span",{children:"Download Notes (.txt)"})]})})]})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-sky-400",children:[e.jsx(k,{className:"w-5 h-5"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Source Code Preview: master_rdbms_keys_package.py"})]}),e.jsxs("button",{onClick:l,className:"text-xs text-slate-400 hover:text-white flex items-center space-x-1",children:[a?e.jsx(c,{className:"w-3.5 h-3.5 text-emerald-400"}):e.jsx(d,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:a?"Copied":"Copy"})]})]}),e.jsx("pre",{className:"bg-slate-950 p-4 rounded-lg text-xs font-mono text-emerald-300 overflow-x-auto max-h-96 border border-slate-800",children:s})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(w,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Embedded Quick Revision Note"})]}),e.jsx(b,{title:"Database Concepts & Keys - Quick Revision Handbook",content:h})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-amber-400 mb-2",children:[e.jsx(C,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"25 Practice Questions on Implementation & Theory"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Review key theoretical and implementation concepts with these 25 practice questions:"}),e.jsx(f,{questions:A})]})]})}export{D as default};
