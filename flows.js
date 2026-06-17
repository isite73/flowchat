// ===== FlowChat Flows Page Logic =====

let flowsData = [
  { name: "Welcome DM", channel: "Instagram", color: "#E4405F", trigger: "INFO", fired: 234, active: true },
  { name: "Order update", channel: "WhatsApp", color: "#25D366", trigger: "ORDER", fired: 47, active: true },
  { name: "Product promo", channel: "TikTok", color: "#000", trigger: "LINK", fired: 512, active: true },
  { name: "Lead capture", channel: "Facebook", color: "#1877F2", trigger: "FREE", fired: 89, active: false },
  { name: "Email nurture sequence", channel: "Email", color: "#EA4335", trigger: "SUBSCRIBE", fired: 32, active: true },
  { name: "Discount code", channel: "SMS", color: "#7F77DD", trigger: "SAVE10", fired: 21, active: true },
  { name: "New video alert", channel: "YouTube", color: "#FF0000", trigger: "NOTIFY", fired: 64, active: true }
];

function renderFlows(){
  const body = document.getElementById('flowsBody');
  body.innerHTML = flowsData.map((f, i) => `
    <tr>
      <td>
        <div class="flow-name-cell">
          <span class="flow-dot" style="background:${f.color}"></span>
          ${f.name}
        </div>
      </td>
      <td>${f.channel}</td>
      <td><span class="trigger-tag">${f.trigger}</span></td>
      <td>${f.fired}</td>
      <td><div class="toggle ${f.active ? 'on' : ''}" data-flow-toggle="${i}"></div></td>
      <td><button class="row-delete" data-flow-delete="${i}" aria-label="Delete flow"><i class="ti ti-trash"></i></button></td>
    </tr>
  `).join('');

  body.querySelectorAll('[data-flow-toggle]').forEach(t => {
    t.addEventListener('click', () => {
      const idx = parseInt(t.dataset.flowToggle);
      flowsData[idx].active = !flowsData[idx].active;
      renderFlows();
    });
  });

  body.querySelectorAll('[data-flow-delete]').forEach(b => {
    b.addEventListener('click', () => {
      const idx = parseInt(b.dataset.flowDelete);
      flowsData.splice(idx, 1);
      renderFlows();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderFlows();

  const builderCard = document.getElementById('builderCard');
  document.getElementById('newFlowBtn').addEventListener('click', () => {
    builderCard.style.display = builderCard.style.display === 'none' ? 'block' : 'none';
  });
  document.getElementById('cancelFlowBtn').addEventListener('click', () => {
    builderCard.style.display = 'none';
  });

  document.getElementById('saveFlowBtn').addEventListener('click', () => {
    const name = document.getElementById('flowName').value.trim();
    const channel = document.getElementById('flowChannel').value;
    const trigger = document.getElementById('flowTrigger').value.trim().toUpperCase();

    if(!name || !trigger){
      alert('Please give your flow a name and a trigger word.');
      return;
    }

    const channelColors = {
      Instagram: "#E4405F", TikTok: "#000", Facebook: "#1877F2",
      WhatsApp: "#25D366", YouTube: "#FF0000", SMS: "#7F77DD", Email: "#EA4335"
    };

    flowsData.unshift({
      name, channel, color: channelColors[channel] || "#7F77DD",
      trigger, fired: 0, active: true
    });

    renderFlows();
    builderCard.style.display = 'none';
    document.getElementById('flowName').value = '';
    document.getElementById('flowTrigger').value = '';
    document.getElementById('flowReply').value = '';
  });
});
