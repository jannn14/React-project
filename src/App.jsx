import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [jobTitle, setJobTitle] = useState("");

  const [candidateName, setCandidateName] = useState("");
  const [candidateStatus, setCandidateStatus] = useState("");
  const [candidates, setCandidates] = useState([]);

  // Add Job
  const addJob = () => {
    if (!jobTitle) return;
    setJobs([...jobs, { id: Date.now(), title: jobTitle }]);
    setJobTitle("");
  };

  // Add Candidate
  const addCandidate = (e) => {
    e.preventDefault();
    if (!candidateName || !candidateStatus) return;

    setCandidates([
      ...candidates,
      {
        id: Date.now(),
        name: candidateName,
        status: candidateStatus,
      },
    ]);

    setCandidateName("");
    setCandidateStatus("");
  };

  return (
    <div className="container">
      <h1>HR Recruitment Dashboard</h1>

      {/* Job Section */}
      <div className="card">
        <h3>Add Job</h3>

        <input
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          placeholder="Enter Job Role"
        />

        <button onClick={addJob}>Add Job</button>

        <ul>
          {jobs.map((job) => (
            <li key={job.id}>{job.title}</li>
          ))}
        </ul>
      </div>

      {/* Candidate Form */}
      <div className="card">
        <h3>Add Candidate</h3>

        <form onSubmit={addCandidate}>
          <input
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
            placeholder="Candidate Name"
          />

          <input
            value={candidateStatus}
            onChange={(e) => setCandidateStatus(e.target.value)}
            placeholder="Status (Applied / Interview)"
          />

          <button type="submit">Add Candidate</button>
        </form>
      </div>

      {/* Candidate List */}
      <div className="card">
        <h3>Candidates</h3>

        {candidates.map((c) => (
          <div key={c.id} className="interview-card">
            <p><strong>{c.name}</strong></p>
            <p>Status: {c.status}</p>

            <button
              onClick={() => {
                const updated = candidates.map((item) =>
                  item.id === c.id
                    ? { ...item, status: "Interview Scheduled" }
                    : item
                );
                setCandidates(updated);
              }}
            >
              Schedule
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}