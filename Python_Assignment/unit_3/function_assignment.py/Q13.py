def calculate_salary(basic_salary, bonus=2000, deduction=500):
    final_salary = basic_salary + bonus - deduction
    return final_salary

print("Call 1:", calculate_salary(25000))
print("Call 2:", calculate_salary(25000, 3000))
print("Call 3:", calculate_salary(25000, 3000, 1000))
print("Call 4:", calculate_salary(basic_salary=25000, deduction=800, bonus=4000))