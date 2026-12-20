import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, 'data')
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })

// ── Persistence helpers ───────────────────────────────────────────────────────
function readStore(name) {
  const file = path.join(DATA_DIR, `${name}.json`)
  if (!fs.existsSync(file)) return []
  try { return JSON.parse(fs.readFileSync(file, 'utf8')) } catch { return [] }
}
function writeStore(name, data) {
  fs.writeFileSync(path.join(DATA_DIR, `${name}.json`), JSON.stringify(data, null, 2))
}
function append(name, record) {
  const all = readStore(name)
  const entry = { ...record, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), createdAt: new Date().toISOString() }
  all.push(entry)
  writeStore(name, all)
  return entry
}

// ── Static data ───────────────────────────────────────────────────────────────
const COHORT_DEADLINE = '2027-01-15T23:59:00+01:00'

const programs = [
  // ── AI ─────────────────────────────────────────────────────────────────────
  {
    slug: 'applied-machine-learning',
    title: 'Applied Machine Learning',
    track: 'AI',
    format: 'Live cohort',
    weeks: 10,
    level: 'Some Python experience',
    hours: '10–12 hrs / week',
    price: 280000,
    seats: 20,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb: 'Build, train, and deploy real models. Supervised learning, neural networks, model evaluation, and a production-ready pipeline you present on demo day.',
    outcomes: ['A trained classification or regression model deployed to an API', 'A model card with accuracy, bias checks, and known failure modes', 'A capstone notebook and live demo a hiring panel can run'],
    tools: ['Python', 'scikit-learn', 'TensorFlow / Keras', 'Jupyter', 'FastAPI'],
    syllabus: [
      { phase: '01', title: 'Data & features', detail: 'Cleaning, splitting, feature engineering, and the questions you ask before you touch a model.' },
      { phase: '02', title: 'Supervised learning', detail: 'Regression, classification, tree methods, and how to pick without overfitting.' },
      { phase: '03', title: 'Neural networks', detail: 'Perceptrons to CNNs: build, train, debug, and explain what the layers learned.' },
      { phase: '04', title: 'Deploy & document', detail: 'Serve a model via API, write a model card, and walk a non-technical stakeholder through the risk.' },
    ],
  },
  {
    slug: 'nlp-and-llm-engineering',
    title: 'NLP & LLM Engineering',
    track: 'AI',
    format: 'Live cohort',
    weeks: 8,
    level: 'Comfortable with Python',
    hours: '10 hrs / week',
    price: 260000,
    seats: 18,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb: 'From tokenisation to fine-tuning. Build text pipelines, integrate large language models, write evaluations, and ship a retrieval-augmented assistant.',
    outcomes: ['A working RAG pipeline over a custom document set', 'Fine-tuned or prompt-engineered model with an eval suite', 'A written brief on where the system fails and why'],
    tools: ['Python', 'HuggingFace', 'LangChain', 'OpenAI API', 'FAISS'],
    syllabus: [
      { phase: '01', title: 'Text as data', detail: 'Tokenisation, embeddings, similarity, and why bag-of-words still matters.' },
      { phase: '02', title: 'Working with LLMs', detail: 'Prompt engineering, chain-of-thought, structured output, and cost control.' },
      { phase: '03', title: 'RAG systems', detail: 'Vector stores, retrieval pipelines, and grounding a model in your documents.' },
      { phase: '04', title: 'Eval & ship', detail: 'Write a golden test set, measure hallucination rate, and deploy behind an API.' },
    ],
  },
  {
    slug: 'computer-vision',
    title: 'Computer Vision',
    track: 'AI',
    format: 'Live cohort',
    weeks: 10,
    level: 'Some Python & ML exposure',
    hours: '10 hrs / week',
    price: 275000,
    seats: 16,
    next: 'Cohort 12 · 3 Feb 2027',
    blurb: 'Teach machines to see. Object detection, segmentation, real-time inference, and a deployed vision system running on edge hardware.',
    outcomes: ['A trained object-detection model running on a webcam or Raspberry Pi', 'A labelled dataset and training pipeline you built from scratch', 'A system brief covering accuracy, latency, and deployment constraints'],
    tools: ['Python', 'OpenCV', 'YOLOv8', 'PyTorch', 'Raspberry Pi / Jetson Nano'],
    syllabus: [
      { phase: '01', title: 'Image fundamentals', detail: 'Pixels, convolutions, filters, and why preprocessing determines your ceiling.' },
      { phase: '02', title: 'Detection & segmentation', detail: 'YOLO, Mask R-CNN, and labelling your own dataset without losing a week.' },
      { phase: '03', title: 'Edge inference', detail: 'Model quantisation, TensorRT, and running real-time inference without a GPU.' },
      { phase: '04', title: 'System brief', detail: 'Demo your running system, document failure cases, and present deployment trade-offs.' },
    ],
  },
  // ── Automation ─────────────────────────────────────────────────────────────
  {
    slug: 'industrial-automation',
    title: 'Industrial Automation',
    track: 'Automation',
    format: 'Live cohort',
    weeks: 10,
    level: 'Some electrical background',
    hours: '10 hrs / week',
    price: 265000,
    seats: 20,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb: 'PLC programming, SCADA, sensor integration, and a full automated line simulation you wire, program, and commission in the final week.',
    outcomes: ['A working PLC ladder-logic program for a conveyor or sorting system', 'A SCADA dashboard with live sensor data and alarm management', 'A commissioning report a plant engineer would sign off'],
    tools: ['Siemens TIA Portal', 'Allen-Bradley Studio 5000', 'Ignition SCADA', 'Factory I/O'],
    syllabus: [
      { phase: '01', title: 'PLC fundamentals', detail: 'Ladder logic, function blocks, timers, counters, and I/O wiring conventions.' },
      { phase: '02', title: 'Sensors & actuators', detail: 'Proximity, photoelectric, encoder, VFD integration, and safe wiring.' },
      { phase: '03', title: 'SCADA & HMI', detail: 'Tag databases, trending, alarming, and a dashboard operators can read under pressure.' },
      { phase: '04', title: 'Commission & document', detail: 'FAT procedure, loop check, and the handover package a maintenance team can use.' },
    ],
  },
  {
    slug: 'robotic-process-automation',
    title: 'Robotic Process Automation',
    track: 'Automation',
    format: 'Live cohort',
    weeks: 8,
    level: 'Starter friendly',
    hours: '8 hrs / week',
    price: 220000,
    seats: 24,
    next: 'Cohort 12 · 27 Jan 2027',
    blurb: 'Automate repetitive desktop and web tasks with UiPath and Python. Build bots that handle exceptions, log errors, and hand off to humans cleanly.',
    outcomes: ['Three production-ready bots handling real business processes', 'An exception-handling framework and an ROI calculation', 'A process document an auditor can follow'],
    tools: ['UiPath Studio', 'Python', 'Selenium', 'Power Automate', 'Excel'],
    syllabus: [
      { phase: '01', title: 'Process mapping', detail: 'Which tasks are worth automating and how to document them before you build.' },
      { phase: '02', title: 'Bot development', detail: 'UI selectors, data scraping, file handling, and email integration.' },
      { phase: '03', title: 'Exception & orchestration', detail: 'Retry logic, human-in-the-loop handoffs, and scheduling on Orchestrator.' },
      { phase: '04', title: 'ROI & handover', detail: 'Measure time saved, write the process document, and present to a business owner.' },
    ],
  },
  {
    slug: 'iot-systems-design',
    title: 'IoT Systems Design',
    track: 'Automation',
    format: 'Live cohort',
    weeks: 10,
    level: 'Some electronics or coding',
    hours: '10 hrs / week',
    price: 255000,
    seats: 18,
    next: 'Cohort 12 · 3 Feb 2027',
    blurb: 'Connect hardware to the cloud. Sensor nodes, MQTT, edge processing, cloud dashboards, and an end-to-end IoT system you build and ship.',
    outcomes: ['A deployed sensor network sending data to a cloud dashboard', 'An edge-processing node with local alerting', 'A system architecture document covering security and power budget'],
    tools: ['ESP32', 'MQTT / Node-RED', 'AWS IoT Core', 'InfluxDB', 'Grafana'],
    syllabus: [
      { phase: '01', title: 'Hardware & protocols', detail: 'Microcontrollers, sensors, UART / SPI / I²C, and power budgeting.' },
      { phase: '02', title: 'Connectivity', detail: 'MQTT, WiFi provisioning, cellular fallback, and packet-loss tolerance.' },
      { phase: '03', title: 'Edge & cloud', detail: 'Local filtering, cloud ingestion, time-series storage, and alerting.' },
      { phase: '04', title: 'System brief', detail: 'Architecture diagram, security threat model, and a live demo of your running system.' },
    ],
  },
  // ── Embedded Systems ───────────────────────────────────────────────────────
  {
    slug: 'embedded-c-programming',
    title: 'Embedded C Programming',
    track: 'Embedded Systems',
    format: 'Live cohort',
    weeks: 10,
    level: 'Some C / coding experience',
    hours: '10 hrs / week',
    price: 260000,
    seats: 20,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb: 'Write firmware that runs reliably on bare metal. Memory maps, interrupts, peripherals, RTOS basics, and a working device you debug with hardware tools.',
    outcomes: ['Firmware for a sensor-to-display pipeline on STM32 or similar MCU', 'An interrupt-driven state machine with watchdog and low-power modes', 'A commented codebase and a debug log a colleague can maintain'],
    tools: ['C', 'STM32CubeIDE', 'FreeRTOS', 'JTAG / SWD', 'Logic analyser'],
    syllabus: [
      { phase: '01', title: 'Bare metal foundations', detail: 'Startup code, linker scripts, memory layout, and register-level GPIO.' },
      { phase: '02', title: 'Peripherals', detail: 'Timers, UART, SPI, I²C, ADC, and DMA without killing your main loop.' },
      { phase: '03', title: 'RTOS & power', detail: 'Task scheduling, mutexes, sleep modes, and measuring real current draw.' },
      { phase: '04', title: 'Debug & ship', detail: 'JTAG breakpoints, logic-analyser trace, and a release build with version tracking.' },
    ],
  },
  {
    slug: 'rtos-and-firmware-design',
    title: 'RTOS & Firmware Design',
    track: 'Embedded Systems',
    format: 'Live cohort',
    weeks: 10,
    level: 'Embedded C experience',
    hours: '10 hrs / week',
    price: 275000,
    seats: 16,
    next: 'Cohort 12 · 3 Feb 2027',
    blurb: 'Build deterministic real-time systems. FreeRTOS internals, task design patterns, inter-task communication, and a certified-safe coding standard.',
    outcomes: ['A multi-task RTOS application with timing guarantees and profiling data', 'A stack-overflow and deadlock analysis report', 'Code passing MISRA-C automated checks'],
    tools: ['FreeRTOS', 'Zephyr RTOS', 'MISRA-C', 'Tracealyzer', 'ARM Cortex-M'],
    syllabus: [
      { phase: '01', title: 'RTOS internals', detail: 'Scheduler, context switching, tick rate, and priority inversion prevention.' },
      { phase: '02', title: 'Task patterns', detail: 'Producer-consumer, state machine tasks, deferred interrupt handling.' },
      { phase: '03', title: 'Safety & compliance', detail: 'MISRA-C, stack analysis, watchdog strategy, and fault handlers.' },
      { phase: '04', title: 'Profile & document', detail: 'Tracealyzer walkthrough, worst-case execution time, and design review.' },
    ],
  },
  {
    slug: 'embedded-linux',
    title: 'Embedded Linux',
    track: 'Embedded Systems',
    format: 'Live cohort',
    weeks: 10,
    level: 'Linux & C familiarity',
    hours: '10 hrs / week',
    price: 285000,
    seats: 16,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb: 'Build and configure a custom Linux image, write kernel drivers, and deploy a production application on a Raspberry Pi or BeagleBone target.',
    outcomes: ['A Yocto-built Linux image booting on target hardware', 'A character device driver with userspace test suite', 'A production deployment with over-the-air update mechanism'],
    tools: ['Yocto Project', 'Buildroot', 'Raspberry Pi / BeagleBone', 'GDB', 'systemd'],
    syllabus: [
      { phase: '01', title: 'Linux boot & build', detail: 'Bootloader, kernel config, Yocto layers, and a minimal rootfs.' },
      { phase: '02', title: 'Device drivers', detail: 'Character devices, platform drivers, device tree, and sysfs attributes.' },
      { phase: '03', title: 'Application layer', detail: 'D-Bus, systemd services, socket communication, and resource limits.' },
      { phase: '04', title: 'OTA & harden', detail: 'SWUpdate, dm-verity, read-only rootfs, and a rollback mechanism.' },
    ],
  },
  // ── Power Electronics ──────────────────────────────────────────────────────
  {
    slug: 'power-converter-design',
    title: 'Power Converter Design',
    track: 'Power Electronics',
    format: 'Live cohort',
    weeks: 10,
    level: 'Circuits background required',
    hours: '10 hrs / week',
    price: 290000,
    seats: 16,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb: 'Design, simulate, and build DC-DC converters. Buck, boost, and flyback topologies from paper to PCB, with real efficiency measurements and EMC thinking.',
    outcomes: ['A designed and tested buck or boost converter meeting a spec sheet', 'LTspice simulation with component stress analysis', 'A PCB layout with EMC guidelines and a measured efficiency curve'],
    tools: ['LTspice', 'KiCad', 'Oscilloscope', 'Electronic load', 'MATLAB'],
    syllabus: [
      { phase: '01', title: 'Converter theory', detail: 'CCM and DCM analysis, duty cycle derivation, and inductor / capacitor sizing.' },
      { phase: '02', title: 'Control loops', detail: 'Voltage-mode and current-mode control, Bode plots, and compensation design.' },
      { phase: '03', title: 'PCB layout', detail: 'Current loops, thermal management, gate-drive layout, and EMC filtering.' },
      { phase: '04', title: 'Test & certify', detail: 'Efficiency curves, transient response, ripple measurement, and a test report.' },
    ],
  },
  {
    slug: 'motor-drives-and-control',
    title: 'Motor Drives & Control',
    track: 'Power Electronics',
    format: 'Live cohort',
    weeks: 10,
    level: 'Power electronics basics',
    hours: '10 hrs / week',
    price: 285000,
    seats: 16,
    next: 'Cohort 12 · 3 Feb 2027',
    blurb: 'From FOC maths to spinning hardware. Inverter design, field-oriented control, encoder feedback, and a complete motor drive you commission in the lab.',
    outcomes: ['A working three-phase inverter with FOC running a BLDC or PMSM motor', 'Speed and torque step-response plots meeting a design target', 'A drive commissioning report with fault protection summary'],
    tools: ['MATLAB / Simulink', 'STM32 + gate drivers', 'Current probes', 'dSPACE / PLECS'],
    syllabus: [
      { phase: '01', title: 'Motor & inverter fundamentals', detail: 'BLDC vs PMSM, three-phase bridge, dead-time, and gate-drive design.' },
      { phase: '02', title: 'FOC maths', detail: 'Clarke and Park transforms, current regulators, and space-vector modulation.' },
      { phase: '03', title: 'Commissioning', detail: 'Encoder tuning, PI gains, back-EMF observer, and overcurrent protection.' },
      { phase: '04', title: 'Report & demo', detail: 'Measure speed / torque curves, present the drive parameters, and hand over documentation.' },
    ],
  },
  {
    slug: 'renewable-energy-systems',
    title: 'Renewable Energy Systems',
    track: 'Power Electronics',
    format: 'Live cohort',
    weeks: 8,
    level: 'Some electrical background',
    hours: '8 hrs / week',
    price: 250000,
    seats: 20,
    next: 'Cohort 12 · 27 Jan 2027',
    blurb: 'Solar PV, battery storage, and grid-tie inverters. Size a system, model it in MATLAB, and produce an engineering proposal a client can act on.',
    outcomes: ['A fully sized off-grid or hybrid PV-battery system design', 'MATLAB/Simulink simulation of MPPT and battery charge control', 'A bankable project brief with yield estimates and cost breakdown'],
    tools: ['MATLAB / Simulink', 'PVsyst', 'HOMER Pro', 'LTspice', 'Excel'],
    syllabus: [
      { phase: '01', title: 'PV fundamentals', detail: 'I-V curves, irradiance, shading, and string sizing for a given site.' },
      { phase: '02', title: 'MPPT & storage', detail: 'Perturb-and-observe, incremental conductance, battery models, and SOC estimation.' },
      { phase: '03', title: 'Grid-tie inverters', detail: 'PLL synchronisation, islanding detection, and grid codes.' },
      { phase: '04', title: 'System proposal', detail: 'Energy yield, economics, single-line diagram, and a client presentation.' },
    ],
  },
]

