# ADI Shares Outstanding Data

This static web app fetches and displays the entity name and maximum/minimum shares outstanding for Analog Devices (CIK 0000006281) or a specified CIK via URL parameter.

URL parameters:
- `CIK`: specify a 10-digit CIK to fetch different entity data.

The app queries SEC data, filters relevant entries, and displays key figures.

Sample UID attachment: `uid.txt` included.

## Evaluation criteria (checks):
- Each required file exists on GitHub
- uid.txt matches the attached uid.txt
- LICENSE contains the MIT License text
- data.json exists and is valid JSON
- data.json has 'entityName' field matching 'Analog Devices'
- data.json has 'max' object with 'val' (number) and 'fy' (string) fields
- data.json has 'min' object with 'val' (number) and 'fy' (string) fields
- data.json max.fy and min.fy are both > '2020'
- data.json max.val is greater than or equal to min.val
- index.html exists
- index.html <title> contains the entityName from data.json
- index.html <h1 id='share-entity-name'> contains the entityName from data.json
- index.html contains element with id='share-max-value' displaying max.val
- index.html contains element with id='share-max-fy' displaying max.fy
- index.html contains element with id='share-min-value' displaying min.val
- index.html contains element with id='share-min-fy' displaying min.fy
- index.html fetches data.json using fetch('https://data.sec.gov/api/xbrl/companyconcept/CIK0000006281/dei/EntityCommonStockSharesOutstanding.json')
- index.html supports ?CIK= query parameter to fetch alternate company data
- index.html dynamically updates all elements when ?CIK= is provided
