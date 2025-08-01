// CECL Platform JavaScript Application

// Application data
const appData = {
  "institution": {
    "name": "Community First Bank",
    "assets": "$2.5B",
    "portfolioBalance": 1850000000,
    "totalACL": 18500000,
    "expectedLossRate": 1.0,
    "modelPerformanceScore": 92
  },
  "portfolioSegments": [
    {"segment": "Commercial Real Estate", "balance": 740000000, "percentage": 40, "acl": 7400000},
    {"segment": "Commercial & Industrial", "balance": 555000000, "percentage": 30, "acl": 5550000},
    {"segment": "Residential Mortgages", "balance": 370000000, "percentage": 20, "acl": 3700000},
    {"segment": "Consumer Loans", "balance": 185000000, "percentage": 10, "acl": 1850000}
  ],
  "aclTrend": [
    {"month": "Jan 2024", "acl": 16200000},
    {"month": "Feb 2024", "acl": 16800000},
    {"month": "Mar 2024", "acl": 17100000},
    {"month": "Apr 2024", "acl": 17400000},
    {"month": "May 2024", "acl": 17800000},
    {"month": "Jun 2024", "acl": 18200000},
    {"month": "Jul 2024", "acl": 18500000}
  ],
  "modelTemplates": [
    {
      "name": "PD/LGD Model",
      "description": "Probability of Default and Loss Given Default model for lifetime expected losses",
      "complexity": "Advanced",
      "category": "Statistical",
      "estimatedTime": "2-3 hours"
    },
    {
      "name": "Vintage Analysis",
      "description": "Cohort-based analysis tracking loss performance by origination vintage",
      "complexity": "Intermediate",
      "category": "Historical",
      "estimatedTime": "1-2 hours"
    },
    {
      "name": "Migration Analysis",
      "description": "Credit grade migration patterns to estimate future defaults",
      "complexity": "Advanced",
      "category": "Behavioral",
      "estimatedTime": "2-3 hours"
    },
    {
      "name": "Static Pool",
      "description": "Static pool analysis for homogeneous loan groups",
      "complexity": "Intermediate",
      "category": "Pooled",
      "estimatedTime": "1-2 hours"
    },
    {
      "name": "Discounted Cash Flow",
      "description": "DCF approach considering time value of money",
      "complexity": "Advanced",
      "category": "Financial",
      "estimatedTime": "3-4 hours"
    },
    {
      "name": "Remaining Life",
      "description": "Simplified approach using remaining contractual life",
      "complexity": "Basic",
      "category": "Simple",
      "estimatedTime": "30-60 min"
    }
  ],
  "stressScenarios": [
    {
      "name": "Base Case",
      "gdpGrowth": 2.1,
      "unemploymentRate": 4.2,
      "projectedLoss": 1.0,
      "aclImpact": 18500000
    },
    {
      "name": "Adverse",
      "gdpGrowth": -1.5,
      "unemploymentRate": 7.8,
      "projectedLoss": 1.8,
      "aclImpact": 33300000
    },
    {
      "name": "Severely Adverse",
      "gdpGrowth": -3.2,
      "unemploymentRate": 11.5,
      "projectedLoss": 2.9,
      "aclImpact": 53650000
    }
  ],
  "peerBenchmarks": {
    "allowanceCoverage": {
      "institution": 1.0,
      "peerMedian": 1.2,
      "peerP25": 0.9,
      "peerP75": 1.5
    },
    "lossRates": [
      {"category": "CRE", "institution": 1.0, "peerMedian": 1.1, "ranking": "2nd Quartile"},
      {"category": "C&I", "institution": 1.0, "peerMedian": 1.3, "ranking": "1st Quartile"},
      {"category": "Residential", "institution": 1.0, "peerMedian": 0.8, "ranking": "3rd Quartile"},
      {"category": "Consumer", "institution": 1.0, "peerMedian": 2.1, "ranking": "1st Quartile"}
    ]
  },
  "recentModelRuns": [
    {"date": "2024-07-15", "model": "PD/LGD Model", "status": "Completed", "acl": 18500000, "runtime": "2h 15min"},
    {"date": "2024-07-10", "model": "Vintage Analysis", "status": "Completed", "acl": 18200000, "runtime": "1h 45min"},
    {"date": "2024-07-08", "model": "Static Pool", "status": "Failed", "acl": null, "runtime": "45min"},
    {"date": "2024-07-05", "model": "Migration Analysis", "status": "Completed", "acl": 18100000, "runtime": "2h 30min"}
  ],
  "alerts": [
    {"type": "warning", "message": "Model validation due in 15 days", "priority": "Medium"},
    {"type": "info", "message": "New regulatory guidance available", "priority": "Low"},
    {"type": "error", "message": "Data quality issue in Consumer portfolio", "priority": "High"}
  ]
};

