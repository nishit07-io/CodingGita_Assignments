
# # Section A — Predict the Output (Q1–Q18)

# # Q1
# def show_number():
#     number = 5
#     number = number + 1
#     print(number)

# show_number()
# show_number()
# # Output:
# # 6
# # 6

# # Q2
# number = 100

# def show_number():
#     number = 50
#     print("Inside:", number)

# show_number()
# print("Outside:", number)
# # Output:
# # Inside: 50
# # Outside: 100

# # Q3
# college = "ABC College"

# def display():
#     print("Welcome to", college)

# display()
# print(college)
# # Output:
# # Welcome to ABC College
# # ABC College

# # Q4
# # Error Type: UnboundLocalError
# # Explanation: Because `x` is assigned a value (`x = 20`) inside `demo()`, 
# # Python treats `x` as a local variable throughout the entire function. 
# # When `print(x)` executes before the assignment, the local variable `x` does not have a value yet.
# x = 10

# def demo():
#     print(x)
#     x = 20

# # demo()

# # Q5
# x = 10

# def demo():
#     print(x)
#     local_x = 20
#     print(local_x)

# demo()
# print(x)
# # Output:
# # 10
# # 20
# # 10

# # Q6
# score = 15

# def update_score():
#     global score
#     score = score + 5
#     print("Inside:", score)

# update_score()
# print("Outside:", score)
# # Output:
# # Inside: 20
# # Outside: 20

# # Q7
# def first():
#     value = 10
#     print(value)

# def second():
#     value = 25
#     print(value)

# first()
# second()
# first()
# # Output:
# # 10
# # 25
# # 10

# # Q8
# if True:
#     message = "Python is easy"

# print(message)
# # Output:
# # Python is easy

# # Q9
# for number in range(4):
#     pass

# print(number)
# # Output:
# # 3

# # Q10
# number = 100

# for number in range(2, 5):
#     pass

# print(number)
# # Output:
# # 4

# # Q11
# # Error Type: NameError
# # Explanation: `range(0)` produces an empty sequence, so the loop body never executes. 
# # Consequently, the loop variable `count` is never created or assigned a value before `print(count)` is called.
# for count in range(0):
#     pass

# # print(count)

# # Q12
# count = 1

# while count <= 4:
#     last_value = count * 2
#     count += 1

# print(last_value)
# # Output:
# # 8

# # Q13
# # Error Type: NameError
# # Explanation: The condition `count < 5` is False initially (5 < 5 is False), 
# # so the `while` loop never executes. Therefore, `result` is never defined before `print(result)` runs.
# count = 5

# while count < 5:
#     result = count * 10

# # print(result)

# # Q14
# def calculate():
#     for number in range(3):
#         pass

#     print(number)

# calculate()
# # Output:
# # 2

# # Q15
# # Output before error:
# # 25
# # Error Type: NameError
# # Explanation: `result` is a local variable created inside `calculate()`. 
# # Its lifetime ends when the function finishes, so it cannot be accessed outside the function.
# def calculate():
#     result = 25
#     print(result)

# calculate()
# # print(result)

# # Q16
# def outer():
#     number = 40

#     def inner():
#         print(number)

#     inner()

# outer()
# # Output:
# # 40

# # Q17
# value = 100

# def outer():
#     value = 50

#     def inner():
#         value = 20
#         print("Inner:", value)

#     inner()
#     print("Outer:", value)

# outer()
# print("Global:", value)
# # Output:
# # Inner: 20
# # Outer: 50
# # Global: 100

# # Q18
# def outer():
#     count = 5

#     def inner():
#         nonlocal count
#         count = count + 3
#         print("Inner:", count)

#     inner()
#     print("Outer:", count)

# outer()
# # Output:
# # Inner: 8
# # Outer: 8


# # Section B — Statement-Based Programming Questions (Q19–Q35)

# # Q19
# def greet_student():
#     student_name = "Rahul"
#     print("Welcome to Python,", student_name + "!")

# greet_student()
# greet_student()
# # Output:
# # Welcome to Python, Rahul!
# # Welcome to Python, Rahul!

# # Q20
# def add(a, b):
#     result = a + b
#     print("Addition:", result)

# def subtract(a, b):
#     result = a - b
#     print("Subtraction:", result)

