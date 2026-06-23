const consent = document.getElementById('pledgeConsent');
const nameInput = document.getElementById('employeeName');
const ocInput = document.getElementById('employeeOC');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const message = document.getElementById('message');
const certificate = document.getElementById('certificate');
const certName = document.getElementById('certName');
const certOC = document.getElementById('certOC');
const certDate = document.getElementById('certDate');

function validateForm() {
  generateBtn.disabled = !(consent.checked && nameInput.value.trim().length >= 2);
}

consent.addEventListener('change', validateForm);
nameInput.addEventListener('input', validateForm);

function formatDate() {
  return new Date().toLocaleDateString('en-GB', {
    day: '2-digit', month: 'long', year: 'numeric'
  });
}

generateBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  const oc = ocInput.value.trim();

  if (!consent.checked) {
    message.textContent = 'Please confirm that you have read and accepted the pledge.';
    message.className = 'message error';
    return;
  }

  if (name.length < 2) {
    message.textContent = 'Please enter your full name.';
    message.className = 'message error';
    return;
  }

  certName.textContent = name;
  certOC.textContent = oc || 'Cybersecurity Pledge Participant';
  certDate.textContent = formatDate();
  certificate.classList.remove('hidden');
  downloadBtn.disabled = false;
  message.textContent = 'Certificate generated successfully. You can now download it.';
  message.className = 'message success';
  certificate.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

downloadBtn.addEventListener('click', async () => {
  if (certificate.classList.contains('hidden')) return;

  message.textContent = 'Preparing your certificate...';
  message.className = 'message';

  const canvas = await html2canvas(certificate, {
    scale: 2,
    backgroundColor: '#ffffff'
  });

  const link = document.createElement('a');
  const safeName = nameInput.value.trim().replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'cyber_pledge';
  link.download = `${safeName}_cyber_pledge_certificate.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();

  message.textContent = 'Downloaded. Share it on Viva Engage with #CyberPledge and #BePartOfTheSolution.';
  message.className = 'message success';
});
