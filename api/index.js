import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'

// ── Persistence — use /tmp on Vercel, local server/data in dev ───────────────
const IS_VERCEL = process.env.VERCEL === '1'
const DATA_DIR = IS_VERCEL ? '/tmp/nexora-data' : path.join(process.cwd(), 'server', 'data')
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })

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

// ── All static data ───────────────────────────────────────────────────────────
const COHORT_DEADLINE = '2027-01-15T23:59:00+01:00'

const programs = [
  { slug: 'applied-machine-learning', title: 'Applied Machine Learning', track: 'AI', format: 'Live cohort', weeks: 10, level: 'Some Python experience', hours: '10–12 hrs / week', price: 280000, seats: 20, next: 'Cohort 12 · 20 Jan 2027', blurb: 'Build, train, and deploy real models. Supervised learning, neural networks, model evaluation, and a production-ready pipeline you present on demo day.', outcomes: ['A trained classification or regression model deployed to an API', 'A model card with accuracy, bias checks, and known failure modes', 'A capstone notebook and live demo a hiring panel can run'], tools: ['Python', 'scikit-learn', 'TensorFlow / Keras', 'Jupyter', 'FastAPI'], syllabus: [{ phase: '01', title: 'Data & features', detail: 'Cleaning, splitting, feature engineering, and the questions you ask before you touch a model.' }, { phase: '02', title: 'Supervised learning', detail: 'Regression, classification, tree methods, and how to pick without overfitting.' }, { phase: '03', title: 'Neural networks', detail: 'Perceptrons to CNNs: build, train, debug, and explain what the layers learned.' }, { phase: '04', title: 'Deploy & document', detail: 'Serve a model via API, write a model card, and walk a non-technical stakeholder through the risk.' }] },
  { slug: 'nlp-and-llm-engineering', title: 'NLP & LLM Engineering', track: 'AI', format: 'Live cohort', weeks: 8, level: 'Comfortable with Python', hours: '10 hrs / week', price: 260000, seats: 18, next: 'Cohort 12 · 20 Jan 2027', blurb: 'From tokenisation to fine-tuning. Build text pipelines, integrate large language models, write evaluations, and ship a retrieval-augmented assistant.', outcomes: ['A working RAG pipeline over a custom document set', 'Fine-tuned or prompt-engineered model with an eval suite', 'A written brief on where the system fails and why'], tools: ['Python', 'HuggingFace', 'LangChain', 'OpenAI API', 'FAISS'], syllabus: [{ phase: '01', title: 'Text as data', detail: 'Tokenisation, embeddings, similarity, and why bag-of-words still matters.' }, { phase: '02', title: 'Working with LLMs', detail: 'Prompt engineering, chain-of-thought, structured output, and cost control.' }, { phase: '03', title: 'RAG systems', detail: 'Vector stores, retrieval pipelines, and grounding a model in your documents.' }, { phase: '04', title: 'Eval & ship', detail: 'Write a golden test set, measure hallucination rate, and deploy behind an API.' }] },
  { slug: 'computer-vision', title: 'Computer Vision', track: 'AI', format: 'Live cohort', weeks: 10, level: 'Some Python & ML exposure', hours: '10 hrs / week', price: 275000, seats: 16, next: 'Cohort 12 · 3 Feb 2027', blurb: 'Teach machines to see. Object detection, segmentation, real-time inference, and a deployed vision system running on edge hardware.', outcomes: ['A trained object-detection model running on a webcam or Raspberry Pi', 'A labelled dataset and training pipeline you built from scratch', 'A system brief covering accuracy, latency, and deployment constraints'], tools: ['Python', 'OpenCV', 'YOLOv8', 'PyTorch', 'Raspberry Pi / Jetson Nano'], syllabus: [{ phase: '01', title: 'Image fundamentals', detail: 'Pixels, convolutions, filters, and why preprocessing determines your ceiling.' }, { phase: '02', title: 'Detection & segmentation', detail: 'YOLO, Mask R-CNN, and labelling your own dataset without losing a week.' }, { phase: '03', title: 'Edge inference', detail: 'Model quantisation, TensorRT, and running real-time inference without a GPU.' }, { phase: '04', title: 'System brief', detail: 'Demo your running system, document failure cases, and present deployment trade-offs.' }] },
  { slug: 'industrial-automation', title: 'Industrial Automation', track: 'Automation', format: 'Live cohort', weeks: 10, level: 'Some electrical background', hours: '10 hrs / week', price: 265000, seats: 20, next: 'Cohort 12 · 20 Jan 2027', blurb: 'PLC programming, SCADA, sensor integration, and a full automated line simulation you wire, program, and commission in the final week.', outcomes: ['A working PLC ladder-logic program for a conveyor or sorting system', 'A SCADA dashboard with live sensor data and alarm management', 'A commissioning report a plant engineer would sign off'], tools: ['Siemens TIA Portal', 'Allen-Bradley Studio 5000', 'Ignition SCADA', 'Factory I/O'], syllabus: [{ phase: '01', title: 'PLC fundamentals', detail: 'Ladder logic, function blocks, timers, counters, and I/O wiring conventions.' }, { phase: '02', title: 'Sensors & actuators', detail: 'Proximity, photoelectric, encoder, VFD integration, and safe wiring.' }, { phase: '03', title: 'SCADA & HMI', detail: 'Tag databases, trending, alarming, and a dashboard operators can read under pressure.' }, { phase: '04', title: 'Commission & document', detail: 'FAT procedure, loop check, and the handover package a maintenance team can use.' }] },
  { slug: 'robotic-process-automation', title: 'Robotic Process Automation', track: 'Automation', format: 'Live cohort', weeks: 8, level: 'Starter friendly', hours: '8 hrs / week', price: 220000, seats: 24, next: 'Cohort 12 · 27 Jan 2027', blurb: 'Automate repetitive desktop and web tasks with UiPath and Python. Build bots that handle exceptions, log errors, and hand off to humans cleanly.', outcomes: ['Three production-ready bots handling real business processes', 'An exception-handling framework and an ROI calculation', 'A process document an auditor can follow'], tools: ['UiPath Studio', 'Python', 'Selenium', 'Power Automate', 'Excel'], syllabus: [{ phase: '01', title: 'Process mapping', detail: 'Which tasks are worth automating and how to document them before you build.' }, { phase: '02', title: 'Bot development', detail: 'UI selectors, data scraping, file handling, and email integration.' }, { phase: '03', title: 'Exception & orchestration', detail: 'Retry logic, human-in-the-loop handoffs, and scheduling on Orchestrator.' }, { phase: '04', title: 'ROI & handover', detail: 'Measure time saved, write the process document, and present to a business owner.' }] },
  { slug: 'iot-systems-design', title: 'IoT Systems Design', track: 'Automation', format: 'Live cohort', weeks: 10, level: 'Some electronics or coding', hours: '10 hrs / week', price: 255000, seats: 18, next: 'Cohort 12 · 3 Feb 2027', blurb: 'Connect hardware to the cloud. Sensor nodes, MQTT, edge processing, cloud dashboards, and an end-to-end IoT system you build and ship.', outcomes: ['A deployed sensor network sending data to a cloud dashboard', 'An edge-processing node with local alerting', 'A system architecture document covering security and power budget'], tools: ['ESP32', 'MQTT / Node-RED', 'AWS IoT Core', 'InfluxDB', 'Grafana'], syllabus: [{ phase: '01', title: 'Hardware & protocols', detail: 'Microcontrollers, sensors, UART / SPI / I²C, and power budgeting.' }, { phase: '02', title: 'Connectivity', detail: 'MQTT, WiFi provisioning, cellular fallback, and packet-loss tolerance.' }, { phase: '03', title: 'Edge & cloud', detail: 'Local filtering, cloud ingestion, time-series storage, and alerting.' }, { phase: '04', title: 'System brief', detail: 'Architecture diagram, security threat model, and a live demo of your running system.' }] },
  { slug: 'embedded-c-programming', title: 'Embedded C Programming', track: 'Embedded Systems', format: 'Live cohort', weeks: 10, level: 'Some C / coding experience', hours: '10 hrs / week', price: 260000, seats: 20, next: 'Cohort 12 · 20 Jan 2027', blurb: 'Write firmware that runs reliably on bare metal. Memory maps, interrupts, peripherals, RTOS basics, and a working device you debug with hardware tools.', outcomes: ['Firmware for a sensor-to-display pipeline on STM32 or similar MCU', 'An interrupt-driven state machine with watchdog and low-power modes', 'A commented codebase and a debug log a colleague can maintain'], tools: ['C', 'STM32CubeIDE', 'FreeRTOS', 'JTAG / SWD', 'Logic analyser'], syllabus: [{ phase: '01', title: 'Bare metal foundations', detail: 'Startup code, linker scripts, memory layout, and register-level GPIO.' }, { phase: '02', title: 'Peripherals', detail: 'Timers, UART, SPI, I²C, ADC, and DMA without killing your main loop.' }, { phase: '03', title: 'RTOS & power', detail: 'Task scheduling, mutexes, sleep modes, and measuring real current draw.' }, { phase: '04', title: 'Debug & ship', detail: 'JTAG breakpoints, logic-analyser trace, and a release build with version tracking.' }] },
  { slug: 'rtos-and-firmware-design', title: 'RTOS & Firmware Design', track: 'Embedded Systems', format: 'Live cohort', weeks: 10, level: 'Embedded C experience', hours: '10 hrs / week', price: 275000, seats: 16, next: 'Cohort 12 · 3 Feb 2027', blurb: 'Build deterministic real-time systems. FreeRTOS internals, task design patterns, inter-task communication, and a certified-safe coding standard.', outcomes: ['A multi-task RTOS application with timing guarantees and profiling data', 'A stack-overflow and deadlock analysis report', 'Code passing MISRA-C automated checks'], tools: ['FreeRTOS', 'Zephyr RTOS', 'MISRA-C', 'Tracealyzer', 'ARM Cortex-M'], syllabus: [{ phase: '01', title: 'RTOS internals', detail: 'Scheduler, context switching, tick rate, and priority inversion prevention.' }, { phase: '02', title: 'Task patterns', detail: 'Producer-consumer, state machine tasks, deferred interrupt handling.' }, { phase: '03', title: 'Safety & compliance', detail: 'MISRA-C, stack analysis, watchdog strategy, and fault handlers.' }, { phase: '04', title: 'Profile & document', detail: 'Tracealyzer walkthrough, worst-case execution time, and design review.' }] },
  { slug: 'embedded-linux', title: 'Embedded Linux', track: 'Embedded Systems', format: 'Live cohort', weeks: 10, level: 'Linux & C familiarity', hours: '10 hrs / week', price: 285000, seats: 16, next: 'Cohort 12 · 20 Jan 2027', blurb: 'Build and configure a custom Linux image, write kernel drivers, and deploy a production application on a Raspberry Pi or BeagleBone target.', outcomes: ['A Yocto-built Linux image booting on target hardware', 'A character device driver with userspace test suite', 'A production deployment with over-the-air update mechanism'], tools: ['Yocto Project', 'Buildroot', 'Raspberry Pi / BeagleBone', 'GDB', 'systemd'], syllabus: [{ phase: '01', title: 'Linux boot & build', detail: 'Bootloader, kernel config, Yocto layers, and a minimal rootfs.' }, { phase: '02', title: 'Device drivers', detail: 'Character devices, platform drivers, device tree, and sysfs attributes.' }, { phase: '03', title: 'Application layer', detail: 'D-Bus, systemd services, socket communication, and resource limits.' }, { phase: '04', title: 'OTA & harden', detail: 'SWUpdate, dm-verity, read-only rootfs, and a rollback mechanism.' }] },
  { slug: 'power-converter-design', title: 'Power Converter Design', track: 'Power Electronics', format: 'Live cohort', weeks: 10, level: 'Circuits background required', hours: '10 hrs / week', price: 290000, seats: 16, next: 'Cohort 12 · 20 Jan 2027', blurb: 'Design, simulate, and build DC-DC converters. Buck, boost, and flyback topologies from paper to PCB, with real efficiency measurements and EMC thinking.', outcomes: ['A designed and tested buck or boost converter meeting a spec sheet', 'LTspice simulation with component stress analysis', 'A PCB layout with EMC guidelines and a measured efficiency curve'], tools: ['LTspice', 'KiCad', 'Oscilloscope', 'Electronic load', 'MATLAB'], syllabus: [{ phase: '01', title: 'Converter theory', detail: 'CCM and DCM analysis, duty cycle derivation, and inductor / capacitor sizing.' }, { phase: '02', title: 'Control loops', detail: 'Voltage-mode and current-mode control, Bode plots, and compensation design.' }, { phase: '03', title: 'PCB layout', detail: 'Current loops, thermal management, gate-drive layout, and EMC filtering.' }, { phase: '04', title: 'Test & certify', detail: 'Efficiency curves, transient response, ripple measurement, and a test report.' }] },
  { slug: 'motor-drives-and-control', title: 'Motor Drives & Control', track: 'Power Electronics', format: 'Live cohort', weeks: 10, level: 'Power electronics basics', hours: '10 hrs / week', price: 285000, seats: 16, next: 'Cohort 12 · 3 Feb 2027', blurb: 'From FOC maths to spinning hardware. Inverter design, field-oriented control, encoder feedback, and a complete motor drive you commission in the lab.', outcomes: ['A working three-phase inverter with FOC running a BLDC or PMSM motor', 'Speed and torque step-response plots meeting a design target', 'A drive commissioning report with fault protection summary'], tools: ['MATLAB / Simulink', 'STM32 + gate drivers', 'Current probes', 'dSPACE / PLECS'], syllabus: [{ phase: '01', title: 'Motor & inverter fundamentals', detail: 'BLDC vs PMSM, three-phase bridge, dead-time, and gate-drive design.' }, { phase: '02', title: 'FOC maths', detail: 'Clarke and Park transforms, current regulators, and space-vector modulation.' }, { phase: '03', title: 'Commissioning', detail: 'Encoder tuning, PI gains, back-EMF observer, and overcurrent protection.' }, { phase: '04', title: 'Report & demo', detail: 'Measure speed / torque curves, present the drive parameters, and hand over documentation.' }] },
  { slug: 'renewable-energy-systems', title: 'Renewable Energy Systems', track: 'Power Electronics', format: 'Live cohort', weeks: 8, level: 'Some electrical background', hours: '8 hrs / week', price: 250000, seats: 20, next: 'Cohort 12 · 27 Jan 2027', blurb: 'Solar PV, battery storage, and grid-tie inverters. Size a system, model it in MATLAB, and produce an engineering proposal a client can act on.', outcomes: ['A fully sized off-grid or hybrid PV-battery system design', 'MATLAB/Simulink simulation of MPPT and battery charge control', 'A bankable project brief with yield estimates and cost breakdown'], tools: ['MATLAB / Simulink', 'PVsyst', 'HOMER Pro', 'LTspice', 'Excel'], syllabus: [{ phase: '01', title: 'PV fundamentals', detail: 'I-V curves, irradiance, shading, and string sizing for a given site.' }, { phase: '02', title: 'MPPT & storage', detail: 'Perturb-and-observe, incremental conductance, battery models, and SOC estimation.' }, { phase: '03', title: 'Grid-tie inverters', detail: 'PLL synchronisation, islanding detection, and grid codes.' }, { phase: '04', title: 'System proposal', detail: 'Energy yield, economics, single-line diagram, and a client presentation.' }] },
]

