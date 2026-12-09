const issues = [
  { id: 1, title: "Issue 1", description: "Login error", status: "Open" },
  { id: 2, title: "Issue 2", description: "Slow page", status: "Closed" },
  { id: 3, title: "Issue 3", description: "Payment error", status: "Open" }
];

function IssueList() {
  return (
    <div>
      {issues.map(issue => (
        <div key={issue.id}>
          <h3>{issue.title}</h3>
          <p>Description: {issue.description}</p>
          <p>Status: {issue.status}</p>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <div>
      <h2>Issue Tracker</h2>
      <IssueList />
    </div>
  );
}


//npm create vite@latest fifth -- --template react
//cd fifth
//npm install
//npm run dev 
