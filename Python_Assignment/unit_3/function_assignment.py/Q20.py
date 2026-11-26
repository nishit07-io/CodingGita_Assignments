def display_student_report(name, mark_1, mark_2, mark_3):
    total = mark_1 + mark_2 + mark_3
    percentage = total / 300 * 100          # each subject out of 100 → max 300
    result = "PASS" if percentage >= 40 else "FAIL"

    print("================================")
    print("         STUDENT REPORT")
    print("================================")
    print(f"Name       : {name}")
    print(f"Subject 1  : {mark_1}")
    print(f"Subject 2  : {mark_2}")
    print(f"Subject 3  : {mark_3}")
    print("--------------------------------")
    print(f"Total      : {total} / 300")
    print(f"Percentage : {percentage:.2f}%")
    print(f"Result     : {result}")
    print("================================")
    print()

display_student_report("Rahul", 75, 80, 65)
display_student_report("Priya", 35, 45, 40)
display_student_report("Aman", 20, 30, 25)
display_student_report("Neha", 100, 100, 100)