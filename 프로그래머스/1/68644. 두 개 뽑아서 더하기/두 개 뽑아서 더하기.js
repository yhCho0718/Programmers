function solution(numbers) {
    let answer = [];
    let simple = new Set();

    for (let i = 0; i < numbers.length; i++) {
        for (let j = i + 1; j < numbers.length; j++) {
            simple.add(numbers[i] + numbers[j])
        }
    }
    answer = [...simple].sort((a, b) => a - b);
    return answer;
}