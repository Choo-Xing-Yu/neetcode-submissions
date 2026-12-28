class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        // "abca"
        const set = new Set();
        let ans = 0;
        let i = 0;
        let j = 0;
        while (j < s.length) {
            const jc = s[j];
            const ic = s[i];
            const length = j - i + 1;
            if (!set.has(jc)) {
                ans = Math.max(ans, length);
                set.add(jc);
                j++;
            } else {
                // got see before, then incr i instead;
                set.delete(ic);
                i++;
            }
        }
        return ans;
    }
}
