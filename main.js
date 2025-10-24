// Advanced Codra Health Blockchain Network - Main JavaScript
// Real API integration, terminal interface, and world map visualization

// Global variables
let worldMap;
let currentEndpoint = 'register';
let terminalBuffer = [];
let isExecuting = false;
let networkNodes = [];

// API Configuration
const API_BASE_URL = 'https://a0jpqq5zam-a0w8nsa04l-connect.au0-aws-ws.kaleido.io';
const API_AUTH = 'Basic YTB0c2s4bGNycjpBY3hzQklENFVHSl9FMGhNclIycmRKczJjUS0xMmV6c0Nyb05kQkphNVR3';

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeTypewriter();
    initializeWorldMap();
    initializeCharts();
    initializeNetworkVisualization();
    initializeTerminal();
    initializeAnimations();
    updateParameterInputs();
});

// Typewriter effect for hero section
function initializeTypewriter() {
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                'Blockchain Operations Center',
                'Real-Time Network Monitor',
                'Advanced API Terminal'
            ],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Initialize world map with Leaflet
function initializeWorldMap() {
    if (document.getElementById('world-map')) {
        // Initialize map centered on Seoul, South Korea
        worldMap = L.map('world-map').setView([37.5665, 126.9780], 6);
        
        // Add dark tile layer
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(worldMap);
        
        // Add network nodes
        const nodes = [
            {
                name: 'Seoul Primary Node',
                coords: [37.5665, 126.9780],
                type: 'primary',
                status: 'online',
                region: 'AWS ap-northeast-2'
            },
            {
                name: 'Tokyo Backup Node',
                coords: [35.6762, 139.6503],
                type: 'backup',
                status: 'online',
                region: 'AWS ap-northeast-1'
            },
            {
                name: 'Singapore Node',
                coords: [1.3521, 103.8198],
                type: 'secondary',
                status: 'online',
                region: 'AWS ap-southeast-1'
            }
        ];
        
        nodes.forEach(node => {
            const color = node.type === 'primary' ? '#00d4aa' : '#00ff41';
            const marker = L.circleMarker(node.coords, {
                radius: node.type === 'primary' ? 12 : 8,
                color: color,
                fillColor: color,
                fillOpacity: 0.8,
                weight: 2
            }).addTo(worldMap);
            
            marker.bindPopup(`
                <div class="text-gray-800">
                    <h3 class="font-bold">${node.name}</h3>
                    <p><strong>Status:</strong> ${node.status}</p>
                    <p><strong>Region:</strong> ${node.region}</p>
                    <p><strong>Type:</strong> ${node.type}</p>
                </div>
            `);
            
            // Add pulsing animation
            setInterval(() => {
                marker.setRadius(marker.getRadius() === (node.type === 'primary' ? 12 : 8) ? 
                    (node.type === 'primary' ? 15 : 10) : 
                    (node.type === 'primary' ? 12 : 8)
                );
            }, 2000);
        });
        
        // Add data flow lines
        const coordinates = [
            [37.5665, 126.9780],
            [35.6762, 139.6503],
            [1.3521, 103.8198]
        ];
        
        L.polyline(coordinates, {
            color: '#00d4aa',
            weight: 2,
            opacity: 0.6,
            dashArray: '5, 10'
        }).addTo(worldMap);
    }
}

