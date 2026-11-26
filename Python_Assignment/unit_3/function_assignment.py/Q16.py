def reverse_number(number):
    number = abs(number)
    reversed_num = 0
    while number > 0:
        digit = number % 10
        reversed_num = reversed_num * 10 + digit   
        number = number // 10                  
    return reversed_num

result = reverse_number(4826)
print("Reversed number:", result)
print("Reversed number for 123:", reverse_number(123))
print("Reversed number for 4826:", reverse_number(4826))
print("Reversed number for 900:", reverse_number(900))
print("Reversed number for 7:", reverse_number(7))