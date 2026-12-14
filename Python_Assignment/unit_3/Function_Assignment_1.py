# # Python Functions — Practice Assignment

# # Section A — Basic Function Practice

# # Q1
# def display_welcome():
#     print("================================")
#     print("   Welcome to Python Programming")
#     print("       Let's learn Functions!")
#     print("================================")

# display_welcome()
# display_welcome()
# display_welcome()
# # Output:
# # ================================
# #    Welcome to Python Programming
# #        Let's learn Functions!
# # ================================
# # ================================
# #    Welcome to Python Programming
# #        Let's learn Functions!
# # ================================
# # ================================
# #    Welcome to Python Programming
# #        Let's learn Functions!
# # ================================

# # Q2
# def display_student_card(name, age, course):
#     print("+--------------------------------+")
#     print("|         STUDENT CARD           |")
#     print("+--------------------------------+")
#     print(f"| Name  : {name:<23}|")
#     print(f"| Age   : {age:<23}|")
#     print(f"| Course: {course:<23}|")
#     print("+--------------------------------+")

# display_student_card("Rahul", 18, "B.Tech")
# display_student_card("Priya", 19, "BCA")
# display_student_card("Aman", 20, "B.Sc")
# # Output:
# # +--------------------------------+
# # |         STUDENT CARD           |
# # +--------------------------------+
# # | Name  : Rahul                  |
# # | Age   : 18                     |
# # | Course: B.Tech                 |
# # +--------------------------------+
# # +--------------------------------+
# # |         STUDENT CARD           |
# # +--------------------------------+
# # | Name  : Priya                  |
# # | Age   : 19                     |
# # | Course: BCA                    |
# # +--------------------------------+
# # +--------------------------------+
# # |         STUDENT CARD           |
# # +--------------------------------+
# # | Name  : Aman                   |
# # | Age   : 20                     |
# # | Course: B.Sc                   |
# # +--------------------------------+

# # Q3
# def calculate_square(number):
#     print("Square:", number ** 2)

# def calculate_cube(number):
#     print("Cube:", number ** 3)

# def calculate_double(number):
#     print("Double:", number * 2)

# calculate_square(4)
# calculate_cube(4)
# calculate_double(4)
# # Output:
# # Square: 16
# # Cube: 64
# # Double: 8

# # Q4
# def calculate_simple_interest(principal, rate, time):
#     si = (principal * rate * time) / 100
#     total_amount = principal + si
#     print("Principal:", principal)
#     print(f"Rate: {rate}%")
#     print(f"Time: {time} years")
#     print("Simple Interest:", int(si) if si.is_integer() else si)
#     print("Total Amount:", int(total_amount) if total_amount.is_integer() else total_amount)

# calculate_simple_interest(5000, 5, 2)
# # Output:
# # Principal: 5000
# # Rate: 5%
# # Time: 2 years
# # Simple Interest: 500
# # Total Amount: 5500

# # Q5
# def check_even_odd(number):
#     if number % 2 == 0:
#         print(f"{number} is an Even number.")
#     else:
#         print(f"{number} is an Odd number.")

# check_even_odd(12)
# check_even_odd(7)
# # Output:
# # 12 is an Even number.
# # 7 is an Odd number.


# # Section B — Parameters, Arguments, and Return Values

# # Q6
# def find_largest(number_1, number_2):
#     if number_1 >= number_2:
#         return number_1
#     else:
#         return number_2

# result = find_largest(25, 40)
# print("Largest number:", result)
# # Output:
# # Largest number: 40

# # Q7
# def celsius_to_fahrenheit(celsius):
#     return (9 / 5) * celsius + 32

# def fahrenheit_to_celsius(fahrenheit):
#     return (5 / 9) * (fahrenheit - 32)

# fahrenheit = celsius_to_fahrenheit(0)
# print(fahrenheit)

# celsius = fahrenheit_to_celsius(98.6)
# print(celsius)
# # Output:
# # 32.0
# # 37.0

# # Q8
# def calculate_sum_1(a, b):
#     print(a + b)

# def calculate_sum_2(a, b):
#     return a + b

# res_1 = calculate_sum_1(10, 20)
# res_2 = calculate_sum_2(10, 20)
# print("Result from first function:", res_1)
# print("Result from second function:", res_2)

