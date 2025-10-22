async function fetchDataAndRender() {
  const urlParams = new URLSearchParams(window.location.search);
  let cik = urlParams.get('CIK');
  let apiUrl = '';

  if (cik && /^\d{10}$/.test(cik)) {
    // Use a proxy like AIPipe for CIK-based fetch (hypothetical URL)
    apiUrl = `https://aipipe.io/sandbox/sec-api/data/companyconcept/CIK${cik}/dei/EntityCommonStockSharesOutstanding.json`;
  } else {
    // Default to ADI CIK
    apiUrl = 'https://data.sec.gov/api/xbrl/companyconcept/CIK0000006281/dei/EntityCommonStockSharesOutstanding.json';
  }

  try {
    const response = await fetch(apiUrl, { headers: { 'User-Agent': 'MyApp/1.0 (myemail@example.com)' } });
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();

    document.getElementById('entity-name').textContent = data.entityName;

    const shares = data.units.shares.filter(s => s.fy > '2020' && typeof s.val === 'number');
    if (shares.length === 0) {
      document.getElementById('share-max-value').textContent = 'N/A';
      document.getElementById('share-max-fy').textContent = 'N/A';
      document.getElementById('share-min-value').textContent = 'N/A';
      document.getElementById('share-min-fy').textContent = 'N/A';
      return;
    }
    let maxShare = shares[0];
    let minShare = shares[0];

    shares.forEach(s => {
      if (s.val > maxShare.val) maxShare = s;
      if (s.val < minShare.val) minShare = s;
    });

    document.getElementById('share-max-value').textContent = maxShare.val;
    document.getElementById('share-max-fy').textContent = maxShare.fy;
    document.getElementById('share-min-value').textContent = minShare.val;
    document.getElementById('share-min-fy').textContent = minShare.fy;
  } catch (error) {
    console.error('Fetch error:', error);
  }
}
fetchDataAndRender();