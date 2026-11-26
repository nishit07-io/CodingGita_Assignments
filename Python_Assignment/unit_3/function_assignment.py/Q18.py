def is_prime(number):
    if number < 2:             
        return False
    divisor = 2
    while divisor * divisor <= number:   
        if number % divisor == 0:
            return False        
        divisor += 1
    return True                 

def display_result(n):
    if is_prime(n):
        print(n, "is a prime number ✅")
    else:
        print(n, "is NOT a prime number ❌")

result = is_prime(17)
print(result)
display_result(2)
display_result(17)
display_result(21)
display_result(1)
display_result(0)
