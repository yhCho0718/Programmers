function solution(sizes) {
    let max = 0;
    let min = 0;
    let front = 0;
    let behind = 0;

    for (let i = 0; i < sizes.length; i++) {
        front = sizes[i][0];
        behind = sizes[i][1];
       
        if (front < behind) {
            sizes[i][1] = front;
            sizes[i][0] = behind;
        } 
    }
    max = Math.max(...sizes.map((row) => row[0])); 
    min = Math.max(...sizes.map((col) => col[1]));

    return max * min;
}