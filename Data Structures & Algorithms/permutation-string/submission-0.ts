class Solution {
    toCharArr(s: string): number[] {
        const arr = new Array(26).fill(0);
        for (const c of s) {
            arr[c.charCodeAt(0) - 97]++;
        }
        return arr;
    }

    isSame(arr1: number[], arr2: number[]): boolean {
        return arr1.map((a1, i) => a1 === arr2[i]).reduce((acc, cur) => acc && cur, true);
    }
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if (s1.length > s2.length) return false;
        const s1Arr = this.toCharArr(s1);
        const windowArr = this.toCharArr(s2.substring(0, s1.length));
        const isSame = this.isSame(s1Arr, windowArr)
        if (isSame) return true;

        let start = 0;
        let end = s1.length;
        while (end < s2.length) {
            const cStart = s2[start];
            const cEnd = s2[end];
            const cStartIndex = cStart.charCodeAt(0) - 97;
            const cEndIndex = cEnd.charCodeAt(0) - 97;
            windowArr[cStartIndex]--;
            windowArr[cEndIndex]++;
            const isSame = this.isSame(s1Arr, windowArr)
            if (isSame) return true;
            start++;
            end++;
        }
        return false;
    }
}