# def multiply(a, b):
#     result = a * b
#     print("Multiplication:", result)

# def divide(a, b):
#     if b != 0:
#         result = a / b
#         print("Division:", result)
#     else:
#         print("Division: Cannot divide by zero")

# add(20, 5)
# subtract(20, 5)
# multiply(20, 5)
# divide(20, 5)
# # Output:
# # Addition: 25
# # Subtraction: 15
# # Multiplication: 100
# # Division: 4.0

# # Q21
# def display_result(student_name, marks):
#     percentage = (marks / 100) * 100
#     print("Name:", student_name)
#     print("Marks:", marks)
#     print("Percentage:", percentage, "%")
#     print()

# display_result("Riya", 85)
# display_result("Aman", 72)
# display_result("Neha", 94)
# # Output:
# # Name: Riya
# # Marks: 85
# # Percentage: 85.0 %
# #
# # Name: Aman
# # Marks: 72
# # Percentage: 72.0 %
# #
# # Name: Neha
# # Marks: 94
# # Percentage: 94.0 %

# # Q22
# visitor_count = 0

# def record_visit():
#     global visitor_count
#     visitor_count += 1
#     print("Updated visitor count:", visitor_count)

# record_visit()
# record_visit()
# record_visit()
# record_visit()
# record_visit()
# print("Total number of visitors:", visitor_count)
# # Output:
# # Updated visitor count: 1
# # Updated visitor count: 2
# # Updated visitor count: 3
# # Updated visitor count: 4
# # Updated visitor count: 5
# # Total number of visitors: 5

# # Q23
# total_amount = 0

# def add_item(price):
#     global total_amount
#     total_amount += price
#     print("Updated total:", total_amount)

# add_item(250)
# add_item(120)
# add_item(430)
# add_item(100)
# print("Final bill:", total_amount)
# # Output:
# # Updated total: 250
# # Updated total: 370
# # Updated total: 800
# # Updated total: 900
# # Final bill: 900

# # Q24
# def celsius_to_fahrenheit(celsius):
#     factor = 9 / 5
#     fahrenheit = (celsius * factor) + 32
#     print(celsius, "C =", fahrenheit, "F")

# def fahrenheit_to_celsius(fahrenheit):
#     offset = fahrenheit - 32
#     celsius = offset * (5 / 9)
#     print(fahrenheit, "F =", celsius, "C")

# celsius_to_fahrenheit(0)
# celsius_to_fahrenheit(25)
# fahrenheit_to_celsius(32)
# fahrenheit_to_celsius(98.6)
# # Output:
# # 0 C = 32.0 F
# # 25 C = 77.0 F
# # 32 F = 0.0 C
# # 98.6 F = 37.0 C

# # Q25
# def find_largest(num1, num2, num3):
#     if num1 >= num2 and num1 >= num3:
#         largest = num1
#     elif num2 >= num1 and num2 >= num3:
#         largest = num2
#     else:
#         largest = num3
#     print("Largest number:", largest)

# find_largest(10, 25, 15)
# find_largest(50, 20, 30)
# find_largest(12, 18, 45)
# # Output:
# # Largest number: 25
# # Largest number: 50
# # Largest number: 45

# # Q26
# def calculate_salary(basic_salary):
#     hra = basic_salary * 0.20
#     travel_allowance = basic_salary * 0.10
#     gross_salary = basic_salary + hra + travel_allowance
#     print("Basic Salary     :", basic_salary)
#     print("HRA (20%)        :", hra)
#     print("Travel Allow(10%):", travel_allowance)
#     print("Gross Salary     :", gross_salary)
#     print("------------------------------")

# calculate_salary(20000)
# calculate_salary(35000)
# calculate_salary(50000)
# # Output:
# # Basic Salary     : 20000
# # HRA (20%)        : 4000.0
# # Travel Allow(10%): 2000.0
# # Gross Salary     : 26000.0
# # ------------------------------
# # Basic Salary     : 35000
# # HRA (20%)        : 7000.0
# # Travel Allow(10%): 3500.0
# # Gross Salary     : 45500.0
# # ------------------------------
# # Basic Salary     : 50000
# # HRA (20%)        : 10000.0
# # Travel Allow(10%): 5000.0
# # Gross Salary     : 65000.0
# # ------------------------------