# # Answers to questions:
# # - Which function returns a value?
# #   `calculate_sum_2` returns a value because it uses the `return` statement.
# # - Why does the first variable contain `None`?
# #   `calculate_sum_1` only prints the sum to the console and has no `return` statement, so Python automatically returns `None`.
# # - Can the value displayed by `print()` be directly stored as the function's return value?
# #   No, `print()` only displays text on the screen and always returns `None`.

# # Additional test cases:
# r1 = calculate_sum_1(5, 7)
# r2 = calculate_sum_2(5, 7)
# print("Result from first function:", r1)
# print("Result from second function:", r2)

# r3 = calculate_sum_1(100, 250)
# r4 = calculate_sum_2(100, 250)
# print("Result from first function:", r3)
# print("Result from second function:", r4)
# # Output:
# # 30
# # Result from first function: None
# # Result from second function: 30
# # 12
# # Result from first function: None
# # Result from second function: 12
# # 350
# # Result from first function: None
# # Result from second function: 350

# # Q9
# def calculate_result(mark_1, mark_2, mark_3, mark_4, mark_5):
#     total = mark_1 + mark_2 + mark_3 + mark_4 + mark_5
#     percentage = (total / 500) * 100
#     return total, percentage

# total, percentage = calculate_result(75, 80, 65, 90, 70)
# print("Total Marks:", total)
# print(f"Percentage: {percentage}%")
# # Output:
# # Total Marks: 380
# # Percentage: 76.0%

# # Q10
# def rectangle_details(length, breadth):
#     area = length * breadth
#     perimeter = 2 * (length + breadth)
#     return area, perimeter

# area, perimeter = rectangle_details(10, 5)
# print("Area:", area)
# print("Perimeter:", perimeter)
# # Output:
# # Area: 50
# # Perimeter: 30


# # Section C — Default and Keyword Arguments

# # Q11
# def greet_user(name, message="Welcome to Python!"):
#     print(f"Hello {name}!")
#     print(message)
#     print()

# greet_user("Rahul", "Good Morning!")
# greet_user("Priya")
# greet_user("Aman", message="Keep Learning!")
# greet_user("Neha")
# # Output:
# # Hello Rahul!
# # Good Morning!
# #
# # Hello Priya!
# # Welcome to Python!
# #
# # Hello Aman!
# # Keep Learning!
# #
# # Hello Neha!
# # Welcome to Python!

# # Q12
# def calculate_electricity_bill(units, rate=7):
#     return units * rate

# bill_1 = calculate_electricity_bill(100)
# bill_2 = calculate_electricity_bill(100, 8)
# bill_3 = calculate_electricity_bill(rate=6, units=100)

# print("Bill 1:", bill_1)
# print("Bill 2:", bill_2)
# print("Bill 3:", bill_3)
# # Output:
# # Bill 1: 700
# # Bill 2: 800
# # Bill 3: 600

# # Q13
# def calculate_salary(basic_salary, bonus=2000, deduction=500):
#     return basic_salary + bonus - deduction

# s1 = calculate_salary(25000)
# s2 = calculate_salary(25000, 3000)
# s3 = calculate_salary(25000, 3000, 1000)
# s4 = calculate_salary(basic_salary=25000, deduction=800, bonus=4000)

# print("Salary 1:", s1)
# print("Salary 2:", s2)
# print("Salary 3:", s3)
# print("Salary 4:", s4)

# # Think and answer:
# # Why must parameters with default values be placed after parameters without default values?
# # Because Python matches positional arguments from left to right. If a default parameter came before a non-default parameter,
# # Python would not know whether a passed positional argument is meant to override the default parameter or fill the required parameter.
# # Output:
# # Salary 1: 26500
# # Salary 2: 27500
# # Salary 3: 27000
# # Salary 4: 28200


# # Section D — Applying Functions with Previously Learned Topics

# # Q14
# def count_digits(number):
#     if number == 0:
#         return 1
#     if number < 0:
#         number = -number
#     digits = 0
#     while number > 0:
#         digits += 1
#         number //= 10
#     return digits

# count = count_digits(4826)
# print("Total digits:", count)
# # Output:
# # Total digits: 4