const studioCourses = [
  { slug: 'python-for-ml', title: 'Python for ML', track: 'AI', hours: 12, price: 32000, level: 'Starter', blurb: 'NumPy, pandas, matplotlib, and scikit-learn basics — the toolkit before the models.' },
  { slug: 'prompt-engineering', title: 'Prompt Engineering', track: 'AI', hours: 8, price: 28000, level: 'Starter', blurb: 'Reusable prompt patterns, chain-of-thought, structured output, and a log of what failed.' },
  { slug: 'ml-model-evaluation', title: 'ML Model Evaluation', track: 'AI', hours: 10, price: 30000, level: 'Intermediate', blurb: 'Confusion matrices, ROC curves, cross-validation, and a written model card.' },
  { slug: 'plc-starter', title: 'PLC Starter', track: 'Automation', hours: 14, price: 36000, level: 'Starter', blurb: 'Ladder logic, timers, counters, and a simulated conveyor you can commission.' },
  { slug: 'python-automation', title: 'Python Automation Scripts', track: 'Automation', hours: 10, price: 26000, level: 'Starter', blurb: 'File handling, web scraping, email bots, and scheduled tasks with Python.' },
  { slug: 'node-red-flows', title: 'Node-RED Flows', track: 'Automation', hours: 8, price: 24000, level: 'Starter', blurb: 'Visual flow programming for IoT dashboards, MQTT, and REST integrations.' },
  { slug: 'arduino-to-stm32', title: 'Arduino to STM32', track: 'Embedded Systems', hours: 14, price: 34000, level: 'Starter', blurb: 'Graduate from Arduino to professional MCU development with registers and datasheets.' },
  { slug: 'freertos-basics', title: 'FreeRTOS Basics', track: 'Embedded Systems', hours: 12, price: 32000, level: 'Intermediate', blurb: 'Tasks, queues, semaphores, and a real multi-tasking firmware project.' },
  { slug: 'pcb-design-kicad', title: 'PCB Design with KiCad', track: 'Embedded Systems', hours: 10, price: 28000, level: 'Starter', blurb: 'Schematic capture, layout, design-rule checks, and a Gerber file ready for fab.' },
  { slug: 'ltspice-simulation', title: 'LTspice Simulation', track: 'Power Electronics', hours: 10, price: 28000, level: 'Starter', blurb: 'Simulate buck converters, filters, and amplifiers before you buy a single component.' },
  { slug: 'power-supply-fundamentals', title: 'Power Supply Fundamentals', track: 'Power Electronics', hours: 12, price: 32000, level: 'Starter', blurb: 'Linear regulators, switching basics, datasheets, and a bench measurement workflow.' },
  { slug: 'battery-management-systems', title: 'Battery Management Systems', track: 'Power Electronics', hours: 11, price: 34000, level: 'Intermediate', blurb: 'Cell chemistry, SOC estimation, cell balancing, and protection circuit design.' },
]