# # Q27
# attempt_count = 0

# def record_attempt():
#     global attempt_count
#     attempt_count += 1
#     print("Current attempt number:", attempt_count)

# record_attempt()
# record_attempt()
# record_attempt()
# record_attempt()
# print("Final attempt count:", attempt_count)
# # Output:
# # Current attempt number: 1
# # Current attempt number: 2
# # Current attempt number: 3
# # Current attempt number: 4
# # Final attempt count: 4

# # Q28
# def login_system():
#     correct_username = "admin"
#     correct_password = "password123"

#     def check_credentials(entered_username, entered_password):
#         if entered_username == correct_username and entered_password == correct_password:
#             print("Login successful")
#         else:
#             print("Invalid username or password")

#     check_credentials("admin", "wrongpass")
#     check_credentials("user", "password123")
#     check_credentials("admin", "password123")

# login_system()
# # Output:
# # Invalid username or password
# # Invalid username or password
# # Login successful

# # Q29
# def bank_account():
#     balance = 1000

#     def show_balance():
#         print("Current balance:", balance)

#     show_balance()
#     balance += 500
#     show_balance()

# bank_account()
# # Output:
# # Current balance: 1000
# # Current balance: 1500

# # Q30
# def bank_account():
#     balance = 5000

#     def deposit(amount):
#         nonlocal balance
#         balance += amount
#         print("Deposited:", amount, "| Balance:", balance)

#     def withdraw(amount):
#         nonlocal balance
#         if amount <= balance:
#             balance -= amount
#             print("Withdrawn:", amount, "| Balance:", balance)
#         else:
#             print("Insufficient funds for withdrawal of", amount)

#     deposit(1500)
#     withdraw(2000)
#     withdraw(6000)
#     deposit(500)

# bank_account()
# # Output:
# # Deposited: 1500 | Balance: 6500
# # Withdrawn: 2000 | Balance: 4500
# # Insufficient funds for withdrawal of 6000
# # Deposited: 500 | Balance: 5000

# # Q31
# def analyze_student(name, mark1, mark2, mark3):
#     total = 0
#     average = 0

#     def calculate_total():
#         nonlocal total
#         total = mark1 + mark2 + mark3
#         print("Total Marks:", total)

#     def calculate_average():
#         nonlocal average
#         average = (mark1 + mark2 + mark3) / 3
#         print("Average Marks:", round(average, 2))

#     def display_report():
#         print("--- Student Report ---")
#         print("Name   :", name)
#         calculate_total()
#         calculate_average()
#         print("----------------------")

#     display_report()

# analyze_student("Rohan", 80, 75, 90)
# analyze_student("Priya", 65, 70, 85)
# # Output:
# # --- Student Report ---
# # Name   : Rohan
# # Total Marks: 245
# # Average Marks: 81.67
# # ----------------------
# # --- Student Report ---
# # Name   : Priya
# # Total Marks: 220
# # Average Marks: 73.33
# # ----------------------

# # Q32
# def digital_wallet():
#     wallet_balance = 1000

#     def show_balance():
#         print("Wallet Balance:", wallet_balance)

#     def add_money(amount):
#         nonlocal wallet_balance
#         wallet_balance += amount
#         print("Added:", amount)
#         show_balance()

#     def spend_money(amount):
#         nonlocal wallet_balance
#         if amount <= wallet_balance:
#             wallet_balance -= amount
#             print("Spent:", amount)
#             show_balance()
#         else:
#             print("Insufficient wallet balance to spend", amount)
#             show_balance()

#     show_balance()
#     add_money(500)
#     spend_money(300)
#     add_money(200)
#     spend_money(2000)

# digital_wallet()
# # Output:
# # Wallet Balance: 1000
# # Added: 500
# # Wallet Balance: 1500
# # Spent: 300
# # Wallet Balance: 1200
# # Added: 200
# # Wallet Balance: 1400
# # Insufficient wallet balance to spend 2000
# # Wallet Balance: 1400

# # Q33
# def electricity_bill(customer_name, units):
#     charge = 0
#     surcharge = 0

