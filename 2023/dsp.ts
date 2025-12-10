export type Pos = { row: number, idx: number };
export type CanMoveFn = (fromVertex: number, toVertex: number, map: number[][]) => boolean;

const FACTOR = 1e5; // arbitrary; something bigger than max dataset value

export type PriorityQueueItem<T> = { value: T, priority: number };
export class PriorityQueue<T> {

  private array: PriorityQueueItem<T>[] = [];

  print(): void {
    console.log(this.array);
  }

  decrease(value: T, newPriority: number): void {
    if (this.array.length === 1) {
      this.array[0] = { value, priority: newPriority };
      return;
    }

    for (let i = 0; i < this.array.length; i++) {
      if (this.array[i].value === value) {
        this.array.splice(i, 1);
        break;
      }
    }

    this.enqueue({ value, priority: newPriority });
  }

  enqueue(item: PriorityQueueItem<T>): void {
    if (this.isEmpty()) {
      this.array.push(item);
    }
    else {
      let added = false;
      for (let i = 0; i < this.array.length; i++) {
        if (item.priority < this.array[i].priority) {
          this.array.splice(i, 0, item);
          added = true;
          break;
        }
      }
      if (!added) {
        this.array.push(item);
      }
    }
  }

  dequeue(): PriorityQueueItem<T> | undefined {
    return this.array.shift();
  }

  size(): number {
    return this.array.length;
  }

  isEmpty(): boolean {
    return this.array.length === 0;
  }
}

export const toVertex = (pos: Pos): number => (pos.row * FACTOR) + pos.idx;
export const toPoint = (vertex: number) => ({ row: Math.floor(vertex / FACTOR), idx: vertex % FACTOR });

export const defaultCanMove = (vertex: number, next: number, map: number[][]): boolean => {
  try {
    const start = toPoint(vertex);
    const startVal = map[start.row][start.idx];

    const step = toPoint(next);
    const stepVal = map[step.row][step.idx];

    return true;
  } catch (error) {
    return false;
  }
}

// https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm#Pseudocode
export const dijkstra = (map: number[][], startVertex: number, endVertex: number, canMove: CanMoveFn) => {

  /**
  for each vertex v in Graph.Vertices:
      dist[v] ← INFINITY
      prev[v] ← UNDEFINED
      add v to Q
  dist[source] ← 0
  */
  const dist: { [key: number]: number } = {};
  const prev: { [key: number]: number } = {};
  let queue: number[] = [];

  for (let r = 0; r < map.length; r++) {
    const row = map[r];
    for (let i = 0; i < row.length; i++) {
      const letter = row[i];
      const v = toVertex({ row: r, idx: i });
      dist[v] = Infinity;
      // prev[v] = undefined; // not required in JS as undefined by default
      queue.push(v);
    }
  }

  dist[startVertex] = 0;

  /**
  while Q is not empty:
      u ← vertex in Q with min dist[u]
      // can break here if only looking for the shortest path with:
      // if u = target; return dist[u]
      remove u from Q

      for each neighbor v of u still in Q:
          alt ← dist[u] + Graph.Edges(u, v)
          if alt < dist[v]:
              dist[v] ← alt
              prev[v] ← u
  */
  while (queue.length > 0) {
    let u: number = Infinity;
    for (const vertex of queue) {
      if (u === Infinity || dist[vertex] < dist[u]) {
        u = vertex;
      }
    }

    // break early as we are only looking for the shortest path
    const uPos = toPoint(u);
    if (u === endVertex || map[uPos.row][uPos.idx] === endVertex) {
      return dist[u];
    }

    queue = queue.filter(x => x !== u);

    [ // neighbors
      u - FACTOR,
      u + FACTOR,
      u - 1,
      u + 1,
    ].forEach(v => {
      if (canMove(u, v, map) && queue.includes(v)) {
        // Graph.edges = 1 because the distance between 2 nodes in our scenario is always 1
        // (ie: 1 step)
        const alt = dist[u] + 1;
        if (alt < dist[v]) {
          dist[v] = alt;
          prev[v] = u;
        }
      }
    });

  }

  /**
  return dist[], prev[]
  */
  // return { dist, prev };
  return -1;
}

export const dijkstraPriority = (map: number[][], startVertex: number, endVertex: number, canMove: CanMoveFn) => {
  /**
    dist[source] ← 0                           // Initialization

    create vertex priority queue Q
  */
  const dist: { [key: number]: number } = {};
  const prev: { [key: number]: number } = {};

  const queue: PriorityQueue<number> = new PriorityQueue<number>();

  /**
    for each vertex v in Graph.Vertices:
        if v ≠ source
            dist[v] ← INFINITY                 // Unknown distance from source to v
            prev[v] ← UNDEFINED                // Predecessor of v

        Q.add_with_priority(v, dist[v])
  */
  for (let r = 0; r < map.length; r++) {
    const row = map[r];
    for (let i = 0; i < row.length; i++) {
      const risk = row[i];
      const v = toVertex({ row: r, idx: i });
      if (v !== startVertex) {
        dist[v] = Infinity;
        // prev[v] = undefined; // not required in JS as undefined by default
      }

      queue.enqueue({ value: v, priority: dist[v] });
    }
  }

  dist[startVertex] = 0;

  /**
     while Q is not empty:                      // The main loop
         u ← Q.extract_min()                    // Remove and return best vertex
         for each neighbor v of u:              // Go through all v neighbors of u
             alt ← dist[u] + Graph.Edges(u, v)
             if alt < dist[v]:
                 dist[v] ← alt
                 prev[v] ← u
                Q.decrease_priority(v, alt)
  */
  while (queue.size() > 0) {
    let u = queue.dequeue()?.value ?? -1;

    if (u === endVertex) {
      return dist[u];
    }

    [ // neighbors
      u - FACTOR,
      u + FACTOR,
      u - 1,
      u + 1,
    ].forEach(v => {
      if (canMove(u, v, map)) {
        // Graph.edges(u, v) = the risk score of the neighbor vertex
        const vPoint = toPoint(v);
        const edge = map[vPoint.row][vPoint.idx];
        let alt = dist[u] + edge;
        if (alt < dist[v]) {
          dist[v] = alt;
          prev[v] = u;
          queue.decrease(v, alt);
        }
      }
    });
  }

  /**
     return dist, prev
   */
  //console.log(dist)
  return dist[endVertex];
}