// Global variables for charts
let aclTrendChart, portfolioChart, stressTestChart, benchmarkChart;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing CECL Platform...');
    initializeNavigation();
    populateContent();
    
    // Delay chart initialization to ensure DOM is ready
    setTimeout(() => {
        initializeCharts();
    }, 100);
    
    setupEventHandlers();
});

// Navigation functionality
function initializeNavigation() {
    const navTabs = document.querySelectorAll('.nav-tab');
    const menuLinks = document.querySelectorAll('.menu-list a');
    
    navTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const section = tab.getAttribute('data-section');
            console.log('Navigating to section:', section);
            showSection(section);
        });
    });
    
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('onclick');
            if (href && href.includes('showSection')) {
                const section = href.match(/'([^']+)'/)[1];
                showSection(section);
            }
            updateActiveMenuLink(link);
        });
    });
}

function showSection(sectionName) {
    console.log('Showing section:', sectionName);
    
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        console.log('Section found and activated:', sectionName);
    } else {
        console.error('Section not found:', sectionName);
    }
    
    // Update nav tab active state
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-section') === sectionName) {
            tab.classList.add('active');
        }
    });
    
    // Re-initialize charts when switching sections to ensure they render properly
    setTimeout(() => {
        if (sectionName === 'stress-testing' && !stressTestChart) {
            initializeStressTestChart();
        }
        if (sectionName === 'benchmarking' && !benchmarkChart) {
            initializeBenchmarkChart();
        }
    }, 100);
}

function updateActiveMenuLink(activeLink) {
    document.querySelectorAll('.menu-list a').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Chart initialization
function initializeCharts() {
    console.log('Initializing charts...');
    initializeACLTrendChart();
    initializePortfolioChart();
    // Initialize other charts only when their sections are visible
}

function initializeACLTrendChart() {
    const ctx = document.getElementById('aclTrendChart');
    if (!ctx) {
        console.log('ACL Trend chart canvas not found');
        return;
    }
    
    console.log('Initializing ACL Trend chart');
    aclTrendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: appData.aclTrend.map(item => item.month),
            datasets: [{
                label: 'Total ACL ($M)',
                data: appData.aclTrend.map(item => item.acl / 1000000),
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toFixed(1) + 'M';
                        }
                    }
                }
            }
        }
    });
}

function initializePortfolioChart() {
    const ctx = document.getElementById('portfolioChart');
    if (!ctx) {
        console.log('Portfolio chart canvas not found');
        return;
    }
    
    console.log('Initializing Portfolio chart');
    portfolioChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: appData.portfolioSegments.map(item => item.segment),
            datasets: [{
                data: appData.portfolioSegments.map(item => item.percentage),
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F'],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label;
                            const value = context.parsed;
                            const balance = appData.portfolioSegments[context.dataIndex].balance;
                            return `${label}: ${value}% ($${(balance/1000000).toFixed(0)}M)`;
                        }
                    }
                }
            }
        }
    });
}

function initializeStressTestChart() {
    const ctx = document.getElementById('stressTestChart');
    if (!ctx) {
        console.log('Stress test chart canvas not found');
        return;
    }
    
    console.log('Initializing Stress Test chart');
    stressTestChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: appData.stressScenarios.map(item => item.name),
            datasets: [{
                label: 'ACL Impact ($M)',
                data: appData.stressScenarios.map(item => item.aclImpact / 1000000),
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toFixed(0) + 'M';
                        }
                    }
                }
            }
        }
    });
}