const studioCourses = [
  // AI
  { slug: 'python-for-ml', title: 'Python for ML', track: 'AI', hours: 12, price: 32000, level: 'Starter', blurb: 'NumPy, pandas, matplotlib, and scikit-learn basics — the toolkit before the models.' },
  { slug: 'prompt-engineering', title: 'Prompt Engineering', track: 'AI', hours: 8, price: 28000, level: 'Starter', blurb: 'Reusable prompt patterns, chain-of-thought, structured output, and a log of what failed.' },
  { slug: 'ml-model-evaluation', title: 'ML Model Evaluation', track: 'AI', hours: 10, price: 30000, level: 'Intermediate', blurb: 'Confusion matrices, ROC curves, cross-validation, and a written model card.' },
  // Automation
  { slug: 'plc-starter', title: 'PLC Starter', track: 'Automation', hours: 14, price: 36000, level: 'Starter', blurb: 'Ladder logic, timers, counters, and a simulated conveyor you can commission.' },
  { slug: 'python-automation', title: 'Python Automation Scripts', track: 'Automation', hours: 10, price: 26000, level: 'Starter', blurb: 'File handling, web scraping, email bots, and scheduled tasks with Python.' },
  { slug: 'node-red-flows', title: 'Node-RED Flows', track: 'Automation', hours: 8, price: 24000, level: 'Starter', blurb: 'Visual flow programming for IoT dashboards, MQTT, and REST integrations.' },
  // Embedded Systems
  { slug: 'arduino-to-stm32', title: 'Arduino to STM32', track: 'Embedded Systems', hours: 14, price: 34000, level: 'Starter', blurb: 'Graduate from Arduino to professional MCU development with registers and datasheets.' },
  { slug: 'freertos-basics', title: 'FreeRTOS Basics', track: 'Embedded Systems', hours: 12, price: 32000, level: 'Intermediate', blurb: 'Tasks, queues, semaphores, and a real multi-tasking firmware project.' },
  { slug: 'pcb-design-kicad', title: 'PCB Design with KiCad', track: 'Embedded Systems', hours: 10, price: 28000, level: 'Starter', blurb: 'Schematic capture, layout, design-rule checks, and a Gerber file ready for fab.' },
  // Power Electronics
  { slug: 'ltspice-simulation', title: 'LTspice Simulation', track: 'Power Electronics', hours: 10, price: 28000, level: 'Starter', blurb: 'Simulate buck converters, filters, and amplifiers before you buy a single component.' },
  { slug: 'power-supply-fundamentals', title: 'Power Supply Fundamentals', track: 'Power Electronics', hours: 12, price: 32000, level: 'Starter', blurb: 'Linear regulators, switching basics, datasheets, and a bench measurement workflow.' },
  { slug: 'battery-management-systems', title: 'Battery Management Systems', track: 'Power Electronics', hours: 11, price: 34000, level: 'Intermediate', blurb: 'Cell chemistry, SOC estimation, cell balancing, and protection circuit design.' },
]

