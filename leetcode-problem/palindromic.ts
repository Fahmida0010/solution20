// তোমাকে একটি string দেওয়া হবে। সেখান থেকে সবচেয়ে বড় substring বের করতে হবে যেটা উল্টো দিক থেকেও একই থাকে।

// এটাকেই Palindrome বলে।

// উদাহরণ:
// Input: "babad"
// Output: "bab"

// কারণ:
// - b → Palindrome
// - bab → Palindrome
// - aba → Palindrome
// - babad → পুরোটা Palindrome নয়।
// সবচেয়ে বড় palindrome হলো bab অথবা aba।   


function longestPalindrome(s: string): string {
    let start = 0;
    let maxLength = 1;

    function expandAroundCenter(
        left: number,
        right: number
    ): void {

        while (
            left >= 0 &&
            right < s.length &&
            s[left] === s[right]
        ) {
            left--;
            right++;
        }

        const currentLength = right - left - 1;

        if (currentLength > maxLength) {
            maxLength = currentLength;
            start = left + 1;
        }
    }

    for (let i = 0; i < s.length; i++) {

        // Odd length palindrome
        expandAroundCenter(i, i);

        // Even length palindrome
        expandAroundCenter(i, i + 1);
    }

    return s.substring(start, start + maxLength);
}

// Test cases
console.log(longestPalindrome("babad"));
console.log(longestPalindrome("cbbd"));
console.log(longestPalindrome("a"));
console.log(longestPalindrome("racecar"));
console.log(longestPalindrome("abba"));
console.log(longestPalindrome("ac"));
console.log(longestPalindrome("aaaa"));
