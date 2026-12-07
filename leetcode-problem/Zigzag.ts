
function convert(s: string, numRows: number): string {
    const n = s.length;

    if (numRows === 1 || numRows >= n) {
        return s;
    }

    const result: string[] = [];

    const cycleLen = 2 * numRows - 2;

    for (let row = 0; row < numRows; row++) {

        for (let j = 0; j + row < n; j += cycleLen) {

            // Vertical character
            result.push(s[j + row]);

            // Diagonal character (middle rows only)
            const diagonal = j + cycleLen - row;

            if (
                row !== 0 &&
                row !== numRows - 1 &&
                diagonal < n
            ) {
                result.push(s[diagonal]);
            }
        }
    }

    return result.join("");
}


// Console test cases
console.log(convert("PAYPALISHIRING", 3));
console.log(convert("PAYPALISHIRING", 4));
console.log(convert("A", 1));
console.log(convert("AB", 1));
console.log(convert("ABCDE", 4));
