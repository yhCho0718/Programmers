function solution(d, budget) {
    let answer = 0;
    let cnt = 0;
    let array = [];

    array = d.sort((a, b) => a - b)
    
    for (let i = 0; i < array.length; i++) {
        if(budget - array[i] >= 0) {
            cnt++
            budget = budget - array[i]
        } else { break }
    }
    answer = cnt
    return answer;
}