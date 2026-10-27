export default function ReportTable({ reports }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Report</th>
          <th>Owner</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {reports.length ? (
          reports.map((report) => (
            <tr key={report.id}>
              <td>{report.owner}</td>
              <td>{report.name}</td>
              
              <td>
                <span className="badge">{report.status}</span>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="3">No reports found.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
