function solution(s) {
    let answer = [];
    
    for (let i = 0; i < s.length; i++) {
        let distance = -1;
        for (let j = i - 1; j >= 0; j--) {
            if (s[i] === s[j]) {
                distance = i - j;
                break;
            }
        }
        answer.push(distance);
    }
    return answer;
}