const paths = [
  { id: 'ai-engineer', name: 'The AI Engineer', kicker: 'From data to deployed model', summary: 'Python foundations into real ML pipelines, NLP systems, and a vision project running on hardware.', months: 7, roles: ['ML engineer (junior)', 'AI product engineer', 'Data scientist'], slugs: ['applied-machine-learning', 'nlp-and-llm-engineering', 'computer-vision'] },
  { id: 'automation-specialist', name: 'The Automation Specialist', kicker: 'Wire it, program it, ship it', summary: 'Industrial PLC systems, software bots, and an end-to-end IoT deployment from sensor to dashboard.', months: 7, roles: ['Automation engineer', 'RPA developer', 'IoT systems engineer'], slugs: ['industrial-automation', 'robotic-process-automation', 'iot-systems-design'] },
  { id: 'embedded-engineer', name: 'The Embedded Engineer', kicker: 'Firmware that runs in production', summary: 'Bare-metal C, a real-time OS, and a Linux-based device — hardware you can demo and document.', months: 8, roles: ['Embedded software engineer', 'Firmware engineer', 'Systems engineer'], slugs: ['embedded-c-programming', 'rtos-and-firmware-design', 'embedded-linux'] },
  { id: 'power-electronics-engineer', name: 'The Power Engineer', kicker: 'From topology to tested hardware', summary: 'Converter design, motor drives, and renewable energy systems — bench work with engineering deliverables.', months: 7, roles: ['Power electronics engineer', 'Motor drive engineer', 'Energy systems engineer'], slugs: ['power-converter-design', 'motor-drives-and-control', 'renewable-energy-systems'] },
]

