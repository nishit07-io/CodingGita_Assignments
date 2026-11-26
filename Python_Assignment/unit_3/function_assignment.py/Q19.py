def display_primes(start, end):
    count = 0
    print("Prime numbers:", end=" ")

    for number in range(start, end + 1):
        if number < 2:
            continue                     
        divisor = 2
        is_prime = True
        while divisor * divisor <= number:
            if number % divisor == 0:
                is_prime = False         
                break
            divisor += 1
        if is_prime:
            print(number, end=" ")
            count += 1
    print()                              
    print("Total prime numbers:", count)
    print()

display_primes(10, 30)
display_primes(1, 10)
display_primes(10, 30)
display_primes(20, 25)
display_primes(14, 16)