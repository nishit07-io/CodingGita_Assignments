def calculate_result(mark_1, mark_2, mark_3, mark_4, mark_5):
    total = mark_1 + mark_2 + mark_3 + mark_4 + mark_5
    percentage = total / 500 * 100
    return total, percentage

total, percentage = calculate_result(75, 80, 65, 90, 70)
print("Total Marks:", total)
print("Percentage:", percentage, "%")