const stories = [
  { name: 'Chukwuemeka Obi', role: 'ML Engineer · Lagos', track: 'Applied Machine Learning', quote: 'The model card exercise changed how I think. I stopped optimising accuracy and started asking what the model gets wrong and for whom.', result: 'Joined a fintech ML team two weeks after demo day.' },
  { name: 'Fatima Al-Rashid', role: 'Automation Engineer · Kano', track: 'Industrial Automation', quote: 'I had touched PLCs before but never commissioned a full loop. The FAT simulation made the job interview feel easy by comparison.', result: 'First industrial automation role at a cement plant.' },
  { name: 'Kofi Mensah', role: 'Firmware Engineer · Accra', track: 'Embedded C Programming', quote: 'Writing a bare-metal driver from a datasheet and seeing the LED blink for the first time — that is when I knew I could do this for real.', result: 'Firmware engineer at a hardware startup, hired on the capstone alone.' },
  { name: 'Amara Diallo', role: 'Power Electronics Engineer · Dakar', track: 'Power Converter Design', quote: 'The efficiency curve measurement session was humbling. The simulation said 94%. The bench said 88%. That gap taught me more than the whole first module.', result: 'Designing EV charging circuits at a renewable energy firm.' },
  { name: 'Ngozi Eze', role: 'IoT Engineer · Enugu', track: 'IoT Systems Design', quote: 'The security threat model forced me to think beyond getting the data to the cloud. That document is now how our team reviews every new device.', result: "Led her company's first IoT pilot for cold-chain monitoring." },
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
  { q: 'How is a cohort different from the Studio?', a: 'A cohort is live, capped, and has a weekly lab with a deadline. The Studio is self-paced — same material, your calendar, no live room.' },
  { q: 'What does the week look like?', a: 'One live class, one hardware or simulation lab, and an async critique session. Expect 8–12 hours. All recordings stay up for the cohort term.' },
  { q: 'Can I pay in installments?', a: 'Yes — two or three payments before week four. A scholarship lane covers up to 40% for applicants who write a specific case.' },
  { q: 'What certification do I get?', a: 'A completion record and a portfolio artifact — a working PCB, a deployed model, a commissioned PLC program — that you can demo in an interview.' },
  { q: 'What background do I need?', a: 'Each program page lists the prerequisite clearly. AI and Automation starter tracks need only Python basics. Embedded and Power tracks need electronics fundamentals.' },
]

