import React, { useState } from 'react';
import axios from 'axios';

const App = () => {
    const [deviceConnected, setDeviceConnected] = useState(false);
    const [extractionType, setExtractionType] = useState('');
    const [selectedOption, setSelectedOption] = useState('');
    const [deviceType, setDeviceType] = useState('');
    const [output, setOutput] = useState([]);
    const [filePath, setFilePath] = useState('');

    const handleDeviceConnection = async () => {
        if (deviceType) {
            try {
                const response = await axios.post('http://localhost:5000/device/connect', { deviceType });
                setOutput(prevOutput => [...prevOutput, response.data.status]);
                setDeviceConnected(true);
            } catch (error) {
                console.error('Error connecting device:', error);
                setOutput(prevOutput => [...prevOutput, 'Error connecting device.']);
            }
        } else {
            alert('Please select a device type first.');
        }
    };

    const handleDeviceTypeChange = (event) => {
        setDeviceType(event.target.value);
        setSelectedOption('');
    };

    const handleExtraction = async (type) => {
        setExtractionType(type);
        setOutput(prevOutput => [...prevOutput, `Performing ${type} extraction...`]);
        try {
            const response = await axios.post('http://localhost:5000/device/extract', { extractionType: type });
            setOutput(prevOutput => [...prevOutput, response.data.status]);
        } catch (error) {
            console.error('Error during extraction:', error);
            setOutput(prevOutput => [...prevOutput, 'Error during extraction.']);
        }
    };

    const handleOptionSelect = (option) => {
        setSelectedOption(option);
        handleExtraction(option);
    };

    const handleFileImport = async () => {
        if (filePath) {
            try {
                const response = await axios.post('http://localhost:5000/evidence/import', { filePath });
                setOutput(prevOutput => [...prevOutput, response.data.status]);
            } catch (error) {
                console.error('Error importing evidence:', error);
                setOutput(prevOutput => [...prevOutput, 'Error importing evidence.']);
            }
        } else {
            alert('Please provide a file path.');
        }
    };

    const handleDataAnalysis = async () => {
        try {
            const response = await axios.post('http://localhost:5000/data/analyze', { data: output });
            setOutput(prevOutput => [...prevOutput, response.data.status]);
        } catch (error) {
            console.error('Error during data analysis:', error);
            setOutput(prevOutput => [...prevOutput, 'Error during data analysis.']);
        }
    };

    const handleAIAnalysis = async () => {
        try {
            const response = await axios.post('http://localhost:5000/ai/analyze', { data: output });
            setOutput(prevOutput => [...prevOutput, response.data.status]);
        } catch (error) {
            console.error('Error during AI analysis:', error);
            setOutput(prevOutput => [...prevOutput, 'Error during AI analysis.']);
        }
    };

    const handleReportGeneration = async () => {
        try {
            const response = await axios.post('http://localhost:5000/reports/generate', { data: output });
            setOutput(prevOutput => [...prevOutput, response.data.status]);
        } catch (error) {
            console.error('Error generating report:', error);
            setOutput(prevOutput => [...prevOutput, 'Error generating report.']);
        }
    };

    const renderOptions = () => {
        switch (deviceType) {
            case 'Android':
                return (
                    <>
                        <button onClick={() => handleOptionSelect('adbFunctions')} className="option-button text-white">ADB Functions</button>
                        <button onClick={() => handleOptionSelect('androidLogicalEx')} className="option-button text-white">Android Logical Ex</button>
                        <button onClick={() => handleOptionSelect('androidPhysicalEx')} className="option-button text-white">Android Physical Ex</button>
                    </>
                );
            case 'USB':
                return (
                    <>
                        <button onClick={() => handleOptionSelect('usbImager')} className="option-button text-white">USB Imager</button>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
            {/* Header */}
            <header className="border-b border-white/10 bg-black/20 backdrop-blur">
                <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                            Cyber Triage & Forensics Console
                        </h1>
                        <p className="text-slate-300 text-sm md:text-base mt-1">Connect, extract, analyze and report — all in one place.</p>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="text-xs text-slate-300">Service Online</span>
                    </div>
                </div>
            </header>

            {/* Main */}
            <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left column: Controls */}
                <section className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-slate-300 mb-2">Select Device Type</label>
                        <div className="relative">
                            <select
                                value={deviceType}
                                onChange={handleDeviceTypeChange}
                                className="w-full appearance-none bg-slate-800/70 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 pr-10"
                            >
                                <option value="">--Select Device--</option>
                                <option value="Android">Android Device</option>
                                <option value="iOS">iOS Device</option>
                                <option value="Windows">Windows PC</option>
                                <option value="Linux">Linux Machine</option>
                                <option value="USB">USB Drive</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                                <svg className="h-5 w-5 text-slate-300" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" /></svg>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            onClick={handleDeviceConnection}
                            title="Click to simulate device connection"
                            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-900 font-semibold px-5 py-3 rounded-xl shadow-lg shadow-emerald-500/20 transition"
                        >
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M7 12l5 5L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            Connect Device
                        </button>

                        <button
                            onClick={() => setOutput([])}
                            className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-3 rounded-xl transition"
                        >
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
                            Clear Output
                        </button>
                    </div>

                    {deviceConnected && (
                        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Extraction options */}
                            <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                                <h3 className="text-lg font-semibold mb-3">Extraction</h3>
                                <div className="flex flex-col gap-2">
                                    {renderOptions()}
                                </div>
                            </div>

                            {/* Analysis options */}
                            <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                                <h3 className="text-lg font-semibold mb-3">Analysis</h3>
                                <div className="flex flex-col gap-2">
                                    <button onClick={handleDataAnalysis} className="option-button text-white">Analyze Data</button>
                                    <button onClick={handleAIAnalysis} className="option-button text-white">AI Analysis</button>
                                </div>
                            </div>

                            {/* Report generation */}
                            <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4 md:col-span-2">
                                <h3 className="text-lg font-semibold mb-3">Reporting</h3>
                                <button onClick={handleReportGeneration} className="option-button text-white">Generate Report</button>
                            </div>
                        </div>
                    )}
                </section>

                {/* Right column: Output */}
                <section className="bg-black/60 border border-white/10 rounded-2xl p-0 overflow-hidden shadow-xl">
                    <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                        <h2 className="text-xl font-bold">Output</h2>
                        <span className="text-xs text-slate-400">{output.length} lines</span>
                    </div>
                    <div className="h-[60vh] md:h-[70vh] overflow-y-auto font-mono text-sm">
                        <div className="px-6 py-4 space-y-1">
                            {output.length === 0 ? (
                                <p className="text-slate-400">No output yet. Perform an action to see logs here.</p>
                            ) : (
                                output.map((line, index) => (
                                    <p key={index} className="text-slate-200">{line}</p>
                                ))
                            )}
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="px-6 py-6 max-w-7xl mx-auto text-slate-400 text-xs">
                <span>© {new Date().getFullYear()} Cyber Triage Console</span>
            </footer>
        </div>
    );
};

export default App;