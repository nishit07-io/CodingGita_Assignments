def display_student_card(name, age, course):
    print("+--------------------------------+")
    print("|         STUDENT CARD           |")
    print("+--------------------------------+")
    print(f"| Name  : {name}                 |")
    print(f"| Age   : {age}                     |")
    print(f"| Course: {course}                 |")
    print("+--------------------------------+")

name = input("Enter your name: ")
age = int(input("Enter your age: "))
course = input("Enter your course: ")

display_student_card(name, age, course)