const questions = [
  { id: 'domain', prompt: 'Which engineering domain interests you most?', options: [{ id: 'ai', label: 'AI — building models and intelligent systems' }, { id: 'automation', label: 'Automation — PLCs, bots, and IoT' }, { id: 'embedded', label: 'Embedded Systems — firmware and real-time hardware' }, { id: 'power', label: 'Power Electronics — converters, drives, and energy' }] },
  { id: 'level', prompt: 'Where are you starting?', options: [{ id: 'new', label: 'New to this — I need the foundations first' }, { id: 'some', label: 'I have some exposure but no professional project yet' }, { id: 'working', label: 'I already work in this area and want a higher standard' }] },
  { id: 'goal', prompt: 'What is your primary goal in the next six months?', options: [{ id: 'job', label: 'Land a first engineering role' }, { id: 'switch', label: 'Switch from a different field into engineering' }, { id: 'promo', label: 'Get promoted or take on senior work' }, { id: 'project', label: 'Ship a personal or freelance hardware/software project' }] },
  { id: 'hours', prompt: 'How many hours can you protect each week?', options: [{ id: 'light', label: 'About 4 — Studio self-paced' }, { id: 'steady', label: '8 — a standard cohort' }, { id: 'deep', label: '10 or more — a full intensive cohort' }] },
  { id: 'room', prompt: 'What kind of learning environment helps you finish?', options: [{ id: 'live', label: 'Live critique with a fixed deadline' }, { id: 'solo', label: 'Self-managed, I will hold myself accountable' }, { id: 'either', label: 'Either, as long as the work is real' }] },
]

