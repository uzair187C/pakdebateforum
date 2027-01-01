/**
 * Turns rows into spreadsheets, inside the browser, for the admin page.
 * `rows` is a list of lists; the first one holds the column names.
 */
'use strict';

const Spreadsheet = (() => {
  const save = (data, type, name) => {
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([data], { type })), download: name });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  const fileName = (name, ext) => `${name}_${new Date().toISOString().slice(0, 10)}.${ext}`;

  /* ── CSV ── */
  function csvText(rows) {
    const cell = (value) => {
      const text = String(value ?? '');
      // A leading quote mark stops spreadsheets from running typed-in text as a formula
      const safe = /^[=@\t\r]|^[+-](?![\d\s()-]*$)/.test(text) ? `'${text}` : text;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    // The mark at the start makes Excel read names in Urdu or Chinese correctly
    return '\uFEFF' + rows.map((r) => r.map(cell).join(',')).join('\r\n');
  }

  /* ── Text to paste into Google Sheets ── */
  function pasteText(rows) {
    const cell = (value) => {
      const text = String(value ?? '').replace(/\s+/g, ' ');
      // The quote mark keeps phone numbers whole (0300…, +92…) and stops formulas
      return typeof value === 'string' && /^([=+@-]|0\d)/.test(text) ? `'${text}` : text;
    };
    return rows.map((r) => r.map(cell).join('\t')).join('\n');
  }

  /* ── Excel: an .xlsx file is a ZIP of a few small XML files ── */
  const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1;
    return n;
  });
  const crc32 = (bytes) => {
    let c = 0xFFFFFFFF;
    for (const b of bytes) c = crcTable[(c ^ b) & 255] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  };

  function zip(files) {
    const parts = [], index = [];
    let offset = 0;
    const numbers = (list) => { // [value, size in bytes]
      const view = new DataView(new ArrayBuffer(list.reduce((n, [, size]) => n + size, 0)));
      let at = 0;
      for (const [value, size] of list) { size === 2 ? view.setUint16(at, value, true) : view.setUint32(at, value, true); at += size; }
      return new Uint8Array(view.buffer);
    };
    for (const [path, text] of Object.entries(files)) {
      const name = new TextEncoder().encode(path), data = new TextEncoder().encode(text);
      // version, flags, method (stored), time, date (1 Jan 1980), checksum, sizes, name length, extra length
      const common = [[20, 2], [0, 2], [0, 2], [0, 2], [33, 2], [crc32(data), 4], [data.length, 4], [data.length, 4], [name.length, 2], [0, 2]];
      const head = numbers([[0x04034B50, 4], ...common]);
      parts.push(head, name, data);
      index.push(numbers([[0x02014B50, 4], [20, 2], ...common, [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]]), name);
      offset += head.length + name.length + data.length;
    }
    const size = index.reduce((n, p) => n + p.length, 0), count = Object.keys(files).length;
    return new Blob([...parts, ...index, numbers([[0x06054B50, 4], [0, 2], [0, 2], [count, 2], [count, 2], [size, 4], [offset, 4], [0, 2]])]);
  }

  function xlsx(rows) {
    const xml = (s) => String(s).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const cell = (value, style) => (value === null || value === undefined || value === '' ? '<c/>'
      : typeof value === 'number' ? `<c><v>${value}</v></c>`
        : `<c t="inlineStr"${style}><is><t xml:space="preserve">${xml(value)}</t></is></c>`);
    const width = (i) => Math.min(50, Math.max(...rows.map((r) => String(r[i] ?? '').length)) + 3);
    const main = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
    const doc = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
    const pkg = 'http://schemas.openxmlformats.org/package/2006';
    const mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml';
    const top = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    return zip({
      '[Content_Types].xml': `${top}<Types xmlns="${pkg}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${mime}.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${mime}.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${mime}.styles+xml"/></Types>`,
      '_rels/.rels': `${top}<Relationships xmlns="${pkg}/relationships"><Relationship Id="rId1" Type="${doc}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      'xl/workbook.xml': `${top}<workbook xmlns="${main}" xmlns:r="${doc}"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets></workbook>`,
      'xl/_rels/workbook.xml.rels': `${top}<Relationships xmlns="${pkg}/relationships"><Relationship Id="rId1" Type="${doc}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${doc}/styles" Target="styles.xml"/></Relationships>`,
      'xl/styles.xml': `${top}<styleSheet xmlns="${main}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>`,
      'xl/worksheets/sheet1.xml': `${top}<worksheet xmlns="${main}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${rows[0].map((_, i) => `<col min="${i + 1}" max="${i + 1}" width="${width(i)}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.map((r, n) => `<row>${r.map((v) => cell(v, n ? '' : ' s="1"')).join('')}</row>`).join('')}</sheetData></worksheet>`,
    });
  }

  return {
    csvText, pasteText, xlsx,
    downloadCSV: (rows, name) => save(csvText(rows), 'text/csv', fileName(name, 'csv')),
    downloadExcel: (rows, name) => save(xlsx(rows), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', fileName(name, 'xlsx')),
  };
})();
