import { useState, useRef, useEffect } from 'react';
import { Download, FileText, Braces, ChevronDown } from 'lucide-react';

export default function ExportButton({ data = [], filename = 'transactions' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const exportCSV = () => {
    if (!data.length) return;
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map((row) => Object.values(row).join(',')).join('\n');
    download(`${headers}\n${rows}`, `${filename}.csv`, 'text/csv');
    setOpen(false);
  };

  const exportJSON = () => {
    if (!data.length) return;
    download(JSON.stringify(data, null, 2), `${filename}.json`, 'application/json');
    setOpen(false);
  };

  const download = (content, name, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="export-wrap" ref={ref}>
      <button className="btn btn-secondary" onClick={() => setOpen(!open)}>
        <Download size={14} />
        Export
        <ChevronDown size={13} style={{ opacity: 0.6 }} />
      </button>

      {open && (
        <div className="export-dropdown">
          <button className="export-option" onClick={exportCSV}>
            <FileText size={14} />
            Export as CSV
          </button>
          <button className="export-option" onClick={exportJSON}>
            <Braces size={14} />
            Export as JSON
          </button>
        </div>
      )}
    </div>
  );
}
