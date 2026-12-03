function solution(left, right) {
    let answer = 0;
    let num = 0; // left ~ right의 숫자
    let yaku = 0; // 약수
    let count = 0; //약수의 갯수
    for (num = left; num <= right; num++) {
        count = 0;
        for (yaku = 1; yaku <= num; yaku++) {
            if (num % yaku === 0) {
                count ++
            }       
        }
       answer = (count % 2 === 0 ? answer + num : answer - num)
    }
    return answer;
}