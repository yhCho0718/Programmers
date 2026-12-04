function solution(s) {
    let answer = true;
    if (s.length !== 4 && s.length !== 6) return !answer;

    return [...s].every((num) => num >= "0" && num <= "9")
}