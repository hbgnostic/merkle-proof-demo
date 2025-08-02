// Merkle Proof Demo JavaScript
let currentStep = 0;
let isComplete = false;

const proofSteps = [
    {
        title: "Starting SPV Proof for Transaction T5",
        description: "We want to prove T5 is included in this block without downloading all transactions.",
        highlight: ['T5'],
        computation: null
    },
    {
        title: "Step 1: Get T4 (Sibling Hash)",
        description: "To compute H(T4,T5), we need T4's hash as our sibling at the leaf level.",
        highlight: ['T4', 'T5'],
        computation: "H(T4,T5) = hash(m4n5o6... + p7q8r9...)"
    },
    {
        title: "Step 2: Get H(T6,T7) (Next Level Sibling)",
        description: "Now we need the sibling pair at level 1 to combine with our computed H(T4,T5).",
        highlight: ['T4', 'T5', 'T6', 'T7', 'level1-2', 'level1-3'],
        computation: "H(T4,T5,T6,T7) = hash(ij56kl... + mn78op...)"
    },
    {
        title: "Step 3: Get H(T0,T1,T2,T3) (Top Level Sibling)",
        description: "Finally, we need the left half of the tree to compute the root.",
        highlight: ['T0', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'level2-0', 'level2-1'],
        computation: "Root = hash(qr90st... + uv12wx...)"
    },
    {
        title: "Step 4: Verify Against Block Header",
        description: "Compare our computed root with the Merkle root in the block header. If they match, T5 is proven to be in the block!",
        highlight: ['root-hash'],
        computation: "✅ Computed Root matches Block Header Root!"
    }
];

// Clear all highlights with Traceport styling
function clearHighlights() {
    const elements = document.querySelectorAll('[id]');
    elements.forEach(el => {
        el.classList.remove('highlight-target', 'highlight-sibling', 'highlight-root', 'highlight-computation', 'pulse-highlight');
        // Reset to Traceport default styles
        if (el.id.startsWith('T') || el.id.startsWith('level') || el.id === 'root-hash') {
            el.style.backgroundColor = '#F2F6F7';
            el.style.borderColor = '#C9E5E9';
            el.style.color = '#16243E';
            el.style.transform = 'scale(1)';
            el.style.boxShadow = 'none';
        }
    });
}

// Apply highlights for current step
function applyHighlights() {
    clearHighlights();
    
    if (currentStep >= proofSteps.length) return;
    
    const step = proofSteps[currentStep];
    
    step.highlight.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            // Remove default styling
            element.classList.remove('bg-gray-100', 'border-gray-300');
            
            if (id === 'T5') {
                // T5 is always the target transaction (red)
                element.classList.add('bg-red-200', 'border-red-500', 'pulse-highlight');
            } else if (id === 'root-hash') {
                // Root verification (green)
                element.classList.add('highlight-root');
            } else if (id.startsWith('level')) {
                // Intermediate computations (blue)
                element.classList.add('highlight-computation');
            } else {
                // Sibling nodes (yellow)
                element.classList.add('highlight-sibling');
            }
        }
    });
}

// Update step information
function updateStepInfo() {
    const titleEl = document.getElementById('step-title');
    const descEl = document.getElementById('step-description');
    const compEl = document.getElementById('computation');
    const compTextEl = document.getElementById('computation-text');
    
    if (currentStep < proofSteps.length) {
        const step = proofSteps[currentStep];
        titleEl.textContent = step.title;
        descEl.textContent = step.description;
        
        if (step.computation) {
            compTextEl.textContent = step.computation;
            compEl.classList.remove('hidden');
            compEl.classList.add('show');
        } else {
            compEl.classList.add('hidden');
            compEl.classList.remove('show');
        }
    } else {
        titleEl.textContent = "Proof Complete!";
        descEl.textContent = "Transaction T5 has been successfully proven to be included in the block using only log₂(8) = 3 hash values!";
        compEl.classList.add('hidden');
        compEl.classList.remove('show');
    }
}

// Update button text with Traceport styling
function updateButton() {
    const button = document.getElementById('next-btn');
    
    if (isComplete) {
        button.textContent = 'Reset Demo';
        button.style.backgroundColor = '#10b981';
        button.style.borderColor = '#059669';
    } else if (currentStep === 0) {
        button.textContent = 'Start Proof';
        button.style.backgroundColor = '#019AA8';
        button.style.borderColor = '#019AA8';
    } else if (currentStep < proofSteps.length) {
        button.textContent = 'Next Step';
        button.style.backgroundColor = '#019AA8';
        button.style.borderColor = '#019AA8';
    }
}

// Handle next step with Traceport branding
function nextStep() {
    if (isComplete) {
        // Reset
        currentStep = 0;
        isComplete = false;
        const button = document.getElementById('next-btn');
        button.style.backgroundColor = '#019AA8';
        button.style.borderColor = '#019AA8';
    } else if (currentStep < proofSteps.length - 1) {
        currentStep++;
    } else {
        currentStep++;
        isComplete = true;
    }
    
    updateStepInfo();
    applyHighlights();
    updateButton();
}

// Initialize the demo
function init() {
    const button = document.getElementById('next-btn');
    button.addEventListener('click', nextStep);
    
    // Initial state
    updateStepInfo();
    applyHighlights();
    updateButton();
    
    // Add hover effects to tree nodes
    const treeNodes = document.querySelectorAll('[id^="T"], [id^="level"], #root-hash');
    treeNodes.forEach(node => {
        node.classList.add('tree-node');
    });
}

// Start when page loads
document.addEventListener('DOMContentLoaded', init);