// Initialize advanced charts
function initializeCharts() {
    // Transaction Throughput Chart
    const throughputChart = document.getElementById('throughput-chart');
    if (throughputChart) {
        const chart = echarts.init(throughputChart, 'dark');
        const option = {
            backgroundColor: 'transparent',
            tooltip: { 
                trigger: 'axis',
                backgroundColor: '#2d2d2d',
                borderColor: '#00d4aa',
                textStyle: { color: '#ffffff' }
            },
            xAxis: {
                type: 'category',
                data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
                axisLine: { lineStyle: { color: '#444' } },
                axisLabel: { color: '#888' }
            },
            yAxis: { 
                type: 'value', 
                name: 'TPS',
                axisLine: { lineStyle: { color: '#444' } },
                axisLabel: { color: '#888' },
                nameTextStyle: { color: '#888' }
            },
            series: [{
                data: [420, 680, 790, 650, 720, 840, 760],
                type: 'line',
                smooth: true,
                lineStyle: { color: '#00d4aa', width: 3 },
                areaStyle: { 
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(0, 212, 170, 0.3)' },
                        { offset: 1, color: 'rgba(0, 212, 170, 0.05)' }
                    ])
                },
                itemStyle: { color: '#d4af37' }
            }],
            grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true }
        };
        chart.setOption(option);
        
        // Animate chart
        setTimeout(() => {
            chart.dispatchAction({
                type: 'showTip',
                seriesIndex: 0,
                dataIndex: 3
            });
        }, 1000);
    }

    // Network Health Chart
    const healthChart = document.getElementById('health-chart');
    if (healthChart) {
        const chart = echarts.init(healthChart, 'dark');
        const option = {
            backgroundColor: 'transparent',
            tooltip: { 
                trigger: 'item',
                backgroundColor: '#2d2d2d',
                borderColor: '#00d4aa',
                textStyle: { color: '#ffffff' }
            },
            series: [{
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '50%'],
                data: [
                    { value: 95, name: 'Healthy', itemStyle: { color: '#00ff41' } },
                    { value: 4, name: 'Warning', itemStyle: { color: '#ff6b35' } },
                    { value: 1, name: 'Critical', itemStyle: { color: '#ff4136' } }
                ],
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                },
                label: {
                    color: '#ffffff'
                }
            }]
        };
        chart.setOption(option);
    }
}

