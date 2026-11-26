def calculate_electricity_bill(units, rate=7):
    bill = units * rate
    return bill

bill_1 = calculate_electricity_bill(100)              
bill_2 = calculate_electricity_bill(100, 8)           
bill_3 = calculate_electricity_bill(rate=6, units=100) 

print("Bill 1:", bill_1)
print("Bill 2:", bill_2)
print("Bill 3:", bill_3)
print()
