class Solution {
    flood(grid: string[][], i: number, j: number) {
        if (!grid.length) return;
        if (!grid[0].length) return;
        if (i < 0) return;
        if (i >= grid.length) return;
        if (j < 0) return;
        if (j >= grid[0].length) return;
        const cell = grid[i][j];
        if (cell === "1") {
            grid[i][j] = "0";
        } else { // cell is "0", so we just skip
            return;
        }
        this.flood(grid, i - 1, j);
        this.flood(grid, i + 1, j);
        this.flood(grid, i, j - 1);
        this.flood(grid, i, j + 1);
    }
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid: string[][]): number {
        let ans = 0;
        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[0].length; j++) {
                const cell = grid[i][j];
                if (cell === "1") ans++;
                this.flood(grid, i, j);
            }
        }
        return ans;
    }
}
