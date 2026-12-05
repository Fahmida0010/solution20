// 4. Median of Two Sorted Arrays

function findMedianSortedArrays(
    nums1: number[],
    nums2: number[]
): number {

    // Step 1: Binary Search always runs on the smaller array
    if (nums1.length > nums2.length) {
        return findMedianSortedArrays(nums2, nums1);
    }

    const m = nums1.length;
    const n = nums2.length;

    // Step 2: Find how many elements should be on the left
    const totalLeft = Math.floor((m + n + 1) / 2);

    let low = 0;
    let high = m;

    // Step 3: Binary Search
    while (low <= high) {

        // Partition positions
        const i = Math.floor((low + high) / 2);
        const j = totalLeft - i;

        // Step 4: Find boundary values
        const nums1Left =
            i === 0 ? -Infinity : nums1[i - 1];

        const nums1Right =
            i === m ? Infinity : nums1[i];

        const nums2Left =
            j === 0 ? -Infinity : nums2[j - 1];

        const nums2Right =
            j === n ? Infinity : nums2[j];

        // Step 5: Check if partition is correct
        if (
            nums1Left <= nums2Right &&
            nums2Left <= nums1Right
        ) {

            // Odd total elements
            if ((m + n) % 2 === 1) {
                return Math.max(nums1Left, nums2Left);
            }

            // Even total elements
            const leftMax = Math.max(
                nums1Left,
                nums2Left
            );

            const rightMin = Math.min(
                nums1Right,
                nums2Right
            );

            return (leftMax + rightMin) / 2;
        }

        // Step 6: Move Binary Search
        else if (nums1Left > nums2Right) {
            high = i - 1;
        } else {
            low = i + 1;
        }
    }

    return 0;
}


// ===============================
// Console Test Cases
// ===============================

console.log(
    "Example 1:",
    findMedianSortedArrays([1, 3], [2])
);

console.log(
    "Example 2:",
    findMedianSortedArrays([1, 2], [3, 4])
);

console.log(
    "Example 3:",
    findMedianSortedArrays([], [1])
);

console.log(
    "Example 4:",
    findMedianSortedArrays([0, 0], [0, 0])
);

console.log(
    "Example 5:",
    findMedianSortedArrays([2], [])
);

console.log(
    "Example 6:",
    findMedianSortedArrays([1, 3, 5], [2, 4, 6])
);
