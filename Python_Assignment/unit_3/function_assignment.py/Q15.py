def sum_of_digits(number):
    number = abs(number)          
    total = 0
    while number > 0:
        digit = number % 10       
        total += digit            
        number = number // 10     
    return total

result = sum_of_digits(482)
print("Sum of digits:", result)
print("Sum of digits for 123:", sum_of_digits(123))
print("Sum of digits for 482:", sum_of_digits(482))
print("Sum of digits for 9005:", sum_of_digits(9005))
print("Sum of digits for 7:", sum_of_digits(7))