def bfs(end_state, start_state = [["M"], ["L"], ["S"]]):
    queue = [[start_state]]
    visited = [start_state]
    sizes = {"S": 1, "M": 2, "L": 3}
    while queue:
        path = queue.pop(0)
        current = path[-1]
        if current == end_state:
            return path
        for i in range(3):
            if current[i]:
                for j in range(3):
                    if i != j:
                        if (not current[j] or sizes[current[i][-1]] < sizes[current[j][-1]]):
                            new_state = [stack[:] for stack in current]
                            item = new_state[i].pop()
                            new_state[j] = [item] + new_state[j]
                            if new_state not in visited:
                                visited.append(new_state)
                                queue.append(path + [new_state])
    return None

end = [["S"], ["M"], ["L"]]
solution = bfs(end)
if solution:
    for step in solution:
        print(step)
else:
    print("No solution found")