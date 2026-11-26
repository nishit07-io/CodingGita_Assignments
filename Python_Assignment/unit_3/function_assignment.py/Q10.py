def rectangle_details(length, breadth):
    area = length * breadth
    perimeter = 2 * (length + breadth)
    return area, perimeter

area, perimeter = rectangle_details(10, 5)
print("Area:", area)
print("Perimeter:", perimeter)
print()