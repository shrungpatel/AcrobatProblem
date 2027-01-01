function bfs(startState, endState) {
    let queue = [[startState]];
    let visited = [JSON.stringify(startState)];
    const sizes = {"S": 1, "M": 2, "L": 3};
    while (queue.length > 0) {
        let path = queue.shift();
        let current = path[path.length - 1];
        if (JSON.stringify(current) === JSON.stringify(endState)) {
            return path;
        }
        for (let i = 0; i < 3; i++) {
            if (current[i].length > 0) {
                for (let j = 0; j < 3; j++) {
                    if (i !== j) {
                        // 0 is if there is nothing in that position right now (which is valid)
                        if (current[j].length === 0 || sizes[current[i][0]] < sizes[current[j][0]]) {
                            let newState = current.map(stack => [...stack]);
                            let item = newState[i].shift();
                            newState[j].unshift(item);
                            let key = JSON.stringify(newState);
                            if (!visited.includes(key)) {
                                visited.push(key);
                                queue.push([...path, newState]);
                            }
                        }
                    }
                }
            }
        }
    }
    return null;
}

document.getElementById("stateForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const input = document.getElementById("startState").value;
    const items = input.trim().toUpperCase().split(/[\s,]+/);
    if (items.length !== 3 || items.some(item => !["S", "M", "L"].includes(item)) || new Set(items).size !== 3) {
        document.getElementById("output").textContent =
            "Please enter S, M, and L exactly once (example: M L S) and include a space between each item.";
        return;
    }
    const start = items.map(item => [item]);
    const end = [["S"], ["M"], ["L"]];
    const solution = bfs(start, end);
    const output = document.getElementById("output");
    output.innerHTML = "";
    if (solution) {
        solution.forEach((step, index) => {
            const line = document.createElement("p");
            const state = step.map(stack => stack.length ? stack.join("") : "_").join(" | ");
            line.textContent = `Step ${index}: ${state}`;
            output.appendChild(line);
        });
        const result = document.createElement("h3");
        result.textContent = `Solved in ${solution.length - 1} moves!`;
        output.appendChild(result);
    }
    else {
        output.textContent = "No solution found."; // should not happen
    }
});