const paths = [
  {
    id: 'ai-engineer',
    name: 'The AI Engineer',
    kicker: 'From data to deployed model',
    summary: 'Python foundations into real ML pipelines, NLP systems, and a vision project running on hardware.',
    months: 7,
    roles: ['ML engineer (junior)', 'AI product engineer', 'Data scientist'],
    slugs: ['applied-machine-learning', 'nlp-and-llm-engineering', 'computer-vision'],
  },
  {
    id: 'automation-specialist',
    name: 'The Automation Specialist',
    kicker: 'Wire it, program it, ship it',
    summary: 'Industrial PLC systems, software bots, and an end-to-end IoT deployment from sensor to dashboard.',
    months: 7,
    roles: ['Automation engineer', 'RPA developer', 'IoT systems engineer'],
    slugs: ['industrial-automation', 'robotic-process-automation', 'iot-systems-design'],
  },
  {
    id: 'embedded-engineer',
    name: 'The Embedded Engineer',
    kicker: 'Firmware that runs in production',
    summary: 'Bare-metal C, a real-time OS, and a Linux-based device — hardware you can demo and document.',
    months: 8,
    roles: ['Embedded software engineer', 'Firmware engineer', 'Systems engineer'],
    slugs: ['embedded-c-programming', 'rtos-and-firmware-design', 'embedded-linux'],
  },
  {
    id: 'power-electronics-engineer',
    name: 'The Power Engineer',
    kicker: 'From topology to tested hardware',
    summary: 'Converter design, motor drives, and renewable energy systems — bench work with engineering deliverables.',
    months: 7,
    roles: ['Power electronics engineer', 'Motor drive engineer', 'Energy systems engineer'],
    slugs: ['power-converter-design', 'motor-drives-and-control', 'renewable-energy-systems'],
  },
]

