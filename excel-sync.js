// ===== FlowChat Excel Sync — Spreadsheet Logic =====

let sheetData = [
  { product: "Blue Hoodie", sku: "BH-001", price: "$45.00", stock: 18, status: "in-stock" },
  { product: "White Tee", sku: "WT-002", price: "$22.00", stock: 4, status: "low" },
  { product: "Black Cap", sku: "BC-003", price: "$15.00", stock: 0, status: "sold" },
  { product: "Denim Jacket", sku: "DJ-004", price: "$68.00", stock: 11, status: "in-stock" },
  { product: "Canvas Tote", sku: "CT-005", price: "$18.00", stock: 26, status: "in-stock" }
];

function statusPillHTML(status){
  const map = {
    "in-stock": '<span class="pill-status pill-instock">In stock</span>',
    "low": '<span class="pill-status pill-low">Low stock</span>',
    "sold": '<span class="pill-status pill-sold">Sold out</span>'
  };
  return map[status] || map["in-stock"];
}

function renderSheet(){
  const body = document.getElementById('sheetBody');
  body.innerHTML = sheetData.map((row, i) => `
    <tr data-row="${i}">
      <td><span class="cell-editable" contenteditable="true" data-field="product">${row.product}</span></td>
      <td><span class="cell-editable" contenteditable="true" data-field="sku">${row.sku}</span></td>
      <td><span class="cell-editable" contenteditable="true" data-field="price">${row.price}</span></td>
      <td><span class="cell-editable" contenteditable="true" data-field="stock">${row.stock}</span></td>
      <td>${statusPillHTML(row.status)}</td>
      <td><button class="row-delete" data-row="${i}" aria-label="Delete row"><i class="ti ti-trash"></i></button></td>
    </tr>
  `).join('');

  // wire up editable cells
  body.querySelectorAll('.cell-editable').forEach(cell => {
    cell.addEventListener('blur', (e) => {
      const tr = e.target.closest('tr');
      const rowIdx = parseInt(tr.dataset.row);
      const field = e.target.dataset.field;
      sheetData[rowIdx][field] = e.target.innerText.trim();
      if(field === 'stock'){
        updateStatusForRow(rowIdx);
        renderSheet();
      }
    });
  });

  // wire up delete buttons
  body.querySelectorAll('.row-delete').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.currentTarget.dataset.row);
      sheetData.splice(idx, 1);
      renderSheet();
    });
  });
}

function updateStatusForRow(idx){
  const stock = parseInt(sheetData[idx].stock) || 0;
  if(stock <= 0) sheetData[idx].status = 'sold';
  else if(stock <= 5) sheetData[idx].status = 'low';
  else sheetData[idx].status = 'in-stock';
}

function flashRowStock(idx){
  setTimeout(() => {
    const tr = document.querySelector(`#sheetBody tr[data-row="${idx}"]`);
    if(tr){
      const cell = tr.querySelector('[data-field="stock"]');
      if(cell) cell.classList.add('flash');
    }
  }, 50);
}

function addSimMessage(html){
  const log = document.getElementById('simLog');
  const div = document.createElement('div');
  div.className = 'sim-result';
  div.innerHTML = html;
  log.prepend(div);
  // keep log to last 3
  while(log.children.length > 3){ log.removeChild(log.lastChild); }
}

function findProductInMessage(msg){
  const lower = msg.toLowerCase();
  for(let i=0; i<sheetData.length; i++){
    if(lower.includes(sheetData[i].product.toLowerCase())) return i;
  }
  return -1;
}

document.addEventListener('DOMContentLoaded', () => {
  renderSheet();

  const triggerWordInput = document.getElementById('triggerWord');
  const triggerLabel = document.getElementById('triggerLabel');
  triggerWordInput.addEventListener('input', () => {
    triggerLabel.textContent = triggerWordInput.value.toUpperCase() || '...';
  });

  document.getElementById('addRowBtn').addEventListener('click', () => {
    sheetData.push({ product: "New product", sku: "SKU-000", price: "$0.00", stock: 0, status: "sold" });
    renderSheet();
  });

  document.getElementById('exportBtn').addEventListener('click', () => {
    exportToCSV();
  });

  document.getElementById('simBtn').addEventListener('click', runSimulation);
  document.getElementById('simInput').addEventListener('keydown', (e) => {
    if(e.key === 'Enter') runSimulation();
  });

  function runSimulation(){
    const input = document.getElementById('simInput');
    const msg = input.value.trim();
    const trigger = triggerWordInput.value.trim().toUpperCase();
    if(!msg){ return; }

    if(!trigger || !msg.toUpperCase().includes(trigger)){
      addSimMessage(`<i class="ti ti-x" style="color:#A32D2D"></i> No trigger word "<strong>${trigger || '...'}</strong>" found in message — no action taken.`);
      input.value = '';
      return;
    }

    const action = document.getElementById('actionSelect').value;
    const productIdx = findProductInMessage(msg);

    if(productIdx === -1){
      addSimMessage(`<i class="ti ti-alert-circle" style="color:#854F0B"></i> Trigger "<strong>${trigger}</strong>" detected, but no matching product name found in the sheet. Try mentioning a product like "Blue Hoodie".`);
      input.value = '';
      return;
    }

    const product = sheetData[productIdx];
    if(action === 'reduce'){
      const newStock = Math.max(0, (parseInt(product.stock) || 0) - 1);
      sheetData[productIdx].stock = newStock;
      updateStatusForRow(productIdx);
      addSimMessage(`<i class="ti ti-check" style="color:#3B6D11"></i> Trigger "<strong>${trigger}</strong>" matched <strong>${product.product}</strong> — stock reduced to <strong>${newStock}</strong>.`);
    } else if(action === 'mark'){
      sheetData[productIdx].status = 'sold';
      addSimMessage(`<i class="ti ti-check" style="color:#3B6D11"></i> Trigger "<strong>${trigger}</strong>" matched <strong>${product.product}</strong> — marked as Sold out.`);
    } else if(action === 'add'){
      sheetData.push({ product: product.product + " (reorder)", sku: product.sku + "-R", price: product.price, stock: 10, status: "in-stock" });
      addSimMessage(`<i class="ti ti-check" style="color:#3B6D11"></i> Trigger "<strong>${trigger}</strong>" matched — new reorder row added for <strong>${product.product}</strong>.`);
    }

    renderSheet();
    flashRowStock(productIdx);
    input.value = '';
  }

  function exportToCSV(){
    let csv = "Product,SKU,Price,Stock,Status\n";
    sheetData.forEach(r => {
      csv += `${r.product},${r.sku},${r.price},${r.stock},${r.status}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'flowchat-store-sync.csv';
    a.click();
    URL.revokeObjectURL(url);
  }
});
