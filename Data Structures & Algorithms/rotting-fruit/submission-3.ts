class Solution {
    tick(grid: number[][]): boolean {
        // returns true if got progress
        // else false
        let hasProgressed = false;
        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[0].length; j++) {
                const cell = grid[i][j];
                const isRotten = cell === 2;
                if (!isRotten) continue;
                // isRotten, then check up down left right
                // up
                if (i > 0) {
                    const up = grid[i - 1][j];
                    if (up === 1) {
                        grid[i - 1][j] = 3;
                        hasProgressed = true;
                    }
                }
                // left
                if (j > 0) {
                    const left = grid[i][j - 1];
                    if (left === 1) {
                        grid[i][j - 1] = 3;
                        hasProgressed = true;
                    }
                }
                // right
                if (j < grid[0].length - 1) {
                    const right = grid[i][j + 1];
                    if (right === 1) {
                        grid[i][j + 1] = 3;
                        hasProgressed = true;
                    }
                }
                // down
                if (i < grid.length - 1) {
                    const down = grid[i + 1][j];
                    if (down === 1) {
                        grid[i + 1][j] = 3;
                        hasProgressed = true;
                    }
                }

            }
        }

        // then remap 3 => 2
        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[0].length; j++) {
                if (grid[i][j] === 3) grid[i][j] = 2;
            }
        }
        return hasProgressed;
    }

    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid: number[][]): number {
        let minutes = 0;
        while(this.tick(grid)) {
            minutes++;
        }
        const hasBanana = grid.reduce((acc, cur) => {
            return acc || cur.includes(1);
        }, false)
        if (!hasBanana) {
            return minutes;
        }

        // got banana
        return -1;
    }
}
