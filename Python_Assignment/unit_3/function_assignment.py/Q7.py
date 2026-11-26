def celsius_to_fahrenheit(celsius):
    f = (9/5) *(celsius) + 32
    return f

def fahrenheit_to_celsius(fahrenheit):
    c = (5/9) *(fahrenheit) - 32
    return c

fahrenheit = celsius_to_fahrenheit(0)
print(fahrenheit)

celsius = fahrenheit_to_celsius(98.6)
print(celsius)