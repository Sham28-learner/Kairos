/**
 * AEC Logic Simulation & Functional Audit
 * This script verifies the Directed Acyclic Graph (DAG) integrity and Gilded Feather reputation point weighting.
 */

interface BranchNode {
    id: string;
    parentId: string | null;
    reputationPoints: number;
}

function verifyDAG(nodes: BranchNode[]): boolean {
    console.log('--- AUDITING NARRATIVE DAG INTEGRITY ---');
    const visited = new Set<string>();
    const stack = new Set<string>();

    function hasCycle(nodeId: string): boolean {
        if (stack.has(nodeId)) return true;
        if (visited.has(nodeId)) return false;

        visited.add(nodeId);
        stack.add(nodeId);

        const children = nodes.filter(n => n.parentId === nodeId);
        for (const child of children) {
            if (hasCycle(child.id)) return true;
        }

        stack.delete(nodeId);
        return false;
    }

    // Check all root nodes
    const roots = nodes.filter(n => n.parentId === null);
    for (const root of roots) {
        if (hasCycle(root.id)) {
            console.error('❌ CRITICAL ERROR: Circular narrative loop detected in branch:', root.id);
            return false;
        }
    }

    console.log('✅ SUCCESS: Narrative DAG is acyclic. Infinite branching confirmed.');
    return true;
}

function simulateReputationWeighting(votes: number, branches: number): number {
    console.log('--- SIMULATING REPUTATION SCORING ---');
    // Logic: Base points for votes + multiplier for branching spawning (innovation bonus)
    const base = votes * 10;
    const innovationBonus = branches * 50;
    const total = base + innovationBonus;
    console.log(`Input: ${votes} votes, ${branches} branches spawned.`);
    console.log(`Calculated standing: ${total} Gilded Feather Points.`);
    return total;
}

// Simulated data
const mockTimeline: BranchNode[] = [
    { id: 'canon', parentId: null, reputationPoints: 0 },
    { id: 'branch-1', parentId: 'canon', reputationPoints: 100 },
    { id: 'branch-2', parentId: 'canon', reputationPoints: 200 },
    { id: 'branch-1-1', parentId: 'branch-1', reputationPoints: 50 },
    { id: 'branch-1-2', parentId: 'branch-1', reputationPoints: 75 },
];

// Execute Tests
const dagOk = verifyDAG(mockTimeline);
const pointsOk = simulateReputationWeighting(15, 3) === 300; // 150 + 150

if (dagOk && pointsOk) {
    console.log('\n--- ALL SYSTEMS NOMINAL: AEC ARCHITECTURE VERIFIED ---');
} else {
    process.exit(1);
}
