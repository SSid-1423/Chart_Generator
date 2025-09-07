let chartData = {
    labels: [],
    datasets: [{
        label: 'Values',
        data: [],
        backgroundColor: [
            'rgba(255, 99, 132, 0.6)',
            'rgba(54, 162, 235, 0.6)',
            'rgba(255, 206, 86, 0.6)',
            'rgba(75, 192, 192, 0.6)',
            'rgba(153, 102, 255, 0.6)',
            'rgba(255, 159, 64, 0.6)'
        ],
        borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(255, 159, 64, 1)'
        ],
        borderWidth: 1
    }]
};

let myChart;

function createChart(type='bar', height=400) {
    const container = document.getElementById('canvas-container');
    container.innerHTML = '<canvas id="myChart"></canvas>';
    container.style.height = `${height}px`;
    const ctx = document.getElementById('myChart').getContext('2d');

    myChart = new Chart(ctx, {
        type: type,
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 1000 },
            plugins: {
                tooltip: { mode: 'index', intersect: false },
                legend: { labels: { color: document.body.classList.contains('light') ? '#222' : '#00fff0' } }
            },
            scales: {
                x: { ticks: { color: document.body.classList.contains('light') ? '#222' : '#00fff0' } },
                y: { ticks: { color: document.body.classList.contains('light') ? '#222' : '#00fff0' }, beginAtZero: true }
            },
            onClick: (evt, elements) => {
                if(elements.length > 0){
                    const { datasetIndex, index } = elements[0];
                    removeData(datasetIndex, index);
                }
            }
        }
    });
}

createChart(); // Default chart

function addData() {
    const labelInput = document.getElementById('labelInput');
    const dataInput = document.getElementById('dataInput');

    if(labelInput.value && dataInput.value){
        chartData.labels.push(labelInput.value);
        chartData.datasets.forEach(ds => ds.data.push(Number(dataInput.value)));
        myChart.update();
        labelInput.value = '';
        dataInput.value = '';
    }
}

function updateChartType() {
    const type = document.getElementById('chartType').value;
    myChart.destroy();
    createChart(type);
}

function removeData(datasetIndex, index) {
    chartData.labels.splice(index,1);
    chartData.datasets[datasetIndex].data.splice(index,1);
    myChart.update();
}

// Dark/Light Mode
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', ()=>{
    document.body.classList.toggle('light');
    themeToggle.textContent = document.body.classList.contains('light') ? '🌞 Light Mode' : '🌙 Dark Mode';
    myChart.destroy();
    createChart(document.getElementById('chartType').value);
});
