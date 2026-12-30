# Intended: calculate the average of a list of scores.

def calculate_average(scores):
    if not scores:
        return 0

    total = 0

    for score in scores:
        total += score

    average = total / len(scores)
    print(f"Average score: {average}")
    return average

sample_scores = [70, 85, 90, 95]

result = calculate_average(sample_scores)
print(result)
