def count_digits(number):
    number = abs(number)          
    if number == 0:
        return 1                  
    count = 0
    while number > 0:
        number = number // 10    
        count += 1
    return count

count = count_digits(4826)
print("Total digits:", count)
print("Total digits for 7:", count_digits(7))
print("Total digits for 4826:", count_digits(4826))
print("Total digits for 90000:", count_digits(90000))
print("Total digits for 0:", count_digits(0))