function initializeBenchmarkChart() {
    const ctx = document.getElementById('benchmarkChart');
    if (!ctx) {
        console.log('Benchmark chart canvas not found');
        return;
    }
    
    const categories = appData.peerBenchmarks.lossRates.map(item => item.category);
    const institutionData = appData.peerBenchmarks.lossRates.map(item => item.institution);
    const peerData = appData.peerBenchmarks.lossRates.map(item => item.peerMedian);
    
    console.log('Initializing Benchmark chart');
    benchmarkChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: categories,
            datasets: [
                {
                    label: 'Our Institution',
                    data: institutionData,
                    backgroundColor: '#1FB8CD',
                    borderWidth: 1
                },
                {
                    label: 'Peer Median',
                    data: peerData,
                    backgroundColor: '#FFC185',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value.toFixed(1) + '%';
                        }
                    }
                }
            }
        }
    });
}

// Content population
function populateContent() {
    console.log('Populating content...');
    populateModelRuns();
    populateAlerts();
    populateModelTemplates();
    populateStressScenarios();
}

function populateModelRuns() {
    const container = document.querySelector('.model-runs-table');
    if (!container) {
        console.log('Model runs table container not found');
        return;
    }
    
    console.log('Populating model runs');
    appData.recentModelRuns.forEach(run => {
        const row = document.createElement('div');
        row.className = 'model-run-row';
        
        const statusClass = run.status.toLowerCase() === 'completed' ? 'completed' : 'failed';
        const aclFormatted = run.acl ? `$${(run.acl / 1000000).toFixed(1)}M` : 'N/A';
        
        row.innerHTML = `
            <span>${run.date}</span>
            <span>${run.model}</span>
            <span><div class="status-badge ${statusClass}">${run.status}</div></span>
            <span>${aclFormatted}</span>
            <span>${run.runtime}</span>
        `;
        
        container.appendChild(row);
    });
}

function populateAlerts() {
    const container = document.querySelector('.alerts-list');
    if (!container) {
        console.log('Alerts list container not found');
        return;
    }
    
    console.log('Populating alerts');
    appData.alerts.forEach(alert => {
        const alertItem = document.createElement('div');
        alertItem.className = `alert-item ${alert.priority.toLowerCase()}`;
        
        alertItem.innerHTML = `
            <div class="alert-message">${alert.message}</div>
            <div class="alert-priority">Priority: ${alert.priority}</div>
        `;
        
        container.appendChild(alertItem);
    });
}

function populateModelTemplates() {
    const container = document.querySelector('.models-grid');
    if (!container) {
        console.log('Models grid container not found');
        return;
    }
    
    console.log('Populating model templates');
    appData.modelTemplates.forEach(template => {
        const templateDiv = document.createElement('div');
        templateDiv.className = 'model-template';
        
        const complexityClass = template.complexity.toLowerCase();
        
        templateDiv.innerHTML = `
            <h3>${template.name}</h3>
            <p>${template.description}</p>
            <div class="model-meta">
                <span class="complexity-badge ${complexityClass}">${template.complexity}</span>
                <span class="estimated-time">${template.estimatedTime}</span>
            </div>
            <button class="btn btn--primary" onclick="useTemplate('${template.name}')">Use Template</button>
        `;
        
        container.appendChild(templateDiv);
    });
}

function populateStressScenarios() {
    const container = document.querySelector('.scenario-cards');
    if (!container) {
        console.log('Scenario cards container not found');
        return;
    }
    
    console.log('Populating stress scenarios');
    appData.stressScenarios.forEach(scenario => {
        const scenarioDiv = document.createElement('div');
        scenarioDiv.className = 'scenario-card';
        
        scenarioDiv.innerHTML = `
            <div class="scenario-header">
                <h3 class="scenario-name">${scenario.name}</h3>
            </div>
            <div class="scenario-metrics">
                <div class="scenario-metric">
                    <span class="scenario-metric-label">GDP Growth:</span>
                    <span class="scenario-metric-value">${scenario.gdpGrowth}%</span>
                </div>
                <div class="scenario-metric">
                    <span class="scenario-metric-label">Unemployment:</span>
                    <span class="scenario-metric-value">${scenario.unemploymentRate}%</span>
                </div>
                <div class="scenario-metric">
                    <span class="scenario-metric-label">Projected Loss:</span>
                    <span class="scenario-metric-value">${scenario.projectedLoss}%</span>
                </div>
                <div class="scenario-metric">
                    <span class="scenario-metric-label">ACL Impact:</span>
                    <span class="scenario-metric-value">$${(scenario.aclImpact / 1000000).toFixed(1)}M</span>
                </div>
            </div>
            <button class="btn btn--outline" onclick="runStressTest('${scenario.name}')">Run Scenario</button>
        `;
        
        container.appendChild(scenarioDiv);
    });
}