const stories = [
  { name: 'Chukwuemeka Obi', role: 'ML Engineer · Lagos', track: 'Applied Machine Learning', quote: 'The model card exercise changed how I think. I stopped optimising accuracy and started asking what the model gets wrong and for whom.', result: 'Joined a fintech ML team two weeks after demo day.' },
  { name: 'Fatima Al-Rashid', role: 'Automation Engineer · Kano', track: 'Industrial Automation', quote: 'I had touched PLCs before but never commissioned a full loop. The FAT simulation made the job interview feel easy by comparison.', result: 'First industrial automation role at a cement plant.' },
  { name: 'Kofi Mensah', role: 'Firmware Engineer · Accra', track: 'Embedded C Programming', quote: 'Writing a bare-metal driver from a datasheet and seeing the LED blink for the first time — that is when I knew I could do this for real.', result: 'Firmware engineer at a hardware startup, hired on the capstone alone.' },
  { name: 'Amara Diallo', role: 'Power Electronics Engineer · Dakar', track: 'Power Converter Design', quote: 'The efficiency curve measurement session was humbling. The simulation said 94%. The bench said 88%. That gap taught me more than the whole first module.', result: 'Designing EV charging circuits at a renewable energy firm.' },
  { name: 'Ngozi Eze', role: 'IoT Engineer · Enugu', track: 'IoT Systems Design', quote: 'The security threat model forced me to think beyond getting the data to the cloud. That document is now how our team reviews every new device.', result: 'Led her company\'s first IoT pilot for cold-chain monitoring.' },
  { name: 'Tariq Hassan', role: 'RPA Developer · Nairobi', track: 'Robotic Process Automation', quote: 'The ROI calculation in week seven was the moment my manager stopped treating automation as an experiment and started treating it as a strategy.', result: 'Three bots in production, 400 hours saved per month.' },
]

const mentors = [
  { name: 'Dr. Adaeze Nwosu', role: 'ML Research Engineer', focus: 'Model design & evaluation', initials: 'AN' },
  { name: 'Emeka Okafor', role: 'Senior Embedded Engineer', focus: 'Bare-metal & RTOS firmware', initials: 'EO' },
  { name: 'Lerato Dlamini', role: 'Automation Lead', focus: 'PLC, SCADA & IoT systems', initials: 'LD' },
  { name: 'Fatou Camara', role: 'Power Electronics Engineer', focus: 'Converter design & motor drives', initials: 'FC' },
  { name: 'Kwame Asante', role: 'NLP Engineer', focus: 'LLMs, RAG & text pipelines', initials: 'KA' },
  { name: 'Amara Balde', role: 'Energy Systems Engineer', focus: 'Renewables & storage design', initials: 'AB' },
]

const employers = ['Zuma Energy', 'Gridhive', 'AeroSense Labs', 'Titan Drives', 'Fieldnode', 'Luminary AI', 'CoreStack Systems', 'Volta Charge']

const roles = [
  { company: 'Luminary AI', title: 'Junior ML Engineer', city: 'Lagos / remote', track: 'AI' },
  { company: 'AeroSense Labs', title: 'Embedded Firmware Engineer', city: 'Nairobi', track: 'Embedded Systems' },
  { company: 'Volta Charge', title: 'Power Electronics Engineer', city: 'Cape Town', track: 'Power Electronics' },
  { company: 'Fieldnode', title: 'IoT Systems Engineer', city: 'Accra / remote', track: 'Automation' },
  { company: 'Titan Drives', title: 'Motor Drive Engineer', city: 'Johannesburg', track: 'Power Electronics' },
  { company: 'CoreStack Systems', title: 'RPA Developer', city: 'Remote', track: 'Automation' },
]

const stats = [
  { value: '8,200+', label: 'engineers trained' },
  { value: '14', label: 'countries represented' },
  { value: '12', label: 'live tracks' },
  { value: '91%', label: 'complete the capstone they start' },
]