# # Q15
# def sum_of_digits(number):
#     if number < 0:
#         number = -number
#     total = 0
#     while number > 0:
#         total += number % 10
#         number //= 10
#     return total

# result = sum_of_digits(482)
# print("Sum of digits:", result)
# # Output:
# # Sum of digits: 14

# # Q16
# def reverse_number(number):
#     reversed_num = 0
#     while number > 0:
#         digit = number % 10
#         reversed_num = reversed_num * 10 + digit
#         number //= 10
#     return reversed_num

# result = reverse_number(4826)
# print("Reversed number:", result)
# # Output:
# # Reversed number: 6284

# # Q17
# def is_palindrome(number):
#     if number < 0:
#         return False
#     original = number
#     reversed_num = 0
#     while number > 0:
#         digit = number % 10
#         reversed_num = reversed_num * 10 + digit
#         number //= 10
#     if original == reversed_num:
#         return True
#     else:
#         return False

# result = is_palindrome(121)
# print(result)
# if result:
#     print("121 is a palindrome number.")
# else:
#     print("121 is not a palindrome number.")
# # Output:
# # True
# # 121 is a palindrome number.

# # Q18
# def is_prime(number):
#     if number <= 1:
#         return False
#     divisor = 2
#     while divisor * divisor <= number:
#         if number % divisor == 0:
#             return False
#         divisor += 1
#     return True

# result = is_prime(17)
# print(result)
# if result:
#     print("17 is a prime number.")
# else:
#     print("17 is not a prime number.")
# # Output:
# # True
# # 17 is a prime number.

# # Q19
# def display_primes(start, end):
#     count = 0
#     current = start
#     prime_output = ""
#     while current <= end:
#         if current > 1:
#             divisor = 2
#             prime_flag = True
#             while divisor * divisor <= current:
#                 if current % divisor == 0:
#                     prime_flag = False
#                     break
#                 divisor += 1
#             if prime_flag:
#                 if count == 0:
#                     prime_output += str(current)
#                 else:
#                     prime_output += " " + str(current)
#                 count += 1
#         current += 1
#     if count == 0:
#         print("Prime numbers: No prime numbers")
#     else:
#         print("Prime numbers:", prime_output)
#     print("Total prime numbers:", count)

# display_primes(10, 30)
# # Output:
# # Prime numbers: 11 13 17 19 23 29
# # Total prime numbers: 6

# # Q20
# def display_student_report(name, mark_1, mark_2, mark_3):
#     total = mark_1 + mark_2 + mark_3
#     percentage = (total / 300) * 100
#     if percentage >= 40:
#         result = "PASS"
#     else:
#         result = "FAIL"
#     print("================================")
#     print("         STUDENT REPORT")
#     print("================================")
#     print("Name       :", name)
#     print("Subject 1  :", mark_1)
#     print("Subject 2  :", mark_2)
#     print("Subject 3  :", mark_3)
#     print("--------------------------------")
#     print(f"Total      : {total} / 300")
#     print(f"Percentage : {percentage:.2f}%")
#     print("Result     :", result)
#     print("================================")

# display_student_report("Rahul", 75, 80, 65)
# display_student_report("Priya", 35, 45, 40)
# display_student_report("Aman", 20, 30, 25)
# # Output:
# # ================================
# #          STUDENT REPORT
# # ================================
# # Name       : Rahul
# # Subject 1  : 75
# # Subject 2  : 80
# # Subject 3  : 65
# # --------------------------------
# # Total      : 220 / 300
# # Percentage : 73.33%
# # Result     : PASS
# # ================================
# # ================================
# #          STUDENT REPORT
# # ================================
# # Name       : Priya
# # Subject 1  : 35
# # Subject 2  : 45
# # Subject 3  : 40
# # --------------------------------
# # Total      : 120 / 300
# # Percentage : 40.00%
# # Result     : PASS
# # ================================
# # ================================
# #          STUDENT REPORT
# # ================================
# # Name       : Aman
# # Subject 1  : 20
# # Subject 2  : 30
# # Subject 3  : 25
# # --------------------------------
# # Total      : 75 / 300
# # Percentage : 25.00%
# # Result     : FAIL
# # ================================