const scoreTable = { ai: 'applied-machine-learning', automation: 'industrial-automation', embedded: 'embedded-c-programming', power: 'power-converter-design' }
const studioScoreTable = { ai: 'python-for-ml', automation: 'plc-starter', embedded: 'arduino-to-stm32', power: 'ltspice-simulation' }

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
  { title: 'Work standard', body: 'Submissions must be your own. You may use simulation tools and AI assistants if you label what the tool produced and what decisions you made.' },
  { title: 'Lab kit', body: 'Hardware kits ship before week one. You are responsible for the kit during the cohort. Report a faulty item within 48 hours of receipt.' },
  { title: 'Conduct', body: "Critique is technical and direct. Personal attacks, harassment, and sharing another scholar's unpublished design or code outside the room end the seat immediately." },
  { title: 'Payments', body: 'Installments must clear before week four. A failed payment pauses lab access until it is resolved.' },
  { title: 'Scholarships', body: 'Up to 40% off for a written case: the role you are targeting, the specific gap, and the hours you can protect.' },
  { title: 'Data', body: 'We store your application, lab submissions, and email for the cohort duration plus two years. Write to hello@nexora.academy to request a copy or deletion.' },
]

// ── SSE in-memory store (chat) ────────────────────────────────────────────────
const sseClients = {}
function circleKey(c) { return c.toLowerCase().replace(/\s+/g, '-') }
function broadcast(circle, payload) {
  const clients = sseClients[circleKey(circle)]
  if (!clients) return
  const data = `data: ${JSON.stringify(payload)}\n\n`
  for (const res of clients) { try { res.write(data) } catch {} }
}

// ── Express ───────────────────────────────────────────────────────────────────
const app = express()
app.use(cors())
app.use(express.json())

// static data
app.get('/api/programs',       (_, r) => r.json(programs))
app.get('/api/programs/:slug', (q, r) => { const p = programs.find(x => x.slug === q.params.slug); p ? r.json(p) : r.status(404).json({ error: 'Not found' }) })
app.get('/api/studio',         (_, r) => r.json(studioCourses))
app.get('/api/studio/:slug',   (q, r) => { const c = studioCourses.find(x => x.slug === q.params.slug); c ? r.json(c) : r.status(404).json({ error: 'Not found' }) })
app.get('/api/paths',          (_, r) => r.json(paths))
app.get('/api/stories',        (_, r) => r.json(stories))
app.get('/api/mentors',        (_, r) => r.json(mentors))
app.get('/api/employers',      (_, r) => r.json(employers))
app.get('/api/roles',          (_, r) => r.json(roles))
app.get('/api/stats',          (_, r) => r.json(stats))
app.get('/api/home-stats',     (_, r) => r.json(homeStats))
app.get('/api/values',         (_, r) => r.json(values))
app.get('/api/faqs',           (_, r) => r.json(faqs))
app.get('/api/tracks',         (_, r) => r.json(tracks))
app.get('/api/circles',        (_, r) => r.json(circles))
app.get('/api/policy',         (_, r) => r.json(policyBlocks))
app.get('/api/cohort-info',    (_, r) => r.json({ deadline: COHORT_DEADLINE, name: 'Cohort 12', featured: programs[0] }))
app.get('/api/questions',      (_, r) => r.json(questions))
app.get('/api/health',         (_, r) => r.json({ ok: true, time: new Date().toISOString() }))

// recommend
app.post('/api/recommend', (q, r) => {
  const { answers } = q.body
  if (!answers) return r.status(400).json({ error: 'answers required' })
  const rec = recommend(answers)
  const program = programs.find(p => p.slug === rec.programSlug)
  const studio = rec.kind === 'studio' ? studioCourses.find(c => c.slug === rec.slug) : null
  r.json({ recommendation: rec, program, studio })
})

// seats
app.get('/api/programs/:slug/seats', (q, r) => {
  const prog = programs.find(p => p.slug === q.params.slug)
  if (!prog) return r.status(404).json({ error: 'Not found' })
  const apps = readStore('applications').filter(a => a.track === q.params.slug && a.kind === 'cohort')
  const taken = apps.length
  const remaining = Math.max(0, prog.seats - taken)
  r.json({ slug: prog.slug, total: prog.seats, taken, remaining, pct: Math.round((taken / prog.seats) * 100) })
})

