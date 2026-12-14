function solution(n) {
    let answer = 0;
    let num = n.toString(3);
    let mun = '';

    for (let i = num.length - 1; i >= 0; i--) {
        mun += num[i]
    }
    answer = parseInt(mun, 3);
    return answer;
}