const homeStats = [
  { value: '72%', label: 'of graduates report a new role or project within 90 days' },
  { value: '16', label: 'average seats — every critique has your name on it' },
  { value: '7 days', label: 'full refund window after the first live session' },
  { value: '40%', label: 'scholarship lane for a written case' },
]

const values = [
  { title: 'Hardware in the room', body: 'Every embedded and power track ships a physical kit. You debug real silicon, not a simulator that always works.' },
  { title: 'Mentors still building', body: 'Critique comes from engineers who taped out a chip or commissioned a drive this quarter — not a frozen slide deck.' },
  { title: 'Rooms with a standard', body: 'Cohorts are capped at 20. You get feedback with your name on it, and you owe the room the same rigour.' },
  { title: 'Access without compromise', body: 'Payment plans and a scholarship lane exist. The lab standard does not drop because someone paid in installments.' },
]

const faqs = [
  { q: 'Do I need hardware to join an embedded or power track?', a: 'We ship a component kit before the first session. The kit cost is included in the tuition. If you are remote we work with a courier partner in Lagos, Nairobi, Accra, and Johannesburg.' },
  { q: 'How is a cohort different from the Studio?', a: 'A cohort is live, capped, and has a weekly lab with a deadline. The Studio is self-paced — same material, your calendar, no live room. Many engineers start in the Studio to build foundations, then join a cohort when they want critique.' },
  { q: 'What does the week look like?', a: 'One live class, one hardware or simulation lab, and an async critique session. Expect 8–12 hours. All recordings stay up for the cohort term.' },
  { q: 'Can I pay in installments?', a: 'Yes — two or three payments before week four. A scholarship lane covers up to 40% for applicants who write a specific case: the role you want, the gap, and the hours you can protect.' },
  { q: 'What certification do I get?', a: 'A completion record and, more useful, a portfolio artifact — a working PCB, a deployed model, a commissioned PLC program — that you can demo in an interview.' },
  { q: 'What background do I need?', a: 'Each program page lists the prerequisite clearly. AI and Automation starter tracks need only Python basics. Embedded and Power tracks need electronics fundamentals. We publish a readiness checklist the week you are admitted.' },
]

const questions = [
  {
    id: 'domain',
    prompt: 'Which engineering domain interests you most?',
    options: [
      { id: 'ai', label: 'AI — building models and intelligent systems' },
      { id: 'automation', label: 'Automation — PLCs, bots, and IoT' },
      { id: 'embedded', label: 'Embedded Systems — firmware and real-time hardware' },
      { id: 'power', label: 'Power Electronics — converters, drives, and energy' },
    ],
  },
  {
    id: 'level',
    prompt: 'Where are you starting?',
    options: [
      { id: 'new', label: 'New to this — I need the foundations first' },
      { id: 'some', label: 'I have some exposure but no professional project yet' },
      { id: 'working', label: 'I already work in this area and want a higher standard' },
    ],
  },
  {
    id: 'goal',
    prompt: 'What is your primary goal in the next six months?',
    options: [
      { id: 'job', label: 'Land a first engineering role' },
      { id: 'switch', label: 'Switch from a different field into engineering' },
      { id: 'promo', label: 'Get promoted or take on senior work' },
      { id: 'project', label: 'Ship a personal or freelance hardware/software project' },
    ],
  },
  {
    id: 'hours',
    prompt: 'How many hours can you protect each week?',
    options: [
      { id: 'light', label: 'About 4 — Studio self-paced' },
      { id: 'steady', label: '8 — a standard cohort' },
      { id: 'deep', label: '10 or more — a full intensive cohort' },
    ],
  },
  {
    id: 'room',
    prompt: 'What kind of learning environment helps you finish?',
    options: [
      { id: 'live', label: 'Live critique with a fixed deadline' },
      { id: 'solo', label: 'Self-managed, I will hold myself accountable' },
      { id: 'either', label: 'Either, as long as the work is real' },
    ],
  },
]

const scoreTable = {
  ai:        'applied-machine-learning',
  automation: 'industrial-automation',
  embedded:  'embedded-c-programming',
  power:     'power-converter-design',
}

const studioScoreTable = {
  ai:        'python-for-ml',
  automation: 'plc-starter',
  embedded:  'arduino-to-stm32',
  power:     'ltspice-simulation',
}

function recommend(answers) {
  let slug = scoreTable[answers.domain] || 'applied-machine-learning'
  if (answers.domain === 'ai' && answers.level === 'working') slug = 'nlp-and-llm-engineering'
  if (answers.domain === 'embedded' && answers.level === 'working') slug = 'rtos-and-firmware-design'
  if (answers.domain === 'power' && answers.level === 'working') slug = 'motor-drives-and-control'
  if (answers.domain === 'automation' && answers.goal === 'project') slug = 'iot-systems-design'
  if (answers.hours === 'light' || answers.room === 'solo') {
    const studioSlug = studioScoreTable[answers.domain] || 'python-for-ml'
    return { kind: 'studio', slug: studioSlug, programSlug: slug }
  }
  return { kind: 'cohort', slug, programSlug: slug }
}

const tracks = ['All', 'AI', 'Automation', 'Embedded Systems', 'Power Electronics']

const circles = [
  { name: 'AI & ML lab', when: 'Tuesdays · online', detail: 'Bring a model, a dataset problem, or a prompt system. Leave with feedback and a next experiment.' },
  { name: 'Hardware teardown', when: 'Thursdays · online', detail: 'Live circuit or firmware review. Someone shares a schematic or a logic-analyser trace and the room critiques it.' },
  { name: 'Automation clinic', when: 'Saturdays · Lagos & remote', detail: 'PLC programs, RPA bots, and IoT flows — show what you built and get a code review.' },
  { name: 'Power & energy desk', when: 'Monthly · online', detail: 'Converter designs, simulation results, and energy system proposals reviewed by working engineers.' },
]