// reviews
app.get('/api/reviews/:slug', (q, r) => {
  const all = readStore('reviews').filter(x => x.slug === q.params.slug)
  const reviews = all.map(x => ({ id: x.id, name: x.name, rating: x.rating, body: x.body, createdAt: x.createdAt }))
  const avg = reviews.length ? +(reviews.reduce((s, x) => s + x.rating, 0) / reviews.length).toFixed(1) : null
  r.json({ reviews, avg, count: reviews.length })
})
app.post('/api/reviews/:slug', (q, r) => {
  const { name, email, rating, body } = q.body
  if (!name || !email || !rating || !body) return r.status(400).json({ error: 'name, email, rating, and body are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return r.status(400).json({ error: 'Invalid email' })
  const rv = Number(rating)
  if (!Number.isInteger(rv) || rv < 1 || rv > 5) return r.status(400).json({ error: 'Rating must be 1–5' })
  if (body.trim().length < 10) return r.status(400).json({ error: 'Review too short' })
  if (readStore('reviews').some(x => x.email === email.toLowerCase() && x.slug === q.params.slug)) return r.status(409).json({ error: 'You already reviewed this program' })
  const rec = append('reviews', { slug: q.params.slug, name: name.trim(), email: email.toLowerCase(), rating: rv, body: body.trim() })
  r.status(201).json({ ok: true, review: { id: rec.id, name: rec.name, rating: rec.rating, body: rec.body, createdAt: rec.createdAt } })
})

// Q&A
app.get('/api/programs/:slug/questions', (q, r) => {
  r.json(readStore('program-questions').filter(x => x.slug === q.params.slug).map(x => ({ id: x.id, name: x.name, question: x.question, answer: x.answer || null, createdAt: x.createdAt })))
})
app.post('/api/programs/:slug/questions', (q, r) => {
  const { name, email, question } = q.body
  if (!name || !email || !question) return r.status(400).json({ error: 'name, email, and question are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return r.status(400).json({ error: 'Invalid email' })
  const rec = append('program-questions', { slug: q.params.slug, name: name.trim(), email: email.toLowerCase(), question: question.trim(), answer: null })
  r.status(201).json({ ok: true, question: { id: rec.id, name: rec.name, question: rec.question, answer: null, createdAt: rec.createdAt } })
})

// waitlist
app.post('/api/programs/:slug/waitlist', (q, r) => {
  const { name, email } = q.body
  if (!name || !email) return r.status(400).json({ error: 'name and email are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return r.status(400).json({ error: 'Invalid email' })
  if (readStore('waitlist').some(w => w.email === email.toLowerCase() && w.slug === q.params.slug)) return r.status(409).json({ error: 'Already on the waitlist' })
  const rec = append('waitlist', { slug: q.params.slug, name: name.trim(), email: email.toLowerCase() })
  r.status(201).json({ ok: true, record: { id: rec.id, name: rec.name, createdAt: rec.createdAt } })
})
app.get('/api/programs/:slug/waitlist/count', (q, r) => r.json({ count: readStore('waitlist').filter(w => w.slug === q.params.slug).length }))

// related
app.get('/api/programs/:slug/related', (q, r) => {
  const prog = programs.find(p => p.slug === q.params.slug)
  if (!prog) return r.status(404).json({ error: 'Not found' })
  r.json(programs.filter(p => p.track === prog.track && p.slug !== prog.slug).slice(0, 3).map(p => ({ slug: p.slug, title: p.title, blurb: p.blurb, weeks: p.weeks, price: p.price, track: p.track })))
})
app.get('/api/studio/:slug/related', (q, r) => {
  const course = studioCourses.find(c => c.slug === q.params.slug)
  if (!course) return r.status(404).json({ error: 'Not found' })
  r.json(studioCourses.filter(c => c.track === course.track && c.slug !== course.slug).slice(0, 3).map(c => ({ slug: c.slug, title: c.title, blurb: c.blurb, hours: c.hours, price: c.price, track: c.track })))
})

// progress
app.get('/api/studio/:slug/progress', (q, r) => {
  const { email } = q.query
  if (!email) return r.status(400).json({ error: 'email required' })
  const rec = readStore('progress').find(p => p.slug === q.params.slug && p.email === email.toLowerCase())
  r.json({ completed: rec?.completed || [] })
})
app.post('/api/studio/:slug/progress', (q, r) => {
  const { email, module } = q.body
  if (!email || !module) return r.status(400).json({ error: 'email and module are required' })
  const enrolled = readStore('applications').some(a => a.track === q.params.slug && a.email === email.toLowerCase())
  if (!enrolled) return r.status(403).json({ error: 'Not enrolled in this course' })
  const all = readStore('progress')
  const idx = all.findIndex(p => p.slug === q.params.slug && p.email === email.toLowerCase())
  if (idx === -1) { const e = append('progress', { slug: q.params.slug, email: email.toLowerCase(), completed: [module] }); return r.json({ completed: e.completed }) }
  if (!all[idx].completed.includes(module)) all[idx].completed.push(module)
  writeStore('progress', all)
  r.json({ completed: all[idx].completed })
})

// community
app.get('/api/community/members', (q, r) => {
  const all = readStore('community')
  const filtered = q.query.circle ? all.filter(x => x.circle === q.query.circle) : all
  r.json(filtered.map(x => ({ name: x.name, circle: x.circle, joinedAt: x.createdAt })))
})
app.get('/api/community/counts', (_, r) => {
  const counts = {}
  for (const x of readStore('community')) counts[x.circle] = (counts[x.circle] || 0) + 1
  r.json(counts)
})
app.post('/api/community', (q, r) => {
  const { name, email, circle } = q.body
  if (!name || !email) return r.status(400).json({ error: 'name and email are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return r.status(400).json({ error: 'Invalid email' })
  if (readStore('community').some(x => x.email === email.toLowerCase() && x.circle === circle)) return r.status(409).json({ error: 'Already joined this circle' })
  const rec = append('community', { name: name.trim(), email: email.toLowerCase(), circle })
  r.status(201).json({ ok: true, record: rec })
})

// chat
app.get('/api/chat/:circle/stream', (q, r) => {
  const circle = decodeURIComponent(q.params.circle)
  const key = circleKey(circle)
  r.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', 'Connection': 'keep-alive' })
  r.flushHeaders()
  const hb = setInterval(() => { try { r.write(': ping\n\n') } catch {} }, 25000)
  if (!sseClients[key]) sseClients[key] = new Set()
  sseClients[key].add(r)
  q.on('close', () => { clearInterval(hb); sseClients[key]?.delete(r) })
})
app.get('/api/chat/:circle/messages', (q, r) => {
  const circle = decodeURIComponent(q.params.circle)
  const msgs = readStore('messages').filter(m => m.circle === circle).slice(-100).map(m => ({ id: m.id, name: m.name, text: m.text, circle: m.circle, createdAt: m.createdAt }))
  r.json(msgs)
})
app.post('/api/chat/:circle/messages', (q, r) => {
  const circle = decodeURIComponent(q.params.circle)
  const { name, email, text } = q.body
  if (!name || !email || !text?.trim()) return r.status(400).json({ error: 'name, email, and text are required' })
  if (text.trim().length > 1000) return r.status(400).json({ error: 'Message too long' })
  if (!readStore('community').some(m => m.email === email.toLowerCase() && m.circle === circle)) return r.status(403).json({ error: 'Join this circle before chatting' })
  const msg = append('messages', { circle, name: name.trim(), email: email.toLowerCase(), text: text.trim() })
  const safe = { id: msg.id, name: msg.name, text: msg.text, circle: msg.circle, createdAt: msg.createdAt }
  broadcast(circle, safe)
  r.status(201).json({ ok: true, message: safe })
})
app.delete('/api/chat/:circle/messages/:id', (q, r) => {
  const circle = decodeURIComponent(q.params.circle)
  const { email } = q.body
  if (!email) return r.status(400).json({ error: 'email required' })
  const all = readStore('messages')
  const msg = all.find(m => m.id === q.params.id && m.circle === circle)
  if (!msg) return r.status(404).json({ error: 'Not found' })
  if (msg.email !== email.toLowerCase()) return r.status(403).json({ error: 'Not your message' })
  writeStore('messages', all.filter(m => m.id !== q.params.id))
  broadcast(circle, { type: 'delete', id: q.params.id })
  r.json({ ok: true })
})

// forms
app.post('/api/applications', (q, r) => {
  const { name, email, city, track, title, kind, hours, plan, note } = q.body
  if (!name || !email || !track) return r.status(400).json({ error: 'name, email, and track are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return r.status(400).json({ error: 'Invalid email' })
  const rec = append('applications', { name: name.trim(), email: email.toLowerCase(), city, track, title, kind, hours, plan, note })
  r.status(201).json({ ok: true, record: rec })
})
app.get('/api/applications', (_, r) => r.json(readStore('applications')))

app.post('/api/contact', (q, r) => {
  const { name, email, topic, message } = q.body
  if (!name || !email || !message) return r.status(400).json({ error: 'name, email, and message are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return r.status(400).json({ error: 'Invalid email' })
  const rec = append('contact', { name: name.trim(), email: email.toLowerCase(), topic, message: message.trim() })
  r.status(201).json({ ok: true, record: rec })
})

app.post('/api/newsletter', (q, r) => {
  const { email } = q.body
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return r.status(400).json({ error: 'Valid email required' })
  if (readStore('newsletter').some(x => x.email === email.toLowerCase())) return r.status(409).json({ error: 'Already subscribed' })
  const rec = append('newsletter', { email: email.toLowerCase() })
  r.status(201).json({ ok: true, record: rec })
})

app.post('/api/assessments', (q, r) => {
  const { answers, recommendation } = q.body
  if (!answers || !recommendation) return r.status(400).json({ error: 'answers and recommendation are required' })
  const rec = append('assessments', { answers, recommendation })
  r.status(201).json({ ok: true, record: rec })
})

export default app