#     def calculate_charge():
#         nonlocal charge
#         if units <= 100:
#             charge = units * 2
#         elif units <= 200:
#             charge = (100 * 2) + ((units - 100) * 3)
#         else:
#             charge = (100 * 2) + (100 * 3) + ((units - 200) * 5)

#     def calculate_surcharge():
#         nonlocal surcharge
#         surcharge = charge * 0.05

#     def display_bill():
#         calculate_charge()
#         calculate_surcharge()
#         final_bill = charge + surcharge
#         print("Customer Name     :", customer_name)
#         print("Units Consumed    :", units)
#         print("Electricity Charge:", charge)
#         print("Surcharge (5%)    :", surcharge)
#         print("Final Bill        :", final_bill)
#         print("-------------------------------")

#     display_bill()

# electricity_bill("Amit", 80)
# electricity_bill("Sneha", 150)
# electricity_bill("Vikram", 250)
# # Output:
# # Customer Name     : Amit
# # Units Consumed    : 80
# # Electricity Charge: 160
# # Surcharge (5%)    : 8.0
# # Final Bill        : 168.0
# # -------------------------------
# # Customer Name     : Sneha
# # Units Consumed    : 150
# # Electricity Charge: 350
# # Surcharge (5%)    : 17.5
# # Final Bill        : 367.5
# # -------------------------------
# # Customer Name     : Vikram
# # Units Consumed    : 250
# # Electricity Charge: 750
# # Surcharge (5%)    : 37.5
# # Final Bill        : 787.5
# # -------------------------------

# # Q34
# def place_order(customer_name, price1, price2, price3):
#     subtotal = 0
#     discount = 0

#     def calculate_subtotal():
#         nonlocal subtotal
#         subtotal = price1 + price2 + price3

#     def apply_discount():
#         nonlocal discount
#         if subtotal >= 1000:
#             discount = subtotal * 0.10
#         else:
#             discount = 0

#     def print_invoice():
#         calculate_subtotal()
#         apply_discount()
#         final_amount = subtotal - discount
#         print("Customer Name:", customer_name)
#         print("Subtotal     :", subtotal)
#         print("Discount     :", discount)
#         print("Final Amount :", final_amount)
#         print("---------------------------")

#     print_invoice()

# place_order("Karan", 400, 350, 500)
# place_order("Meera", 200, 300, 150)
# place_order("Raj", 500, 500, 200)
# # Output:
# # Customer Name: Karan
# # Subtotal     : 1250
# # Discount     : 125.0
# # Final Amount : 1125.0
# # ---------------------------
# # Customer Name: Meera
# # Subtotal     : 650
# # Discount     : 0
# # Final Amount : 650
# # ---------------------------
# # Customer Name: Raj
# # Subtotal     : 1200
# # Discount     : 120.0
# # Final Amount : 1080.0
# # ---------------------------

# # Q35
# def attendance_tracker(student_name, total_classes, attended_classes):
#     def mark_attendance():
#         nonlocal attended_classes
#         attended_classes += 1

#     def calculate_percentage():
#         return (attended_classes / total_classes) * 100

#     def display_status():
#         percentage = calculate_percentage()
#         if percentage >= 75:
#             status = "Eligible"
#         else:
#             status = "Not Eligible"
#         print("Student Name     :", student_name)
#         print("Attended Classes :", attended_classes, "/", total_classes)
#         print("Attendance %     :", round(percentage, 2), "%")
#         print("Status           :", status)
#         print("---------------------------------")

#     display_status()
#     mark_attendance()
#     mark_attendance()
#     display_status()

# attendance_tracker("Anjali", 20, 14)
# attendance_tracker("Kabir", 20, 11)
# # Output:
# # Student Name     : Anjali
# # Attended Classes : 14 / 20
# # Attendance %     : 70.0 %
# # Status           : Not Eligible
# # ---------------------------------
# # Student Name     : Anjali
# # Attended Classes : 16 / 20
# # Attendance %     : 80.0 %
# # Status           : Eligible
# # ---------------------------------
# # Student Name     : Kabir
# # Attended Classes : 11 / 20
# # Attendance %     : 55.0 %
# # Status           : Not Eligible
# # ---------------------------------
# # Student Name     : Kabir
# # Attended Classes : 13 / 20
# # Attendance %     : 65.0 %
# # Status           : Not Eligible
# # ---------------------------------