// Event handlers
function setupEventHandlers() {
    console.log('Setting up event handlers');
    
    // Close modal when clicking outside
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            hideModal(e.target.id);
        }
    });
    
    // Escape key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal:not(.hidden)').forEach(modal => {
                hideModal(modal.id);
            });
        }
    });
}

// Modal functions
function showModal(modalId) {
    console.log('Showing modal:', modalId);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
    } else {
        console.error('Modal not found:', modalId);
    }
}

function hideModal(modalId) {
    console.log('Hiding modal:', modalId);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Interactive functions
function useTemplate(templateName) {
    console.log('Using template:', templateName);
    showModal('runModelModal');
    
    // Pre-select the template in the modal
    const select = document.querySelector('#runModelModal select');
    if (select) {
        for (let option of select.options) {
            if (option.text === templateName) {
                option.selected = true;
                break;
            }
        }
    }
}

function runModel() {
    console.log('Running model...');
    const modal = document.getElementById('runModelModal');
    const select = modal.querySelector('select');
    const modelName = select.value;
    
    // Show loading state
    const button = modal.querySelector('.btn--primary');
    const originalText = button.textContent;
    button.textContent = 'Running...';
    button.disabled = true;
    
    // Simulate model run
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        hideModal('runModelModal');
        
        // Show success notification
        showNotification('Model run completed successfully!', 'success');
        
        // Add new model run to the list
        addModelRun(modelName);
    }, 3000);
}

function runStressTest(scenarioName) {
    console.log('Running stress test:', scenarioName);
    showNotification(`Running stress test scenario: ${scenarioName}`, 'info');
    
    // Simulate stress test run
    setTimeout(() => {
        showNotification(`Stress test completed for ${scenarioName}`, 'success');
    }, 2000);
}

function uploadData() {
    console.log('Uploading data...');
    const modal = document.getElementById('uploadDataModal');
    const fileInput = modal.querySelector('input[type="file"]');
    
    if (!fileInput.files.length) {
        showNotification('Please select a file to upload', 'error');
        return;
    }
    
    const button = modal.querySelector('.btn--primary');
    const originalText = button.textContent;
    button.textContent = 'Uploading...';
    button.disabled = true;
    
    // Simulate file upload
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        hideModal('uploadDataModal');
        showNotification('Data uploaded successfully!', 'success');
    }, 2000);
}

function generateReport() {
    console.log('Generating report...');
    showNotification('Generating report...', 'info');
    
    // Simulate report generation
    setTimeout(() => {
        showNotification('Report generated and ready for download', 'success');
    }, 1500);
}

function addModelRun(modelName) {
    const container = document.querySelector('.model-runs-table');
    const newRun = {
        date: new Date().toISOString().split('T')[0],
        model: modelName,
        status: 'Completed',
        acl: 18500000,
        runtime: '2h 15min'
    };
    
    const row = document.createElement('div');
    row.className = 'model-run-row';
    row.innerHTML = `
        <span>${newRun.date}</span>
        <span>${newRun.model}</span>
        <span><div class="status-badge completed">${newRun.status}</div></span>
        <span>$${(newRun.acl / 1000000).toFixed(1)}M</span>
        <span>${newRun.runtime}</span>
    `;
    
    // Insert at the top (after header)
    const header = container.querySelector('.table-header');
    container.insertBefore(row, header.nextSibling);
}

// Notification system
function showNotification(message, type = 'info') {
    console.log('Showing notification:', message, type);
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1001;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Set background color based on type
    switch (type) {
        case 'success':
            notification.style.backgroundColor = '#1FB8CD';
            break;
        case 'error':
            notification.style.backgroundColor = '#B4413C';
            break;
        case 'warning':
            notification.style.backgroundColor = '#FFC185';
            notification.style.color = '#333';
            break;
        default:
            notification.style.backgroundColor = '#5D878F';
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);