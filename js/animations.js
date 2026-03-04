document.addEventListener('DOMContentLoaded', () => {
    // GitHub Heatmap Generation
    const heatmap = document.getElementById('heatmap');
    if (heatmap) {
        for (let i = 0; i < 35; i++) {
            const cell = document.createElement('div');
            cell.className = 'heatmap-cell';
            const level = Math.floor(Math.random() * 5);
            if (level > 0) cell.classList.add(`level-${level}`);
            heatmap.appendChild(cell);
        }
    }
});
