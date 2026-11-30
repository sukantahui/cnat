import{b as s,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{F as x}from"./FAQTemplate-16IfroqC.js";import{P as E}from"./PlainTextPrint-C6NaUtnE.js";import{A as h,d as S,u as v,an as _,af as q,ab as M,b as N,aD as O,h as F,F as A,a9 as j}from"./vendor-icons-C-6Ij7BC.js";const d=[{setId:1,title:"Set 1: Binary Modes, Pickle Module & dump() / load() Basics",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which Python standard library module is required to read and write complex Python objects to a binary file?
(a) binary
(b) pickle
(c) serial
(d) struct`,solution:"(b) pickle. The pickle module implements binary protocols for serializing and deserializing a Python object structure.",markingScheme:"1 Mark for (b) pickle."},{qNo:2,marks:1,question:"What is the difference between dump() and load() functions in the pickle module?",solution:"dump(data, file) writes (serializes) a Python object to an open binary file. load(file) reads (deserializes) a Python object from an open binary file.",markingScheme:"1 Mark (0.5 for dump writes/serializes, 0.5 for load reads/deserializes)."},{qNo:3,marks:1,question:`Which exception is raised when load() attempts to read past the end of a binary file?
(a) FileNotFoundError
(b) ValueError
(c) EOFError
(d) StopIteration`,solution:"(c) EOFError. When unpickling reaches the end of file, pickle.load() raises EOFError.",markingScheme:"1 Mark for (c) EOFError."},{qNo:4,marks:1,question:"State whether binary files undergo any automatic line-break conversions like '\\r\\n' to '\\n'.",solution:"No. Binary files store raw bytes with zero character encoding translation or newline conversion.",markingScheme:"1 Mark for No (stores raw bytes without conversion)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Identify errors in the following code and write the corrected version:
import pickle
data = {'rno': 1, 'name': 'Aarav'}
f = open('student.dat', 'w')
pickle.dump(f, data)
f.close()`,solution:`Errors:
1. File mode must be binary ('wb'), not 'w'.
2. The parameter order for pickle.dump is (data, file), not (file, data).
Corrected Code:
f = open('student.dat', 'wb')
pickle.dump(data, f)
f.close()`,markingScheme:"1 Mark for 'wb' mode correction, 1 Mark for pickle.dump(data, f) parameter order."},{qNo:6,marks:2,question:"Why can't binary files be viewed cleanly using a regular text editor like Notepad?",solution:"Binary files contain arbitrary byte streams, headers, and protocol markers that do not map to printable ASCII/Unicode characters, rendering them as unreadable gibberish in text editors.",markingScheme:"1 Mark for non-printable raw byte sequences, 1 Mark for lack of character encoding."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write the standard loop construct using try-except to read all objects from a binary file until EOF.",solution:`import pickle

with open('records.dat', 'rb') as f:
    try:
        while True:
            rec = pickle.load(f)
            print(rec)
    except EOFError:
        pass # End of file reached safely`,markingScheme:"1 Mark for while True loop with pickle.load(f), 1.5 Marks for try-except EOFError handling, 0.5 Mark for 'rb' mode."},{qNo:8,marks:3,question:"Write a function append_student(rec) that appends a dictionary rec to a binary file 'students.dat'.",solution:`import pickle

def append_student(rec):
    with open('students.dat', 'ab') as f:
        pickle.dump(rec, f)`,markingScheme:"1.5 Marks for 'ab' mode, 1.5 Marks for pickle.dump(rec, f)."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A binary file 'inventory.dat' stores items where each record is a list [item_id, item_name, quantity, price]. Write a complete Python program with two functions:
1. add_items(): Inputs items from user until they choose to stop, dumping each record into 'inventory.dat'.
2. display_low_stock(threshold): Reads all records and displays those whose quantity is strictly less than threshold.`,solution:`import pickle

def add_items():
    with open('inventory.dat', 'ab') as f:
        while True:
            iid = int(input('Enter Item ID: '))
            name = input('Enter Item Name: ')
            qty = int(input('Enter Quantity: '))
            price = float(input('Enter Price: '))
            pickle.dump([iid, name, qty, price], f)
            more = input('Add more items? (y/n): ').lower()
            if more != 'y':
                break

def display_low_stock(threshold):
    print(f'=== ITEMS WITH QUANTITY < {threshold} ===')
    found = False
    with open('inventory.dat', 'rb') as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[2] < threshold:
                    print(f'ID: {rec[0]} | Name: {rec[1]} | Qty: {rec[2]} | Price: {rec[3]}')
                    found = True
        except EOFError:
            pass
    if not found:
        print('No items below threshold.')`,markingScheme:"2.5 Marks for add_items() loop & 'ab' pickle.dump, 2.5 Marks for display_low_stock() EOFError loop & condition check, 1 Mark for clean display formatting."}]}]},{setId:2,title:"Set 2: Record Searching & Filtering in Binary Files",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which mode should be used to append records to an existing binary file without overwriting previous data?
(a) 'wb'
(b) 'ab'
(c) 'rb+'
(d) 'w+'`,solution:"(b) 'ab'. Append binary mode positions the file pointer at the end of the file.",markingScheme:"1 Mark for (b) 'ab'."},{qNo:2,marks:1,question:"What is unpickling in Python?",solution:"Unpickling is the inverse process of pickling, where a byte stream from a binary file is converted back into an active Python object hierarchy in memory.",markingScheme:"1 Mark for converting byte stream back to Python object hierarchy."},{qNo:3,marks:1,question:"True or False: A binary file can store heterogeneous Python data types like dictionaries, lists, and tuples in the same file.",solution:"True. Each pickle.dump() serializes whatever Python object is passed.",markingScheme:"1 Mark for True."},{qNo:4,marks:1,question:"What happens if you open an existing binary file in 'wb' mode?",solution:"The existing file is truncated to 0 bytes and all previous data is deleted.",markingScheme:"1 Mark for truncation to 0 bytes / deletion of old data."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Predict the output of the code below:
import pickle
with open('test.dat', 'wb') as f:
    pickle.dump([10, 20], f)
    pickle.dump([30, 40], f)
with open('test.dat', 'rb') as f:
    r1 = pickle.load(f)
    print(r1[0] + r1[1])`,solution:`The first pickle.load(f) reads the first list [10, 20].
r1[0] + r1[1] = 10 + 20 = 30.
Output:
30`,markingScheme:"1 Mark for identifying first list [10, 20], 1 Mark for sum 30."},{qNo:6,marks:2,question:"Why is a while True loop inside a try-except EOFError block necessary when reading multiple records using pickle.load()?",solution:"pickle.load() unpickles exactly one object per call. Since binary files do not have a built-in count of objects, looping until EOFError is the standard and robust way to consume all pickled objects.",markingScheme:"1 Mark for one object per call, 1 Mark for EOFError signal."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function search_employee(emp_id) in Python to search for an employee in 'emp.dat' where records are dictionaries {'eid': int, 'name': str, 'salary': float}. Display details if found, else print 'Employee not found'.",solution:`import pickle

def search_employee(emp_id):
    found = False
    with open('emp.dat', 'rb') as f:
        try:
            while True:
                emp = pickle.load(f)
                if emp['eid'] == emp_id:
                    print(f"Found: Name: {emp['name']}, Salary: {emp['salary']}")
                    found = True
                    break
        except EOFError:
            pass
    if not found:
        print('Employee not found')`,markingScheme:"1 Mark for file opening and try-except EOFError, 1.5 Marks for matching emp['eid'], 0.5 Mark for not found message."},{qNo:8,marks:3,question:"Write a function count_books(author_name) to count how many books by the specified author exist in 'books.dat' where each record is a dictionary {'bno': int, 'title': str, 'author': str, 'price': float}.",solution:`import pickle

def count_books(author_name):
    count = 0
    with open('books.dat', 'rb') as f:
        try:
            while True:
                b = pickle.load(f)
                if b['author'].lower() == author_name.lower():
                    count += 1
        except EOFError:
            pass
    return count`,markingScheme:"1 Mark for reading loop, 1.5 Marks for case-insensitive author match, 0.5 Mark for returning count."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A binary file 'student.dat' contains records of students with structure [RollNo, Name, Marks]. Write a Python program with functions:
1. insert_student(roll, name, marks): Appends the record.
2. scholarship_students(): Displays all students who have scored 90 marks or above, along with the total count of such students.`,solution:`import pickle

def insert_student(roll, name, marks):
    with open('student.dat', 'ab') as f:
        pickle.dump([roll, name, marks], f)

def scholarship_students():
    count = 0
    print('=== SCHOLARSHIP ELIGIBLE CANDIDATES (>= 90 MARKS) ===')
    with open('student.dat', 'rb') as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[2] >= 90:
                    print(f'Roll: {rec[0]} | Name: {rec[1]} | Marks: {rec[2]}')
                    count += 1
        except EOFError:
            pass
    print(f'Total Scholarship Students: {count}')`,markingScheme:"2 Marks for insert_student() in 'ab' mode, 2.5 Marks for scholarship_students() search logic and >= 90 condition, 1.5 Marks for count display."}]}]},{setId:3,title:"Set 3: Record Updating Using In-Place Seeking or Temporary Files",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which mode allows both reading and updating a binary file?
(a) 'rb+'
(b) 'r+'
(c) 'ab'
(d) 'wb'`,solution:"(a) 'rb+'. 'rb+' opens the binary file for both reading and writing without truncation.",markingScheme:"1 Mark for (a) 'rb+'."},{qNo:2,marks:1,question:"Why is updating records in a binary file using 'rb+' challenging if the updated object changes in size?",solution:"Pickled byte streams have variable lengths. If a modified record's byte size differs from the original, dumping it in-place can overwrite or misalign subsequent records.",markingScheme:"1 Mark for explanation of variable byte length and byte collision."},{qNo:3,marks:1,question:`Which standard module is used to rename and delete files on the operating system?
(a) sys
(b) os
(c) io
(d) shutil`,solution:"(b) os. Functions os.remove() and os.rename() handle file removal and renaming.",markingScheme:"1 Mark for (b) os."},{qNo:4,marks:1,question:"What does f.tell() return when called on a binary file object?",solution:"The exact current byte offset of the file pointer from the beginning of the file.",markingScheme:"1 Mark for exact byte offset."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Explain the two-file (temp file) strategy used to update or delete records in binary files.",solution:`1. Open original file in 'rb' mode and a 'temp.dat' file in 'wb' mode.
2. Read records sequentially; write updated or retained records into 'temp.dat'.
3. Close both files, remove the original file (os.remove), and rename 'temp.dat' to the original file name (os.rename).`,markingScheme:"1 Mark for copying to temp with modification/filter, 1 Mark for os.remove and os.rename."},{qNo:6,marks:2,question:"Write code to delete 'student.dat' from the disk safely using the os module.",solution:`import os
if os.path.exists('student.dat'):
    os.remove('student.dat')`,markingScheme:"1 Mark for os.path.exists check, 1 Mark for os.remove."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function update_marks_in_memory(filename, roll, new_marks) that loads all records into a Python list, updates the target student's marks, and rewrites the file in 'wb' mode.",solution:`import pickle

def update_marks_in_memory(filename, roll, new_marks):
    records = []
    found = False
    with open(filename, 'rb') as f:
        try:
            while True:
                records.append(pickle.load(f))
        except EOFError:
            pass
    for r in records:
        if r[0] == roll:
            r[2] = new_marks
            found = True
            break
    with open(filename, 'wb') as f:
        for r in records:
            pickle.dump(r, f)
    return found`,markingScheme:"1 Mark for loading all records, 1 Mark for list modification, 1 Mark for rewriting with 'wb' mode."},{qNo:8,marks:3,question:"Write a function delete_item(item_id) that deletes a record from 'items.dat' using a temporary file.",solution:`import pickle, os

def delete_item(item_id):
    found = False
    with open('items.dat', 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                rec = pickle.load(fin)
                if rec[0] != item_id:
                    pickle.dump(rec, fout)
                else:
                    found = True
        except EOFError:
            pass
    os.remove('items.dat')
    os.rename('temp.dat', 'items.dat')
    return found`,markingScheme:"1 Mark for reading fin and writing fout, 1 Mark for skipping target rec[0] == item_id, 1 Mark for os.remove and os.rename."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A binary file 'salary.dat' stores employee records: {'eid': int, 'name': str, 'dept': str, 'salary': float}. Write a complete Python function hike_department_salary(dept_name, percentage) that:
1. Increases the salary of all employees in dept_name by the given percentage.
2. Uses a temporary file approach.
3. Prints the old and new salaries of all affected employees.
4. Displays the total number of employees whose salaries were updated.`,solution:`import pickle, os

def hike_department_salary(dept_name, percentage):
    updated_count = 0
    with open('salary.dat', 'rb') as fin, open('temp_sal.dat', 'wb') as fout:
        try:
            while True:
                emp = pickle.load(fin)
                if emp['dept'].lower() == dept_name.lower():
                    old_sal = emp['salary']
                    emp['salary'] += emp['salary'] * (percentage / 100)
                    print(f"Emp {emp['name']} (ID {emp['eid']}): {old_sal} -> {emp['salary']}")
                    updated_count += 1
                pickle.dump(emp, fout)
        except EOFError:
            pass
            
    os.remove('salary.dat')
    os.rename('temp_sal.dat', 'salary.dat')
    print(f'Total employees updated in {dept_name}: {updated_count}')`,markingScheme:"2 Marks for temp file setup and loop, 2 Marks for department matching and percentage calculation, 2 Marks for os.remove/rename and reporting."}]}]},{setId:4,title:"Set 4: Multiple Record Pickling, Protocols & Nested Structures",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What is the return value of pickle.dump()?
(a) True
(b) None
(c) Number of bytes written
(d) The object itself`,solution:"(b) None. pickle.dump() writes data directly to the stream and returns None.",markingScheme:"1 Mark for (b) None."},{qNo:2,marks:1,question:"Can an entire list of dictionaries be dumped in a single pickle.dump() call?",solution:"Yes. Python can pickle any composite structure including a list of dictionaries in one single call.",markingScheme:"1 Mark for Yes with explanation."},{qNo:3,marks:1,question:"What is the advantage of pickling an entire list of records at once versus record by record?",solution:"Dumping the entire list requires only a single I/O operation and unpickles in one load() call without needing an EOFError loop.",markingScheme:"1 Mark for single I/O operation / no EOF loop needed."},{qNo:4,marks:1,question:"What is pickle.HIGHEST_PROTOCOL?",solution:"An integer constant specifying the highest binary serialization protocol version available in the installed Python interpreter.",markingScheme:"1 Mark for highest available protocol constant."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
import pickle
data = [[1, 'A'], [2, 'B']]
with open('pairs.dat', 'wb') as f:
    pickle.dump(data, f)
with open('pairs.dat', 'rb') as f:
    res = pickle.load(f)
    print(len(res), res[1][1])`,solution:`res is the list [[1, 'A'], [2, 'B']].
len(res) is 2.
res[1][1] is 'B'.
Output:
2 B`,markingScheme:"1 Mark for 2, 1 Mark for B."},{qNo:6,marks:2,question:"What error occurs if you call pickle.load(f) on a file opened in 'r' (text) mode?",solution:"TypeError: file must have 'read' and 'readline' attributes or UnpicklingError/TypeError: 'str' does not have expected buffer interface.",markingScheme:"1 Mark for TypeError / UnpicklingError, 1 Mark for explaining text mode mismatch."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function save_bulk_students(filename, student_list) that serializes a whole list of student dictionaries into a binary file.",solution:`import pickle

def save_bulk_students(filename, student_list):
    with open(filename, 'wb') as f:
        pickle.dump(student_list, f)`,markingScheme:"1 Mark for 'wb' mode, 1.5 Marks for pickle.dump(student_list, f), 0.5 Mark for function signature."},{qNo:8,marks:3,question:"Write a function read_bulk_students(filename) that reads the bulk student list from filename and returns only students scoring above 75.",solution:`import pickle

def read_bulk_students(filename):
    with open(filename, 'rb') as f:
        all_students = pickle.load(f)
    return [s for s in all_students if s['marks'] > 75]`,markingScheme:"1.5 Marks for loading the single list object, 1.5 Marks for list comprehension filtering > 75."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A binary file 'flights.dat' stores flights where each record is a dictionary {'fno': str, 'source': str, 'destination': str, 'fare': float, 'seats': int}. Write functions:
1. add_flight(fno, src, dest, fare, seats)
2. search_flights(src, dest): Displays all flights between src and dest with fare <= 5000 and seats > 0.
3. book_seat(fno): Decrements available seats for flight fno by 1 and updates the file.`,solution:`import pickle, os

def add_flight(fno, src, dest, fare, seats):
    with open('flights.dat', 'ab') as f:
        pickle.dump({'fno': fno, 'source': src, 'destination': dest, 'fare': fare, 'seats': seats}, f)

def search_flights(src, dest):
    with open('flights.dat', 'rb') as f:
        try:
            while True:
                fl = pickle.load(f)
                if fl['source'].lower() == src.lower() and fl['destination'].lower() == dest.lower() and fl['fare'] <= 5000 and fl['seats'] > 0:
                    print(f"Flight {fl['fno']} | Fare: {fl['fare']} | Seats: {fl['seats']}")
        except EOFError:
            pass

def book_seat(fno):
    booked = False
    with open('flights.dat', 'rb') as fin, open('temp_f.dat', 'wb') as fout:
        try:
            while True:
                fl = pickle.load(fin)
                if fl['fno'].upper() == fno.upper() and fl['seats'] > 0:
                    fl['seats'] -= 1
                    booked = True
                pickle.dump(fl, fout)
        except EOFError:
            pass
    os.remove('flights.dat')
    os.rename('temp_f.dat', 'flights.dat')
    return booked`,markingScheme:"1.5 Marks for add_flight, 2 Marks for search_flights criteria, 2.5 Marks for book_seat decrement & temp file rewrite."}]}]},{setId:5,title:"Set 5: In-Place Binary Pointer Navigation with seek() & tell()",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"Unlike text files, does binary mode ('rb') allow arbitrary relative seeks like f.seek(-10, 1) and f.seek(-20, 2)?",solution:"Yes. In binary mode, relative seeking from the current position (1) and end of file (2) with positive or negative offsets is fully supported.",markingScheme:"1 Mark for Yes (binary mode supports arbitrary byte seeks)."},{qNo:2,marks:1,question:"What does f.seek(0, 2) do in a binary file?",solution:"Moves the file pointer directly to the end of the file.",markingScheme:"1 Mark for moves pointer to EOF."},{qNo:3,marks:1,question:"What will f.tell() return after f.seek(0, 2) on a binary file containing 256 bytes?",solution:"256 (the total size of the file in bytes).",markingScheme:"1 Mark for 256."},{qNo:4,marks:1,question:"State the purpose of pickle.loads() versus pickle.load().",solution:"pickle.load() reads from an open file-like stream, whereas pickle.loads() reads from a bytes object in memory.",markingScheme:"1 Mark for file stream vs bytes object."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write Python code to determine the size in bytes of a binary file 'data.dat' using seek() and tell().",solution:`with open('data.dat', 'rb') as f:
    f.seek(0, 2)
    size = f.tell()
print('Size:', size, 'bytes')`,markingScheme:"1 Mark for seek(0, 2), 1 Mark for tell()."},{qNo:6,marks:2,question:"Why must you record f.tell() BEFORE calling pickle.load() if you intend to update that specific record in-place using 'rb+' mode?",solution:"Calling pickle.load(f) advances the file pointer past the record. Recording f.tell() beforehand captures the starting byte offset, so you can f.seek() back to overwrite it.",markingScheme:"1 Mark for load advances pointer, 1 Mark for recording starting offset to seek back."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function update_marks_inplace(roll_target, new_marks) that opens 'students.dat' in 'rb+' mode, records pos = f.tell() before each load(), and seeks back to overwrite when matched.",solution:`import pickle

def update_marks_inplace(roll_target, new_marks):
    with open('students.dat', 'rb+') as f:
        try:
            while True:
                pos = f.tell()
                rec = pickle.load(f)
                if rec[0] == roll_target:
                    rec[2] = new_marks
                    f.seek(pos)
                    pickle.dump(rec, f)
                    break
        except EOFError:
            pass`,markingScheme:"1 Mark for 'rb+' mode & pos = f.tell(), 1 Mark for f.seek(pos), 1 Mark for pickle.dump overwrite."},{qNo:8,marks:3,question:"Write a function count_total_records(filename) that returns the total count of pickled objects in a binary file.",solution:`import pickle

def count_total_records(filename):
    count = 0
    with open(filename, 'rb') as f:
        try:
            while True:
                pickle.load(f)
                count += 1
        except EOFError:
            pass
    return count`,markingScheme:"1 Mark for loop structure, 1.5 Marks for EOFError termination, 0.5 Mark for returning count."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program for a banking system storing accounts in 'accounts.dat' with structure [acc_no, holder_name, balance]. Implement:
1. create_account(acc_no, name, init_balance)
2. deposit(acc_no, amount): Adds amount to balance using in-place seek or temp file and prints updated balance.
3. withdraw(acc_no, amount): Deducts amount if sufficient balance exists, else prints 'Insufficient funds'.`,solution:`import pickle, os

def create_account(acc_no, name, init_balance):
    with open('accounts.dat', 'ab') as f:
        pickle.dump([acc_no, name, init_balance], f)

def transact(acc_no, amount, is_deposit):
    success = False
    with open('accounts.dat', 'rb') as fin, open('temp_acc.dat', 'wb') as fout:
        try:
            while True:
                acc = pickle.load(fin)
                if acc[0] == acc_no:
                    if is_deposit:
                        acc[2] += amount
                        print(f'Deposited {amount}. New Balance: {acc[2]}')
                        success = True
                    else:
                        if acc[2] >= amount:
                            acc[2] -= amount
                            print(f'Withdrawn {amount}. New Balance: {acc[2]}')
                            success = True
                        else:
                            print('Insufficient funds!')
                pickle.dump(acc, fout)
        except EOFError:
            pass
    os.remove('accounts.dat')
    os.rename('temp_acc.dat', 'accounts.dat')
    return success`,markingScheme:"2 Marks for create_account, 2 Marks for deposit logic, 2 Marks for withdrawal check & file rewrite."}]}]},{setId:6,title:"Set 6: Exception Handling & Data Integrity in Binary Records",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which error occurs if a non-pickled file is attempted to be read with pickle.load()?
(a) pickle.UnpicklingError
(b) SyntaxError
(c) NameError
(d) KeyError`,solution:"(a) pickle.UnpicklingError (or EOFError/ValueError depending on header bytes).",markingScheme:"1 Mark for (a) UnpicklingError."},{qNo:2,marks:1,question:"State whether pickle module can safely serialize custom class instances in Python.",solution:"Yes. Python's pickle module can serialize and deserialize custom user-defined class instances.",markingScheme:"1 Mark for Yes."},{qNo:3,marks:1,question:"What is the purpose of the 'wb+' file mode?",solution:"Creates an empty binary file (truncating existing data) and opens it for both reading and writing.",markingScheme:"1 Mark for truncate to 0 bytes and open for read/write."},{qNo:4,marks:1,question:"Why should you avoid unpickling data from untrusted sources?",solution:"Pickle is not secure against erroneous or maliciously constructed data. Unpickling can execute arbitrary code during deserialization.",markingScheme:"1 Mark for security risk / arbitrary code execution."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to verify if a binary file 'records.dat' exists before attempting to read it.",solution:`import os
if os.path.exists('records.dat'):
    # Proceed with reading
    pass
else:
    print('File does not exist')`,markingScheme:"1 Mark for os.path.exists, 1 Mark for conditional handling."},{qNo:6,marks:2,question:"Explain the difference between dump() and dumps().",solution:"dump(obj, file) writes the serialized object to an open file stream. dumps(obj) serializes the object to a bytes string in memory.",markingScheme:"1 Mark for dump writes to file, 1 Mark for dumps returns bytes."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function safe_load_all(filename) that safely loads all records from filename and catches FileNotFoundError, UnpicklingError, and EOFError.",solution:`import pickle

def safe_load_all(filename):
    records = []
    try:
        with open(filename, 'rb') as f:
            while True:
                try:
                    records.append(pickle.load(f))
                except EOFError:
                    break
    except FileNotFoundError:
        print(f'Error: {filename} not found.')
    except pickle.UnpicklingError:
        print('Corrupt data detected.')
    return records`,markingScheme:"1 Mark for inner EOFError break, 1 Mark for outer FileNotFoundError, 1 Mark for UnpicklingError."},{qNo:8,marks:3,question:"Write a function copy_binary_records(src, dest) that reads all records from src and writes them to dest using pickle.",solution:`import pickle

def copy_binary_records(src, dest):
    with open(src, 'rb') as fin, open(dest, 'wb') as fout:
        try:
            while True:
                rec = pickle.load(fin)
                pickle.dump(rec, fout)
        except EOFError:
            pass`,markingScheme:"1 Mark for file opens, 1.5 Marks for load-dump loop, 0.5 Mark for EOFError handling."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program to manage hospital patient records in 'patients.dat' with structure [pid, name, disease, admitted_days]. Functions:
1. admit_patient(pid, name, disease, days)
2. discharge_patient(pid): Removes the patient record from the file using a temporary file and prints a discharge bill (Rs. 1500 per day).
3. count_patients_by_disease(disease_name): Returns count of patients admitted for that disease.`,solution:`import pickle, os

def admit_patient(pid, name, disease, days):
    with open('patients.dat', 'ab') as f:
        pickle.dump([pid, name, disease, days], f)

def discharge_patient(pid):
    discharged = False
    with open('patients.dat', 'rb') as fin, open('temp_pat.dat', 'wb') as fout:
        try:
            while True:
                p = pickle.load(fin)
                if p[0] == pid:
                    bill = p[3] * 1500
                    print(f'Discharging {p[1]}. Admitted: {p[3]} days. Total Bill: Rs. {bill}')
                    discharged = True
                else:
                    pickle.dump(p, fout)
        except EOFError:
            pass
    os.remove('patients.dat')
    os.rename('temp_pat.dat', 'patients.dat')
    return discharged

def count_patients_by_disease(disease_name):
    count = 0
    with open('patients.dat', 'rb') as f:
        try:
            while True:
                p = pickle.load(f)
                if p[2].lower() == disease_name.lower():
                    count += 1
        except EOFError:
            pass
    return count`,markingScheme:"1.5 Marks for admit_patient, 2.5 Marks for discharge bill calculation & temp file deletion, 2 Marks for count_patients_by_disease."}]}]},{setId:7,title:"Set 7: Record Sorting, Aggregations & Statistical Analysis",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Can binary files directly store tuples containing numbers, strings, and lists?
(a) Yes
(b) No
(c) Only if length is 2
(d) Only numbers`,solution:"(a) Yes. Python's pickle module can serialize nested arbitrary tuples.",markingScheme:"1 Mark for (a) Yes."},{qNo:2,marks:1,question:"What is the result of len(f.read()) if f is opened in 'rb' mode?",solution:"Returns the total number of bytes in the file.",markingScheme:"1 Mark for total number of bytes."},{qNo:3,marks:1,question:"True or False: pickle.load() can read multiple objects in a single call.",solution:"False. Each pickle.load() call reads exactly one serialized object.",markingScheme:"1 Mark for False."},{qNo:4,marks:1,question:"What does os.rename(old, new) do if 'new' already exists on Windows?",solution:"On Windows, it raises a FileExistsError if the target file already exists.",markingScheme:"1 Mark for FileExistsError."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to sort records stored in 'scores.dat' in descending order of score.",solution:`import pickle
recs = []
with open('scores.dat', 'rb') as f:
    try:
        while True: recs.append(pickle.load(f))
    except EOFError: pass
recs.sort(key=lambda x: x['score'], reverse=True)
print(recs)`,markingScheme:"1 Mark for reading into list, 1 Mark for sorting with key lambda and reverse=True."},{qNo:6,marks:2,question:"State how to find the average marks of all students in 'student.dat' [roll, name, marks].",solution:`import pickle
total = count = 0
with open('student.dat', 'rb') as f:
    try:
        while True:
            rec = pickle.load(f)
            total += rec[2]
            count += 1
    except EOFError: pass
avg = total / count if count else 0
print('Average:', avg)`,markingScheme:"1 Mark for accumulating total and count, 1 Mark for division avg."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function find_topper(filename) that returns the name and marks of the student with the highest marks from a binary file.",solution:`import pickle

def find_topper(filename):
    topper_name = ''
    max_marks = -1
    with open(filename, 'rb') as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[2] > max_marks:
                    max_marks = rec[2]
                    topper_name = rec[1]
        except EOFError:
            pass
    return topper_name, max_marks`,markingScheme:"1 Mark for file loop, 1.5 Marks for max_marks tracking, 0.5 Mark for returning tuple."},{qNo:8,marks:3,question:"Write a function count_gender_ratio(filename) that displays the count of Male ('M') and Female ('F') employees in 'staff.dat' [id, name, gender, sal].",solution:`import pickle

def count_gender_ratio(filename):
    m_count = f_count = 0
    with open(filename, 'rb') as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[2].upper() == 'M': m_count += 1
                elif rec[2].upper() == 'F': f_count += 1
        except EOFError:
            pass
    print(f'Male: {m_count}, Female: {f_count}')`,markingScheme:"1 Mark for reading loop, 1.5 Marks for conditional counting, 0.5 Mark for output."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete Python program with functions:
1. create_catalog(): Dumps 5 product records [pid, title, category, price] into 'catalog.dat'.
2. filter_by_category(cat_name): Displays all products in that category.
3. price_summary(): Displays maximum price, minimum price, and average price across all products.`,solution:`import pickle

def create_catalog():
    products = [
        [101, 'Mouse', 'Electronics', 450.0],
        [102, 'Keyboard', 'Electronics', 1200.0],
        [103, 'Notebook', 'Stationery', 80.0],
        [104, 'Pen Drive', 'Electronics', 650.0],
        [105, 'Marker', 'Stationery', 40.0]
    ]
    with open('catalog.dat', 'wb') as f:
        for p in products:
            pickle.dump(p, f)

def filter_by_category(cat_name):
    with open('catalog.dat', 'rb') as f:
        try:
            while True:
                p = pickle.load(f)
                if p[2].lower() == cat_name.lower():
                    print(f'{p[0]}: {p[1]} (Rs. {p[3]})')
        except EOFError:
            pass

def price_summary():
    prices = []
    with open('catalog.dat', 'rb') as f:
        try:
            while True:
                p = pickle.load(f)
                prices.append(p[3])
        except EOFError:
            pass
    if prices:
        print(f'Max: {max(prices)}, Min: {min(prices)}, Avg: {sum(prices)/len(prices):.2f}')`,markingScheme:"2 Marks for create_catalog, 2 Marks for filter_by_category, 2 Marks for price_summary statistics."}]}]},{setId:8,title:"Set 8: Complex Record Updates & Conditional Batch Modifications",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which function from the os module is used to delete an existing file?
(a) os.delete()
(b) os.remove()
(c) os.unlink_all()
(d) os.erase()`,solution:"(b) os.remove() (or os.unlink()).",markingScheme:"1 Mark for (b) os.remove()."},{qNo:2,marks:1,question:"What is the purpose of os.rename('temp.dat', 'main.dat')?",solution:"Renames the file 'temp.dat' to 'main.dat', completing the temporary file replacement cycle.",markingScheme:"1 Mark for replacing temporary file with target filename."},{qNo:3,marks:1,question:"Can pickle store user-defined functions or lambda expressions directly?",solution:"Standard pickle serializes function names and module references, but cannot pickle dynamic anonymous functions (lambdas) without third-party extensions.",markingScheme:"1 Mark for limitation on lambdas / serializes references only."},{qNo:4,marks:1,question:"State the default protocol in Python 3.12 pickle module.",solution:"Protocol 4 (default since Python 3.8; Protocol 5 added in Python 3.8 as option).",markingScheme:"1 Mark for Protocol 4."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
import pickle
with open('nums.dat', 'wb') as f:
    for x in range(3):
        pickle.dump(x * 10, f)
with open('nums.dat', 'rb') as f:
    total = 0
    try:
        while True: total += pickle.load(f)
    except EOFError: pass
    print('Total:', total)`,solution:`Objects dumped: 0, 10, 20.
Sum: 0 + 10 + 20 = 30.
Output:
Total: 30`,markingScheme:"1 Mark for identifying 0, 10, 20, 1 Mark for Total: 30."},{qNo:6,marks:2,question:"Why should we avoid calling os.remove('data.dat') before closing the open file handle on Windows?",solution:"On Windows, an open file descriptor creates an active lock. Calling os.remove() on an open file raises PermissionError / WindowsError.",markingScheme:"1 Mark for active file locking, 1 Mark for PermissionError on Windows."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function give_grace_marks(filename, grace=5) that adds 5 marks to all students having marks between 28 and 32 in 'students.dat' [roll, name, marks] using a temp file.",solution:`import pickle, os

def give_grace_marks(filename, grace=5):
    with open(filename, 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                s = pickle.load(fin)
                if 28 <= s[2] <= 32:
                    s[2] = min(33, s[2] + grace)
                pickle.dump(s, fout)
        except EOFError:
            pass
    os.remove(filename)
    os.rename('temp.dat', filename)`,markingScheme:"1 Mark for temp file setup, 1.5 Marks for conditional mark increment, 0.5 Mark for file rename."},{qNo:8,marks:3,question:"Write a function delete_inactive_users(filename) that deletes users with status == 'inactive' from 'users.dat' {'uid': int, 'username': str, 'status': str}.",solution:`import pickle, os

def delete_inactive_users(filename):
    with open(filename, 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                u = pickle.load(fin)
                if u['status'].lower() != 'inactive':
                    pickle.dump(u, fout)
        except EOFError:
            pass
    os.remove(filename)
    os.rename('temp.dat', filename)`,markingScheme:"1.5 Marks for skipping inactive users, 1.5 Marks for os.remove and os.rename."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A binary file 'vehicles.dat' stores vehicle details [reg_no, model, year, price]. Write a complete Python program with functions:
1. add_vehicle(reg_no, model, year, price)
2. search_by_model(model_name): Displays all vehicles of that model.
3. apply_depreciation(dep_percent): Reduces the price of all vehicles older than 5 years (current year = 2026) by dep_percent and updates the binary file.`,solution:`import pickle, os

def add_vehicle(reg_no, model, year, price):
    with open('vehicles.dat', 'ab') as f:
        pickle.dump([reg_no, model, year, price], f)

def search_by_model(model_name):
    with open('vehicles.dat', 'rb') as f:
        try:
            while True:
                v = pickle.load(f)
                if v[1].lower() == model_name.lower():
                    print(f'Reg: {v[0]} | Year: {v[2]} | Price: {v[3]}')
        except EOFError:
            pass

def apply_depreciation(dep_percent):
    with open('vehicles.dat', 'rb') as fin, open('temp_v.dat', 'wb') as fout:
        try:
            while True:
                v = pickle.load(fin)
                if (2026 - v[2]) > 5:
                    v[3] -= v[3] * (dep_percent / 100)
                pickle.dump(v, fout)
        except EOFError:
            pass
    os.remove('vehicles.dat')
    os.rename('temp_v.dat', 'vehicles.dat')`,markingScheme:"1.5 Marks for add_vehicle, 1.5 Marks for search_by_model, 3 Marks for depreciation condition (2026 - year > 5) & temp file rewrite."}]}]},{setId:9,title:"Set 9: Binary File Merging, Splitting & Data Verification",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`How do you open a binary file to read raw bytes directly without unpickling?
(a) open(filename, 'rb') and call f.read()
(b) open(filename, 'r')
(c) pickle.read_bytes()
(d) open(filename, 'b')`,solution:"(a) open(filename, 'rb') and call f.read().",markingScheme:"1 Mark for (a)."},{qNo:2,marks:1,question:`What is the return type of f.read(5) on an 'rb' file stream?
(a) str
(b) bytes
(c) bytearray
(d) list`,solution:"(b) bytes. Reading from binary mode returns a bytes object.",markingScheme:"1 Mark for (b) bytes."},{qNo:3,marks:1,question:"State whether seek(0, 0) resets the file pointer to the first byte in binary mode.",solution:"Yes. seek(0, 0) moves the pointer to byte offset 0 from the start.",markingScheme:"1 Mark for Yes."},{qNo:4,marks:1,question:"What built-in function converts an integer to its binary byte representation?",solution:"int.to_bytes() or bytes([integer]).",markingScheme:"1 Mark for to_bytes() or bytes()."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to merge two binary files 'part1.dat' and 'part2.dat' into 'complete.dat' by copying raw bytes.",solution:`with open('complete.dat', 'wb') as fout:
    for fname in ['part1.dat', 'part2.dat']:
        with open(fname, 'rb') as fin:
            fout.write(fin.read())`,markingScheme:"1 Mark for opening destination in 'wb', 1 Mark for sequential raw byte reads and writes."},{qNo:6,marks:2,question:"Explain the difference between pickling a dictionary versus pickling a list of dictionaries.",solution:"Pickling individual dictionaries writes multiple independent pickled objects requiring a loop with EOFError to load. Pickling a list of dictionaries serializes the entire collection as a single object requiring only one load() call.",markingScheme:"1 Mark for multiple objects vs single collection object, 1 Mark for loading mechanism."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function split_records(source_file, pass_file, fail_file) that reads student records [roll, name, marks] and writes records with marks >= 33 to pass_file and < 33 to fail_file.",solution:`import pickle

def split_records(source_file, pass_file, fail_file):
    with open(source_file, 'rb') as fsrc, \\
         open(pass_file, 'wb') as fpass, \\
         open(fail_file, 'wb') as ffail:
        try:
            while True:
                s = pickle.load(fsrc)
                if s[2] >= 33:
                    pickle.dump(s, fpass)
                else:
                    pickle.dump(s, ffail)
        except EOFError:
            pass`,markingScheme:"1 Mark for opening three binary files, 1.5 Marks for conditional dump, 0.5 Mark for EOFError handling."},{qNo:8,marks:3,question:"Write a function verify_binary_file(filename) that counts how many valid pickled objects can be successfully loaded and reports if corruption occurs.",solution:`import pickle

def verify_binary_file(filename):
    count = 0
    try:
        with open(filename, 'rb') as f:
            try:
                while True:
                    pickle.load(f)
                    count += 1
            except EOFError:
                print(f'File intact. Total records: {count}')
    except Exception as e:
        print(f'Corruption or error: {e}')`,markingScheme:"1 Mark for reading loop, 1 Mark for reporting record count, 1 Mark for exception handling."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program to manage a library system with 'library.dat' storing [acc_no, title, author, is_issued].
1. add_book(acc_no, title, author)
2. issue_book(acc_no): Sets is_issued to True if currently False, else prints 'Already issued'. Updates the file.
3. return_book(acc_no): Sets is_issued to False. Updates the file.
4. display_available_books(): Displays all books where is_issued is False.`,solution:`import pickle, os

def add_book(acc_no, title, author):
    with open('library.dat', 'ab') as f:
        pickle.dump([acc_no, title, author, False], f)

def update_status(acc_no, new_status):
    updated = False
    with open('library.dat', 'rb') as fin, open('temp_lib.dat', 'wb') as fout:
        try:
            while True:
                b = pickle.load(fin)
                if b[0] == acc_no:
                    if b[3] == new_status:
                        print('Status already matches.')
                    else:
                        b[3] = new_status
                        updated = True
                pickle.dump(b, fout)
        except EOFError:
            pass
    os.remove('library.dat')
    os.rename('temp_lib.dat', 'library.dat')
    return updated

def display_available_books():
    with open('library.dat', 'rb') as f:
        try:
            while True:
                b = pickle.load(f)
                if not b[3]:
                    print(f'Acc No: {b[0]} | Title: {b[1]} | Author: {b[2]}')
        except EOFError:
            pass`,markingScheme:"1.5 Marks for add_book, 2.5 Marks for update_status logic & temp rewrite, 2 Marks for display_available_books."}]}]},{setId:10,title:"Set 10: Complete Binary CRUD & Examination Mastery",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which of the following is true regarding pickle.dump(obj, f)?
(a) obj is converted to ASCII string
(b) obj is serialized to binary format
(c) f must be opened in text mode
(d) returns the pickled string`,solution:"(b) obj is serialized to binary format.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"What is the purpose of passing whence=2 to seek() in binary mode?",solution:"It sets the reference position to the end of the file.",markingScheme:"1 Mark for reference point end of file."},{qNo:3,marks:1,question:"Why should you never write pickle.load(f) outside a try-except block when reading an unknown number of records?",solution:"Because pickle.load(f) will raise an unhandled EOFError crash when the end of file is reached.",markingScheme:"1 Mark for unhandled EOFError crash."},{qNo:4,marks:1,question:"What is returned by pickle.load(f) if f contains no bytes (0 byte file)?",solution:"It immediately raises EOFError.",markingScheme:"1 Mark for raises EOFError."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace the output:
import pickle
with open('vals.dat', 'wb') as f:
    pickle.dump({'x': 100}, f)
with open('vals.dat', 'rb') as f:
    d = pickle.load(f)
    print(d.get('x', 0) * 2)`,solution:`d is {'x': 100}.
d.get('x', 0) returns 100.
100 * 2 = 200.
Output:
200`,markingScheme:"1 Mark for retrieving 100, 1 Mark for 200."},{qNo:6,marks:2,question:"State two differences between text files and binary files in Python.",solution:`1. Text files store human-readable characters with newline translation; binary files store raw unencoded bytes.
2. Text files are accessed via read()/write(); binary objects are serialized via pickle.dump()/pickle.load().`,markingScheme:"1 Mark for encoding/representation difference, 1 Mark for access method difference."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function delete_by_roll(roll_no) to delete a student record from 'student.dat' [roll, name, marks] using a temporary file.",solution:`import pickle, os

def delete_by_roll(roll_no):
    found = False
    with open('student.dat', 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                s = pickle.load(fin)
                if s[0] != roll_no:
                    pickle.dump(s, fout)
                else:
                    found = True
        except EOFError:
            pass
    os.remove('student.dat')
    os.rename('temp.dat', 'student.dat')
    return found`,markingScheme:"1 Mark for temp file loop, 1 Mark for skipping matched roll_no, 1 Mark for file cleanup."},{qNo:8,marks:3,question:"Write a function display_all_records(filename) that reads and displays all records formatted in a table.",solution:`import pickle

def display_all_records(filename):
    print(f"{'Roll':<8}{'Name':<20}{'Marks':<8}")
    print('-' * 36)
    with open(filename, 'rb') as f:
        try:
            while True:
                r = pickle.load(f)
                print(f"{r[0]:<8}{r[1]:<20}{r[2]:<8}")
        except EOFError:
            pass`,markingScheme:"1 Mark for header formatting, 1.5 Marks for formatted print in loop, 0.5 Mark for EOFError handling."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a comprehensive Python program for a student management system implementing full CRUD on 'students.dat' [roll, name, marks]:
1. add_record(roll, name, marks)
2. read_all()
3. search_record(roll)
4. update_record(roll, new_marks)
5. delete_record(roll)`,solution:`import pickle, os

FNAME = 'students.dat'

def add_record(roll, name, marks):
    with open(FNAME, 'ab') as f:
        pickle.dump([roll, name, marks], f)

def read_all():
    with open(FNAME, 'rb') as f:
        try:
            while True:
                print(pickle.load(f))
        except EOFError:
            pass

def search_record(roll):
    with open(FNAME, 'rb') as f:
        try:
            while True:
                r = pickle.load(f)
                if r[0] == roll:
                    return r
        except EOFError:
            return None

def update_record(roll, new_marks):
    with open(FNAME, 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                r = pickle.load(fin)
                if r[0] == roll:
                    r[2] = new_marks
                pickle.dump(r, fout)
        except EOFError:
            pass
    os.remove(FNAME)
    os.rename('temp.dat', FNAME)

def delete_record(roll):
    with open(FNAME, 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                r = pickle.load(fin)
                if r[0] != roll:
                    pickle.dump(r, fout)
        except EOFError:
            pass
    os.remove(FNAME)
    os.rename('temp.dat', FNAME)`,markingScheme:"1 Mark for add_record, 1 Mark for read_all, 1 Mark for search_record, 1.5 Marks for update_record, 1.5 Marks for delete_record."}]}]}],B=[{id:1,question:"Binary File Handling Exam Strategy Question 1: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:2,question:"Binary File Handling Exam Strategy Question 2: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:3,question:"Binary File Handling Exam Strategy Question 3: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:4,question:"Binary File Handling Exam Strategy Question 4: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:5,question:"Binary File Handling Exam Strategy Question 5: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:6,question:"Binary File Handling Exam Strategy Question 6: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:7,question:"Binary File Handling Exam Strategy Question 7: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:8,question:"Binary File Handling Exam Strategy Question 8: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:9,question:"Binary File Handling Exam Strategy Question 9: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:10,question:"Binary File Handling Exam Strategy Question 10: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:11,question:"Binary File Handling Exam Strategy Question 11: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:12,question:"Binary File Handling Exam Strategy Question 12: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:13,question:"Binary File Handling Exam Strategy Question 13: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:14,question:"Binary File Handling Exam Strategy Question 14: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:15,question:"Binary File Handling Exam Strategy Question 15: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:16,question:"Binary File Handling Exam Strategy Question 16: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:17,question:"Binary File Handling Exam Strategy Question 17: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:18,question:"Binary File Handling Exam Strategy Question 18: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:19,question:"Binary File Handling Exam Strategy Question 19: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:20,question:"Binary File Handling Exam Strategy Question 20: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:21,question:"Binary File Handling Exam Strategy Question 21: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:22,question:"Binary File Handling Exam Strategy Question 22: How should students approach Section B on EOFError termination in while True loops?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:23,question:"Binary File Handling Exam Strategy Question 23: How should students approach Section C on temp file deletion and renaming with os module?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:24,question:"Binary File Handling Exam Strategy Question 24: How should students approach Section D on in-place pointer positioning using seek and tell?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."},{id:25,question:"Binary File Handling Exam Strategy Question 25: How should students approach Section A on pickle.dump and pickle.load parameter order?",options:["Always check binary modes ('wb', 'rb', 'ab'), use try-except EOFError, and cleanly replace temporary files","Open files in text mode 'w' and write str(dict) directly without pickle","Never close binary files since pickle automatically writes to disk","Avoid using os.remove() or os.rename() when updating records"],correctAnswer:0,explanation:"Official CBSE marking keys allocate marks for correct binary mode flags ('rb', 'wb', 'ab'), using pickle module methods, loop structures handling EOFError, and temporary file replacement.",hint:"Binary files strictly require binary modes ('b') and the pickle module."}],T=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: BINARY FILE HANDLING & PICKLE MODULE (SAMPLE PAPERS)\r
============================================================\r
10 Mock Test Papers · 20 Marks Each · Duration: 45 Minutes\r
\r
KEY POINTS:\r
1. Module: pickle\r
2. Functions:\r
   - pickle.dump(object, file_pointer) -> serializes to binary\r
   - pickle.load(file_pointer) -> deserializes one object\r
3. Modes: 'rb', 'wb', 'ab', 'rb+', 'wb+', 'ab+'\r
4. Reading all records:\r
   try:\r
       while True:\r
           record = pickle.load(f)\r
   except EOFError:\r
       pass\r
5. Updating / Deleting:\r
   Use temporary file strategy (read from original, write modified to temp, os.remove, os.rename).\r
`;function H(){const[p,k]=s.useState(1),[b,m]=s.useState({}),[i,u]=s.useState(2700),[a,l]=s.useState(!1);s.useEffect(()=>{let r=null;return a&&i>0?r=setInterval(()=>{u(n=>n-1)},1e3):i===0&&l(!1),()=>clearInterval(r)},[a,i]);const o=d.find(r=>r.setId===p)||d[0],y=r=>{m(n=>({...n,[r]:!n[r]}))},g=()=>{l(!1),u(2700)},w=r=>{const n=Math.floor(r/60),t=r%60;return`${n.toString().padStart(2,"0")}:${t.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"space-y-8 text-slate-200",children:[e.jsxs("section",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-500/30 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 p-8 opacity-10 pointer-events-none",children:e.jsx(h,{className:"w-64 h-64 text-indigo-400"})}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-indigo-500/30",children:[e.jsx(h,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Class 12 Computer Science (Code 083)"})]}),e.jsx("h1",{className:"text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Binary File Handling & Pickle CRUD: Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"text-slate-300 max-w-3xl leading-relaxed text-sm lg:text-base",children:"Master this module through 10 authentic 20-mark timed mock test papers. Each set strictly covers only previous topics of this module following the official CBSE blueprint: 4 objective 1-mark questions, 2 short-answer 2-mark questions, 2 analytical 3-mark questions, and 1 comprehensive 6-mark programming question."}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-indigo-500/20 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Total Sets"}),e.jsx("span",{className:"text-lg font-bold text-indigo-400",children:"10 Sets"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Marks Per Set"}),e.jsx("span",{className:"text-lg font-bold text-emerald-400",children:"20 Marks"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Time Duration"}),e.jsx("span",{className:"text-lg font-bold text-amber-400",children:"45 Minutes"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Target Accuracy"}),e.jsx("span",{className:"text-lg font-bold text-sky-400",children:"100% Correct"})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(S,{className:"w-5 h-5 text-indigo-400"}),e.jsx("span",{children:"Select Question Paper Set"})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Choose from 10 topic-tailored test papers designed for rigorous assessment."})]}),e.jsxs("div",{className:"flex items-center space-x-4 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700",children:[e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(v,{className:`w-5 h-5 ${i<300?"text-rose-400 animate-pulse":"text-amber-400"}`}),e.jsx("span",{className:`font-mono text-xl font-bold ${i<300?"text-rose-400":"text-amber-300"}`,children:w(i)})]}),e.jsxs("div",{className:"flex items-center space-x-1",children:[e.jsx("button",{onClick:()=>l(!a),className:"p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors",title:a?"Pause Timer":"Start Timer",children:a?e.jsx(_,{className:"w-4 h-4"}):e.jsx(q,{className:"w-4 h-4"})}),e.jsx("button",{onClick:g,className:"p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors",title:"Reset Timer (45m)",children:e.jsx(M,{className:"w-4 h-4"})})]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:d.map(r=>{const n=r.setId===p;return e.jsxs("button",{onClick:()=>{k(r.setId),m({})},className:`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all text-left flex flex-col justify-between ${n?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60"}`,children:[e.jsxs("span",{className:"font-bold",children:["Set ",r.setId]}),e.jsx("span",{className:"text-[10px] opacity-80 truncate",children:r.title.split(":")[1]||r.title})]},r.setId)})})]}),e.jsx("section",{className:"bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900 p-6 rounded-xl border border-amber-600/30 space-y-3",children:e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsx(N,{className:"w-6 h-6 text-amber-400 shrink-0 mt-0.5"}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("h4",{className:"text-base font-bold text-amber-200",children:"Exam Instructions & Guidelines – Sukanta Hui (Barrackpore)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Solve each paper in 45 minutes on lined answer sheets before checking model answers. Pay careful attention to syntax nuances, boundary conditions, and file pointer positions. Marks in CBSE are awarded on step-by-step correctness according to official criteria."})]})]})}),e.jsxs("section",{className:"bg-slate-900/90 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-widest",children:"CBSE Class 12 CS · 20-Mark Unit Test Series"}),e.jsx("h2",{className:"text-2xl font-black text-white",children:o.title})]}),e.jsxs("div",{className:"flex items-center space-x-4 text-xs font-semibold",children:[e.jsxs("span",{className:"bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300",children:["Time: ",o.timeAllowed]}),e.jsxs("span",{className:"bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-700/60 text-emerald-300",children:["Max Marks: ",o.maxMarks]})]})]}),e.jsx("div",{className:"space-y-8",children:o.sections.map((r,n)=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-slate-800/80 px-4 py-2.5 rounded-lg border-l-4 border-indigo-500 flex justify-between items-center",children:[e.jsx("h3",{className:"text-sm font-bold text-indigo-200",children:r.name}),e.jsxs("span",{className:"text-xs text-slate-400",children:[r.questions.length," ",r.questions.length===1?"Question":"Questions"]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-4",children:r.questions.map(t=>{const f=`${o.setId}_${t.qNo}`,c=!!b[f];return e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-3 hover:border-slate-600 transition-all",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-xs font-mono text-sky-400 font-bold",children:["Question ",t.qNo]}),e.jsx("p",{className:"text-sm font-medium text-slate-100 whitespace-pre-line leading-relaxed font-mono",children:t.question})]}),e.jsxs("span",{className:"bg-slate-900 px-2.5 py-1 rounded text-xs font-bold text-amber-300 border border-slate-700 shrink-0",children:["[",t.marks," ",t.marks===1?"Mark":"Marks","]"]})]}),e.jsxs("div",{className:"pt-2",children:[e.jsxs("button",{onClick:()=>y(f),className:"flex items-center space-x-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors",children:[e.jsx("span",{children:c?"Hide Model Solution":"View Solution & Marking Scheme"}),c?e.jsx(O,{className:"w-3.5 h-3.5"}):e.jsx(F,{className:"w-3.5 h-3.5"})]}),c&&e.jsxs("div",{className:"mt-3 p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3 text-xs",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-emerald-400 font-bold block mb-1",children:"CBSE Model Solution / Answer:"}),e.jsx("pre",{className:"font-mono text-emerald-300 whitespace-pre-wrap bg-slate-900/60 p-2.5 rounded border border-slate-800",children:t.solution})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-sky-400 font-bold block mb-1",children:"Official Marking Scheme Breakdown:"}),e.jsx("p",{className:"text-slate-300 italic",children:t.markingScheme})]})]})]})]},t.qNo)})})]},n))})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(A,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Quick Revision Blueprint & Test Compilation"})]}),e.jsx(E,{title:"Sample Papers 10 Sets Blueprint - Quick Reference",content:T})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-amber-400 mb-2",children:[e.jsx(j,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"25 Practice Questions on Examination Strategies & Blueprints"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Reinforce your test readiness, question selection, and step-marking insights:"}),e.jsx(x,{questions:B})]})]})}export{H as default};
