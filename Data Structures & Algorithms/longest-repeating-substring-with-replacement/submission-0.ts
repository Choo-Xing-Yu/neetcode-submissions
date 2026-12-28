class Solution {
    getTopCountChar(s: string): string {
        const m = new Map<string, number>();
        let topChar = "";
        let maxCount = 0;

        for (const c of s) {
            const count = (m.get(c) ?? 0) + 1;
            m.set(c, count);
            if (count > maxCount) {
                maxCount = count;
                topChar = c;
            }
        }
        return topChar;
    }
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        const counts = new Array<number>(26).fill(0);
        let i = 0;
        let maxFreq = 0;
        let ans = 0;

        for (let j = 0; j < s.length; j++) {
            const rIdx = s.charCodeAt(j) - 65;
            counts[rIdx] += 1;
            maxFreq = Math.max(maxFreq, counts[rIdx]);
            let length = j - i + 1;

            // Shrink window while replacements exceed k
            while (length - maxFreq > k) {
                const lIdx = s.charCodeAt(i) - 65;
                counts[lIdx] -= 1;
                i += 1;
                length--;
            }

            ans = Math.max(ans, j - i + 1);
        }

        return ans;
    }
}
