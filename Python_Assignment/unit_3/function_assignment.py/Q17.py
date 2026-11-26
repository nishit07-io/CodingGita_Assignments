def is_palindrome(number):
    number = abs(number)          
    original = number             
    reversed_num = 0
    while number > 0:
        digit = number % 10
        reversed_num = reversed_num * 10 + digit
        number = number // 10
    return original == reversed_num

result = is_palindrome(121)
print(result)

def display_result(n):
    if is_palindrome(n):
        print(n, "is a palindrome ")
    else:
        print(n, "is NOT a palindrome ")

display_result(121)
display_result(1331)
display_result(123)
display_result(7)