const policyBlocks = [
  { title: 'Attendance', body: 'Live sessions are recorded. You may miss two sessions in a short cohort and three in a ten-week cohort. Lab deadlines still stand. Ten days of silence without a note closes your active seat.' },
  { title: 'Work standard', body: 'Submissions must be your own. You may use simulation tools and AI assistants if you label what the tool produced and what decisions you made. Unlabelled generated output is returned unmarked.' },
  { title: 'Lab kit', body: 'Hardware kits ship before week one. You are responsible for the kit during the cohort. Damaged components are replaced at cost. Report a faulty item within 48 hours of receipt.' },
  { title: 'Conduct', body: 'Critique is technical and direct. Personal attacks, harassment, and sharing another scholar\'s unpublished design or code outside the room end the seat immediately.' },
  { title: 'Payments', body: 'Installments must clear before week four. A failed payment pauses lab access until it is resolved. The seven-day refund window is stated in your offer letter.' },
  { title: 'Scholarships', body: 'Up to 40% off for a written case: the role you are targeting, the specific gap, and the hours you can protect. Awards are not transferable and require the same lab standard.' },
  { title: 'Data', body: 'We store your application, lab submissions, and email for the duration of the cohort plus two years for alumni record-keeping. Write to hello@nexora.academy to request a copy or deletion.' },
]

// ── Express app ───────────────────────────────────────────────────────────────
const app = express()
app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://0.0.0.0:5173'] }))
app.use(express.json())

// ── Static data endpoints ─────────────────────────────────────────────────────
app.get('/api/programs',       (_req, res) => res.json(programs))
app.get('/api/programs/:slug', (req, res) => {
  const p = programs.find(x => x.slug === req.params.slug)
  if (!p) return res.status(404).json({ error: 'Not found' })
  res.json(p)
})
app.get('/api/studio',         (_req, res) => res.json(studioCourses))
app.get('/api/studio/:slug',   (req, res) => {
  const c = studioCourses.find(x => x.slug === req.params.slug)
  if (!c) return res.status(404).json({ error: 'Not found' })
  res.json(c)
})
app.get('/api/paths',          (_req, res) => res.json(paths))
app.get('/api/stories',        (_req, res) => res.json(stories))
app.get('/api/mentors',        (_req, res) => res.json(mentors))
app.get('/api/employers',      (_req, res) => res.json(employers))
app.get('/api/roles',          (_req, res) => res.json(roles))
app.get('/api/stats',          (_req, res) => res.json(stats))
app.get('/api/home-stats',     (_req, res) => res.json(homeStats))
app.get('/api/values',         (_req, res) => res.json(values))
app.get('/api/faqs',           (_req, res) => res.json(faqs))
app.get('/api/tracks',         (_req, res) => res.json(tracks))
app.get('/api/circles',        (_req, res) => res.json(circles))
app.get('/api/policy',         (_req, res) => res.json(policyBlocks))
app.get('/api/cohort-info',    (_req, res) => res.json({ deadline: COHORT_DEADLINE, name: 'Cohort 12', featured: programs[0] }))
app.get('/api/questions',      (_req, res) => res.json(questions))

// ── Programs – live seat counts (derived from applications) ──────────────────
app.get('/api/programs/:slug/seats', (req, res) => {
  const prog = programs.find(p => p.slug === req.params.slug)
  if (!prog) return res.status(404).json({ error: 'Not found' })
  const apps = readStore('applications').filter(a => a.track === req.params.slug && a.kind === 'cohort')
  const taken = apps.length
  const remaining = Math.max(0, prog.seats - taken)
  const pct = Math.round((taken / prog.seats) * 100)
  res.json({ slug: prog.slug, total: prog.seats, taken, remaining, pct })
})