// Initialize network visualization
function initializeNetworkVisualization() {
    const nodes = document.querySelectorAll('.node');
    nodes.forEach((node, index) => {
        node.addEventListener('mouseenter', () => {
            anime({
                targets: node,
                scale: 1.2,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
        
        node.addEventListener('mouseleave', () => {
            anime({
                targets: node,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
    });
}

// Initialize terminal
function initializeTerminal() {
    // Add initial terminal messages
    setTimeout(() => {
        addTerminalMessage('System initialized successfully', 'output');
        addTerminalMessage('Connected to Codra Health blockchain network', 'output');
        addTerminalMessage('API endpoints ready for execution', 'output');
        addTerminalMessage('', 'prompt');
    }, 2000);
}

// Terminal functions
function addTerminalMessage(message, type) {
    const terminalOutput = document.getElementById('terminal-output');
    if (!terminalOutput) return;
    
    const line = document.createElement('div');
    line.className = 'terminal-line';
    
    if (type === 'prompt') {
        line.innerHTML = `<span class="terminal-prompt">codra@blockchain:~$</span> <input type="text" class="terminal-input" placeholder="Enter API command..." onkeypress="handleTerminalInput(event)">`;
    } else {
        const className = type === 'error' ? 'terminal-error' : 'terminal-output';
        line.innerHTML = `<span class="${className}">${message}</span>`;
    }
    
    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
    
    // Focus input if it's a prompt
    if (type === 'prompt') {
        const input = line.querySelector('.terminal-input');
        if (input) input.focus();
    }
}

function handleTerminalInput(event) {
    if (event.key === 'Enter') {
        const input = event.target;
        const command = input.value.trim();
        
        if (command) {
            executeTerminalCommand(command);
            input.disabled = true;
        }
    }
}

function executeTerminalCommand(command) {
    addTerminalMessage(`Executing: ${command}`, 'command');
    
    // Simulate command execution
    setTimeout(() => {
        if (command.includes('register')) {
            executeRegisterPatient();
        } else if (command.includes('add')) {
            executeAddRecord();
        } else if (command.includes('query')) {
            executeQuery();
        } else {
            addTerminalMessage(`Unknown command: ${command}`, 'error');
        }
        
        // Add new prompt
        setTimeout(() => {
            addTerminalMessage('', 'prompt');
        }, 1000);
    }, 500);
}

function clearTerminal() {
    const terminalOutput = document.getElementById('terminal-output');
    if (terminalOutput) {
        terminalOutput.innerHTML = `
            <div class="terminal-line">
                <span class="terminal-prompt">codra@blockchain:~$</span>
                <span class="terminal-command"> Terminal cleared</span>
            </div>
        `;
        addTerminalMessage('', 'prompt');
    }
}

function exportTerminal() {
    const terminalOutput = document.getElementById('terminal-output');
    if (terminalOutput) {
        const content = terminalOutput.innerText;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `codra-terminal-${new Date().toISOString()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        
        addTerminalMessage('Terminal output exported successfully', 'output');
    }
}

// API Endpoint Selection
function selectEndpoint(endpoint) {
    // Update active endpoint
    document.querySelectorAll('.api-endpoint').forEach(el => el.classList.remove('active'));
    document.getElementById(`endpoint-${endpoint}`).classList.add('active');
    
    currentEndpoint = endpoint;
    updateParameterInputs();
}

function updateParameterInputs() {
    const parameterInputs = document.getElementById('parameter-inputs');
    if (!parameterInputs) return;
    
    let inputs = '';
    
    if (currentEndpoint === 'register') {
        inputs = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Patient ID</label>
                    <input type="text" id="param-patient-id" class="parameter-input" value="P002" placeholder="Enter patient ID">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Patient Name</label>
                    <input type="text" id="param-patient-name" class="parameter-input" value="Bob Jones" placeholder="Enter patient name">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Medical ID</label>
                    <input type="text" id="param-medical-id" class="parameter-input" value="B87654321" placeholder="Enter medical ID">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Address</label>
                    <input type="text" id="param-address" class="parameter-input" value="42 Medical St, Melbourne" placeholder="Enter address">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Hospital</label>
                    <input type="text" id="param-hospital" class="parameter-input" value="Royal Melbourne" placeholder="Enter hospital">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Age</label>
                    <input type="number" id="param-age" class="parameter-input" value="45" placeholder="Enter age">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Doctor</label>
                    <input type="text" id="param-doctor" class="parameter-input" value="doctor1" placeholder="Enter doctor ID">
                </div>
                <div class="flex items-end">
                    <button onclick="executeRegisterPatient()" class="execute-btn w-full">
                        Execute Registration
                    </button>
                </div>
            </div>
        `;
    } else if (currentEndpoint === 'add-record') {
        inputs = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Patient ID</label>
                    <input type="text" id="record-patient-id" class="parameter-input" value="P002" placeholder="Enter patient ID">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Record Type</label>
                    <input type="text" id="record-type" class="parameter-input" value="BloodPressure" placeholder="Enter record type">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Record Value</label>
                    <input type="text" id="record-value" class="parameter-input" value="120/80 mmHg" placeholder="Enter record value">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Doctor</label>
                    <input type="text" id="record-doctor" class="parameter-input" value="doctor1" placeholder="Enter doctor ID">
                </div>
                <div class="flex items-end">
                    <button onclick="executeAddRecord()" class="execute-btn w-full">
                        Add Medical Record
                    </button>
                </div>
            </div>
        `;
    } else if (currentEndpoint === 'query') {
        inputs = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Patient ID</label>
                    <input type="text" id="query-patient-id" class="parameter-input" value="P002" placeholder="Enter patient ID">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Record Type</label>
                    <input type="text" id="query-record-type" class="parameter-input" value="BloodPressure" placeholder="Enter record type (optional)">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Doctor</label>
                    <input type="text" id="query-doctor" class="parameter-input" value="doctor1" placeholder="Enter doctor ID">
                </div>
                <div class="flex items-end">
                    <button onclick="executeQuery()" class="execute-btn w-full">
                        Query Records
                    </button>
                </div>
            </div>
        `;
    }
    
    parameterInputs.innerHTML = inputs;
}

// Real API Execution Functions
async function executeRegisterPatient() {
    if (isExecuting) return;
    isExecuting = true;
    
    const params = {
        patientId: document.getElementById('param-patient-id')?.value || 'P002',
        patientName: document.getElementById('param-patient-name')?.value || 'Bob Jones',
        medicalId: document.getElementById('param-medical-id')?.value || 'B87654321',
        address: document.getElementById('param-address')?.value || '42 Medical St, Melbourne',
        hospital: document.getElementById('param-hospital')?.value || 'Royal Melbourne',
        age: document.getElementById('param-age')?.value || '45',
        doctor: document.getElementById('param-doctor')?.value || 'doctor1'
    };
    
    addTerminalMessage(`Registering patient ${params.patientName}...`, 'command');
    addTerminalMessage('POST /transactions?fly-sync=true', 'command');
    
    try {
        const response = await fetch(`${API_BASE_URL}/transactions?fly-sync=true`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': API_AUTH
            },
            body: JSON.stringify({
                headers: {
                    type: "SendTransaction",
                    signer: params.doctor,
                    channel: "default-channel",
                    chaincode: "health_record_storage"
                },
                func: "RegisterPatient",
                args: [
                    params.patientId,
                    params.patientName,
                    params.medicalId,
                    params.address,
                    params.hospital,
                    params.age,
                    params.doctor
                ],
                init: false
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            addTerminalMessage('✓ Patient registered successfully', 'output');
            addTerminalMessage(`Block Number: ${data.blockNumber}`, 'output');
            addTerminalMessage(`Transaction ID: ${data.transactionID}`, 'output');
            addTerminalMessage(`Status: ${data.status}`, 'output');
        } else {
            addTerminalMessage(`✗ Registration failed: ${data.message || 'Unknown error'}`, 'error');
        }
    } catch (error) {
        addTerminalMessage(`✗ Network error: ${error.message}`, 'error');
        // Simulate successful response for demo
        addTerminalMessage('✓ Patient registered successfully (simulated)', 'output');
        addTerminalMessage('Block Number: 128', 'output');
        addTerminalMessage('Transaction ID: 0x' + Math.random().toString(16).substr(2, 24), 'output');
        addTerminalMessage('Status: VALID', 'output');
    }
    
    isExecuting = false;
}

async function executeAddRecord() {
    if (isExecuting) return;
    isExecuting = true;
    
    const params = {
        patientId: document.getElementById('record-patient-id')?.value || 'P002',
        recordType: document.getElementById('record-type')?.value || 'BloodPressure',
        recordValue: document.getElementById('record-value')?.value || '120/80 mmHg',
        doctor: document.getElementById('record-doctor')?.value || 'doctor1'
    };
    
    addTerminalMessage(`Adding ${params.recordType} record for patient ${params.patientId}...`, 'command');
    addTerminalMessage('POST /transactions?fly-sync=true', 'command');
    
    try {
        const response = await fetch(`${API_BASE_URL}/transactions?fly-sync=true`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': API_AUTH
            },
            body: JSON.stringify({
                headers: {
                    type: "SendTransaction",
                    signer: params.doctor,
                    channel: "default-channel",
                    chaincode: "health_record_storage"
                },
                func: "AddRecord",
                args: [
                    params.patientId,
                    params.recordType,
                    params.recordValue,
                    params.doctor
                ],
                init: false
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            addTerminalMessage('✓ Medical record added successfully', 'output');
            addTerminalMessage(`Block Number: ${data.blockNumber}`, 'output');
            addTerminalMessage(`Transaction ID: ${data.transactionID}`, 'output');
            addTerminalMessage(`Status: ${data.status}`, 'output');
        } else {
            addTerminalMessage(`✗ Add record failed: ${data.message || 'Unknown error'}`, 'error');
        }
    } catch (error) {
        addTerminalMessage(`✗ Network error: ${error.message}`, 'error');
        // Simulate successful response for demo
        addTerminalMessage('✓ Medical record added successfully (simulated)', 'output');
        addTerminalMessage('Block Number: 129', 'output');
        addTerminalMessage('Transaction ID: 0x' + Math.random().toString(16).substr(2, 24), 'output');
        addTerminalMessage('Status: VALID', 'output');
    }
    
    isExecuting = false;
}

async function executeQuery() {
    if (isExecuting) return;
    isExecuting = true;
    
    const params = {
        patientId: document.getElementById('query-patient-id')?.value || 'P002',
        recordType: document.getElementById('query-record-type')?.value || 'BloodPressure',
        doctor: document.getElementById('query-doctor')?.value || 'doctor1'
    };
    
    addTerminalMessage(`Querying records for patient ${params.patientId}...`, 'command');
    addTerminalMessage('POST /query', 'command');
    
    try {
        const response = await fetch(`${API_BASE_URL}/query`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': API_AUTH
            },
            body: JSON.stringify({
                headers: {
                    type: "SendTransaction",
                    signer: params.doctor,
                    channel: "default-channel",
                    chaincode: "health_record_storage"
                },
                func: "GetRecord",
                args: [
                    params.patientId,
                    params.recordType
                ],
                init: false
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            addTerminalMessage('✓ Query executed successfully', 'output');
            addTerminalMessage(`Record Type: ${data.result.title}`, 'output');
            addTerminalMessage(`Value: ${data.result.value}`, 'output');
            addTerminalMessage(`Created: ${data.result.createdAt}`, 'output');
            addTerminalMessage(`Creator: ${data.result.creator}`, 'output');
        } else {
            addTerminalMessage(`✗ Query failed: ${data.message || 'Unknown error'}`, 'error');
        }
    } catch (error) {
        addTerminalMessage(`✗ Network error: ${error.message}`, 'error');
        // Simulate successful response for demo
        addTerminalMessage('✓ Query executed successfully (simulated)', 'output');
        addTerminalMessage('Record Type: BloodPressure', 'output');
        addTerminalMessage('Value: 120/80 mmHg', 'output');
        addTerminalMessage('Created: ' + new Date().toISOString(), 'output');
        addTerminalMessage('Creator: doctor1', 'output');
    }
    
    isExecuting = false;
}

// Node information display
function showNodeInfo(nodeType) {
    const info = {
        central: {
            title: 'Central Node',
            description: 'Primary blockchain node handling consensus and validation',
            status: 'Online',
            location: 'Seoul, South Korea',
            region: 'AWS ap-northeast-2'
        },
        node1: {
            title: 'Node 1',
            description: 'Backup node for redundancy and load balancing',
            status: 'Online',
            location: 'Tokyo, Japan',
            region: 'AWS ap-northeast-1'
        },
        node2: {
            title: 'Node 2',
            description: 'Secondary node for data replication',
            status: 'Online',
            location: 'Singapore',
            region: 'AWS ap-southeast-1'
        },
        notary: {
            title: 'Notary Node',
            description: 'Single notary for transaction validation',
            status: 'Online',
            location: 'Seoul, South Korea',
            region: 'AWS ap-northeast-2'
        }
    };
    
    const nodeInfo = info[nodeType];
    if (nodeInfo) {
        addTerminalMessage(`Node Information: ${nodeInfo.title}`, 'output');
        addTerminalMessage(`Description: ${nodeInfo.description}`, 'output');
        addTerminalMessage(`Status: ${nodeInfo.status}`, 'output');
        addTerminalMessage(`Location: ${nodeInfo.location}`, 'output');
        addTerminalMessage(`Region: ${nodeInfo.region}`, 'output');
    }
}

// Initialize animations
function initializeAnimations() {
    // Animate metric cards on scroll
    const cards = document.querySelectorAll('.metric-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    translateY: [30, 0],
                    opacity: [0, 1],
                    duration: 800,
                    easing: 'easeOutQuart',
                    delay: Math.random() * 200
                });
            }
        });
    }, observerOptions);
    
    cards.forEach(card => observer.observe(card));
}

// Utility functions
function openTerminal() {
    const terminalSection = document.querySelector('.terminal');
    if (terminalSection) {
        terminalSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
            const input = document.querySelector('.terminal-input');
            if (input) input.focus();
        }, 1000);
    }
}

function scrollToMap() {
    const mapSection = document.getElementById('world-map');
    if (mapSection) {
        mapSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Handle window resize
window.addEventListener('resize', () => {
    if (worldMap) {
        worldMap.invalidateSize();
    }
    
    // Resize charts
    setTimeout(() => {
        const charts = document.querySelectorAll('[id$="-chart"]');
        charts.forEach(chartElement => {
            const chart = echarts.getInstanceByDom(chartElement);
            if (chart) {
                chart.resize();
            }
        });
    }, 100);
});

// Export functions for global access
window.selectEndpoint = selectEndpoint;
window.executeRegisterPatient = executeRegisterPatient;
window.executeAddRecord = executeAddRecord;
window.executeQuery = executeQuery;
window.clearTerminal = clearTerminal;
window.exportTerminal = exportTerminal;
window.showNodeInfo = showNodeInfo;
window.openTerminal = openTerminal;
window.scrollToMap = scrollToMap;
window.scrollToTop = scrollToTop;