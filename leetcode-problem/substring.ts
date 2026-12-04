// Problem বুঝি
// Longest Substring Without Repeating Characters

// মনে রাখবে: Substring মানে পাশাপাশি থাকা characters। মাঝখান থেকে character বাদ দিয়ে নেওয়া যাবে না।


function lengthOfLongestSubstring(s: string): number {
    const seen = new Set<string>();

    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {

        while (seen.has(s[right])) {
            seen.delete(s[left]);
            left++;
        }

        seen.add(s[right]);

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}

// Test cases
console.log("Example 1:", lengthOfLongestSubstring("abcabcbb"));
console.log("Example 2:", lengthOfLongestSubstring("bbbbb"));
console.log("Example 3:", lengthOfLongestSubstring("pwwkew"));
console.log("Example 4:", lengthOfLongestSubstring(""));
console.log("Example 5:", lengthOfLongestSubstring("abcdef"));
console.log("Example 6:", lengthOfLongestSubstring("abba"));