// ── Reviews (programs + studio) ───────────────────────────────────────────────
app.get('/api/reviews/:slug', (req, res) => {
  const all = readStore('reviews')
  const reviews = all
    .filter(r => r.slug === req.params.slug)
    .map(r => ({ id: r.id, name: r.name, rating: r.rating, body: r.body, createdAt: r.createdAt }))
  const avg = reviews.length ? +(reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null
  res.json({ reviews, avg, count: reviews.length })
})

app.post('/api/reviews/:slug', (req, res) => {
  const { name, email, rating, body } = req.body
  if (!name || !email || !rating || !body) return res.status(400).json({ error: 'name, email, rating, and body are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' })
  const r = Number(rating)
  if (!Number.isInteger(r) || r < 1 || r > 5) return res.status(400).json({ error: 'Rating must be 1–5' })
  if (body.trim().length < 10) return res.status(400).json({ error: 'Review too short (min 10 chars)' })
  // one review per email per slug
  const existing = readStore('reviews')
  if (existing.some(x => x.email === email.trim().toLowerCase() && x.slug === req.params.slug)) {
    return res.status(409).json({ error: 'You already reviewed this program' })
  }
  const record = append('reviews', {
    slug: req.params.slug,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    rating: r,
    body: body.trim(),
  })
  const safe = { id: record.id, name: record.name, rating: record.rating, body: record.body, createdAt: record.createdAt }
  res.status(201).json({ ok: true, review: safe })
})

// ── Q&A per program ───────────────────────────────────────────────────────────
app.get('/api/programs/:slug/questions', (req, res) => {
  const all = readStore('program-questions')
  const qs = all
    .filter(q => q.slug === req.params.slug)
    .map(q => ({ id: q.id, name: q.name, question: q.question, answer: q.answer || null, createdAt: q.createdAt }))
  res.json(qs)
})

app.post('/api/programs/:slug/questions', (req, res) => {
  const { name, email, question } = req.body
  if (!name || !email || !question) return res.status(400).json({ error: 'name, email, and question are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' })
  if (question.trim().length < 5) return res.status(400).json({ error: 'Question too short' })
  const record = append('program-questions', {
    slug: req.params.slug,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    question: question.trim(),
    answer: null,
  })
  res.status(201).json({ ok: true, question: { id: record.id, name: record.name, question: record.question, answer: null, createdAt: record.createdAt } })
})

// ── Waitlist ──────────────────────────────────────────────────────────────────
app.post('/api/programs/:slug/waitlist', (req, res) => {
  const { name, email } = req.body
  if (!name || !email) return res.status(400).json({ error: 'name and email are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' })
  const existing = readStore('waitlist')
  if (existing.some(w => w.email === email.trim().toLowerCase() && w.slug === req.params.slug)) {
    return res.status(409).json({ error: 'Already on the waitlist' })
  }
  const record = append('waitlist', { slug: req.params.slug, name: name.trim(), email: email.trim().toLowerCase() })
  res.status(201).json({ ok: true, record: { id: record.id, name: record.name, createdAt: record.createdAt } })
})

app.get('/api/programs/:slug/waitlist/count', (req, res) => {
  const count = readStore('waitlist').filter(w => w.slug === req.params.slug).length
  res.json({ count })
})

// ── Studio progress ───────────────────────────────────────────────────────────
app.get('/api/studio/:slug/progress', (req, res) => {
  const { email } = req.query
  if (!email) return res.status(400).json({ error: 'email query param required' })
  const all = readStore('progress')
  const record = all.find(p => p.slug === req.params.slug && p.email === email.toLowerCase())
  res.json({ completed: record?.completed || [] })
})

app.post('/api/studio/:slug/progress', (req, res) => {
  const { email, module } = req.body
  if (!email || !module) return res.status(400).json({ error: 'email and module are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' })
  // verify enrolled
  const enrolled = readStore('applications').some(a => a.track === req.params.slug && a.email === email.toLowerCase())
  if (!enrolled) return res.status(403).json({ error: 'Not enrolled in this course' })
  const all = readStore('progress')
  const idx = all.findIndex(p => p.slug === req.params.slug && p.email === email.toLowerCase())
  if (idx === -1) {
    const entry = append('progress', { slug: req.params.slug, email: email.toLowerCase(), completed: [module] })
    return res.json({ completed: entry.completed })
  }
  if (!all[idx].completed.includes(module)) all[idx].completed.push(module)
  writeStore('progress', all)
  res.json({ completed: all[idx].completed })
})

// ── Related programs (same track) ────────────────────────────────────────────
app.get('/api/programs/:slug/related', (req, res) => {
  const prog = programs.find(p => p.slug === req.params.slug)
  if (!prog) return res.status(404).json({ error: 'Not found' })
  const related = programs
    .filter(p => p.track === prog.track && p.slug !== prog.slug)
    .slice(0, 3)
    .map(p => ({ slug: p.slug, title: p.title, blurb: p.blurb, weeks: p.weeks, price: p.price, track: p.track }))
  res.json(related)
})

// ── Studio related ────────────────────────────────────────────────────────────
app.get('/api/studio/:slug/related', (req, res) => {
  const course = studioCourses.find(c => c.slug === req.params.slug)
  if (!course) return res.status(404).json({ error: 'Not found' })
  const related = studioCourses
    .filter(c => c.track === course.track && c.slug !== course.slug)
    .slice(0, 3)
    .map(c => ({ slug: c.slug, title: c.title, blurb: c.blurb, hours: c.hours, price: c.price, track: c.track }))
  res.json(related)
})

// ── Recommend ─────────────────────────────────────────────────────────────────
app.post('/api/recommend', (req, res) => {
  const { answers } = req.body
  if (!answers) return res.status(400).json({ error: 'answers required' })
  const rec = recommend(answers)
  const program = programs.find(p => p.slug === rec.programSlug)
  const studio = rec.kind === 'studio' ? studioCourses.find(c => c.slug === rec.slug) : null
  res.json({ recommendation: rec, program, studio })
})

// ── Scholar stories (learner-submitted, live) ─────────────────────────────────
app.get('/api/stories/community', (_req, res) => {
  res.json(readStore('stories').map(x => ({ id: x.id, name: x.name, role: x.role, track: x.track, quote: x.quote, result: x.result, createdAt: x.createdAt })))
})
app.get('/api/stories/stats', (_req, res) => {
  const rows = readStore('stories')
  const dayAgo = Date.now() - 86400000
  const byTrack = {}
  let last24h = 0
  for (const r of rows) {
    if (r.track) byTrack[r.track] = (byTrack[r.track] || 0) + 1
    if (new Date(r.createdAt).getTime() >= dayAgo) last24h++
  }
  res.json({
    total: rows.length,
    last24h,
    byTrack: Object.entries(byTrack).map(([track, count]) => ({ track, count })).sort((a, b) => b.count - a.count),
    recentNames: rows.slice(-5).reverse().map(x => x.name),
  })
})
app.post('/api/stories', (req, res) => {
  const { name, email, role, track, quote, result } = req.body
  if (!name || !email || !track || !quote || !result) return res.status(400).json({ error: 'name, email, track, quote, and result are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' })
  if (quote.trim().length < 20) return res.status(400).json({ error: 'Quote too short — give it at least 20 characters' })
  if (result.trim().length < 10) return res.status(400).json({ error: 'Result too short — what changed for you?' })
  if (readStore('stories').some(x => x.email === email.trim().toLowerCase())) return res.status(409).json({ error: 'You already shared your story' })
  const rec = append('stories', {
    name: name.trim(), email: email.trim().toLowerCase(),
    role: (role || '').trim(), track: track.trim(),
    quote: quote.trim(), result: result.trim(),
  })
  res.status(201).json({ ok: true, story: { id: rec.id, name: rec.name, role: rec.role, track: rec.track, quote: rec.quote, result: rec.result, createdAt: rec.createdAt } })
})

// ── Form endpoints ────────────────────────────────────────────────────────────
app.post('/api/applications', (req, res) => {
  const { name, email, city, track, title, kind, hours, plan, note } = req.body
  if (!name || !email || !track) return res.status(400).json({ error: 'name, email, and track are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' })
  const record = append('applications', { name: name.trim(), email: email.trim().toLowerCase(), city, track, title, kind, hours, plan, note })
  res.status(201).json({ ok: true, record })
})
app.get('/api/applications', (_req, res) => res.json(readStore('applications')))

app.post('/api/contact', (req, res) => {
  const { name, email, topic, message } = req.body
  if (!name || !email || !message) return res.status(400).json({ error: 'name, email, and message are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' })
  const record = append('contact', { name: name.trim(), email: email.trim().toLowerCase(), topic, message: message.trim() })
  res.status(201).json({ ok: true, record })
})

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Valid email required' })
  const existing = readStore('newsletter')
  if (existing.some(r => r.email === email.trim().toLowerCase())) return res.status(409).json({ error: 'Already subscribed' })
  const record = append('newsletter', { email: email.trim().toLowerCase() })
  res.status(201).json({ ok: true, record })
})

app.post('/api/community', (req, res) => {
  const { name, email, circle } = req.body
  if (!name || !email) return res.status(400).json({ error: 'name and email are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' })
  const existing = readStore('community')
  if (existing.some(r => r.email === email.trim().toLowerCase() && r.circle === circle)) {
    return res.status(409).json({ error: 'Already joined this circle' })
  }
  const record = append('community', { name: name.trim(), email: email.trim().toLowerCase(), circle })
  res.status(201).json({ ok: true, record })
})

