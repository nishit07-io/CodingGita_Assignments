def calculate_simple_interest(principal, rate, time):
    print("Principal" , principal)
    print("Rate" , rate , "%")
    print("time" , time , "years")
    simpleinterest = (principal * rate * time)/100
    total = principal + simpleinterest
    print("Simple Interest" , simpleinterest)
    print("Total amount" , total)

calculate_simple_interest(5000, 5, 2)
