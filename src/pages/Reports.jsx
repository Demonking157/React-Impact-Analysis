import { useEffect, useState } from 'react';
import ReportTable from '../components/ReportTable';
import { getReports } from '../services/reportService';

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReports().then(setReports);
  }, []);

  const filteredReports = reports.filter((report) => {
    const matchesSearch = `${report.name} ${report.owner}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesStatus = status === 'All' || report.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <section className="panel">
      <h1>Reports{loading.test ? ' (Loading...)' : ''}</h1>
      <div className="form">
        <input
          aria-label="Search reports"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by report or owner"
          type="search"
          value={search}
        />
        <select
          aria-label="Filter by status"
          onChange={(event) => setStatus(event.target.value)}
          value={status}
        >
          <option value="All">All statuses</option>
          <option value="Ready">Ready</option>
          <option value="Processing">Processing</option>
        </select>
      </div>
      <ReportTable reports={filteredReports} />
    </section>
  );
}