// community members per circle (no emails exposed)
app.get('/api/community/members', (req, res) => {
  const all = readStore('community')
  const { circle } = req.query
  const filtered = circle ? all.filter(r => r.circle === circle) : all
  const members = filtered.map(r => ({ name: r.name, circle: r.circle, joinedAt: r.createdAt }))
  res.json(members)
})

// member counts per circle
app.get('/api/community/counts', (_req, res) => {
  const all = readStore('community')
  const counts = {}
  for (const r of all) {
    counts[r.circle] = (counts[r.circle] || 0) + 1
  }
  res.json(counts)
})

app.post('/api/assessments', (req, res) => {
  const { answers, recommendation, email, name } = req.body
  if (!answers || !recommendation) return res.status(400).json({ error: 'answers and recommendation are required' })
  const row = {
    answers,
    recommendation,
    name: typeof name === 'string' && name.trim() ? name.trim() : null,
    email: typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email.trim().toLowerCase() : null,
  }
  if (row.email) {
    const all = readStore('assessments')
    writeStore('assessments', all.filter(x => x.email !== row.email))
  }
  const rec = append('assessments', row)
  res.status(201).json({ ok: true, record: { id: rec.id, createdAt: rec.createdAt } })
})

app.get('/api/assessments/result', (req, res) => {
  const email = String(req.query.email || '').toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'email required' })
  const rows = readStore('assessments').filter(x => x.email === email)
  const latest = rows.length ? rows.reduce((a, b) => (new Date(b.createdAt) > new Date(a.createdAt) ? b : a)) : null
  if (!latest) return res.json({ found: false })
  res.json({ found: true, createdAt: latest.createdAt, answers: latest.answers, recommendation: latest.recommendation, name: latest.name })
})

app.get('/api/assessments/stats', (_req, res) => {
  const rows = readStore('assessments')
  const dayAgo = Date.now() - 86400000
  const bySlug = {}
  let recent = 0
  const seenEmails = new Set()
  for (const r of rows) {
    const slug = r.recommendation && r.recommendation.slug
    if (slug) bySlug[slug] = (bySlug[slug] || 0) + 1
    if (new Date(r.createdAt).getTime() >= dayAgo) recent++
    if (r.email) seenEmails.add(r.email)
  }
  const byTrack = Object.entries(bySlug)
    .map(([slug, count]) => {
      const prog = programs.find(x => x.slug === slug)
      const studio = studioCourses.find(x => x.slug === slug)
      return { slug, count, title: prog ? prog.title : (studio ? studio.title : slug), kind: prog ? 'cohort' : 'studio' }
    })
    .sort((a, b) => b.count - a.count)
  res.json({
    total: rows.length,
    uniqueLearners: seenEmails.size,
    last24h: recent,
    byTrack,
    recentPeople: rows.filter(x => x.name).slice(-5).reverse()
      .map(x => ({ name: x.name, trackSlug: x.recommendation && x.recommendation.slug, createdAt: x.createdAt })),
  })
})

// ── Chat ─────────────────────────────────────────────────────────────────────
// In-memory SSE client registry: { circleKey -> Set of res objects }
const sseClients = {}

function circleKey(circle) { return circle.toLowerCase().replace(/\s+/g, '-') }

function broadcast(circle, payload) {
  const key = circleKey(circle)
  const clients = sseClients[key]
  if (!clients) return
  const data = `data: ${JSON.stringify(payload)}\n\n`
  for (const res of clients) {
    try { res.write(data) } catch {}
  }
}

// SSE subscription — client connects here and receives live messages
app.get('/api/chat/:circle/stream', (req, res) => {
  const circle = decodeURIComponent(req.params.circle)
  const key = circleKey(circle)
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',
    'Access-Control-Allow-Origin': '*',
  })
  res.flushHeaders()
  // send a heartbeat every 25s to keep connection alive
  const hb = setInterval(() => { try { res.write(': ping\n\n') } catch {} }, 25000)
  if (!sseClients[key]) sseClients[key] = new Set()
  sseClients[key].add(res)
  req.on('close', () => {
    clearInterval(hb)
    sseClients[key]?.delete(res)
  })
})

// GET message history for a circle
app.get('/api/chat/:circle/messages', (req, res) => {
  const circle = decodeURIComponent(req.params.circle)
  const all = readStore('messages')
  const msgs = all
    .filter(m => m.circle === circle)
    .slice(-100) // last 100 messages
    .map(m => ({ id: m.id, name: m.name, text: m.text, circle: m.circle, createdAt: m.createdAt }))
  res.json(msgs)
})

// POST a new message
app.post('/api/chat/:circle/messages', (req, res) => {
  const circle = decodeURIComponent(req.params.circle)
  const { name, email, text } = req.body
  if (!name || !email || !text || !text.trim()) {
    return res.status(400).json({ error: 'name, email, and text are required' })
  }
  if (text.trim().length > 1000) {
    return res.status(400).json({ error: 'Message too long (max 1000 chars)' })
  }
  // verify sender has joined this circle
  const members = readStore('community')
  const isMember = members.some(
    m => m.email === email.trim().toLowerCase() && m.circle === circle
  )
  if (!isMember) {
    return res.status(403).json({ error: 'Join this circle before chatting' })
  }
  const msg = append('messages', {
    circle,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    text: text.trim(),
  })
  // strip email before broadcasting/returning
  const safe = { id: msg.id, name: msg.name, text: msg.text, circle: msg.circle, createdAt: msg.createdAt }
  broadcast(circle, safe)
  res.status(201).json({ ok: true, message: safe })
})

// DELETE a message (own messages only)
app.delete('/api/chat/:circle/messages/:id', (req, res) => {
  const circle = decodeURIComponent(req.params.circle)
  const { id } = req.params
  const { email } = req.body
  if (!email) return res.status(400).json({ error: 'email required' })
  const all = readStore('messages')
  const msg = all.find(m => m.id === id && m.circle === circle)
  if (!msg) return res.status(404).json({ error: 'Message not found' })
  if (msg.email !== email.trim().toLowerCase()) return res.status(403).json({ error: 'Not your message' })
  const updated = all.filter(m => m.id !== id)
  writeStore('messages', updated)
  broadcast(circle, { type: 'delete', id })
  res.json({ ok: true })
})

// ── Health ────────────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ ok: true, time: new Date().toISOString() }))

const PORT = process.env.PORT || 3001
app.listen(PORT, '0.0.0.0', () => console.log(`Nexora API → http://localhost:${PORT}`))
