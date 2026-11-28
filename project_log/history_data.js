// Data of history_tree.html: one entry per row of the tree, in chronological order. Edit this file, not the HTML.
// Each row: { left: [nodes], trunk: node, right: [nodes] } (left/right optional, any number of nodes).
//   trunk = accepted step of the project (central branch); left/right = discarded or superseded attempts (side branches).
// leader: project leader, who started the project; only the leader marks a step as accepted ('acc').
// Each node: { id, date, s, t, d, who }
//   id:   section of HISTORY.md with the same id (e.g. 'H4c' <-> '## H4c. ...'), shown as reference in the popup
//   date: '28/11'
//   s:    status: 'acc' accepted (by the leader) | 'run' running | 'pen' pending | 'dis' discarded | 'sup' superseded
//   t:    short title shown on the branch
//   who:  for 'run': who is running it (shown on the branch)
//   d:    HTML shown in the popup (short summary of the HISTORY.md section: <p>, <ul>, <table>, <code>, <b>)
// Loaded with <script src>, so the page also works opened directly from disk (file://), without a server.
window.HISTORY_DATA = {
  title: 'Project log test: evolution of the problem and of the solutions',
  year: '2026',
  leader: 'Davide De Dominicis',
  rows: [
    // example: replace with the real steps (same ids as the sections of HISTORY.md)
    { trunk: { id: 'H1', date: '28/11', s: 'acc', t: 'Starting point',
        d: `<p>Initial situation: problem, code, first checks.</p>` } },
    { left: [{ id: 'H2b', date: '28/11', s: 'dis', t: 'Discarded attempt',
        d: `<p>What was tried and why it was discarded.</p>` }],
      trunk: { id: 'H2', date: '28/11', s: 'acc', t: 'Accepted choice',
        d: `<p>What was done, main numbers.</p>` } },
    { right: [{ id: 'H3b', date: '28/11', s: 'run', who: 'Davide', t: 'Running test',
        d: `<p>What is being tried, who is doing it, where the results are.</p>` }],
      trunk: { id: 'H3', date: '28/11', s: 'pen', t: 'Next step',
        d: `<p>Pending.</p>` } },
  ],
};
