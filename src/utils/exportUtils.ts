export function printReport(title: string, markdownContent: string) {
  const printWindow = window.open('', '_blank', 'width=800,height=900');
  if (!printWindow) {
    alert('Please allow popups to enable printing.');
    return;
  }

  // Convert basic markdown formatting to HTML for clean printing
  const htmlContent = markdownContent
    .replace(/^# (.*$)/gim, '<h1 style="font-size: 20px; font-weight: bold; border-bottom: 2px solid #2563eb; padding-bottom: 4px; margin-top: 16px;">$1</h1>')
    .replace(/^## (.*$)/gim, '<h2 style="font-size: 16px; font-weight: bold; color: #1e3a8a; margin-top: 14px; margin-bottom: 6px;">$1</h2>')
    .replace(/^### (.*$)/gim, '<h3 style="font-size: 14px; font-weight: bold; color: #1e293b; margin-top: 10px; margin-bottom: 4px;">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^- (.*$)/gim, '<li style="margin-bottom: 3px;">$1</li>')
    .replace(/\n\n/g, '<p style="margin-bottom: 8px; line-height: 1.5;"></p>');

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>${title} - Optometry Logbook</title>
        <style>
          body {
            font-family: 'Helvetica Neue', Arial, sans-serif;
            color: #0f172a;
            padding: 24px;
            font-size: 13px;
            line-height: 1.5;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 12px 0;
          }
          th, td {
            border: 1px solid #cbd5e1;
            padding: 6px 10px;
            text-align: left;
            font-size: 12px;
          }
          th {
            background-color: #f1f5f9;
            font-weight: 600;
          }
          ul {
            padding-left: 18px;
            margin: 4px 0;
          }
          .header-box {
            border-bottom: 2px solid #0284c7;
            padding-bottom: 8px;
            margin-bottom: 16px;
          }
          @media print {
            body { padding: 0; }
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header-box">
          <h2 style="margin:0; color:#0369a1;">UNIVERSITY OPTOMETRY CLINICAL LOGBOOK</h2>
          <span style="font-size: 11px; color: #64748b;">Primary Eye Care Division &bull; EMR Clinical Record</span>
        </div>
        <div>${htmlContent}</div>
        <script>
          setTimeout(() => {
            window.print();
          }, 300);
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

export function downloadDocx(filename: string, content: string) {
  // Generates a .doc file formatted for MS Word / Google Docs
  const docHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><title>Clinical Logbook</title>
    <style>
      body { font-family: Calibri, Arial, sans-serif; font-size: 11pt; }
      h1 { font-size: 16pt; color: #003366; }
      h2 { font-size: 13pt; color: #004080; border-bottom: 1px solid #ccc; }
      table { border-collapse: collapse; width: 100%; }
      td, th { border: 1px solid #999; padding: 4pt 6pt; }
      th { background-color: #f0f4f8; }
    </style>
    </head>
    <body>
      ${content.replace(/\n/g, '<br>')}
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function copyToClipboard(text: string): Promise<boolean> {
  return navigator.clipboard.writeText(text).then(
    () => true,
    () => false
  );
}
